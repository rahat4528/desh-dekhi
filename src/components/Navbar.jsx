import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { useSavedPlaces } from '../hooks/useSavedPlaces';

export function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const { wishlistIds, visitedIds } = useSavedPlaces();
  const menuButtonRef = useRef(null);

  // Derive open state from the current pathname so route changes close the drawer without an effect
  const menuOpen = openPath === pathname;
  const savedCount = new Set([...wishlistIds, ...visitedIds]).size;

  // Close mobile menu on Escape and return focus to the menu button
  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const navLinkClass = ({ isActive }) =>
    isActive ? 'nav-link nav-link-active' : 'nav-link';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Desh Dekhi Home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">
            <span className="brand-name">Desh Dekhi</span>
            <span className="brand-bn" lang="bn">দেশ দেখি</span>
          </span>
        </Link>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span className="theme-toggle-text">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
            <span>Menu</span>
          </button>
        </div>

        <nav
          id="primary-navigation"
          className={`site-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={navLinkClass} onClick={() => setOpenPath(null)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/places" className={navLinkClass} onClick={() => setOpenPath(null)}>
                All Places
              </NavLink>
            </li>
            <li>
              <NavLink to="/my-places" className={navLinkClass} onClick={() => setOpenPath(null)}>
                My Places{savedCount > 0 ? ` (${savedCount})` : ''}
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClass} onClick={() => setOpenPath(null)}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
