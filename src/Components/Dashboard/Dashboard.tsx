import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Field, Input, Text } from '@fluentui/react-components';

import Header from '../Common/Header';
import { useAuth } from '../../hooks/useAuth';
import { useGroups } from '../../hooks/useGroups';
import GroupList from './GroupList';

export default function Dashboard() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { groups, loading, error, createGroup } = useGroups();
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    await createGroup(name.trim());
    setName('');
    setCreating(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f8fa', color: '#242424' }}>
      <Header title="Expense Splitter" />
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '32px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <Text as="h1" size={700} weight="semibold">Your groups</Text>
          <Button appearance="subtle" onClick={() => void signOut()}>Sign out</Button>
        </div>

        <Card style={{ marginBottom: '24px', padding: '20px' }}>
          <form onSubmit={handleCreate} style={{ display: 'flex', alignItems: 'end', gap: '12px' }}>
            <Field label="Create a group" style={{ flex: 1 }}>
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Weekend trip"
              />
            </Field>
            <Button appearance="primary" type="submit" disabled={creating || !name.trim()}>
              {creating ? 'Creating...' : 'Create group'}
            </Button>
          </form>
        </Card>

        {error && <Text style={{ color: '#d13438' }}>{error}</Text>}
        {loading ? (
          <Text>Loading groups...</Text>
        ) : (
          <GroupList
            groups={groups}
            onGroupSelect={(group) => navigate(`/groups/${group.id}`)}
          />
        )}
      </main>
    </div>
  );
}
