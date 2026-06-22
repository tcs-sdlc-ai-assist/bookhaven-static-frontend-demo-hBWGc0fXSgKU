import React from 'react';
import PropTypes from 'prop-types';

/**
 * Header component with app title and sidebar toggle for mobile.
 * Accessible, sticky, and uses brand tokens.
 */
const Header = ({ onSidebarToggle }) => {
  return (
    <header className="sticky top-0 z-30 w-full flex items-center justify-between bg-primary-600 dark:bg-primary-800 text-white shadow-md px-4 h-16 transition-colors duration-200">
      <div className="flex items-center gap-2">
        {/* Hamburger for mobile */}
        <button
          type="button"
          className="md:hidden p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Open sidebar"
          onClick={onSidebarToggle}
        >
          <svg width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="6" width="16" height="2" rx="1" className="fill-current" />
            <rect x="4" y="11" width="16" height="2" rx="1" className="fill-current" />
            <rect x="4" y="16" width="16" height="2" rx="1" className="fill-current" />
          </svg>
        </button>
        <span className="font-bold text-lg tracking-tight">My App</span>
      </div>
      <div className="flex items-center gap-4">
        {/* Placeholder for user/profile/actions */}
        <span className="hidden md:inline" aria-label="Signed in user">Admin User</span>
      </div>
    </header>
  );
};

Header.propTypes = {
  onSidebarToggle: PropTypes.func.isRequired,
};

export default Header;
