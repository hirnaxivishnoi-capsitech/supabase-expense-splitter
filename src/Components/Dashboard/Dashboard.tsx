import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../Common/Header';
import { useAuth } from '../../hooks/useAuth';
import { useGroups } from '../../hooks/useGroups';
import GroupList from './GroupList';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { groups, loading, error, createGroup, restoreGroup } = useGroups();
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);
  const [showArchived, setShowArchived] = useState(false);

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    const group = await createGroup(name.trim());
    if (group) setName('');
    setCreating(false);
  };

  const displayName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'there';
  const initials = displayName.slice(0, 1).toUpperCase();
  const activeGroups = groups.filter((group) => !group.archived_at);
  const archivedGroups = groups.filter((group) => Boolean(group.archived_at));
  const visibleGroups = showArchived ? archivedGroups : activeGroups;

  return (
    <div className="app-shell">
      <Header
        title="Splitwise"
        action={
          <>
            <Link to="/profile" className="profile-shortcut" aria-label="View your profile">
              <span className="topbar-user" title={displayName}>{initials}</span>
              <span>Profile</span>
            </Link>
            <button type="button" className="secondary-action" onClick={() => void signOut()}>
              Sign out
            </button>
          </>
        }
      />
      <main className="page-content">
        <section className="welcome-banner">
          <div className="welcome-copy">
            <p className="eyebrow">Your shared expenses, simplified</p>
            <h1 className="page-title">Good to see you, {displayName}.</h1>
            <p className="page-description">Keep trips, dinners, and everyday spending fair — all in one place.</p>
          </div>
          <div className="welcome-stat">
            <strong>{activeGroups.length}</strong>
            <span>{activeGroups.length === 1 ? 'active group' : 'active groups'}</span>
          </div>
        </section>

        <section className="create-card">
          <div className="section-heading">
            <div>
              <h2>Start something together</h2>
              <p>Create a group to keep shared costs organized.</p>
            </div>
          </div>
          <form onSubmit={handleCreate} className="create-form">
            <div className="create-input-wrap">
              <label htmlFor="group-name">Group name</label>
              <input
                id="group-name"
                className="modern-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Summer in Italy"
                maxLength={60}
              />
            </div>
            <button className="primary-action" type="submit" disabled={creating || !name.trim()}>
              <span aria-hidden="true">＋</span>
              {creating ? 'Creating…' : 'Create group'}
            </button>
          </form>
        </section>

        <section>
          <div className="section-heading">
            <div>
              <h2>{showArchived ? 'Archived groups' : 'Your groups'}</h2>
              <p>{showArchived ? 'Archived groups are saved here and can be restored.' : 'Pick up where you left off.'}</p>
            </div>
            <div className="group-view-toggle" role="group" aria-label="Group status">
              <button
                type="button"
                className={!showArchived ? 'view-toggle active' : 'view-toggle'}
                onClick={() => setShowArchived(false)}
              >
                Active <span>{activeGroups.length}</span>
              </button>
              <button
                type="button"
                className={showArchived ? 'view-toggle active' : 'view-toggle'}
                onClick={() => setShowArchived(true)}
              >
                Archived <span>{archivedGroups.length}</span>
              </button>
            </div>
          </div>
          {error && <p className="message-error" role="alert">{error}</p>}
          {loading ? (
            <div className="empty-state"><p>Loading your groups…</p></div>
          ) : (
            <GroupList
              groups={visibleGroups}
              archived={showArchived}
              onGroupSelect={(group) => navigate(`/groups/${group.id}`)}
              onRestore={(group) => void restoreGroup(group.id)}
              canRestore={(group) => group.created_by === user?.id}
            />
          )}
        </section>
      </main>
    </div>
  );
}
