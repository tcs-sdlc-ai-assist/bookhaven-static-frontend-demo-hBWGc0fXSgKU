import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

const VARIANT_MAP = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500',
  secondary: 'bg-secondary-100 text-secondary-800 hover:bg-secondary-200 focus:ring-secondary-400',
  outline: 'bg-white border border-primary-600 text-primary-700 hover:bg-primary-50 focus:ring-primary-500',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  ghost: 'bg-transparent text-primary-700 hover:bg-primary-50 focus:ring-primary-500',
};

const SIZE_MAP = {
  md: 'px-4 py-2 text-base',
  sm: 'px-3 py-1.5 text-sm',
  lg: 'px-5 py-3 text-lg',
};

const Button = React.forwardRef(function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  disabled,
  loading,
  children,
  ...props
}, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={clsx(
        'inline-flex items-center justify-center rounded-md font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-colors duration-150 shadow-sm',
        VARIANT_MAP[variant],
        SIZE_MAP[size],
        disabled || loading ? 'opacity-60 cursor-not-allowed' : '',
        className
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span className="mr-2">
          <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        </span>
      )}
      {children}
    </button>
  );
});

Button.propTypes = {
  variant: PropTypes.oneOf(Object.keys(VARIANT_MAP)),
  size: PropTypes.oneOf(Object.keys(SIZE_MAP)),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  className: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  children: PropTypes.node,
};

export default Button;
