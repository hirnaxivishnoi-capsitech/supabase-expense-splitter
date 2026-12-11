import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase-client";
import { useAuth } from "./useAuth";
import type { Group } from "../types";


interface UseGroupsResult {
  groups: Group[];
  loading: boolean;
  error: string | null;
  createGroup: (name: string) => Promise<Group | null>;
  restoreGroup: (groupId: string) => Promise<boolean>;
}

export function useGroups(): UseGroupsResult {
  const { user } = useAuth();
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user) {
      setGroups([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    const { data: memberships, error: membershipError } = await supabase
      .from("group_members")
      .select("group_id")
      .eq("user_id", user.id);

    if (membershipError) {
      setError(membershipError.message);
      setLoading(false);
      return;
    }

    const groupIds = (memberships ?? []).map((membership) => membership.group_id);
    if (groupIds.length === 0) {
      setGroups([]);
      setLoading(false);
      return;
    }

    const { data, error: groupsError } = await supabase
      .from("groups")
      .select("*")
      .in("id", groupIds)
      .order("created_at", { ascending: false });

    setError(groupsError?.message ?? null);
    setGroups((data as Group[]) ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const createGroup = async (name: string): Promise<Group | null> => {
    if (!user) return null;
    const { data, error: createError } = await supabase
      .from("groups")
      .insert([{ name, created_by: user.id }])
      .select("*")
      .single();

    if (createError || !data) {
      setError(createError?.message ?? "Unable to create group");
      return null;
    }

    const { error: memberError } = await supabase
      .from("group_members")
      .insert([{ group_id: data.id, user_id: user.id }]);
    if (memberError) {
      setError(memberError.message);
      return null;
    }
    await refresh();
    return data as Group;
  };

  const restoreGroup = async (groupId: string): Promise<boolean> => {
    if (!user) return false;
    const { data, error: restoreError } = await supabase
      .from("groups")
      .update({ archived_at: null })
      .eq("id", groupId)
      .eq("created_by", user.id)
      .select("id")
      .maybeSingle();

    if (restoreError) {
      setError(restoreError.message);
      return false;
    }
    if (!data) {
      setError("Only the group creator can restore this group.");
      return false;
    }

    await refresh();
    return true;
  };

  return {
    groups,
    loading,
    error,
    createGroup,
    restoreGroup,
  };
}