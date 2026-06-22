import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Card from '../primitives/Card';
import Button from '../primitives/Button';
import FormField from '../primitives/FormField';
import LoadingSpinner from '../primitives/LoadingSpinner';
import Alert from '../primitives/Alert';
import Modal from '../primitives/Modal';
import AuthService from '../services/AuthService';
import { isNonEmptyString } from '../utils/ValidationUtils';

const ROLES = [
  { value: 'admin', label: 'Admin' },
  { value: 'librarian', label: 'Librarian' },
  { value: 'member', label: 'Member' },
];

function LoginUI({ onAuthChange }) {
  const [mode, setMode] = useState('login'); // 'login' | 'logout'
  const [form, setForm] = useState({ username: '', password: '', role: ROLES[0].value });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showModal, setShowModal] = useState(false);
  const user = AuthService.getCurrentUser();

  function validate(f) {
    const errs = {};
    if (!isNonEmptyString(f.username)) errs.username = 'Username is required';
    if (!isNonEmptyString(f.password)) errs.password = 'Password is required';
    if (!isNonEmptyString(f.role)) errs.role = 'Role is required';
    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function handleLogin(e) {
    e.preventDefault();
    setErrorMsg('');
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    setTimeout(() => { // Simulate async
      const result = AuthService.loginUser(form.username, form.password);
      setLoading(false);
      if (result.success) {
        if (onAuthChange) onAuthChange(result.user);
      } else {
        setErrorMsg(result.message);
      }
    }, 700);
  }

  function handleLogout() {
    setShowModal(true);
  }

  function confirmLogout() {
    AuthService.logoutUser();
    setShowModal(false);
    if (onAuthChange) onAuthChange(null);
  }

  function cancelLogout() {
    setShowModal(false);
  }

  // Accessible ids
  const loginTitleId = 'login-title';

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-8">
      <Card className="w-full max-w-md mx-auto">
        {user ? (
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <span className="text-lg font-semibold">Welcome, {user.username}</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">Role: <span className="font-medium">{user.role}</span></span>
            </div>
            <Button variant="primary" size="md" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <form onSubmit={handleLogin} aria-labelledby={loginTitleId} noValidate>
            <h2 id={loginTitleId} className="text-lg font-semibold mb-4">Sign in</h2>
            {errorMsg && <Alert variant="error" className="mb-3">{errorMsg}</Alert>}
            <FormField label="Username" htmlFor="username" required error={errors.username}>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                className="w-full border rounded px-3 py-2"
                value={form.username}
                onChange={handleChange}
                required
              />
            </FormField>
            <FormField label="Password" htmlFor="password" required error={errors.password}>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="w-full border rounded px-3 py-2"
                value={form.password}
                onChange={handleChange}
                required
              />
            </FormField>
            <FormField label="Role" htmlFor="role" required error={errors.role}>
              <select
                id="role"
                name="role"
                className="w-full border rounded px-3 py-2"
                value={form.role}
                onChange={handleChange}
                required
              >
                {ROLES.map(r => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </FormField>
            <div className="flex items-center justify-between mt-6 gap-4">
              <Button type="submit" variant="primary" size="md" loading={loading} disabled={loading}>
                {loading ? <LoadingSpinner label="Signing in..." /> : 'Sign in'}
              </Button>
              <Button type="reset" variant="ghost" size="md" disabled={loading} onClick={() => setForm({ username: '', password: '', role: ROLES[0].value })}>
                Reset
              </Button>
            </div>
          </form>
        )}
      </Card>
      <Modal open={showModal} onClose={cancelLogout} labelledBy="logout-title">
        <div className="flex flex-col items-center gap-4">
          <h3 id="logout-title" className="text-lg font-semibold">Confirm Logout</h3>
          <p>Are you sure you want to log out?</p>
          <div className="flex gap-4 mt-2">
            <Button variant="danger" onClick={confirmLogout}>Logout</Button>
            <Button variant="ghost" onClick={cancelLogout}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

LoginUI.propTypes = {
  onAuthChange: PropTypes.func,
};

export default LoginUI;
