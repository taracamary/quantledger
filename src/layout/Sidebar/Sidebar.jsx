import React from 'react';
import { NAV_ITEMS } from '../../constants/navigation';
import './Sidebar.scss';

const Sidebar = ({ isOpen, onClose, currentView, onViewChange }) => {
  const handleNavClick = (viewId) => {
    onViewChange(viewId);
    onClose();
  };

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      <div className="sidebar__header">
        <div className="logo">
          <span className="logo__icon">⚡</span>
          <span className="logo__text">QuantLedger</span>
        </div>
        <button className="sidebar__close-btn" onClick={onClose} aria-label="Close menu">
          &times;
        </button>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item${currentView === item.id ? ' nav-item--active' : ''}`}
            onClick={() => handleNavClick(item.id)}
          >
            <span className="nav-item__icon">{item.icon}</span>
            <span className="nav-item__text">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
