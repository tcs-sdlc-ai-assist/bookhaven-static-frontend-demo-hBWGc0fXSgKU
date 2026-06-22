import React from 'react';
import PropTypes from 'prop-types';
import Icon from './Icon';

function SearchBar({ value, onChange, placeholder = 'Search...', className }) {
  return (
    <div className={`relative ${className || ''}`}>
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <Icon name="search" className="w-5 h-5" aria-hidden="true" />
      </span>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="pl-10 pr-3 py-2 w-full border border-gray-300 dark:border-gray-700 rounded-md focus:ring-primary-500 focus:outline-none text-sm bg-white dark:bg-gray-900"
        aria-label={placeholder}
      />
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  className: PropTypes.string,
};

export default SearchBar;
