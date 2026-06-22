import React from 'react';
import PropTypes from 'prop-types';
import Modal from './Modal';
import Button from './Button';

function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmText = 'Confirm', cancelText = 'Cancel', loading, labelledById }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy={labelledById}>
      <div>
        <h2 id={labelledById} className="text-lg font-semibold mb-2">{title}</h2>
        {description && <p className="mb-4 text-gray-600 dark:text-gray-300">{description}</p>}
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="ghost" onClick={onClose} disabled={loading}>{cancelText}</Button>
          <Button variant="danger" onClick={onConfirm} loading={loading}>{confirmText}</Button>
        </div>
      </div>
    </Modal>
  );
}

ConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  loading: PropTypes.bool,
  labelledById: PropTypes.string.isRequired,
};

export default ConfirmDialog;
