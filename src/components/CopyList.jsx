import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DataTable from '../primitives/DataTable';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import CatalogSearchService from '../services/CatalogSearchService';
import { CopyPropType } from '../types/copy';
import StatusBadge from '../primitives/StatusBadge';

/**
 * CopyList - Feature UI component for listing copies of a book
 * Accessible, responsive, and uses design system primitives
 *
 * @param {Object} props
 * @param {function} [props.onEdit] - Called with copy row on edit
 * @param {function} [props.onDelete] - Called with copy row on delete
 * @param {function} [props.onAdd] - Called when Add Copy is clicked
 */
function CopyList({ onEdit, onDelete, onAdd }) {
  const [copies, setCopies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setCopies(CatalogSearchService.getAllCopies());
      setLoading(false);
    } catch (e) {
      setError('Failed to load copies');
      setLoading(false);
    }
  }, []);

  const columns = [
    { Header: 'Copy ID', accessor: 'id', sortable: true },
    { Header: 'Book ID', accessor: 'bookId', sortable: true },
    { Header: 'Location', accessor: 'location' },
    {
      Header: 'Status',
      accessor: 'status',
      sortable: true,
      Cell: row => (
        <StatusBadge
          status={
            row.status === 'available'
              ? 'success'
              : row.status === 'on_loan'
              ? 'warning'
              : row.status === 'reserved'
              ? 'info'
              : 'error'
          }
        >
          {row.status}
        </StatusBadge>
      ),
    },
    { Header: 'Barcode', accessor: 'barcode' },
  ];

  function handleRetry() {
    setLoading(true);
    setError(null);
    try {
      setCopies(CatalogSearchService.getAllCopies());
      setLoading(false);
    } catch (e) {
      setError('Failed to load copies');
      setLoading(false);
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Copies</h2>
        {onAdd && (
          <Button onClick={onAdd} aria-label="Add Copy">
            Add Copy
          </Button>
        )}
      </div>
      <DataTable
        columns={columns}
        data={copies}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        rowActions={row => (
          <div className="flex gap-2">
            {onEdit && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onEdit(row)}
                aria-label={`Edit copy ${row.id}`}
              >
                Edit
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="danger"
                onClick={() => onDelete(row)}
                aria-label={`Delete copy ${row.id}`}
              >
                Delete
              </Button>
            )}
          </div>
        )}
        emptyText="No copies found"
        filteredEmptyText="No copies match your filter"
      />
    </Card>
  );
}

CopyList.propTypes = {
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onAdd: PropTypes.func,
};

export default CopyList;
