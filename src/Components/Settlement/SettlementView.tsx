import { useState } from 'react';
import type { Balance, RecordedSettlement, Settlement, User } from "../../types";
import { formatINR } from '../../services/currency';

interface SettlementViewProps {
  balances: Balance[];
  settlements: Settlement[];
  recordedSettlements?: RecordedSettlement[];
  members?: User[];
  currentUserId?: string;
  readOnly?: boolean;
  onSettle?: (settlement: Settlement) => Promise<boolean>;
  onUndoSettlement?: (settlementId: string) => Promise<boolean>;
}

function getMemberLabel(members: User[], userId: string): string {
  const member = members.find((item) => item.id === userId);
  return member?.name || member?.email || member?.phone || 'Member';
}

export default function SettlementView({
  balances,
  settlements,
  recordedSettlements = [],
  members = [],
  currentUserId,
  readOnly = false,
  onSettle,
  onUndoSettlement,
}: SettlementViewProps) {
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const handleSettle = async (settlement: Settlement, key: string) => {
    if (!onSettle) return;
    setBusyKey(key);
    await onSettle(settlement);
    setBusyKey(null);
  };

  const handleUndo = async (settlementId: string) => {
    if (!onUndoSettlement) return;
    setBusyKey(settlementId);
    await onUndoSettlement(settlementId);
    setBusyKey(null);
  };

  return (
    <div className="settlement-stack">
      <div className="settlement-grid">
        <section className="surface-card settlement-card">
          <h2 className="settlement-title">Group balances</h2>
          {balances.map((balance) => (
            <div key={balance.userId} className="balance-row">
              <span>{balance.userName}</span>
              <strong className={balance.balance >= 0 ? 'balance-positive' : 'balance-negative'}>
                {balance.balance >= 0 ? '+' : ''}{formatINR(balance.balance)}
              </strong>
            </div>
          ))}
          {balances.length === 0 && (
            <div className="inline-hint">Balances appear when members and expenses are added.</div>
          )}
        </section>

        <section className="surface-card settlement-card">
          <h2 className="settlement-title">Suggested settlements</h2>
          {settlements.length === 0 ? (
            <div className="all-settled">✓ Everyone is settled up</div>
          ) : settlements.map((settlement, index) => {
            const key = `${settlement.fromUserId}-${settlement.toUserId}-${index}`;
            const isBusy = busyKey === key;
            return (
              <div key={key} className="settlement-row">
                <div className="settlement-row-copy">
                  <span><strong>{settlement.fromUserName}</strong> pays <strong>{settlement.toUserName}</strong></span>
                  <strong className="tabular-num">{formatINR(settlement.amount)}</strong>
                </div>
                {!readOnly && onSettle && (
                  <button
                    type="button"
                    className="settle-action"
                    disabled={isBusy}
                    onClick={() => void handleSettle(settlement, key)}
                  >
                    {isBusy ? 'Saving…' : 'Mark settled'}
                  </button>
                )}
              </div>
            );
          })}
        </section>
      </div>

      {recordedSettlements.length > 0 && (
        <section className="surface-card settlement-card">
          <div className="settlement-history-head">
            <h2 className="settlement-title">Settlement history</h2>
            <span>{recordedSettlements.length} {recordedSettlements.length === 1 ? 'payment' : 'payments'}</span>
          </div>
          <div className="settlement-history-list">
            {recordedSettlements.map((item) => {
              const canUndo = !readOnly && onUndoSettlement && currentUserId === item.created_by;
              const isBusy = busyKey === item.id;
              return (
                <div key={item.id} className="settlement-history-row">
                  <div>
                    <span>
                      <strong>{getMemberLabel(members, item.from_user_id)}</strong>
                      {' '}paid{' '}
                      <strong>{getMemberLabel(members, item.to_user_id)}</strong>
                    </span>
                    <small>
                      {new Date(item.settled_at).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                      {item.note ? ` · ${item.note}` : ''}
                    </small>
                  </div>
                  <div className="settlement-history-right">
                    <strong className="balance-positive tabular-num">{formatINR(Number(item.amount))}</strong>
                    {canUndo && (
                      <button
                        type="button"
                        className="undo-action"
                        disabled={isBusy}
                        onClick={() => void handleUndo(item.id)}
                      >
                        {isBusy ? 'Removing…' : 'Undo'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
