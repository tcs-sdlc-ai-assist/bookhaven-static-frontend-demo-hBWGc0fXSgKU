import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

const STATUS_MAP = {
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-red-100 text-red-800',
  info: 'bg-blue-100 text-blue-800',
  neutral: 'bg-gray-100 text-gray-800',
};

function StatusBadge({ status = 'neutral', children, className, ...props }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        STATUS_MAP[status],
        className
      )}
      role="status"
      {...props}
    >
      {children}
    </span>
  );
}

StatusBadge.propTypes = {
  status: PropTypes.oneOf(Object.keys(STATUS_MAP)),
  children: PropTypes.node,
  className: PropTypes.string,
};

export default StatusBadge;
