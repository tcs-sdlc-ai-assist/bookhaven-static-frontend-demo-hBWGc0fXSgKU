import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DataTable from '../primitives/DataTable';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import EmptyState from '../primitives/EmptyState';
import StatusBadge from '../primitives/StatusBadge';
import { MemberPropType } from '../types/member';

/**
 * MemberList component
 * Feature UI for listing members, using shared primitives and services.
 * Accessible, responsive, and brand-consistent.
 */
function MemberList({ onEdit, onDelete, onAdd, fetchMembers }) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        let data;
        if (fetchMembers) {
          data = await fetchMembers();
        } else {
          // Fallback: try localStorage or empty
          const raw = localStorage.getItem('members');
          data = raw ? JSON.parse(raw) : [];
        }
        if (mounted) setMembers(Array.isArray(data) ? data : []);
      } catch (e) {
        setError('Failed to load members');
      } finally {
        setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [fetchMembers]);

  const columns = [
    { Header: 'Name', accessor: 'name', sortable: true },
    { Header: 'Email', accessor: 'email', sortable: true },
    { Header: 'Phone', accessor: 'phone' },
    { Header: 'Membership', accessor: 'membershipType', sortable: true, Cell: row => row.membershipType ? <StatusBadge status="info">{row.membershipType}</StatusBadge> : '-' },
    { Header: 'Joined', accessor: 'joinedDate', sortable: true },
  ];

  function handleRetry() {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (fetchMembers) {
        Promise.resolve(fetchMembers()).then(d => {
          setMembers(Array.isArray(d) ? d : []);
          setLoading(false);
        }).catch(() => {
          setError('Failed to load members');
          setLoading(false);
        });
      } else {
        const raw = localStorage.getItem('members');
        data = raw ? JSON.parse(raw) : [];
        setMembers(Array.isArray(data) ? data : []);
        setLoading(false);
      }
    } catch {
      setError('Failed to load members');
      setLoading(false);
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Members</h2>
        {onAdd && <Button onClick={onAdd}>Add Member</Button>}
      </div>
      <DataTable
        columns={columns}
        data={members}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        rowActions={row => (
          <div className="flex gap-2">
            {onEdit && <Button size="sm" variant="secondary" onClick={() => onEdit(row)}>Edit</Button>}
            {onDelete && <Button size="sm" variant="danger" onClick={() => onDelete(row)}>Delete</Button>}
          </div>
        )}
        emptyText="No members found"
        filteredEmptyText="No members match your filter"
      />
    </Card>
  );
}

MemberList.propTypes = {
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onAdd: PropTypes.func,
  fetchMembers: PropTypes.func, // Optional async fetch override
};

export default MemberList;
