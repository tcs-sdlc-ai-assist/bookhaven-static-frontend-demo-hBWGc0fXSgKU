/**
 * MemberRepository - CRUD operations for members using localStorage
 * @module repositories/MemberRepository
 */

const STORAGE_KEY = 'members';

/**
 * Get all members from localStorage
 * @returns {Array}
 */
export function getAllMembers() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

/**
 * Get a member by ID
 * @param {string} id
 * @returns {Object|null}
 */
export function getMemberById(id) {
  const members = getAllMembers();
  return members.find(m => m.id === id) || null;
}

/**
 * Add a new member
 * @param {Object} member
 */
export function addMember(member) {
  const members = getAllMembers();
  members.push(member);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
}

/**
 * Update a member by ID
 * @param {string} id
 * @param {Object} updates
 * @returns {boolean} success
 */
export function updateMember(id, updates) {
  const members = getAllMembers();
  const idx = members.findIndex(m => m.id === id);
  if (idx === -1) return false;
  members[idx] = { ...members[idx], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
  return true;
}

/**
 * Delete a member by ID
 * @param {string} id
 * @returns {boolean} success
 */
export function deleteMember(id) {
  const members = getAllMembers();
  const filtered = members.filter(m => m.id !== id);
  if (filtered.length === members.length) return false;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}
