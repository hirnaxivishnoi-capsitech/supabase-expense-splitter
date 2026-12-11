import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, Text } from '@fluentui/react-components';

import Header from '../Common/Header';
import ExpenseList from './ExpenseList';
import AddExpense from './AddExpense';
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
  }, [groupId, user, expensesLoading]);

  const balances = calculateBalances(expenses, participants, members);
  const settlements = calculateSettlements(balances);

  const handleExpenseAdded = async (draft: {
    payer_id: string;
    amount: number;
    description: string;
    participant_ids: string[];
  }) => {
    if (!groupId) return;
    await addExpense({ group_id: groupId, ...draft, date: new Date().toISOString().slice(0, 10) });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f8fa', color: '#242424' }}>
      <Header title={group?.name ?? 'Group'} />
      <main style={{ maxWidth: '1040px', margin: '0 auto', padding: '28px 20px' }}>
        <Button appearance="subtle" onClick={() => navigate('/dashboard')} style={{ marginBottom: '16px' }}>
          Back to groups
        </Button>
        {error && <Text style={{ color: '#d13438' }}>{error}</Text>}
        {loading ? (
          <Text>Loading group...</Text>
        ) : group ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(260px, 1fr)', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Card>
                <Text as="h2" size={500} weight="semibold" style={{ display: 'block', padding: '16px', textAlign: 'left' }}>
                  Expenses
                </Text>
                {expensesLoading ? <Text>Loading expenses...</Text> : <ExpenseList expenses={expenses} />}
              </Card>
              <SettlementView balances={balances} settlements={settlements} />
            </div>
            <AddExpense
              group={group}
              members={members}
              onExpenseAdded={handleExpenseAdded}
            />
          </div>
        ) : null}
      </main>
    </div>
  );
}
