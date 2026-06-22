import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DataTable from '../primitives/DataTable';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import Modal from '../primitives/Modal';
import FormField from '../primitives/FormField';
import StatusBadge from '../primitives/StatusBadge';
import LoadingSpinner from '../primitives/LoadingSpinner';
import EmptyState from '../primitives/EmptyState';
import ConfirmDialog from '../primitives/ConfirmDialog';
import Alert from '../primitives/Alert';
import LoanService from '../services/LoanService';
import CatalogSearchService from '../services/CatalogSearchService';
import { getAllMembers } from '../repositories/MemberRepository';
import { getAllCopies } from '../repositories/CopyRepository';
import { LoanPropType } from '../types/loan';
import { MemberPropType } from '../types/member';
import { CopyPropType } from '../types/copy';

/**
 * LendingUI - Feature UI for managing lending (checkout/return)
 * Accessible, responsive, and brand-consistent using shared primitives.
 */
function LendingUI() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('checkout'); // 'checkout' or 'return'
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [form, setForm] = useState({ memberId: '', copyId: '', dueDate: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loanToReturn, setLoanToReturn] = useState(null);
  const [members, setMembers] = useState([]);
  const [copies, setCopies] = useState([]);
  const [successMsg, setSuccessMsg] = useState('');

  // Load all loans, members, and copies
  useEffect(() => {
    setLoading(true);
    setError(null);
    try {
      setLoans(LoanService.getAllLoans());
      setMembers(getAllMembers());
      setCopies(getAllCopies());
      setLoading(false);
    } catch (e) {
      setError('Failed to load lending data');
      setLoading(false);
    }
  }, []);

  function getMemberName(memberId) {
    const m = members.find(m => m.id === memberId);
    return m ? m.name : memberId;
  }
  function getCopyLabel(copyId) {
    const c = copies.find(c => c.id === copyId);
    return c ? `${c.id} (${c.status})` : copyId;
  }

  function handleRetry() {
    setLoading(true);
    setError(null);
    try {
      setLoans(LoanService.getAllLoans());
      setMembers(getAllMembers());
      setCopies(getAllCopies());
      setLoading(false);
    } catch (e) {
      setError('Failed to load lending data');
      setLoading(false);
    }
  }

  function openCheckoutModal() {
    setModalMode('checkout');
    setForm({ memberId: '', copyId: '', dueDate: '' });
    setFormErrors({});
    setShowModal(true);
  }

  function openReturnModal(loan) {
    setLoanToReturn(loan);
    setShowConfirm(true);
  }

  function validateForm() {
    const errors = {};
    if (!form.memberId) errors.memberId = 'Member is required';
    if (!form.copyId) errors.copyId = 'Copy is required';
    if (!form.dueDate) errors.dueDate = 'Due date is required';
    return errors;
  }

  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFormErrors({ ...formErrors, [e.target.name]: undefined });
  }

  function handleCheckout(e) {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }
    setSubmitting(true);
    try {
      const newLoan = {
        id: `${Date.now()}`,
        copyId: form.copyId,
        memberId: form.memberId,
        loanDate: new Date().toISOString().slice(0, 10),
        dueDate: form.dueDate,
        status: 'active',
      };
      LoanService.addLoan(newLoan);
      setLoans(LoanService.getAllLoans());
      setShowModal(false);
      setSuccessMsg('Book checked out successfully.');
    } catch (e) {
      setError('Failed to checkout book');
    } finally {
      setSubmitting(false);
    }
  }

  function handleReturnConfirm() {
    setSubmitting(true);
    try {
      LoanService.updateLoan(loanToReturn.id, {
        status: 'returned',
        returnDate: new Date().toISOString().slice(0, 10),
      });
      setLoans(LoanService.getAllLoans());
      setShowConfirm(false);
      setSuccessMsg('Book returned successfully.');
    } catch (e) {
      setError('Failed to return book');
    } finally {
      setSubmitting(false);
    }
  }

  const columns = [
    { Header: 'Copy', accessor: 'copyId', sortable: true, Cell: row => getCopyLabel(row.copyId) },
    { Header: 'Member', accessor: 'memberId', sortable: true, Cell: row => getMemberName(row.memberId) },
    { Header: 'Loan Date', accessor: 'loanDate', sortable: true },
    { Header: 'Due Date', accessor: 'dueDate', sortable: true },
    { Header: 'Return Date', accessor: 'returnDate', sortable: true },
    {
      Header: 'Status',
      accessor: 'status',
      sortable: true,
      Cell: row => (
        <StatusBadge status={row.status === 'active' ? 'info' : row.status === 'returned' ? 'success' : 'warning'}>
          {row.status}
        </StatusBadge>
      ),
    },
  ];

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Lending Management</h2>
        <Button onClick={openCheckoutModal} variant="primary">Checkout Book</Button>
      </div>
      {successMsg && (
        <Alert variant="success" title="Success" className="mb-4">{successMsg}</Alert>
      )}
      <DataTable
        columns={columns}
        data={loans}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        rowActions={row =>
          row.status === 'active' ? (
            <Button size="sm" variant="secondary" onClick={() => openReturnModal(row)}>
              Return
            </Button>
          ) : null
        }
        emptyText="No lending records"
        filteredEmptyText="No lending records match your filter"
        searchPlaceholder="Search by member, copy, or date..."
      />
      <Modal open={showModal} onClose={() => setShowModal(false)} labelledBy="lending-modal-title">
        <form onSubmit={handleCheckout} className="space-y-4">
          <h2 id="lending-modal-title" className="text-lg font-semibold mb-2">
            Checkout Book
          </h2>
          <FormField label="Member" htmlFor="memberId" required error={formErrors.memberId}>
            <select
              name="memberId"
              value={form.memberId}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select member</option>
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Copy" htmlFor="copyId" required error={formErrors.copyId}>
            <select
              name="copyId"
              value={form.copyId}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select copy</option>
              {copies.filter(c => c.status === 'available').map(c => (
                <option key={c.id} value={c.id}>{getCopyLabel(c.id)}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Due Date" htmlFor="dueDate" required error={formErrors.dueDate}>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </FormField>
          <div className="flex justify-end gap-2 mt-6">
            <Button variant="ghost" type="button" onClick={() => setShowModal(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" loading={submitting} disabled={submitting}>
              Checkout
            </Button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleReturnConfirm}
        title="Return Book"
        description={loanToReturn ? `Return copy ${getCopyLabel(loanToReturn.copyId)} for member ${getMemberName(loanToReturn.memberId)}?` : ''}
        confirmText="Return"
        cancelText="Cancel"
        loading={submitting}
        labelledById="return-dialog-title"
      />
    </Card>
  );
}

LendingUI.propTypes = {};

export default LendingUI;
