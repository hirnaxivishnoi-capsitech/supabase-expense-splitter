import type { Group } from "../../types";


interface GroupListProps {
  groups: Group[];
  onGroupSelect?: (group: Group) => void;
  onRestore?: (group: Group) => void;
  canRestore?: (group: Group) => boolean;
  archived?: boolean;
  emptyMessage?: string;
}

export default function GroupList({
  groups,
  onGroupSelect,
  onRestore,
  canRestore,
  archived = false,
  emptyMessage,
}: GroupListProps) {
  if (groups.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">＋</div>
        <strong>{archived ? 'No archived groups' : 'No groups yet'}</strong>
        <p>{emptyMessage ?? (archived
          ? 'Groups you archive will be kept here.'
          : 'Create your first group above to start splitting expenses.')}</p>
      </div>
    );
  }

  return (
    <div className="group-grid">
      {groups.map((group) => (
        <div key={group.id} className="group-card">
          <button
            type="button"
            onClick={() => onGroupSelect?.(group)}
            className="group-card-open"
          >
            <span className="group-card-top">
              <span className="group-icon" aria-hidden="true">{group.name.trim().slice(0, 1).toUpperCase()}</span>
              <span className="group-arrow" aria-hidden="true">↗</span>
            </span>
            <strong>{group.name}</strong>
            <span>{archived ? 'View archived group' : 'View expenses and balances'}</span>
          </button>
          {archived && onRestore && canRestore?.(group) && (
            <button type="button" className="restore-card-action" onClick={() => onRestore(group)}>
              Restore group
            </button>
          )}
        </div>
      ))}
    </div>
  );
}