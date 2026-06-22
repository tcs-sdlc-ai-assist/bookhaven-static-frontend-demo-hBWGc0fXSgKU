import React, { useState } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

function Tabs({ tabs, initialTab = 0, className }) {
  const [active, setActive] = useState(initialTab);
  return (
    <div className={clsx('w-full', className)}>
      <div role="tablist" className="flex border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={active === i}
            aria-controls={`tab-panel-${i}`}
            id={`tab-${i}`}
            tabIndex={active === i ? 0 : -1}
            className={clsx(
              'px-4 py-2 -mb-px font-medium text-sm focus:outline-none transition-colors',
              active === i
                ? 'border-b-2 border-primary-600 text-primary-700 dark:text-primary-300'
                : 'text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-300'
            )}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          id={`tab-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`tab-${i}`}
          hidden={active !== i}
          className="pt-4"
        >
          {active === i && tab.content}
        </div>
      ))}
    </div>
  );
}

Tabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node.isRequired,
      content: PropTypes.node.isRequired,
    })
  ).isRequired,
  initialTab: PropTypes.number,
  className: PropTypes.string,
};

export default Tabs;
