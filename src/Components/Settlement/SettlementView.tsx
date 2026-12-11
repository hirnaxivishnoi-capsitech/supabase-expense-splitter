import type { Balance, Settlement } from "../../types";


interface SettlementViewProps {
  balances: Balance[];
  settlements: Settlement[];
}

export default function SettlementView({
  balances,
  settlements,
}: SettlementViewProps) {
  return (
    <div className="settlement-grid">
      <section className="surface-card settlement-card">
        <h2 className="settlement-title">Group balances</h2>
        {balances.map((balance) => (
          <div key={balance.userId} className="balance-row">
            <span>{balance.userName}</span>
            <strong className={balance.balance >= 0 ? 'balance-positive' : 'balance-negative'}>
              {balance.balance >= 0 ? '+' : ''}{balance.balance.toFixed(2)}
            </strong>
          </div>
        ))}
        {balances.length === 0 && <div className="inline-hint">Balances appear when members and expenses are added.</div>}
      </section>
      <section className="surface-card settlement-card">
        <h2 className="settlement-title">Suggested settlements</h2>
        {settlements.length === 0 ? (
          <div className="all-settled">✓ Everyone is settled up</div>
        ) : settlements.map((settlement, index) => (
          <div key={`${settlement.fromUserId}-${settlement.toUserId}-${index}`} className="settlement-row">
            <span><strong>{settlement.fromUserName}</strong> pays <strong>{settlement.toUserName}</strong></span>
            <strong>{settlement.amount.toFixed(2)}</strong>
          </div>
        ))}
      </section>
    </div>
  );
}