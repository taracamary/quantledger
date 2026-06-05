import React from 'react';
import './Badge.scss';

const Badge = ({ status, children }) => {
  return (
    <span className={`badge badge--${status}`}>
      <span className="badge__dot"></span>
      {children || status}
    </span>
  );
};

export default Badge;