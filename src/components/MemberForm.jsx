import React, { useState } from 'react';
import PropTypes from 'prop-types';
import FormField from '../primitives/FormField';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import { MemberPropType, MemberDefault } from '../types/member';
import { isNonEmptyString, isValidEmail } from '../utils/ValidationUtils';

/**
 * MemberForm component
 * Feature UI for adding/editing members, using shared primitives and services.
 * Accessible, responsive, and brand-consistent.
 */
function MemberForm({ initialData = MemberDefault, onSubmit, onCancel, loading, error }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate(f) {
    const errs = {};
    if (!isNonEmptyString(f.name)) errs.name = 'Name is required';
    if (!isNonEmptyString(f.email)) errs.email = 'Email is required';
    else if (!isValidEmail(f.email)) errs.email = 'Invalid email address';
    // Phone is optional, but if present, must be non-empty
    if (f.phone && !isNonEmptyString(f.phone)) errs.phone = 'Phone cannot be empty';
    // Address is optional
    // DOB is optional, but if present, must be YYYY-MM-DD
    if (f.dob && !/^\d{4}-\d{2}-\d{2}$/.test(f.dob)) errs.dob = 'DOB must be YYYY-MM-DD';
    // Membership type is optional
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0 && onSubmit) {
      onSubmit(form);
    }
  }

  return (
    <Card className="max-w-xl mx-auto">
      <form onSubmit={handleSubmit} noValidate>
        <h2 className="text-lg font-semibold mb-4">Member Details</h2>
        <FormField label="Name" htmlFor="name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="Email" htmlFor="email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="Phone" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="text"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Optional"
          />
        </FormField>
        <FormField label="Address" htmlFor="address">
          <input
            id="address"
            name="address"
            type="text"
            value={form.address}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Optional"
          />
        </FormField>
        <FormField label="Date of Birth" htmlFor="dob" error={errors.dob} description="Format: YYYY-MM-DD">
          <input
            id="dob"
            name="dob"
            type="date"
            value={form.dob}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="YYYY-MM-DD"
          />
        </FormField>
        <FormField label="Membership Type" htmlFor="membershipType">
          <select
            id="membershipType"
            name="membershipType"
            value={form.membershipType}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select type</option>
            <option value="regular">Regular</option>
            <option value="student">Student</option>
            <option value="staff">Staff</option>
          </select>
        </FormField>
        <FormField label="Joined Date" htmlFor="joinedDate">
          <input
            id="joinedDate"
            name="joinedDate"
            type="date"
            value={form.joinedDate}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="YYYY-MM-DD"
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

MemberForm.propTypes = {
  initialData: MemberPropType,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  error: PropTypes.node,
};

export default MemberForm;
