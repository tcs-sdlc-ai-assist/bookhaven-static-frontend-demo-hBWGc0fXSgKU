import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import DataTable from '../primitives/DataTable';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import Modal from '../primitives/Modal';
import FormField from '../primitives/FormField';
import EmptyState from '../primitives/EmptyState';
import LoadingSpinner from '../primitives/LoadingSpinner';
import Alert from '../primitives/Alert';
import HoldService from '../services/HoldService';
import { HoldPropType, HoldDefault } from '../types/hold';
import { getAllBooks, getBookById } from '../repositories/BookRepository';
import { getAllMembers, getMemberById } from '../repositories/MemberRepository';
import { isNonEmptyString } from '../utils/ValidationUtils';

/**
 * HoldsUI - Feature UI for managing holds/reservations
 * Accessible, responsive, brand-consistent, uses shared primitives
 */
function HoldsUI() {
  const [holds, setHolds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editHold, setEditHold] = useState(null);
  const [form, setForm] = useState(HoldDefault);
  const [formErrors, setFormErrors] = useState({});
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);

  // Load holds, books, members
  useEffect(() => {
    try {
      setHolds(HoldService.getAllHolds());
      setBooks(getAllBooks());
      setMembers(getAllMembers());
      setLoading(false);
    } catch (e) {
      setError('Failed to load holds');
      setLoading(false);
    }
  }, []);

  function handleRetry() {
    setLoading(true);
    setError(null);
    try {
      setHolds(HoldService.getAllHolds());
      setBooks(getAllBooks());
      setMembers(getAllMembers());
      setLoading(false);
    } catch (e) {
      setError('Failed to load holds');
      setLoading(false);
    }
  }

  function openAddModal() {
    setEditHold(null);
    setForm({ ...HoldDefault, holdDate: new Date().toISOString().slice(0, 10) });
    setFormErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function openEditModal(hold) {
    setEditHold(hold);
    setForm(hold);
    setFormErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditHold(null);
    setForm(HoldDefault);
    setFormErrors({});
    setFormError(null);
    setFormLoading(false);
  }

  function validate(f) {
    const errs = {};
    if (!isNonEmptyString(f.memberId)) errs.memberId = 'Member is required';
    if (!isNonEmptyString(f.bookId)) errs.bookId = 'Book is required';
    if (!isNonEmptyString(f.holdDate)) errs.holdDate = 'Hold date is required';
    if (!isNonEmptyString(f.status)) errs.status = 'Status is required';
    return errs;
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);
    setSuccessMsg(null);
    const errs = validate(form);
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      setFormLoading(false);
      return;
    }
    try {
      let result;
      if (editHold) {
        result = HoldService.updateHold(editHold.id, form);
      } else {
        // Assign a new id
        const newId = 'h_' + Date.now();
        result = HoldService.addHold({ ...form, id: newId });
      }
      setHolds(HoldService.getAllHolds());
      setSuccessMsg('Hold saved successfully');
      setFormLoading(false);
      setTimeout(() => {
        closeModal();
        setSuccessMsg(null);
      }, 800);
    } catch (e) {
      setFormError('Failed to save hold');
      setFormLoading(false);
    }
  }

  function handleDelete(hold) {
    if (!window.confirm('Are you sure you want to delete this hold?')) return;
    try {
      HoldService.deleteHold(hold.id);
      setHolds(HoldService.getAllHolds());
    } catch (e) {
      setError('Failed to delete hold');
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
      }
    },
    {
      Header: 'Book',
      accessor: 'bookId',
      sortable: true,
      Cell: row => {
        const book = books.find(b => b.id === row.bookId);
        return book ? book.title : row.bookId;
      }
    },
    { Header: 'Date', accessor: 'holdDate', sortable: true },
    { Header: 'Status', accessor: 'status', sortable: true, Cell: row => {
      const statusMap = {
        active: 'bg-primary-100 text-primary-800',
        fulfilled: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
        expired: 'bg-gray-200 text-gray-700',
      };
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusMap[row.status] || ''}`}>{row.status}</span>
      );
    }},
  ];

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Holds / Reservations</h2>
        <Button onClick={openAddModal}>Add Hold</Button>
      </div>
      <DataTable
        columns={columns}
        data={holds}
        loading={loading}
        error={error}
        onRetry={handleRetry}
        rowActions={row => (
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => openEditModal(row)}>Edit</Button>
            <Button size="sm" variant="danger" onClick={() => handleDelete(row)}>Delete</Button>
          </div>
        )}
        emptyText="No holds found"
        filteredEmptyText="No holds match your filter"
      />
      <Modal open={modalOpen} onClose={closeModal} labelledBy="hold-modal-title">
        <form onSubmit={handleFormSubmit} className="w-full max-w-md p-4" noValidate>
          <h3 id="hold-modal-title" className="text-lg font-semibold mb-4">
            {editHold ? 'Edit Hold' : 'Add Hold'}
          </h3>
          <FormField label="Member" htmlFor="memberId" required error={formErrors.memberId}>
            <select
              name="memberId"
              value={form.memberId}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select member...</option>
              {members.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Book" htmlFor="bookId" required error={formErrors.bookId}>
            <select
              name="bookId"
              value={form.bookId}
              onChange={handleFormChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select book...</option>
              {books.map(b => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Hold Date" htmlFor="holdDate" required error={formErrors.holdDate}>
            <input
              type="date"
              name="holdDate"
              value={form.holdDate}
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
              <option value="">Select status...</option>
              <option value="active">Active</option>
              <option value="fulfilled">Fulfilled</option>
              <option value="cancelled">Cancelled</option>
              <option value="expired">Expired</option>
            </select>
          </FormField>
          {formError && <Alert variant="error" className="mb-2">{formError}</Alert>}
          {successMsg && <Alert variant="success" className="mb-2">{successMsg}</Alert>}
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
    </Card>
  );
}

HoldsUI.propTypes = {};

export default HoldsUI;
