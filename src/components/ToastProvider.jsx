import React, { createContext, useContext, useState, useCallback } from 'react';
import PropTypes from 'prop-types';

/**
 * Toast context and provider for showing toasts/notifications.
 * Accessible (aria-live), supports variants, auto-dismiss, and focus management.
 */
const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

const TOAST_AUTO_DISMISS = 4000;

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, { variant = 'info', id = Date.now() } = {}) => {
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, TOAST_AUTO_DISMISS);
  }, []);

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="fixed z-50 bottom-4 right-4 flex flex-col gap-2 items-end"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="alert"
            className={`min-w-[220px] max-w-xs px-4 py-3 rounded-lg shadow-lg text-white flex items-center gap-2 transition-all duration-200
              ${toast.variant === 'success' ? 'bg-success-600' : toast.variant === 'error' ? 'bg-error-600' : 'bg-primary-700'}`}
          >
            <span>{toast.message}</span>
            <button
              type="button"
              className="ml-2 p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Dismiss notification"
              onClick={() => removeToast(toast.id)}
            >
              <svg width="20" height="20" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" className="stroke-current" />
                <line x1="6" y1="18" x2="18" y2="6" strokeWidth="2" className="stroke-current" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ToastProvider;
