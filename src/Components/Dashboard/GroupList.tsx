import type { Group } from "../../types";


interface GroupListProps {
  groups: Group[];
  onGroupSelect?: (group: Group) => void;
}

export default function GroupList({
  groups,
  onGroupSelect,
}: GroupListProps) {
  if (groups.length === 0) {
    return <div style={{ padding: '32px', color: '#616161' }}>No groups yet.</div>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
      {groups.map((group) => (
        <button
          key={group.id}
          type="button"
          onClick={() => onGroupSelect?.(group)}
          style={{
            border: '1px solid #e0e0e0',
            borderRadius: '10px',
            background: '#fff',
            padding: '20px',
            textAlign: 'left',
            cursor: 'pointer',
            color: '#242424',
          }}
        >
          <strong style={{ display: 'block', fontSize: '18px' }}>{group.name}</strong>
          <span style={{ color: '#616161', fontSize: '13px' }}>
            Open group
          </span>
        </button>
      ))}
    </div>
  );
}