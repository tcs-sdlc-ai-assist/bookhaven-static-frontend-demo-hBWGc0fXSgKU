import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

function FormField({
  label,
  htmlFor,
  required,
  error,
  children,
  description,
  className,
}) {
  const describedBy = error ? `${htmlFor}-error` : description ? `${htmlFor}-desc` : undefined;
  return (
    <div className={clsx('mb-4', className)}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
        {label}
        {required && <span className="text-red-600 ml-1" aria-hidden="true">*</span>}
      </label>
      {description && !error && (
        <div id={`${htmlFor}-desc`} className="text-xs text-gray-500 mb-1">{description}</div>
      )}
      {React.cloneElement(children, {
        id: htmlFor,
        'aria-required': required || undefined,
        'aria-invalid': !!error || undefined,
        'aria-describedby': describedBy,
      })}
      {error && (
        <div
          id={`${htmlFor}-error`}
          role="alert"
          className="mt-1 text-xs text-red-600"
        >
          {error}
        </div>
      )}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.node.isRequired,
  htmlFor: PropTypes.string.isRequired,
  required: PropTypes.bool,
  error: PropTypes.node,
  description: PropTypes.node,
  children: PropTypes.element.isRequired,
  className: PropTypes.string,
};

export default FormField;
