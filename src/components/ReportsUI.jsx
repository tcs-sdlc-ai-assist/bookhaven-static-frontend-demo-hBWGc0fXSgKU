import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Card from '../primitives/Card';
import Tabs from '../primitives/Tabs';
import DataTable from '../primitives/DataTable';
import StatusBadge from '../primitives/StatusBadge';
import ReportService from '../services/ReportService';

/**
 * ReportsUI - Feature UI for displaying static reports (Loans, Holds, Fines)
 * Uses shared primitives and services. Accessible and brand-consistent.
 */
function ReportsUI() {
  // Static generation (no async/fetch)
  const [tab, setTab] = useState(0);

  // Reports are grouped by userId/memberId
  const loanReport = ReportService.generateLoanReport();
  const holdReport = ReportService.generateHoldReport();
  const fineReport = ReportService.generateFineReport();

  // Helper to flatten grouped data for tables
  function flattenReport(report, type) {
    // report: { [userId]: [items] }
    return Object.entries(report).flatMap(([memberId, items]) =>
      items.map(item => ({ ...item, memberId }))
    );
  }

  // Columns for each report
  const loanColumns = [
    { Header: 'Loan ID', accessor: 'id', sortable: true },
    { Header: 'Member', accessor: 'memberId', sortable: true },
    { Header: 'Copy', accessor: 'copyId' },
    { Header: 'Loan Date', accessor: 'loanDate', sortable: true },
    { Header: 'Due Date', accessor: 'dueDate', sortable: true },
    { Header: 'Return Date', accessor: 'returnDate' },
    { Header: 'Status', accessor: 'status', sortable: true, Cell: row => (
      <StatusBadge status={row.status === 'overdue' ? 'error' : row.status === 'returned' ? 'success' : 'info'}>{row.status}</StatusBadge>
    ) },
  ];

  const holdColumns = [
    { Header: 'Hold ID', accessor: 'id', sortable: true },
    { Header: 'Member', accessor: 'memberId', sortable: true },
    { Header: 'Book', accessor: 'bookId' },
    { Header: 'Hold Date', accessor: 'holdDate', sortable: true },
    { Header: 'Status', accessor: 'status', sortable: true, Cell: row => (
      <StatusBadge status={row.status === 'fulfilled' ? 'success' : row.status === 'active' ? 'info' : 'neutral'}>{row.status}</StatusBadge>
    ) },
  ];

  const fineColumns = [
    { Header: 'Fine ID', accessor: 'id', sortable: true },
    { Header: 'Member', accessor: 'memberId', sortable: true },
    { Header: 'Loan', accessor: 'loanId' },
    { Header: 'Amount', accessor: 'amount', sortable: true, Cell: row => `$${row.amount.toFixed(2)}` },
    { Header: 'Reason', accessor: 'reason' },
    { Header: 'Issued', accessor: 'issuedDate', sortable: true },
    { Header: 'Status', accessor: 'status', sortable: true, Cell: row => (
      <StatusBadge status={row.status === 'unpaid' ? 'error' : row.status === 'paid' ? 'success' : 'neutral'}>{row.status}</StatusBadge>
    ) },
  ];

  const tabs = [
    {
      label: 'Loans',
      content: (
        <Card className="mt-4">
          <h2 className="text-xl font-semibold mb-4">Loan Report</h2>
          <DataTable
            columns={loanColumns}
            data={flattenReport(loanReport, 'loan')}
            emptyText="No loan records found"
            filteredEmptyText="No loans match your filter"
            initialPageSize={10}
          />
        </Card>
      ),
    },
    {
      label: 'Holds',
      content: (
        <Card className="mt-4">
          <h2 className="text-xl font-semibold mb-4">Hold Report</h2>
          <DataTable
            columns={holdColumns}
            data={flattenReport(holdReport, 'hold')}
            emptyText="No hold records found"
            filteredEmptyText="No holds match your filter"
            initialPageSize={10}
          />
        </Card>
      ),
    },
    {
      label: 'Fines',
      content: (
        <Card className="mt-4">
          <h2 className="text-xl font-semibold mb-4">Fine Report</h2>
          <DataTable
            columns={fineColumns}
            data={flattenReport(fineReport, 'fine')}
            emptyText="No fine records found"
            filteredEmptyText="No fines match your filter"
            initialPageSize={10}
          />
        </Card>
      ),
    },
  ];

  return (
    <section aria-labelledby="reports-title" className="w-full max-w-5xl mx-auto py-8 px-2 md:px-0">
      <h1 id="reports-title" className="text-2xl font-bold mb-2">Reports</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-6">View static reports for loans, holds, and fines. Data is grouped by member and shown in sortable, searchable tables.</p>
      <Tabs tabs={tabs} initialTab={tab} className="bg-white dark:bg-neutral-900 rounded-xl shadow p-2" />
    </section>
  );
}

ReportsUI.propTypes = {};

export default ReportsUI;
