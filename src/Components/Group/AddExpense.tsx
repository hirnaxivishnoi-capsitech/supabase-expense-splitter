import { useState } from 'react';
import { Button, Card, Field, Input, Text } from '@fluentui/react-components';
import type { Group, User } from "../../types";


interface AddExpenseProps {
  group: Group;
  members: User[];
  onExpenseAdded?: (expense: {
    payer_id: string;
    amount: number;
    description: string;
    participant_ids: string[];
  }) => Promise<void> | void;
}


export default function AddExpense({ group, members, onExpenseAdded }: AddExpenseProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState('');
  const [participantIds, setParticipantIds] = useState<string[]>(members.map((member) => member.id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const toggleParticipant = (userId: string) => {
    setParticipantIds((current) =>
      current.includes(userId)
        ? current.filter((id) => id !== userId)
        : [...current, userId],
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!description.trim() || !amount || !payerId || participantIds.length === 0) {
      setError('Complete all fields and select at least one participant.');
      return;
    }

    setSaving(true);
    setError('');
    await onExpenseAdded?.({
      payer_id: payerId,
      amount: Number(amount),
      description: description.trim(),
      participant_ids: participantIds,
    });
    setDescription('');
    setAmount('');
    setParticipantIds(members.map((member) => member.id));
    setSaving(false);
  };

  return (
    <Card style={{ padding: '20px' }}>
      <Text as="h2" size={500} weight="semibold">Add expense to {group.name}</Text>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
        <Field label="Description">
          <Input value={description} onChange={(event) => setDescription(event.target.value)} />
        </Field>
        <Field label="Amount">
          <Input type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} />
        </Field>
        <Field label="Paid by">
          <select
            value={payerId}
            onChange={(event) => setPayerId(event.target.value)}
            style={{ height: '32px', borderRadius: '4px', border: '1px solid #d1d1d1', padding: '0 8px' }}
          >
            <option value="">Select member</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>{member.name || member.email}</option>
            ))}
          </select>
        </Field>
        <fieldset style={{ border: 0, padding: 0, textAlign: 'left' }}>
          <legend>Split between</legend>
          {members.map((member) => (
            <label key={member.id} style={{ display: 'block', marginTop: '6px' }}>
              <input
                type="checkbox"
                checked={participantIds.includes(member.id)}
                onChange={() => toggleParticipant(member.id)}
              />{' '}
              {member.name || member.email}
            </label>
          ))}
        </fieldset>
        {error && <Text style={{ color: '#d13438' }}>{error}</Text>}
        <Button appearance="primary" type="submit" disabled={saving}>Add expense</Button>
      </form>
    </Card>
  );
}