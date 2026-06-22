import PropTypes from 'prop-types';

/**
 * Fine data model
 * @typedef {Object} Fine
 * @property {string} id - Unique identifier for the fine
 * @property {string} memberId - ID of the member fined
 * @property {string} loanId - ID of the related loan
 * @property {number} amount - Fine amount
 * @property {string} reason - Reason for the fine
 * @property {string} issuedDate - Date issued (YYYY-MM-DD)
 * @property {string} status - Status of the fine (e.g., 'unpaid', 'paid', 'waived')
 */

export const FinePropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  memberId: PropTypes.string.isRequired,
  loanId: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  reason: PropTypes.string.isRequired,
  issuedDate: PropTypes.string.isRequired,
  status: PropTypes.oneOf(['unpaid', 'paid', 'waived']).isRequired,
});

/**
 * @type {Fine}
 */
export const FineDefault = {
  id: '',
  memberId: '',
  loanId: '',
  amount: 0,
  reason: '',
  issuedDate: '',
  status: 'unpaid',
};
