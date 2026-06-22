// src/router.js
// Centralized router config for Vite + React SPA with role-based navigation
import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import BookList from './components/BookList';
import MemberList from './components/MemberList';
import FinesUI from './components/FinesUI';
import HoldsUI from './components/HoldsUI';
import LendingUI from './components/LendingUI';
import ReportsUI from './components/ReportsUI';

// Demo: roles are 'admin', 'librarian', 'member'. In real app, get from AuthService.getCurrentUser().role
function getCurrentUserRole() {
  try {
    const user = JSON.parse(localStorage.getItem('auth_user'));
    return user?.role || 'member';
  } catch {
    return 'member';
  }
}

// Route meta for role-based access
const routes = [
  {
    path: '/',
    element: <Layout><Navigate to="/dashboard" replace /></Layout>,
  },
  {
    path: '/dashboard',
    element: <Layout><ReportsUI /></Layout>,
    meta: { roles: ['admin', 'librarian', 'member'] },
  },
  {
    path: '/books',
    element: <Layout><BookList /></Layout>,
    meta: { roles: ['admin', 'librarian'] },
  },
  {
    path: '/members',
    element: <Layout><MemberList /></Layout>,
    meta: { roles: ['admin', 'librarian'] },
  },
  {
    path: '/fines',
    element: <Layout><FinesUI /></Layout>,
    meta: { roles: ['admin', 'librarian'] },
  },
  {
    path: '/holds',
    element: <Layout><HoldsUI /></Layout>,
    meta: { roles: ['admin', 'librarian', 'member'] },
  },
  {
    path: '/lending',
    element: <Layout><LendingUI /></Layout>,
    meta: { roles: ['admin', 'librarian'] },
  },
  {
    path: '*',
    element: <Layout><div className="p-8 text-center">Page not found</div></Layout>,
  },
];

// Role-based route filter
function filterRoutesByRole(routes, role) {
  return routes.filter(r => !r.meta || !r.meta.roles || r.meta.roles.includes(role));
}

export function getAppRouter() {
  const role = getCurrentUserRole();
  return createBrowserRouter(filterRoutesByRole(routes, role));
}

// For sidebar/nav, export the filtered route list
export function getNavLinks() {
  const role = getCurrentUserRole();
  return [
    { label: 'Dashboard', href: '/dashboard', roles: ['admin', 'librarian', 'member'] },
    { label: 'Books', href: '/books', roles: ['admin', 'librarian'] },
    { label: 'Members', href: '/members', roles: ['admin', 'librarian'] },
    { label: 'Fines', href: '/fines', roles: ['admin', 'librarian'] },
    { label: 'Holds', href: '/holds', roles: ['admin', 'librarian', 'member'] },
    { label: 'Lending', href: '/lending', roles: ['admin', 'librarian'] },
  ].filter(link => link.roles.includes(role));
}
