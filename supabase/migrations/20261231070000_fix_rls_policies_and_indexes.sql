-- 1. Fix public.groups UPDATE policy
-- Previously only had a RESTRICTIVE policy with no PERMISSIVE policy,
-- which blocked ALL updates (rename, archive, restore) even for the group creator.
DROP POLICY IF EXISTS "splitwise_group_creator_update_guard" ON public.groups;
DROP POLICY IF EXISTS "Group creators can update their groups" ON public.groups;
CREATE POLICY "Group creators can update their groups"
  ON public.groups
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = created_by)
  WITH CHECK ((select auth.uid()) = created_by);

-- 2. Fix public.expenses INSERT policy
-- Allow any group member to log an expense paid by any member of an active (non-archived) group.
DROP POLICY IF EXISTS "Group members can add expenses" ON public.expenses;
CREATE POLICY "Group members can add expenses"
  ON public.expenses
  FOR INSERT
  TO authenticated
  WITH CHECK (
    public.is_group_member(group_id)
    AND EXISTS (
      SELECT 1
      FROM public.groups g
      WHERE g.id = expenses.group_id
        AND g.archived_at IS NULL
    )
    AND EXISTS (
      SELECT 1
      FROM public.group_members gm
      WHERE gm.group_id = expenses.group_id
        AND gm.user_id = expenses.payer_id
    )
  );

-- 3. Tighten public.expense_participants INSERT policy
-- Require an active (non-archived) group and that the participant is a member of that group.
DROP POLICY IF EXISTS "Group members can add participants" ON public.expense_participants;
CREATE POLICY "Group members can add participants"
  ON public.expense_participants
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.expenses e
      JOIN public.groups g ON g.id = e.group_id
      JOIN public.group_members gm ON gm.group_id = e.group_id AND gm.user_id = expense_participants.user_id
      WHERE e.id = expense_participants.expense_id
        AND g.archived_at IS NULL
        AND public.is_group_member(e.group_id)
    )
  );

-- 4. Tighten public.group_members INSERT policy
-- Block adding members to archived groups.
DROP POLICY IF EXISTS "Allow adding group members" ON public.group_members;
CREATE POLICY "Allow adding group members"
  ON public.group_members
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.groups g
      WHERE g.id = group_members.group_id
        AND g.archived_at IS NULL
    )
    AND (
      (
        user_id = (select auth.uid())
        AND EXISTS (
          SELECT 1
          FROM public.groups g
          WHERE g.id = group_members.group_id
            AND g.created_by = (select auth.uid())
        )
      )
      OR (
        public.is_group_member(group_id)
        AND EXISTS (
          SELECT 1
          FROM public.users u
          WHERE u.id = group_members.user_id
        )
      )
    )
  );

-- 5. Add INSERT policy on public.users so Profile.tsx upsert works if a profile row is missing.
DROP POLICY IF EXISTS "Users can insert own profile" ON public.users;
CREATE POLICY "Users can insert own profile"
  ON public.users
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = id);

-- 6. Revoke unnecessary EXECUTE grants on SECURITY DEFINER functions.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.is_group_member(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_group_member(uuid) TO authenticated;

-- 7. Add covering indexes for unindexed foreign keys.
CREATE INDEX IF NOT EXISTS idx_expense_participants_user_id ON public.expense_participants (user_id);
CREATE INDEX IF NOT EXISTS idx_expenses_group_id ON public.expenses (group_id);
CREATE INDEX IF NOT EXISTS idx_expenses_payer_id ON public.expenses (payer_id);
CREATE INDEX IF NOT EXISTS idx_group_members_user_id ON public.group_members (user_id);
CREATE INDEX IF NOT EXISTS idx_groups_created_by ON public.groups (created_by);
