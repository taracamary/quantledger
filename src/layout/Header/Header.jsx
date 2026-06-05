import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import './Header.scss';

const Header = ({ onToggleSidebar }) => { // Принимаем проп из App.jsx
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header-nav">
      <div className="header-nav__left">
        {/* Кнопка-гамбургер для мобилок */}
        <button 
          className="hamburger-btn" 
          onClick={onToggleSidebar}
          aria-label="Open menu"
        >
          ☰
        </button>
        
        <div className="header-nav__search-stub">
          <span className="search-placeholder">Search dashboard...</span>
        </div>
      </div>
      
      <div className="header-nav__actions">
        <button 
          className="theme-toggle-btn" 
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <div className="user-profile">
          <div className="user-profile__avatar">S</div>
          <div className="user-profile__info">
            <span className="user-profile__name">Sarah Jenkins</span>
            <span className="user-profile__role">Merchant Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;