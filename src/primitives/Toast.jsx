import React from 'react';
import PropTypes from 'prop-types';
import Icon from './Icon';
import clsx from 'clsx';

const VARIANT_MAP = {
  info: 'bg-blue-600 text-white',
  success: 'bg-green-600 text-white',
  warning: 'bg-yellow-500 text-white',
  error: 'bg-red-600 text-white',
};

const ICON_MAP = {
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  error: 'x-circle',
};

function Toast({ variant = 'info', message, onClose, className }) {
  return (
    <div
      className={clsx(
        'flex items-center gap-3 px-4 py-3 rounded shadow-lg min-w-[240px] max-w-xs',
        VARIANT_MAP[variant],
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <Icon name={ICON_MAP[variant]} className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
      <div className="flex-1 text-sm">{message}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-2 p-1 rounded hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Close notification"
        >
          <Icon name="x" className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

Toast.propTypes = {
  variant: PropTypes.oneOf(Object.keys(VARIANT_MAP)),
  message: PropTypes.node.isRequired,
  onClose: PropTypes.func,
  className: PropTypes.string,
};

export default Toast;
