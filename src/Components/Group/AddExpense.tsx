import { useEffect, useState } from 'react';
import type { Group, User } from "../../types";


interface AddExpenseProps {
  group: Group;
  members: User[];
  onExpenseAdded?: (expense: {
    payer_id: string;
    amount: number;
    description: string;
    participant_ids: string[];
  }) => Promise<boolean> | boolean;
}


export default function AddExpense({ group, members, onExpenseAdded }: AddExpenseProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState('');
  const [participantIds, setParticipantIds] = useState<string[]>(members.map((member) => member.id));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const memberIds = members.map((member) => member.id);
    setParticipantIds((current) => {
      if (current.length === 0) return memberIds;
      const validCurrent = current.filter((id) => memberIds.includes(id));
      return validCurrent.length > 0 ? validCurrent : memberIds;
    });
    setPayerId((current) => (memberIds.includes(current) ? current : memberIds[0] ?? ''));
  }, [members]);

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
    const saved = await onExpenseAdded?.({
      payer_id: payerId,
      amount: Number(amount),
      description: description.trim(),
      participant_ids: participantIds,
    });
    if (saved !== false) {
      setDescription('');
      setAmount('');
      setParticipantIds(members.map((member) => member.id));
    } else {
      setError('Could not save this expense. Please try again.');
    }
    setSaving(false);
  };

  return (
    <section className="surface-card add-expense-card">
      <div className="card-heading">
        <div>
          <h2>Add an expense</h2>
          <span>For {group.name}</span>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="expense-form">
        <div>
          <label className="form-label" htmlFor="expense-description">What was it for?</label>
          <input
            id="expense-description"
            className="modern-input"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Dinner, groceries, tickets…"
            required
          />
        </div>
        <div>
          <label className="form-label" htmlFor="expense-amount">Amount (₹)</label>
          <input
            id="expense-amount"
            className="modern-input"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0.00"
            required
          />
        </div>
        <div>
          <label className="form-label" htmlFor="expense-payer">Paid by</label>
          <select
            id="expense-payer"
            className="modern-select"
            value={payerId}
            onChange={(event) => setPayerId(event.target.value)}
            required
          >
            <option value="">Choose a member</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>{member.name || member.email || member.phone || 'Member'}</option>
            ))}
          </select>
        </div>
        <p className="split-label">Split between</p>
        <div className="member-list">
          {members.map((member) => (
            <label key={member.id} className="member-option">
              <input
                type="checkbox"
                checked={participantIds.includes(member.id)}
                onChange={() => toggleParticipant(member.id)}
              />{' '}
              {member.name || member.email || member.phone || 'Member'}
            </label>
          ))}
        </div>
        {error && <p className="message-error" role="alert">{error}</p>}
        <button className="primary-action" type="submit" disabled={saving || members.length === 0}>
          {saving ? 'Saving expense…' : '＋ Add expense'}
        </button>
        {members.length === 0 && <span className="inline-hint">Add group members before logging expenses.</span>}
      </form>
    </section>
  );
}