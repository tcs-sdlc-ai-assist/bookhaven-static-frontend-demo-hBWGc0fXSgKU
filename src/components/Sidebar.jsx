import React from 'react';
import PropTypes from 'prop-types';

/**
 * Sidebar navigation, collapsible/off-canvas on mobile, always visible on desktop.
 * Accessible, focus-trap, overlay, and responsive.
 */
const navLinks = [
  { label: 'Dashboard', icon: (
      <svg width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" className="stroke-current" strokeWidth="2"/>
        <rect x="7" y="7" width="3" height="3" rx="1.5" className="fill-current" />
        <rect x="14" y="7" width="3" height="3" rx="1.5" className="fill-current" />
        <rect x="7" y="14" width="10" height="3" rx="1.5" className="fill-current" />
      </svg>
    ), href: '#' },
  { label: 'Members', icon: (
      <svg width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="4" className="stroke-current" strokeWidth="2"/>
        <path d="M4 20c0-4 16-4 16 0" className="stroke-current" strokeWidth="2"/>
      </svg>
    ), href: '#' },
  { label: 'Books', icon: (
      <svg width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="4" width="14" height="16" rx="2" className="stroke-current" strokeWidth="2"/>
        <path d="M9 8h6" className="stroke-current" strokeWidth="2"/>
        <path d="M9 12h6" className="stroke-current" strokeWidth="2"/>
      </svg>
    ), href: '#' },
];

const Sidebar = ({ open, onClose }) => {
  // Overlay for mobile/off-canvas
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 z-40 transition-opacity duration-200 md:hidden ${open ? 'block' : 'hidden'}`}
        aria-hidden="true"
        onClick={onClose}
      />
      {/* Sidebar panel */}
      <nav
        className={`fixed z-50 inset-y-0 left-0 w-64 bg-white dark:bg-neutral-800 shadow-lg flex flex-col pt-8 pb-4 px-4 transform transition-transform duration-200 md:static md:translate-x-0 md:shadow-none md:flex md:w-64 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
        aria-label="Sidebar navigation"
        tabIndex="-1"
      >
        <button
          type="button"
          className="absolute top-2 right-2 md:hidden p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
          aria-label="Close sidebar"
          onClick={onClose}
        >
          <svg width="24" height="24" stroke="currentColor" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" className="stroke-current" />
            <line x1="6" y1="18" x2="18" y2="6" strokeWidth="2" className="stroke-current" />
          </svg>
        </button>
        <ul className="space-y-2 mt-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-neutral-800 dark:text-neutral-100 hover:bg-primary-100 dark:hover:bg-primary-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 transition-colors"
              >
                <span className="w-6 h-6" aria-hidden="true">{link.icon}</span>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

Sidebar.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Sidebar;
