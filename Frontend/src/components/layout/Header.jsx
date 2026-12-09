import { useState } from 'react';
import { Link } from 'react-router-dom';
import UserMenu from '../auth/UserMenu';
import useTheme from '../../hooks/useTheme';
import useScrollSpy from '../../hooks/useScrollSpy';
import useScrolledPast from '../../hooks/useScrolledPast';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'courses', label: 'Courses' },
  { id: 'teachers', label: 'Teachers' },
  { id: 'events', label: 'Events' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];
const NAV_IDS = NAV_LINKS.map((l) => l.id);

export default function Header() {
  const { toggle } = useTheme();
  const active = useScrollSpy(NAV_IDS);
  const stuck = useScrolledPast(8);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
      <nav className="navbar navbar-expand-lg container py-2" aria-label="Primary">
        <a className="brand-logo navbar-brand" href="#home">
          <span className="brand-mark">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" /><path d="M22 10v6" /></svg>
          </span>
          Educhat<span className="brand-dot">.</span>
        </a>

        <div className="d-flex align-items-center gap-2 order-lg-last ms-lg-3">
          <button
            className="theme-toggle"
            id="themeToggle"
            type="button"
            aria-label="Toggle light and dark theme"
            title="Toggle light / dark"
            onClick={toggle}
          >
            <svg className="icon icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="icon icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>

          <a href="#enroll" className="btn-gec btn-gec-primary btn-sm-gec d-none d-sm-inline-flex">
            Apply Now
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>


          {/* profile photo -> account menu (name, email, plan, sign out) */}
          <UserMenu />

          <button
            className={`navbar-toggler${menuOpen ? '' : ' collapsed'}`}
            type="button"
            aria-controls="navMain"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="navMain">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {NAV_LINKS.map(({ id, label }) => (
              <li className="nav-item" key={id}>
                <a
                  className={`nav-link${active === id ? ' active' : ''}`}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
