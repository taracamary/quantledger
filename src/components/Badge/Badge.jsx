import React from 'react';
import './Badge.scss';

/**
 * Status/type indicator pill with a coloured dot
 * `variant` maps to a CSS modifier: success | pending | failed | deposit | withdrawal | trade
 */
const Badge = ({ variant, children }) => (
  <span className={`badge badge--${variant}`}>
    <span className="badge__dot" />
    {children ?? variant}
  </span>
);

export default Badge;

/** Maps transaction status strings to Badge variant names */
export const STATUS_VARIANT = {
  Completed: 'success',
  Pending:   'pending',
  Failed:    'failed',
};
