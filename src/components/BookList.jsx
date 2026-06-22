import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DataTable from '../primitives/DataTable';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import EmptyState from '../primitives/EmptyState';
import CatalogSearchService from '../services/CatalogSearchService';
import { BookPropType } from '../types/book';

function BookList({ onEdit, onDelete, onAdd }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setBooks(CatalogSearchService.getAllBooks());
      setLoading(false);
    } catch (e) {
      setError('Failed to load books');
      setLoading(false);
    }
  }, []);

  const columns = [
    { Header: 'Title', accessor: 'title', sortable: true },
    { Header: 'Author', accessor: 'author', sortable: true },
    { Header: 'ISBN', accessor: 'isbn', sortable: true },
    { Header: 'Publisher', accessor: 'publisher' },
    { Header: 'Year', accessor: 'publishedYear', sortable: true },
  ];

  function handleRetry() {
    setLoading(true);
    setError(null);
    try {
      setBooks(CatalogSearchService.getAllBooks());
      setLoading(false);
    } catch (e) {
      setError('Failed to load books');
      setLoading(false);
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Books</h2>
        {onAdd && <Button onClick={onAdd}>Add Book</Button>}
      </div>
      <DataTable
        columns={columns}
        data={books}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        rowActions={row => (
          <div className="flex gap-2">
            {onEdit && <Button size="sm" variant="secondary" onClick={() => onEdit(row)}>Edit</Button>}
            {onDelete && <Button size="sm" variant="danger" onClick={() => onDelete(row)}>Delete</Button>}
          </div>
        )}
        emptyText="No books found"
        filteredEmptyText="No books match your filter"
      />
    </Card>
  );
}

BookList.propTypes = {
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onAdd: PropTypes.func,
};

export default BookList;
