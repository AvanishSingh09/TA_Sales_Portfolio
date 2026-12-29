import { Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-logo" aria-label="Talent Axis Solution">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="11" stroke="#49b3d1" strokeWidth="1.6" strokeDasharray="5 2" />
              <text
                x="14"
                y="18"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="900"
                fontFamily="Inter, sans-serif"
              >
                TA
              </text>
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">TALENTAXIS</span>
            <span className="brand-sub">SOLUTIONS</span>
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
