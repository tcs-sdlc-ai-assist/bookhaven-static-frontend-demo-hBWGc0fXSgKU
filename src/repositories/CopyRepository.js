/**
 * CopyRepository - CRUD operations for copies using localStorage
 * @module repositories/CopyRepository
 */

const STORAGE_KEY = 'copies';

/**
 * Get all copies from localStorage
 * @returns {Array}
 */
export function getAllCopies() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Get a copy by ID
 * @param {string} id
 * @returns {Object|null}
 */
export function getCopyById(id) {
  const copies = getAllCopies();
  return copies.find(c => c.id === id) || null;
}

/**
 * Add a new copy
 * @param {Object} copy
 */
export function addCopy(copy) {
  const copies = getAllCopies();
  copies.push(copy);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(copies));
}

/**
 * Update a copy by ID
 * @param {string} id
 * @param {Object} updates
 * @returns {boolean} success
 */
export function updateCopy(id, updates) {
  const copies = getAllCopies();
  const idx = copies.findIndex(c => c.id === id);
  if (idx === -1) return false;
  copies[idx] = { ...copies[idx], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(copies));
  return true;
}

/**
 * Delete a copy by ID
 * @param {string} id
 * @returns {boolean} success
 */
export function deleteCopy(id) {
  const copies = getAllCopies();
  const filtered = copies.filter(c => c.id !== id);
  if (filtered.length === copies.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}
