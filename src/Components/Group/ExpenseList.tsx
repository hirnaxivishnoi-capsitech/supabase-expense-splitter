import type { Expense } from '../../types';

interface ExpenseListProps {
  expenses: Expense[];
}

export default function ExpenseList({
  expenses,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return <div style={{ padding: '24px', color: '#616161' }}>No expenses yet.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {expenses.map((expense) => (
        <div
          key={expense.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 16px',
            borderBottom: '1px solid #eeeeee',
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <strong>{expense.description}</strong>
            <div style={{ color: '#616161', fontSize: '13px' }}>{expense.date}</div>
          </div>
          <strong>{Number(expense.amount).toFixed(2)}</strong>
        </div>
      ))}
    </div>
  );
}