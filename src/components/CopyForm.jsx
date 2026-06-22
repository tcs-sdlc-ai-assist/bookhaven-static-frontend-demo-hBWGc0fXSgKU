import React, { useState } from 'react';
import PropTypes from 'prop-types';
import FormField from '../primitives/FormField';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import { CopyPropType, CopyDefault } from '../types/copy';
import { isNonEmptyString } from '../utils/ValidationUtils';

function CopyForm({ initialData = CopyDefault, onSubmit, onCancel, loading, error }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});

  function validate(f) {
    const errs = {};
    if (!isNonEmptyString(f.bookId)) errs.bookId = 'Book ID is required';
    if (!isNonEmptyString(f.location)) errs.location = 'Location is required';
    if (!isNonEmptyString(f.status)) errs.status = 'Status is required';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0 && onSubmit) {
      onSubmit(form);
    }
  }

  return (
    <Card className="max-w-xl mx-auto">
      <form onSubmit={handleSubmit} noValidate>
        <h2 className="text-lg font-semibold mb-4">Copy Details</h2>
        <FormField label="Book ID" htmlFor="bookId" required error={errors.bookId}>
          <input
            id="bookId"
            name="bookId"
            type="text"
            value={form.bookId}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="Location" htmlFor="location" required error={errors.location}>
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="Status" htmlFor="status" required error={errors.status}>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="available">Available</option>
            <option value="on_loan">On Loan</option>
            <option value="reserved">Reserved</option>
            <option value="lost">Lost</option>
          </select>
        </FormField>
        <FormField label="Barcode" htmlFor="barcode">
          <input
            id="barcode"
            name="barcode"
            type="text"
            value={form.barcode}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </FormField>
        {error && <div className="text-red-600 mb-2" role="alert">{error}</div>}
        <div className="flex gap-2 mt-4">
          <Button type="submit" loading={loading} disabled={loading}>
            Save
          </Button>
          {onCancel && (
            <Button type="button" variant="ghost" onClick={onCancel} disabled={loading}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

CopyForm.propTypes = {
  initialData: CopyPropType,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  error: PropTypes.node,
};

export default CopyForm;
