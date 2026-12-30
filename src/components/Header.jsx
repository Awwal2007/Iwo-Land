import React, { useState, useEffect } from 'react';
import './css/Header.css';
import { Link, useLocation } from 'react-router-dom';
import Clock from '../components/Clock';
import backgroundImage from '../assets/Gold Background2.jpg';
import { TiHome } from 'react-icons/ti';
import { FaBars, FaTimes } from 'react-icons/fa';
import TypingEffect from './TypeAnimation';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about-iwoland', label: 'About Iwoland' },
  { path: '/leadership', label: 'Leadership' },
  { path: '/blogs', label: 'News & Updates' },
  { path: '/gallery', label: 'Gallery' },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const isActive = (path) => {
    if (path === '/') return currentPath === '/';
    if (path === '/blogs') {
      return (
        currentPath === '/blogs' ||
        currentPath.startsWith('/news/') ||
        currentPath.startsWith('/singleblog/')
      );
    }
    return currentPath === path;
  };

  return (
    <header className="site-header">
      {/* Top Utility Bar */}
      <div className="top-utility-bar">
        <div className="header-inner utility-inner">
          <Clock />
          <div className="utility-badge">Official Portal &bull; Osun State, Nigeria</div>
        </div>
      </div>

      {/* Royal Kingdom Banner */}
      <div
        className="kingdom-banner"
        style={{
          backgroundImage: `linear-gradient(120deg, rgba(20, 33, 61, 0.86) 0%, rgba(20, 33, 61, 0.62) 55%, rgba(143, 107, 41, 0.68) 100%), url(${backgroundImage})`,
        }}
      >
        <div className="header-inner kingdom-banner-inner">
          <Link to="/" className="brand-block">
            <span className="brand-eyebrow">The Ancient Kingdom of</span>
            <h1 className="brand-title">Iwo Land</h1>
            <div className="brand-motto-wrap">
              <TypingEffect />
            </div>
          </Link>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav className="main-nav-bar" aria-label="Main Navigation">
        <div className="header-inner nav-inner">
          <div className="desktop-nav">
            <Link
              to="/"
              className={`nav-link nav-home-icon ${isActive('/') ? 'active' : ''}`}
              aria-label="Home"
            >
              <TiHome size={22} />
            </Link>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mobile-nav-bar">
            <Link to="/" className="mobile-brand">
              Iwo Land
            </Link>
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            <div className="header-inner mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
