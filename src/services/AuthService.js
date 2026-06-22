// AuthService.js
// Business logic and localStorage CRUD for authentication

const USERS_KEY = 'users';
const AUTH_USER_KEY = 'auth_user';

function registerUser(user) {
  try {
    const users = getAllUsers();
    if (users.find(u => u.username === user.username)) {
      return { success: false, message: 'Username already exists' };
    }
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, user };
  } catch (e) {
    console.error('Failed to register user:', e);
    return { success: false, message: 'Registration failed' };
  }
}

function loginUser(username, password) {
  try {
    const users = getAllUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    return { success: true, user };
  } catch (e) {
    console.error('Failed to login user:', e);
    return { success: false, message: 'Login failed' };
  }
}

function logoutUser() {
  try {
    localStorage.removeItem(AUTH_USER_KEY);
    return true;
  } catch (e) {
    console.error('Failed to logout user:', e);
    return false;
  }
}

function getCurrentUser() {
  try {
    const user = localStorage.getItem(AUTH_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (e) {
    console.error('Failed to get current user:', e);
    return null;
  }
}

function getAllUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to get users:', e);
    return [];
  }
}

export default {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  getAllUsers
};
