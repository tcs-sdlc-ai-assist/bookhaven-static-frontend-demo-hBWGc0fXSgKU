import PropTypes from 'prop-types';

/**
 * Hold data model
 * @typedef {Object} Hold
 * @property {string} id - Unique identifier for the hold
 * @property {string} memberId - ID of the member who placed the hold
 * @property {string} bookId - ID of the book on hold
 * @property {string} holdDate - Date hold was placed (YYYY-MM-DD)
 * @property {string} status - Status of the hold (e.g., 'active', 'fulfilled', 'cancelled', 'expired')
 */

export const HoldPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  memberId: PropTypes.string.isRequired,
  bookId: PropTypes.string.isRequired,
  holdDate: PropTypes.string.isRequired,
  status: PropTypes.oneOf(['active', 'fulfilled', 'cancelled', 'expired']).isRequired,
});

/**
 * @type {Hold}
 */
export const HoldDefault = {
  id: '',
  memberId: '',
  bookId: '',
  holdDate: '',
  status: 'active',
};
