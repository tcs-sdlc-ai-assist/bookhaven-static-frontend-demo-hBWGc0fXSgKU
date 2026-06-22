import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

const Card = React.forwardRef(function Card({ className, children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={clsx(
        'bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-150 p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Card.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Card;
