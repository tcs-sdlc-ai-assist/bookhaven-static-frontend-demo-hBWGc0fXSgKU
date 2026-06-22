import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import Button from './Button';
import LoadingSpinner from './LoadingSpinner';
import EmptyState from './EmptyState';
import Icon from './Icon';

function sortData(data, sortBy, sortDir) {
  if (!sortBy) return data;
  return [...data].sort((a, b) => {
    if (a[sortBy] < b[sortBy]) return sortDir === 'asc' ? -1 : 1;
    if (a[sortBy] > b[sortBy]) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });
}

function DataTable({
  columns,
  data,
  loading,
  error,
  onRetry,
  emptyText = 'No data',
  filteredEmptyText = 'No results match your filter',
  pageSizeOptions = [5, 10, 25],
  initialPageSize = 10,
  rowActions,
  searchPlaceholder = 'Search...',
}) {
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const filtered = useMemo(() => {
    if (!search) return data;
    return data.filter(row =>
      columns.some(col =>
        String(row[col.accessor] ?? '').toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, data, columns]);

  const sorted = useMemo(() => sortData(filtered, sortBy, sortDir), [filtered, sortBy, sortDir]);
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);

  const total = sorted.length;
  const pageCount = Math.ceil(total / pageSize);

  function handleSort(col) {
    if (!col.sortable) return;
    if (sortBy === col.accessor) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col.accessor);
      setSortDir('asc');
    }
  }

  function handleSearch(e) {
    setSearch(e.target.value);
    setPage(1);
  }

  function handlePageChange(newPage) {
    setPage(newPage);
  }

  function handlePageSizeChange(e) {
    setPageSize(Number(e.target.value));
    setPage(1);
  }

  // Empty states
  if (loading) {
    return <div className="p-8"><LoadingSpinner label="Loading..." /></div>;
  }
  if (error) {
    return (
      <EmptyState
        icon="error"
        title="Error"
        description={typeof error === 'string' ? error : 'Something went wrong.'}
        action={onRetry && <Button onClick={onRetry}>Retry</Button>}
      />
    );
  }
  if (!data.length) {
    return <EmptyState icon="inbox" title={emptyText} />;
  }
  if (!filtered.length) {
    return <EmptyState icon="search" title={filteredEmptyText} />;
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder={searchPlaceholder}
          className="border border-gray-300 dark:border-gray-700 rounded px-3 py-1 text-sm focus:ring-primary-500 focus:outline-none"
          aria-label="Search table"
        />
        <div className="flex items-center gap-2">
          <span className="text-xs">Rows per page:</span>
          <select
            value={pageSize}
            onChange={handlePageSizeChange}
            className="border border-gray-300 dark:border-gray-700 rounded px-2 py-1 text-sm focus:ring-primary-500 focus:outline-none"
            aria-label="Rows per page"
          >
            {pageSizeOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.accessor}
                scope="col"
                className={clsx('px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider select-none', col.sortable && 'cursor-pointer')}
                aria-sort={sortBy === col.accessor ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                onClick={() => handleSort(col)}
              >
                <span className="flex items-center gap-1">
                  {col.Header}
                  {col.sortable && sortBy === col.accessor && (
                    <Icon name={sortDir === 'asc' ? 'arrow-up' : 'arrow-down'} className="w-4 h-4 text-primary-500" />
                  )}
                </span>
              </th>
            ))}
            {rowActions && <th scope="col" className="px-4 py-2 text-xs font-semibold">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {paged.map((row, i) => (
            <tr key={row.id || i} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              {columns.map(col => (
                <td key={col.accessor} className="px-4 py-2 text-sm whitespace-nowrap">
                  {col.Cell ? col.Cell(row) : row[col.accessor]}
                </td>
              ))}
              {rowActions && (
                <td className="px-4 py-2">
                  {rowActions(row)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
        <div className="text-xs">
          Showing {Math.min((page - 1) * pageSize + 1, total)}-
          {Math.min(page * pageSize, total)} of {total}
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handlePageChange(1)}
            disabled={page === 1}
            aria-label="First page"
          >
            <Icon name="chevrons-left" className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <Icon name="chevron-left" className="w-4 h-4" />
          </Button>
          <span className="text-xs px-1">Page {page} of {pageCount}</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handlePageChange(page + 1)}
            disabled={page === pageCount}
            aria-label="Next page"
          >
            <Icon name="chevron-right" className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handlePageChange(pageCount)}
            disabled={page === pageCount}
            aria-label="Last page"
          >
            <Icon name="chevrons-right" className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

DataTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      Header: PropTypes.node.isRequired,
      accessor: PropTypes.string.isRequired,
      sortable: PropTypes.bool,
      Cell: PropTypes.func,
    })
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  loading: PropTypes.bool,
  error: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  onRetry: PropTypes.func,
  emptyText: PropTypes.string,
  filteredEmptyText: PropTypes.string,
  pageSizeOptions: PropTypes.arrayOf(PropTypes.number),
  initialPageSize: PropTypes.number,
  rowActions: PropTypes.func,
  searchPlaceholder: PropTypes.string,
};

export default DataTable;
