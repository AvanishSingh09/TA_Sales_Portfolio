import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Target,
  X,
} from 'lucide-react';

export default function ServiceDetailModal({ service, Icon, client, onClose, onNavigate }) {
  const scrollBodyRef = useRef(null);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [service?.number]);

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

          <span className="fs-counter">
            SERVICE {service.number} OF 08{client ? ` · ${client.name.toUpperCase()}` : ''}
          </span>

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
      <div className="fs-scroll-body" ref={scrollBodyRef}>
        <div className="container">
          {/* Service Summary Hero */}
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

          {/* Embedded Real Client Profile Card (Card 01: TalentAxis, Card 02: Shift Go) */}
          {client && (
            <div className="embedded-client-section">
              <div className="embedded-divider">
                <span className="fs-section-label" style={{ marginBottom: 0 }}>
                  {client.id === 'talentaxis'
                    ? 'Featured Company Profile · Live Data'
                    : 'Featured Client Profile · Live Data'}
                </span>
              </div>

              <div className="embedded-client-card">
                <div className="fs-hero" style={{ marginBottom: 24 }}>
                  <div>
                    <div className="client-logo-bar" style={{ marginBottom: 14 }}>
                      <span className="client-logo-badge">
                        <img src={client.logo} alt={`${client.name} logo`} />
                      </span>
                      <span
                        className="channel-chip"
                        style={
                          client.id === 'shiftgo'
                            ? {
                                color: '#ea580c',
                                borderColor: 'rgba(249, 115, 22, 0.35)',
                                background: 'rgba(249, 115, 22, 0.1)',
                              }
                            : undefined
                        }
                      >
                        {client.badge}
                      </span>
                      <span className="client-domain">{client.websiteLabel}</span>
                    </div>

                    <h3 className="client-name" style={{ fontSize: 28, marginBottom: 6 }}>
                      {client.legalName}
                    </h3>
                    <p className="fs-tagline" style={{ color: client.accentColor }}>
                      “{client.tagline}”
                    </p>
                    <p className="fs-overview" style={{ fontSize: 14.5 }}>
                      {client.summary}
                    </p>

                    <div className="client-stats-grid">
                      {client.stats.map((stat) => (
                        <div key={stat.label} className="client-stat-box">
                          <div className="client-stat-val">{stat.value}</div>
                          <div className="client-stat-lbl">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`fs-image-wrap screenshot${client.id === 'shiftgo' ? ' dark-shot' : ''}`}
                  >
                    <img src={client.image} alt={client.imageAlt} />
                  </div>
                </div>

                {/* Mission / Vision or Core Promise / Safety */}
                <div className="fs-two-col" style={{ marginBottom: 20 }}>
                  <div className="fs-info-box">
                    <div className="fs-info-head">
                      <Target size={16} />
                      {client.id === 'shiftgo' ? 'Core Promise' : 'Mission'}
                    </div>
                    <p>{client.mission}</p>
                  </div>
                  <div className="fs-info-box outcome">
                    <div className="fs-info-head">
                      <Sparkles size={16} />
                      {client.id === 'shiftgo' ? 'Transparency & Safety' : 'Vision'}
                    </div>
                    <p>{client.vision}</p>
                  </div>
                </div>

                {/* Products (TalentAxis) or 4-Step Moving Process (ShiftGo) */}
                {client.products && (
                  <div style={{ marginBottom: 22 }}>
                    <h4 className="fs-section-label">4 Live Flagship Products</h4>
                    <div className="fs-card-grid-4">
                      {client.products.map((prod) => (
                        <div key={prod.title} className="fs-sub-card">
                          <span className="fs-sub-tag">{prod.tag}</span>
                          <h5 className="fs-sub-title">{prod.title}</h5>
                          <p className="fs-sub-desc">{prod.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {client.process && (
                  <div style={{ marginBottom: 22 }}>
                    <h4 className="fs-section-label">4-Step Moving Process</h4>
                    <div className="fs-card-grid-4">
                      {client.process.map((item) => (
                        <div key={item.step} className="fs-sub-card">
                          <span className="fs-sub-tag">Step {item.step}</span>
                          <h5 className="fs-sub-title">{item.title}</h5>
                          <p className="fs-sub-desc">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Core Services / Relocation Services */}
                <div style={{ marginBottom: 22 }}>
                  <h4 className="fs-section-label">{client.offeringsTitle}</h4>
                  <div className="fs-offerings-grid">
                    {client.offerings.map((item) => (
                      <div key={item.title} className="fs-offering-item">
                        <CheckCircle2
                          size={17}
                          color="#10b981"
                          style={{ flexShrink: 0, marginTop: 2 }}
                        />
                        <div>
                          <div className="fs-offering-title">{item.title}</div>
                          <p className="fs-sub-desc">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clients / Cities + Contact Details */}
                <div className="fs-details-grid" style={{ marginBottom: 0 }}>
                  <div className="fs-sub-card" style={{ padding: 20 }}>
                    <h4 className="fs-section-label">{client.highlightsTitle}</h4>
                    <div className="fs-chip-row" style={{ marginBottom: 14 }}>
                      {client.chips.map((chip) => (
                        <span key={chip} className="channel-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                    <p className="fs-sub-desc">{client.extraNote}</p>
                  </div>

                  <div className="fs-sub-card" style={{ padding: 20 }}>
                    <h4 className="fs-section-label">Verified Contact Details</h4>
                    <div className="fs-contact-stack">
                      {client.contact.addresses.map((addr) => (
                        <div key={addr.label} className="fs-contact-row">
                          <MapPin
                            size={16}
                            color="var(--text-accent)"
                            style={{ flexShrink: 0, marginTop: 2 }}
                          />
                          <div>
                            <strong>{addr.label}:</strong> {addr.text}
                          </div>
                        </div>
                      ))}
                      <div className="fs-contact-row">
                        <Phone
                          size={16}
                          color="var(--text-accent)"
                          style={{ flexShrink: 0, marginTop: 2 }}
                        />
                        <a href={`tel:${client.contact.phone.replace(/\s+/g, '')}`}>
                          {client.contact.phone}
                        </a>
                      </div>
                      <div className="fs-contact-row">
                        <Mail
                          size={16}
                          color="var(--text-accent)"
                          style={{ flexShrink: 0, marginTop: 2 }}
                        />
                        <a href={`mailto:${client.contact.email}`}>{client.contact.email}</a>
                      </div>
                      <div className="fs-contact-row">
                        <Clock
                          size={16}
                          color="var(--text-accent)"
                          style={{ flexShrink: 0, marginTop: 2 }}
                        />
                        <span>{client.contact.hours}</span>
                      </div>
                    </div>

                    {client.contact.extraPhones.length > 0 && (
                      <div className="fs-city-phones">
                        {client.contact.extraPhones.map((item) => (
                          <a
                            key={item.city}
                            href={`tel:${item.number.replace(/\s+/g, '')}`}
                            className="fs-city-phone-chip"
                          >
                            <strong>{item.city}:</strong> {item.number}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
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
              href={client ? client.website : details.url}
              target="_blank"
              rel="noreferrer"
              className="btn-outline fs-action-btn"
            >
              {client ? `Visit ${client.websiteLabel}` : 'Visit Website'}
              <ExternalLink size={13} />
            </a>
            <a
              href={`tel:${(client ? client.contact.phone : '+91 72501 54673').replace(/\s+/g, '')}`}
              className="btn-outline fs-action-btn"
            >
              <Phone size={13} />
              Call Now
            </a>
            <a
              href={`https://wa.me/${client ? client.contact.whatsapp : '917250154673'}?text=${encodeURIComponent(
                `Hi, I would like to know more about ${client ? client.name : service.title}.`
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
