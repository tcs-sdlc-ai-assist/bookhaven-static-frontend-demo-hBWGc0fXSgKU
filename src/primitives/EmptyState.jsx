import React from 'react';
import PropTypes from 'prop-types';
import Icon from './Icon';

function EmptyState({ icon = 'inbox', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <Icon name={icon} className="w-12 h-12 mb-4 text-gray-400" aria-hidden="true" />
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {description && <div className="text-gray-500 mb-4">{description}</div>}
      {action && <div>{action}</div>}
    </div>
  );
}

EmptyState.propTypes = {
  icon: PropTypes.string,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  action: PropTypes.node,
};

export default EmptyState;
