/**
 * Validation utility functions for common input checks.
 * @module ValidationUtils
 */

/**
 * Checks if a value is a non-empty string.
 * @param {any} value - The value to check.
 * @returns {boolean} True if value is a non-empty string, false otherwise.
 */
export function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Checks if a value is a valid email address.
 * @param {string} email - The email to validate.
 * @returns {boolean} True if valid email, false otherwise.
 */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  // Simple email regex for demonstration
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Checks if a value is a valid number (finite and not NaN).
 * @param {any} value - The value to check.
 * @returns {boolean} True if value is a valid number, false otherwise.
 */
export function isValidNumber(value) {
  return typeof value === 'number' && isFinite(value);
}

/**
 * Checks if a value is a positive integer.
 * @param {any} value - The value to check.
 * @returns {boolean} True if value is a positive integer, false otherwise.
 */
export function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}
