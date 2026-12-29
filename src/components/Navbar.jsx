import { Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-logo" aria-label="Talent Axis Solutions">
          <span className="brand-logo-frame">
            <img
              src="/images/talentaxis-logo.jpg"
              alt="Talent Axis Solutions logo"
              className="brand-logo-img"
            />
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#top" className="nav-link">
            Overview
          </a>
          <a href="#services" className="nav-link">
            Services
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a href="#contact" className="btn-primary nav-cta-desktop">
            Get Consultation
          </a>
        </div>
      </div>
    </header>
  );
}
