import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { getAppRouter } from './router';
import { generateDemoUsers, seedLocalStorage } from './utils/DemoDataSeeder';

// Demo data seeding (runs once per mount)
function seedDemoData() {
  // Only seed if not already present
  if (!localStorage.getItem('users')) {
    seedLocalStorage('users', generateDemoUsers(5));
  }
  // Seed a default admin user for login
  if (!localStorage.getItem('auth_user')) {
    seedLocalStorage('auth_user', JSON.stringify({
      id: 1,
      username: 'admin',
      password: 'admin',
      role: 'admin',
      name: 'Admin User',
      email: 'admin@example.com'
    }));
  }
  // Optionally seed other demo data here (books, members, etc)
}

const App = () => {
  useEffect(() => {
    seedDemoData();
  }, []);

  const router = getAppRouter();
  return <RouterProvider router={router} />;
};

export default App;
