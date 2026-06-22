import React, { useState } from 'react';
import PropTypes from 'prop-types';
import FormField from '../primitives/FormField';
import Button from '../primitives/Button';
import Card from '../primitives/Card';
import { BookPropType, BookDefault } from '../types/book';
import { isNonEmptyString } from '../utils/ValidationUtils';

function BookForm({ initialData = BookDefault, onSubmit, onCancel, loading, error }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate(f) {
    const errs = {};
    if (!isNonEmptyString(f.title)) errs.title = 'Title is required';
    if (!isNonEmptyString(f.author)) errs.author = 'Author is required';
    if (!isNonEmptyString(f.isbn)) errs.isbn = 'ISBN is required';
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
        <h2 className="text-lg font-semibold mb-4">Book Details</h2>
        <FormField label="Title" htmlFor="title" required error={errors.title}>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="Author" htmlFor="author" required error={errors.author}>
          <input
            id="author"
            name="author"
            type="text"
            value={form.author}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="ISBN" htmlFor="isbn" required error={errors.isbn}>
          <input
            id="isbn"
            name="isbn"
            type="text"
            value={form.isbn}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </FormField>
        <FormField label="Publisher" htmlFor="publisher">
          <input
            id="publisher"
            name="publisher"
            type="text"
            value={form.publisher}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </FormField>
        <FormField label="Published Year" htmlFor="publishedYear">
          <input
            id="publishedYear"
            name="publishedYear"
            type="number"
            value={form.publishedYear || ''}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            min="0"
          />
        </FormField>
        <FormField label="Genres" htmlFor="genres">
          <input
            id="genres"
            name="genres"
            type="text"
            value={form.genres ? form.genres.join(', ') : ''}
            onChange={e => setForm(f => ({ ...f, genres: e.target.value.split(',').map(g => g.trim()).filter(Boolean) }))}
            className="w-full border rounded px-3 py-2"
            placeholder="Comma-separated"
          />
        </FormField>
        <FormField label="Description" htmlFor="description">
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows={3}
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

BookForm.propTypes = {
  initialData: BookPropType,
  onSubmit: PropTypes.func,
  onCancel: PropTypes.func,
  loading: PropTypes.bool,
  error: PropTypes.node,
};

export default BookForm;
