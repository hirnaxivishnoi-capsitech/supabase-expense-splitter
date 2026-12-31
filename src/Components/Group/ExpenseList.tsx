import type { Expense } from '../../types';
import { formatINR } from '../../services/currency';

interface ExpenseListProps {
  expenses: Expense[];
}

export default function ExpenseList({
  expenses,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return <div className="empty-list">No expenses here yet. Add the first one to get started.</div>;
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div key={expense.id} className="expense-row">
          <div className="expense-description">
            <span className="expense-symbol" aria-label="Indian rupees">₹</span>
            <div>
              <strong>{expense.description}</strong>
              <span>{new Date(`${expense.date}T00:00:00`).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}</span>
            </div>
          </div>
          <strong className="expense-amount">{formatINR(Number(expense.amount))}</strong>
        </div>
      ))}
    </div>
  );
}