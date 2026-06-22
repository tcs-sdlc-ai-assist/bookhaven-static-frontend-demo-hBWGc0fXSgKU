import React from 'react';
import PropTypes from 'prop-types';
import Icon from './Icon';
import clsx from 'clsx';

const VARIANT_MAP = {
  info: 'bg-blue-50 border-blue-400 text-blue-800',
  success: 'bg-green-50 border-green-400 text-green-800',
  warning: 'bg-yellow-50 border-yellow-400 text-yellow-800',
  error: 'bg-red-50 border-red-400 text-red-800',
};

const ICON_MAP = {
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  error: 'x-circle',
};

function Alert({ variant = 'info', title, children, className, ...props }) {
  return (
    <div
      className={clsx(
        'flex items-start gap-3 border-l-4 rounded p-4',
        VARIANT_MAP[variant],
        className
      )}
      role="alert"
      {...props}
    >
      <Icon name={ICON_MAP[variant]} className="w-6 h-6 mt-0.5 flex-shrink-0" aria-hidden="true" />
      <div>
        {title && <div className="font-semibold mb-1">{title}</div>}
        {children}
      </div>
    </div>
  );
}

Alert.propTypes = {
  variant: PropTypes.oneOf(Object.keys(VARIANT_MAP)),
  title: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
};

export default Alert;
