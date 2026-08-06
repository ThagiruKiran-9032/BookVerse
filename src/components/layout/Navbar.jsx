import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';

function Navbar() {
  const { user, favoritesCount } = useAuth();
  const { theme, setTheme } = useTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  // Convert logged-in username to UPPERCASE for the navbar profile link
  const formattedUsername = user?.name ? user.name.toUpperCase() : 'USER';

  const themeIcons = {
    light: '☀️',
    dark: '🌙',
    system: '💻',
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/dashboard" className="navbar-logo">
          <span className="logo-icon-emblem">🪐</span>
          <span className="logo-text">BookVerse</span>
        </NavLink>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/library" 
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Library
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/favorites" 
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Favorites {favoritesCount > 0 && <span className="fav-badge">{favoritesCount}</span>}
          </NavLink>
        </li>

        {/* Centralized Theme Switcher Control */}
        <li className="theme-switcher-container">
          <button 
            className="theme-switcher-btn"
            onClick={() => setShowThemeMenu((prev) => !prev)}
            title="Switch Theme (Light, Dark, System)"
          >
            <span className="theme-icon">{themeIcons[theme]}</span>
            <span className="theme-label-text">{theme.charAt(0).toUpperCase() + theme.slice(1)}</span>
            <span className="theme-arrow">▾</span>
          </button>

          {showThemeMenu && (
            <div className="theme-dropdown-menu" onClick={() => setShowThemeMenu(false)}>
              <button 
                className={`theme-option ${theme === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
              >
                ☀️ Light Mode
              </button>
              <button 
                className={`theme-option ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => setTheme('dark')}
              >
                🌙 Dark Mode
              </button>
              <button 
                className={`theme-option ${theme === 'system' ? 'active' : ''}`}
                onClick={() => setTheme('system')}
              >
                💻 System Default
              </button>
            </div>
          )}
        </li>

        <li>
          <NavLink 
            to="/profile" 
            className={({ isActive }) => (isActive ? 'nav-link active profile-nav-link' : 'nav-link profile-nav-link')}
          >
            <span className="profile-name-text">{formattedUsername}</span>
            <div className="profile-icon-circle">👤</div>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
