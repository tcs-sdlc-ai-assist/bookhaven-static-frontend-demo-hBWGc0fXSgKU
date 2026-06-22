import PropTypes from 'prop-types';

/**
 * Loan data model
 * @typedef {Object} Loan
 * @property {string} id - Unique identifier for the loan
 * @property {string} copyId - ID of the copy loaned
 * @property {string} memberId - ID of the member who borrowed
 * @property {string} loanDate - Date loaned (YYYY-MM-DD)
 * @property {string} dueDate - Due date (YYYY-MM-DD)
 * @property {string} [returnDate] - Date returned (YYYY-MM-DD)
 * @property {string} status - Status of the loan (e.g., 'active', 'returned', 'overdue')
 */

export const LoanPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  copyId: PropTypes.string.isRequired,
  memberId: PropTypes.string.isRequired,
  loanDate: PropTypes.string.isRequired,
  dueDate: PropTypes.string.isRequired,
  returnDate: PropTypes.string,
  status: PropTypes.oneOf(['active', 'returned', 'overdue']).isRequired,
});

/**
 * @type {Loan}
 */
export const LoanDefault = {
  id: '',
  copyId: '',
  memberId: '',
  loanDate: '',
  dueDate: '',
  returnDate: '',
  status: 'active',
};
