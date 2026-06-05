import React from 'react';
import './Sidebar.scss';

const Sidebar = ({ isOpen, onClose, currentView, onViewChange }) => {
  
  // Хелпер, который меняет вкладку и закрывает мобильное меню
  const handleNavClick = (viewName) => {
    onViewChange(viewName);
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
        <button 
          className={`nav-item ${currentView === 'dashboard' ? 'nav-item--active' : ''}`}
          onClick={() => handleNavClick('dashboard')}
        >
          <span className="nav-item__icon">📊</span>
          <span className="nav-item__text">Dashboard</span>
        </button>

        <button 
          className={`nav-item ${currentView === 'wallets' ? 'nav-item--active' : ''}`}
          onClick={() => handleNavClick('wallets')}
        >
          <span className="nav-item__icon">💼</span>
          <span className="nav-item__text">Wallets</span>
        </button>

        <button 
          className={`nav-item ${currentView === 'transactions' ? 'nav-item--active' : ''}`}
          onClick={() => handleNavClick('transactions')}
        >
          <span className="nav-item__icon">🔄</span>
          <span className="nav-item__text">Transactions</span>
        </button>

        <button 
          className={`nav-item ${currentView === 'settings' ? 'nav-item--active' : ''}`}
          onClick={() => handleNavClick('settings')}
        >
          <span className="nav-item__icon">⚙️</span>
          <span className="nav-item__text">Settings</span>
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;