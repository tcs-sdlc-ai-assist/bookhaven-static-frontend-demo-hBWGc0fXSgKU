import PropTypes from 'prop-types';

/**
 * Member data model
 * @typedef {Object} Member
 * @property {string} id - Unique identifier for the member
 * @property {string} name - Member's full name
 * @property {string} email - Member's email address
 * @property {string} [phone] - Member's phone number
 * @property {string} [address] - Member's address
 * @property {string} [dob] - Date of birth (YYYY-MM-DD)
 * @property {string} [membershipType] - Type of membership (e.g., 'regular', 'student', 'staff')
 * @property {string} [joinedDate] - Date joined (YYYY-MM-DD)
 */

export const MemberPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  phone: PropTypes.string,
  address: PropTypes.string,
  dob: PropTypes.string,
  membershipType: PropTypes.string,
  joinedDate: PropTypes.string,
});

/**
 * @type {Member}
 */
export const MemberDefault = {
  id: '',
  name: '',
  email: '',
  phone: '',
  address: '',
  dob: '',
  membershipType: '',
  joinedDate: '',
};
