import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

function Modal({ open, onClose, labelledBy, children, className }) {
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const lastActiveElement = useRef(null);

  // Focus trap and restore
  useEffect(() => {
    if (open) {
      lastActiveElement.current = document.activeElement;
      dialogRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lastActiveElement.current?.focus?.();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // ESC close
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Focus trap
  useEffect(() => {
    if (!open) return;
    const trap = (e) => {
      if (!dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    dialogRef.current?.addEventListener('keydown', trap);
    return () => dialogRef.current?.removeEventListener('keydown', trap);
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 transition-opacity"
      onClick={e => {
        if (e.target === overlayRef.current) onClose?.();
      }}
      aria-modal="true"
      role="dialog"
      aria-labelledby={labelledBy}
    >
      <div
        ref={dialogRef}
        className={clsx(
          'bg-white dark:bg-gray-900 rounded-xl shadow-xl max-w-lg w-full outline-none p-6',
          className
        )}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
}

Modal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  labelledBy: PropTypes.string.isRequired,
  children: PropTypes.node,
  className: PropTypes.string,
};

export default Modal;
