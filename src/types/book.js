import PropTypes from 'prop-types';

/**
 * Book data model
 * @typedef {Object} Book
 * @property {string} id - Unique identifier for the book
 * @property {string} title - Title of the book
 * @property {string} author - Author of the book
 * @property {string} isbn - ISBN number
 * @property {string} [publisher] - Publisher of the book
 * @property {number} [publishedYear] - Year the book was published
 * @property {string[]} [genres] - Genres of the book
 * @property {string} [description] - Description or summary
 */

export const BookPropType = PropTypes.shape({
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  isbn: PropTypes.string.isRequired,
  publisher: PropTypes.string,
  publishedYear: PropTypes.number,
  genres: PropTypes.arrayOf(PropTypes.string),
  description: PropTypes.string,
});

/**
 * @type {Book}
 */
export const BookDefault = {
  id: '',
  title: '',
  author: '',
  isbn: '',
  publisher: '',
  publishedYear: undefined,
  genres: [],
  description: '',
};
