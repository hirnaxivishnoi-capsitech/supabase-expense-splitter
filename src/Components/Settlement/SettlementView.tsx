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
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
      <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px', padding: '16px' }}>
        <strong>Balances</strong>
        {balances.map((balance) => (
          <div key={balance.userId} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
            <span>{balance.userName}</span>
            <strong style={{ color: balance.balance >= 0 ? '#107c41' : '#d13438' }}>
              {balance.balance >= 0 ? '+' : ''}{balance.balance.toFixed(2)}
            </strong>
          </div>
        ))}
      </div>
      <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: '8px', padding: '16px' }}>
        <strong>Settlements</strong>
        {settlements.length === 0 ? (
          <div style={{ marginTop: '10px', color: '#616161' }}>All settled</div>
        ) : settlements.map((settlement, index) => (
          <div key={`${settlement.fromUserId}-${settlement.toUserId}-${index}`} style={{ marginTop: '10px', textAlign: 'left' }}>
            {settlement.fromUserName} pays {settlement.toUserName}{' '}
            <strong>{settlement.amount.toFixed(2)}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}