import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import ToastProvider from './ToastProvider';

/**
 * Layout component for the app shell.
 * Renders Header, Sidebar (collapsible/off-canvas), main content, Footer, and ToastProvider.
 * Responsive and accessible.
 */
const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Handles sidebar toggle for mobile/off-canvas
  const handleSidebarToggle = () => setSidebarOpen((open) => !open);
  const handleSidebarClose = () => setSidebarOpen(false);

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-900 transition-colors duration-200">
        <Header onSidebarToggle={handleSidebarToggle} />
        <div className="flex-1 flex overflow-hidden">
          <Sidebar open={sidebarOpen} onClose={handleSidebarClose} />
          <main
            id="main-content"
            className="flex-1 overflow-y-auto focus:outline-none px-4 pt-4 pb-24 md:pl-64 transition-all duration-200"
            tabIndex="-1"
            aria-label="Main content"
          >
            {children}
          </main>
        </div>
        <Footer />
      </div>
    </ToastProvider>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
