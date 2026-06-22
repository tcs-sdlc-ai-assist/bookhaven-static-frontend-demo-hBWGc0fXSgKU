/**
 * BookRepository - CRUD operations for books using localStorage
 * @module repositories/BookRepository
 */

const STORAGE_KEY = 'books';

/**
 * Get all books from localStorage
 * @returns {Array}
 */
export function getAllBooks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    // Could log error
    return [];
  }
}

/**
 * Get a book by ID
 * @param {string} id
 * @returns {Object|null}
 */
export function getBookById(id) {
  const books = getAllBooks();
  return books.find(b => b.id === id) || null;
}

/**
 * Add a new book
 * @param {Object} book
 */
export function addBook(book) {
  const books = getAllBooks();
  books.push(book);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

/**
 * Update a book by ID
 * @param {string} id
 * @param {Object} updates
 * @returns {boolean} success
 */
export function updateBook(id, updates) {
  const books = getAllBooks();
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return false;
  books[idx] = { ...books[idx], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  return true;
}

/**
 * Delete a book by ID
 * @param {string} id
 * @returns {boolean} success
 */
export function deleteBook(id) {
  const books = getAllBooks();
  const filtered = books.filter(b => b.id !== id);
  if (filtered.length === books.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}
