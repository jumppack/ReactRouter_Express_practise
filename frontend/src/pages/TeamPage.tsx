import React, { useCallback } from 'react';
import { useFetch } from '../hooks/useFetch';
import { Table, ColumnDef } from '../components/common/Table';
import { Button } from '../components/common/Button';
import styles from './TeamPage.module.css';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
}

/**
 * Demonstrates: Generic Component Usage (<Table>), useCallback for stable references
 */
export default function TeamPage() {
  const { data: team, isLoading } = useFetch<TeamMember[]>('http://localhost:5001/api/team');

  // 💡 INTERVIEW: useCallback ensures this function reference stays the same across renders.
  // Since we pass `columns` to the React.memo wrapped `<Table>`, a new function reference
  // would break memoization and cause the Table to re-render unnecessarily.
  const handleEdit = useCallback((id: string) => {
    console.log('Edit member', id);
  }, []);

  const columns: ColumnDef<TeamMember>[] = React.useMemo(() => [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role', 
      render: (item: any) => (
        <span className={`${styles.roleBadge} ${item.role === 'admin' ? styles.admin : styles.user}`}>
          {item.role}
        </span>
      )
    },
    { key: 'actions', header: 'Actions',
      render: (item: any) => (
        <Button variant="ghost" size="sm" onClick={() => handleEdit(item.id)}>
          Edit
        </Button>
      )
    }
  ], [handleEdit]);

  if (isLoading) return <div>Loading team...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Team Directory</h1>
        <Button>Add Member</Button>
      </div>

      <div className={styles.tableWrapper}>
        <Table<TeamMember>
          data={team || []}
          columns={columns}
          keyExtractor={(item: any) => item.id}
        />
      </div>
    </div>
  );
}
