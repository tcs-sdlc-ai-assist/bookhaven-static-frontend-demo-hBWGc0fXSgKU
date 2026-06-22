import PropTypes from 'prop-types';

/**
 * Copy data model
 * @typedef {Object} Copy
 * @property {string} id - Unique identifier for the copy
 * @property {string} bookId - ID of the associated book
 * @property {string} location - Physical location or shelf
 * @property {string} status - Status of the copy (e.g., 'available', 'on_loan', 'reserved', 'lost')
 * @property {string} [barcode] - Barcode of the copy
 */

export const CopyPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  bookId: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  status: PropTypes.oneOf(['available', 'on_loan', 'reserved', 'lost']).isRequired,
  barcode: PropTypes.string,
});

/**
 * @type {Copy}
 */
export const CopyDefault = {
  id: '',
  bookId: '',
  location: '',
  status: 'available',
  barcode: '',
};
