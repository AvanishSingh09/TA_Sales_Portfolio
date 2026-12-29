import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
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
              <span className="brand-name" style={{ color: '#ffffff' }}>
                TALENTAXIS
              </span>
              <span className="brand-sub">SOLUTIONS</span>
            </span>
          </a>

          <div className="footer-contact">
            <span>
              <MapPin size={14} color="#49b3d1" />
              Sector 75, Noida, UP, India
            </span>
            <a href="tel:+917250154673">
              <Phone size={14} color="#49b3d1" />
              +91 72501 54673
            </a>
            <a href="mailto:info@thetalentaxis.com">
              <Mail size={14} color="#49b3d1" />
              info@thetalentaxis.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Talent Axis Solution Private Limited. All rights reserved.</span>
          <a
            href="https://thetalentaxis.com/services/seo"
            target="_blank"
            rel="noreferrer"
            style={{ color: '#67e8f9' }}
          >
            thetalentaxis.com ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
