import React from 'react';

/**
 * Footer component, sticky at the bottom, brand tokens, accessible.
 */
const Footer = () => (
  <footer className="w-full bg-primary-700 dark:bg-primary-900 text-white text-sm py-3 px-4 flex items-center justify-between shadow-inner mt-auto">
    <span>&copy; {new Date().getFullYear()} My App. All rights reserved.</span>
    <span className="hidden sm:inline" aria-label="Version">v1.0.0</span>
  </footer>
);

export default Footer;
