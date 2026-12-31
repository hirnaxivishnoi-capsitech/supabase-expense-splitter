import type { Balance, Expense, ExpenseParticipant, RecordedSettlement, Settlement, User } from "../types";


export function calculateBalances(
  expenses: Expense[],
  participants: ExpenseParticipant[],
  users: User[],
  recordedSettlements: RecordedSettlement[] = [],
): Balance[] {
  const balances = new Map<string, number>();

  users.forEach((user) => balances.set(user.id, 0));
  expenses.forEach((expense) => {
    balances.set(expense.payer_id, (balances.get(expense.payer_id) ?? 0) + Number(expense.amount));
  });
  participants.forEach((participant) => {
    balances.set(
      participant.user_id,
      (balances.get(participant.user_id) ?? 0) - Number(participant.amount_owed),
    );
  });
  recordedSettlements.forEach((settlement) => {
    const amount = Number(settlement.amount);
    balances.set(settlement.from_user_id, (balances.get(settlement.from_user_id) ?? 0) + amount);
    balances.set(settlement.to_user_id, (balances.get(settlement.to_user_id) ?? 0) - amount);
  });

  return users.map((user) => ({
    userId: user.id,
    userName: user.name || user.email || user.phone || 'Member',
    balance: Math.round((balances.get(user.id) ?? 0) * 100) / 100,
  }));
}

export function calculateSettlements(
  balances: Balance[]
): Settlement[] {
  const debtors = balances
    .filter((balance) => balance.balance < -0.004)
    .map((balance) => ({ ...balance, balance: -balance.balance }))
    .sort((a, b) => b.balance - a.balance);
  const creditors = balances
    .filter((balance) => balance.balance > 0.004)
    .map((balance) => ({ ...balance }))
    .sort((a, b) => b.balance - a.balance);

  const settlements: Settlement[] = [];
  let debtorIndex = 0;
  let creditorIndex = 0;

  while (debtorIndex < debtors.length && creditorIndex < creditors.length) {
    const debtor = debtors[debtorIndex];
    const creditor = creditors[creditorIndex];
    const amount = Math.round(Math.min(debtor.balance, creditor.balance) * 100) / 100;

    if (amount > 0) {
      settlements.push({
        fromUserId: debtor.userId,
        fromUserName: debtor.userName,
        toUserId: creditor.userId,
        toUserName: creditor.userName,
        amount,
      });
    }

    debtor.balance = Math.round((debtor.balance - amount) * 100) / 100;
    creditor.balance = Math.round((creditor.balance - amount) * 100) / 100;
    if (debtor.balance < 0.004) debtorIndex++;
    if (creditor.balance < 0.004) creditorIndex++;
  }

  return settlements;
}