import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import FineService from '../services/FineService';
import { getAllMembers } from '../repositories/MemberRepository';
import { FinePropType, FineDefault } from '../types/fine';
import Card from '../primitives/Card';
import Button from '../primitives/Button';
import Modal from '../primitives/Modal';
import FormField from '../primitives/FormField';
import DataTable from '../primitives/DataTable';
import StatusBadge from '../primitives/StatusBadge';
import LoadingSpinner from '../primitives/LoadingSpinner';
import EmptyState from '../primitives/EmptyState';
import { useToast } from './ToastProvider';
import { isNonEmptyString, isValidNumber } from '../utils/ValidationUtils';

function FinesUI() {
  const [fines, setFines] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFine, setEditingFine] = useState(null);
  const [form, setForm] = useState(FineDefault);
  const [formErrors, setFormErrors] = useState({});
  const [formLoading, setFormLoading] = useState(false);
  const { showToast } = useToast ? useToast() : { showToast: () => {} };

  useEffect(() => {
    fetchData();
    setMembers(getAllMembers());
    // eslint-disable-next-line
  }, []);

  function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const data = FineService.getAllFines();
      setFines(data);
    } catch (e) {
      setError('Failed to load fines.');
    }
    setLoading(false);
  }

  function openAddModal() {
    setEditingFine(null);
    setForm({ ...FineDefault, id: `${Date.now()}` });
    setFormErrors({});
    setModalOpen(true);
  }

  function openEditModal(fine) {
    setEditingFine(fine);
    setForm(fine);
    setFormErrors({});
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingFine(null);
    setForm(FineDefault);
    setFormErrors({});
  }

  function validate(f) {
    const errs = {};
    if (!isNonEmptyString(f.memberId)) errs.memberId = 'Member is required';
    if (!isNonEmptyString(f.loanId)) errs.loanId = 'Loan ID is required';
    if (!isValidNumber(f.amount) || f.amount <= 0) errs.amount = 'Amount must be positive';
    if (!isNonEmptyString(f.reason)) errs.reason = 'Reason is required';
    if (!isNonEmptyString(f.issuedDate)) errs.issuedDate = 'Issued date is required';
    if (!['unpaid', 'paid', 'waived'].includes(f.status)) errs.status = 'Status is required';
    return errs;
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === 'amount' ? Number(value) : value }));
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    setFormLoading(true);
    const errs = validate(form);
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      setFormLoading(false);
      return;
    }
    try {
      if (editingFine) {
        FineService.updateFine(form.id, form);
        showToast && showToast('Fine updated', { variant: 'success' });
      } else {
        FineService.addFine(form);
        showToast && showToast('Fine added', { variant: 'success' });
      }
      fetchData();
      closeModal();
    } catch (e) {
      setFormErrors({ general: 'Failed to save fine.' });
      showToast && showToast('Failed to save fine', { variant: 'error' });
    }
    setFormLoading(false);
  }

  function handleDelete(fine) {
    if (!window.confirm('Delete this fine?')) return;
    try {
      FineService.deleteFine(fine.id);
      showToast && showToast('Fine deleted', { variant: 'success' });
      fetchData();
    } catch (e) {
      showToast && showToast('Failed to delete fine', { variant: 'error' });
    }
  }

  const columns = [
    {
      Header: 'Member',
      accessor: 'memberId',
      sortable: true,
      Cell: row => {
        const member = members.find(m => m.id === row.memberId);
        return member ? member.name : row.memberId;
      },
    },
    { Header: 'Loan ID', accessor: 'loanId', sortable: true },
    { Header: 'Amount', accessor: 'amount', sortable: true, Cell: row => `$${row.amount.toFixed(2)}` },
    { Header: 'Reason', accessor: 'reason', sortable: true },
    { Header: 'Issued Date', accessor: 'issuedDate', sortable: true },
    {
      Header: 'Status',
      accessor: 'status',
      sortable: true,
      Cell: row => (
        <StatusBadge status={row.status === 'paid' ? 'success' : row.status === 'waived' ? 'info' : 'warning'}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </StatusBadge>
      ),
    },
  ];

  function renderRowActions(row) {
    return (
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => openEditModal(row)} aria-label={`Edit fine for ${row.memberId}`}>
          Edit
        </Button>
        <Button size="sm" variant="danger" onClick={() => handleDelete(row)} aria-label={`Delete fine for ${row.memberId}`}>
          Delete
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Manage Fines</h1>
        <Button variant="primary" onClick={openAddModal}>
          Add Fine
        </Button>
      </div>
      <Card>
        <DataTable
          columns={columns}
          data={fines}
          loading={loading}
          error={error}
          rowActions={renderRowActions}
          emptyText="No fines found"
          filteredEmptyText="No fines match your filter"
        />
      </Card>
      <Modal open={modalOpen} onClose={closeModal} labelledBy="fine-modal-title">
        <form onSubmit={handleFormSubmit} className="w-full max-w-lg p-4" noValidate>
          <h2 id="fine-modal-title" className="text-lg font-semibold mb-4">
            {editingFine ? 'Edit Fine' : 'Add Fine'}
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
          <FormField label="Loan ID" htmlFor="loanId" required error={formErrors.loanId}>
            <input
              name="loanId"
              type="text"
              value={form.loanId}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </FormField>
          <FormField label="Amount" htmlFor="amount" required error={formErrors.amount}>
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </FormField>
          <FormField label="Reason" htmlFor="reason" required error={formErrors.reason}>
            <input
              name="reason"
              type="text"
              value={form.reason}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </FormField>
          <FormField label="Issued Date" htmlFor="issuedDate" required error={formErrors.issuedDate}>
            <input
              name="issuedDate"
              type="date"
              value={form.issuedDate}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </FormField>
          <FormField label="Status" htmlFor="status" required error={formErrors.status}>
            <select
              name="status"
              value={form.status}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="unpaid">Unpaid</option>
              <option value="paid">Paid</option>
              <option value="waived">Waived</option>
            </select>
          </FormField>
          {formErrors.general && <div className="text-red-600 mb-2" role="alert">{formErrors.general}</div>}
          <div className="flex gap-2 mt-4">
            <Button type="submit" loading={formLoading} disabled={formLoading}>
              Save
            </Button>
            <Button type="button" variant="ghost" onClick={closeModal} disabled={formLoading}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

FinesUI.propTypes = {};

export default FinesUI;
