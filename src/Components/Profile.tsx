import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Header from './Common/Header';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../supabase-client';

export default function Profile() {
  const { user, signOut } = useAuth();
  const [name, setName] = useState(user?.user_metadata?.name ?? '');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageIsError, setMessageIsError] = useState(false);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    let active = true;
    const loadProfile = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('name')
        .eq('id', user.id)
        .maybeSingle();

      if (!active) return;
      if (error) {
        setMessage(`Could not load your profile: ${error.message}`);
        setMessageIsError(true);
      } else if (data?.name) {
        setName(data.name);
      }
      setLoading(false);
    };

    void loadProfile();
    return () => {
      active = false;
    };
  }, [user]);

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    const normalizedName = name.trim();
    if (!normalizedName) {
      setMessage('Enter a display name.');
      setMessageIsError(true);
      return;
    }

    setSaving(true);
    setMessage('');
    const { error: authError } = await supabase.auth.updateUser({
      data: { name: normalizedName },
    });

    if (authError) {
      setMessage(`Could not update your account: ${authError.message}`);
      setMessageIsError(true);
      setSaving(false);
      return;
    }

    const { error: profileError } = await supabase
      .from('users')
      .upsert(
        {
          id: user.id,
          email: user.email ?? null,
          phone: user.phone ?? null,
          name: normalizedName,
        },
        { onConflict: 'id' },
      );

    if (profileError) {
      setMessage(`Your account name changed, but the group profile could not be updated: ${profileError.message}`);
      setMessageIsError(true);
    } else {
      setMessage('Your profile has been updated.');
      setMessageIsError(false);
    }
    setSaving(false);
  };

  const displayName = name || user?.email?.split('@')[0] || user?.phone || 'Your profile';

  return (
    <div className="app-shell">
      <Header
        title="Ekvaro"
        action={
          <>
            <Link to="/dashboard" className="secondary-action">All groups</Link>
            <button type="button" className="secondary-action" onClick={() => void signOut()}>
              Sign out
            </button>
          </>
        }
      />
      <main className="page-content profile-page">
        <Link to="/dashboard" className="back-link">← Back to your groups</Link>
        <section className="profile-hero">
          <div className="profile-avatar" aria-hidden="true">
            {displayName.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <p className="eyebrow">YOUR ACCOUNT</p>
            <h1 className="page-title">Profile settings</h1>
            <p className="page-description">Manage how you appear to people in your groups.</p>
          </div>
        </section>

        <section className="surface-card profile-card">
          <div className="card-heading">
            <div>
              <h2>Personal details</h2>
              <span>Your email is used to sign in and cannot be changed here.</span>
            </div>
          </div>
          {loading ? (
            <div className="empty-list">Loading your profile…</div>
          ) : (
            <form className="profile-form" onSubmit={saveProfile}>
              <div className="profile-field">
                <label className="form-label" htmlFor="profile-name">Display name</label>
                <input
                  id="profile-name"
                  className="modern-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  required
                />
              </div>
              {user?.email && (
                <div className="profile-field">
                  <label className="form-label" htmlFor="profile-email">Email address</label>
                  <input
                    id="profile-email"
                    className="modern-input profile-readonly"
                    value={user.email}
                    readOnly
                  />
                </div>
              )}
              {user?.phone && (
                <div className="profile-field">
                  <label className="form-label" htmlFor="profile-phone">Phone number</label>
                  <input
                    id="profile-phone"
                    className="modern-input profile-readonly"
                    value={user.phone}
                    readOnly
                  />
                </div>
              )}
              {message && (
                <p className={messageIsError ? 'message-error' : 'member-success'} role="status">
                  {message}
                </p>
              )}
              <div className="profile-actions">
                <button className="primary-action" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
