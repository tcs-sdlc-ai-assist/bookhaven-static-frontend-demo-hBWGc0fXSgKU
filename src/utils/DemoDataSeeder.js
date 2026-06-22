/**
 * Demo data seeder utility for populating mock/demo data.
 * @module DemoDataSeeder
 */

/**
 * Generates an array of demo user objects.
 * @param {number} count - Number of users to generate.
 * @returns {Array<{id: number, name: string, email: string}>} Array of demo users.
 */
export function generateDemoUsers(count = 5) {
  const users = [];
  for (let i = 1; i <= count; i++) {
    users.push({
      id: i,
      name: `Demo User ${i}`,
      email: `user${i}@example.com`
    });
  }
  return users;
}

/**
 * Seeds demo data into localStorage under a given key.
 * @param {string} key - The localStorage key.
 * @param {any} data - The data to store.
 */
export function seedLocalStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to seed localStorage:', error);
  }
}
