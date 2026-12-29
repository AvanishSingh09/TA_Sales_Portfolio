import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <a href="#top" className="brand-logo" aria-label="Talent Axis Solutions">
            <span className="brand-logo-frame brand-logo-frame-dark">
              <img
                src="/images/talentaxis-logo.jpg"
                alt="Talent Axis Solutions logo"
                className="brand-logo-img brand-logo-img-footer"
              />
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
