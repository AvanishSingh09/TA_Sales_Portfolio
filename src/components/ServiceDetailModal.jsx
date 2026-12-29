import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Phone,
  Sparkles,
  Target,
  X,
} from 'lucide-react';

export default function ServiceDetailModal({ service, Icon, onClose, onNavigate }) {
  useEffect(() => {
    if (!service) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose, onNavigate]);

  if (!service) return null;

  const { details } = service;

  return (
    <div
      className="fs-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fs-service-title"
    >
      {/* Sticky Full-Screen Top Navigation */}
      <div className="fs-topbar">
        <div className="fs-topbar-inner">
          <button type="button" className="fs-back-btn" onClick={onClose}>
            <ArrowLeft size={15} />
            Back to Services
          </button>

          <span className="fs-counter">SERVICE {service.number} OF 08</span>

          <div className="fs-top-actions">
            <button
              type="button"
              className="fs-close"
              onClick={onClose}
              aria-label="Close full-screen service view"
            >
              <X size={19} />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Body (scrollbar hidden) */}
      <div className="fs-scroll-body">
        <div className="container">
          <div className="fs-hero">
            <div>
              <div className="fs-title-row">
                <span className="fs-icon">
                  <Icon size={26} />
                </span>
                <h2 id="fs-service-title" className="fs-title">
                  {service.title}
                </h2>
              </div>

              <p className="fs-overview">{details.overview}</p>

              <div className="fs-chip-row">
                {details.channels.map((channel) => (
                  <span key={channel} className="channel-chip">
                    {channel}
                  </span>
                ))}
              </div>
            </div>

            <div className="fs-image-wrap">
              <img src={service.image} alt={service.imageAlt} />
            </div>
          </div>

          <div className="fs-details-grid">
            <div className="fs-panel">
              <h3 className="fs-section-label">What’s Included in This Service</h3>
              <ul className="fs-deliverables">
                {details.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fs-side-stack">
              <div className="fs-info-box">
                <div className="fs-info-head">
                  <Target size={16} />
                  Best Suited For
                </div>
                <p>{details.idealFor}</p>
              </div>
              <div className="fs-info-box outcome">
                <div className="fs-info-head">
                  <Sparkles size={16} />
                  Expected Outcome
                </div>
                <p>{details.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fs-bottombar">
        <div className="fs-bottombar-inner">
          <div className="fs-nav-group">
            <button
              type="button"
              className="btn-outline fs-action-btn"
              onClick={() => onNavigate(-1)}
            >
              <ArrowLeft size={14} />
              Previous Service
            </button>
            <button
              type="button"
              className="btn-outline fs-action-btn"
              onClick={() => onNavigate(1)}
            >
              Next Service
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="fs-cta-group">
            <a
              href={details.url}
              target="_blank"
              rel="noreferrer"
              className="btn-outline fs-action-btn"
            >
              Visit Website
              <ExternalLink size={13} />
            </a>
            <a href="tel:+917250154673" className="btn-outline fs-action-btn">
              <Phone size={13} />
              Call Now
            </a>
            <a
              href={`https://wa.me/917250154673?text=${encodeURIComponent(
                `Hi, I would like to know more about ${service.title}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn-emerald fs-action-btn"
            >
              <MessageCircle size={14} />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
