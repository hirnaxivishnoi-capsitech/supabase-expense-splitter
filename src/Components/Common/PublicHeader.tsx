import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import BrandMark from './BrandMark';

export default function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar public-topbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <span className="brand-mark"><BrandMark /></span>
        <span>Ekvaro</span>
      </Link>

      <nav className="landing-nav" aria-label="Primary">
        <NavLink to="/features" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Features
        </NavLink>
        <NavLink to="/how-it-works" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          How it works
        </NavLink>
        <NavLink to="/guides" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          Guides
        </NavLink>
        <NavLink to="/faq" className={({ isActive }) => (isActive ? 'active' : undefined)}>
          FAQ
        </NavLink>
      </nav>

      <div className="topbar-action">
        <Link to="/login" className="secondary-action public-desktop-action">Sign in</Link>
        <Link to="/signup" className="landing-cta-sm">Get started</Link>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
          <NavLink to="/features" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Features
          </NavLink>
          <NavLink to="/how-it-works" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            How it works
          </NavLink>
          <NavLink to="/guides" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Guides
          </NavLink>
          <NavLink to="/faq" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            FAQ
          </NavLink>
          <div className="mobile-nav-divider" />
          <Link to="/login" onClick={closeMenu}>Sign in</Link>
        </nav>
      )}
    </header>
  );
}
