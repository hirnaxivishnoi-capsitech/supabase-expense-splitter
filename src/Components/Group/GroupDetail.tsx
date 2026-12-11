import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import Header from '../Common/Header';
import ExpenseList from './ExpenseList';
import AddExpense from './AddExpense';
import GroupReport from './GroupReport';
import SettlementView from '../Settlement/SettlementView';
import { supabase } from '../../supabase-client';
import { useAuth } from '../../hooks/useAuth';
import { useExpenses } from '../../hooks/useExpenses';
import { calculateBalances, calculateSettlements } from '../../services/calculations';
import type { ExpenseParticipant, Group, User } from '../../types';

export default function GroupDetail() {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { expenses, loading: expensesLoading, addExpense } = useExpenses(groupId);
  const [group, setGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<User[]>([]);
  const [participants, setParticipants] = useState<ExpenseParticipant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberMessage, setMemberMessage] = useState('');
  const [addingMember, setAddingMember] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [savingGroupName, setSavingGroupName] = useState(false);
  const [groupActionMessage, setGroupActionMessage] = useState('');
  const [archiving, setArchiving] = useState(false);

  useEffect(() => {
    if (!groupId) return;

    const loadGroup = async () => {
      setLoading(true);
      setError('');

      const { data: groupData, error: groupError } = await supabase
        .from('groups')
        .select('*')
        .eq('id', groupId)
        .single();

      if (groupError || !groupData) {
        setError(groupError?.message ?? 'Group not found');
        setLoading(false);
        return;
      }
      setGroup(groupData as Group);
      setGroupName(groupData.name);

      const { data: memberRows, error: memberError } = await supabase
        .from('group_members')
        .select('user_id')
        .eq('group_id', groupId);

      if (memberError) {
        setError(memberError.message);
        setLoading(false);
        return;
      }

      const userIds = (memberRows ?? []).map((row) => row.user_id);
      let memberUsers: User[] = [];
      if (userIds.length > 0) {
        const { data: profileRows } = await supabase
          .from('users')
          .select('*')
          .in('id', userIds);
        memberUsers = (profileRows as User[]) ?? [];
      }

      if (memberUsers.length === 0 && user && userIds.includes(user.id)) {
        memberUsers = [{
          id: user.id,
          email: user.email ?? '',
          name: user.user_metadata?.name ?? user.email ?? 'You',
          created_at: user.created_at,
        }];
      }
      setMembers(memberUsers);

      const expenseIds = expenses.map((expense) => expense.id);
      if (expenseIds.length > 0) {
        const { data: participantRows } = await supabase
          .from('expense_participants')
          .select('*')
          .in('expense_id', expenseIds);
        setParticipants((participantRows as ExpenseParticipant[]) ?? []);
      } else {
        setParticipants([]);
      }
      setLoading(false);
    };

    void loadGroup();
  }, [groupId, user, expenses]);

  const balances = calculateBalances(expenses, participants, members);
  const settlements = calculateSettlements(balances);
  const totalExpenses = expenses.reduce((total, expense) => total + Number(expense.amount), 0);

  const handleExpenseAdded = async (draft: {
    payer_id: string;
    amount: number;
    description: string;
    participant_ids: string[];
  }) => {
    if (!groupId) return;
    await addExpense({ group_id: groupId, ...draft, date: new Date().toISOString().slice(0, 10) });
  };

  const handleAddMember = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!groupId || !memberEmail.trim()) return;

    const email = memberEmail.trim().toLowerCase();
    setAddingMember(true);
    setMemberMessage('');

    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('id, email, name, created_at')
      .eq('email', email)
      .maybeSingle();

    if (profileError) {
      setMemberMessage(`Couldn't search for that user: ${profileError.message}`);
      setAddingMember(false);
      return;
    }

    if (!profile) {
      setMemberMessage('No registered user found with that email.');
      setAddingMember(false);
      return;
    }

    if (members.some((member) => member.id === profile.id)) {
      setMemberMessage('That person is already in this group.');
      setAddingMember(false);
      return;
    }

    const { error: insertError } = await supabase
      .from('group_members')
      .insert([{ group_id: groupId, user_id: profile.id }]);

    if (insertError) {
      setMemberMessage(`Couldn't add this member: ${insertError.message}`);
      setAddingMember(false);
      return;
    }

    setMembers((current) => [...current, profile as User]);
    setMemberEmail('');
    setMemberMessage(`${profile.name || profile.email} added to the group.`);
    setAddingMember(false);
  };

  const isGroupCreator = Boolean(group && user && group.created_by === user.id);
  const isArchived = Boolean(group?.archived_at);

  const handleRenameGroup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!group || !user || !groupName.trim()) return;

    setSavingGroupName(true);
    setGroupActionMessage('');
    const { data, error: renameError } = await supabase
      .from('groups')
      .update({ name: groupName.trim() })
      .eq('id', group.id)
      .eq('created_by', user.id)
      .select('*')
      .maybeSingle();

    if (renameError) {
      setGroupActionMessage(`Could not rename this group: ${renameError.message}`);
    } else if (!data) {
      setGroupActionMessage('Only the group creator can rename this group.');
    } else {
      setGroup(data as Group);
      setGroupName(data.name);
      setEditingName(false);
    }
    setSavingGroupName(false);
  };

  const handleArchiveGroup = async () => {
    if (!group || !user) return;
    setArchiving(true);
    setGroupActionMessage('');
    const { data, error: archiveError } = await supabase
      .from('groups')
      .update({ archived_at: new Date().toISOString() })
      .eq('id', group.id)
      .eq('created_by', user.id)
      .select('*')
      .maybeSingle();
debugger;
    if (archiveError) {
      setGroupActionMessage(`Could not archive this group: ${archiveError.message}`);
    } else if (!data) {
      setGroupActionMessage('Only the group creator can archive this group.');
    } else {
      setGroup(data as Group);
    }
    setArchiving(false);
  };

  const handleRestoreGroup = async () => {
    if (!group || !user) return;
    setArchiving(true);
    setGroupActionMessage('');
    const { data, error: restoreError } = await supabase
      .from('groups')
      .update({ archived_at: null })
      .eq('id', group.id)
      .eq('created_by', user.id)
      .select('*')
      .maybeSingle();

    if (restoreError) {
      setGroupActionMessage(`Could not restore this group: ${restoreError.message}`);
    } else if (!data) {
      setGroupActionMessage('Only the group creator can restore this group.');
    } else {
      setGroup(data as Group);
    }
    setArchiving(false);
  };

  return (
    <div className="app-shell">
      <Header
        title="Splitwise"
        action={
          <>
            <Link to="/profile" className="profile-shortcut">Profile</Link>
            <button type="button" className="secondary-action" onClick={() => navigate('/dashboard')}>
              ← All groups
            </button>
          </>
        }
      />
      <main className="page-content">
        <button type="button" className="back-link" onClick={() => navigate('/dashboard')}>
          ← Back to your groups
        </button>
        {error && <p className="message-error" role="alert">{error}</p>}
        {loading ? (
          <div className="empty-state"><p>Getting your group ready…</p></div>
        ) : group ? (
          <>
            <section className="group-hero">
              <div>
                <p className="eyebrow">Group overview</p>
                {editingName ? (
                  <form className="rename-group-form" onSubmit={handleRenameGroup}>
                    <input
                      className="modern-input"
                      value={groupName}
                      onChange={(event) => setGroupName(event.target.value)}
                      maxLength={60}
                      aria-label="Group name"
                      required
                    />
                    <button className="primary-action" type="submit" disabled={savingGroupName}>
                      {savingGroupName ? 'Saving…' : 'Save name'}
                    </button>
                    <button
                      className="secondary-action"
                      type="button"
                      onClick={() => {
                        setGroupName(group.name);
                        setEditingName(false);
                      }}
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <h1 className="page-title">{group.name}</h1>
                )}
                <p className="page-description">Shared spending, kept clear and fair.</p>
                {isArchived && <span className="archived-badge">Archived</span>}
              </div>
              <div className="group-hero-stats">
                <div className="mini-stat">
                  <strong>{expenses.length}</strong>
                  <span>{expenses.length === 1 ? 'expense' : 'expenses'}</span>
                </div>
                <div className="mini-stat">
                  <strong>{members.length}</strong>
                  <span>{members.length === 1 ? 'member' : 'members'}</span>
                </div>
                <div className="mini-stat">
                  <strong>{totalExpenses.toFixed(2)}</strong>
                  <span>total spent</span>
                </div>
              </div>
            </section>

            <GroupReport
              group={group}
              members={members}
              expenses={expenses}
              participants={participants}
              balances={balances}
              settlements={settlements}
              totalExpenses={totalExpenses}
            />

            {isGroupCreator && (
              <section className="group-actions">
                {isArchived ? (
                  <>
                    <div>
                      <strong>This group is archived</strong>
                      <span>Its history is preserved. Restore it to resume adding expenses.</span>
                    </div>
                    <button className="primary-action" type="button" onClick={() => void handleRestoreGroup()} disabled={archiving}>
                      {archiving ? 'Restoring…' : 'Restore group'}
                    </button>
                  </>
                ) : (
                  <>
                    <div>
                      <strong>Group settings</strong>
                      <span>Only you, as the creator, can rename or archive this group.</span>
                    </div>
                    <div className="group-action-buttons">
                      <button className="secondary-action" type="button" onClick={() => setEditingName(true)}>
                        Rename group
                      </button>
                      <button className="danger-action" type="button" onClick={() => void handleArchiveGroup()} disabled={archiving}>
                        {archiving ? 'Archiving…' : 'Archive group'}
                      </button>
                    </div>
                  </>
                )}
              </section>
            )}
            {groupActionMessage && <p className="message-error" role="alert">{groupActionMessage}</p>}

            <section className="surface-card members-card">
              <div className="card-heading">
                <div>
                  <h2>Group members</h2>
                  <span>Add registered users by their account email</span>
                </div>
                <span>{members.length} {members.length === 1 ? 'member' : 'members'}</span>
              </div>
              <div className="members-content">
                <div className="member-chips">
                  {members.map((member) => (
                    <div className="member-chip" key={member.id}>
                      <span className="member-avatar" aria-hidden="true">
                        {(member.name || member.email).slice(0, 1).toUpperCase()}
                      </span>
                      <span>
                        <strong>{member.name || member.email}</strong>
                        {member.name && <small>{member.email}</small>}
                      </span>
                    </div>
                  ))}
                </div>
                {!isArchived ? (
                  <form className="add-member-form" onSubmit={handleAddMember}>
                    <label className="form-label" htmlFor="member-email">Add someone</label>
                    <div className="add-member-controls">
                      <input
                        id="member-email"
                        className="modern-input"
                        type="email"
                        required
                        value={memberEmail}
                        onChange={(event) => setMemberEmail(event.target.value)}
                        placeholder="name@example.com"
                      />
                      <button className="primary-action" type="submit" disabled={addingMember}>
                        {addingMember ? 'Adding…' : '＋ Add member'}
                      </button>
                    </div>
                    {memberMessage && (
                      <p className={
                        memberMessage.startsWith("Couldn't")
                          || memberMessage.startsWith('No registered')
                          || memberMessage.startsWith('That person')
                          ? 'message-error'
                          : 'member-success'
                      } role="status">
                        {memberMessage}
                      </p>
                    )}
                  </form>
                ) : (
                  <span className="inline-hint">Members cannot be changed while the group is archived.</span>
                )}
              </div>
            </section>

            {!isArchived ? (
            <div className="group-layout">
              <div className="group-main-column">
                <section className="surface-card">
                  <div className="card-heading">
                    <h2>Recent expenses</h2>
                    <span>{expenses.length} {expenses.length === 1 ? 'item' : 'items'}</span>
                  </div>
                  {expensesLoading ? (
                    <div className="empty-list">Updating your expenses…</div>
                  ) : (
                    <ExpenseList expenses={expenses} />
                  )}
                </section>
                <SettlementView balances={balances} settlements={settlements} />
              </div>
              <AddExpense
                group={group}
                members={members}
                onExpenseAdded={handleExpenseAdded}
              />
            </div>
            ) : (
              <section className="surface-card archived-notice">
                Expenses and balances remain available above. Restore the group to add expenses again.
              </section>
            )}
          </>
        ) : null}
      </main>
    </div>
  );
}
