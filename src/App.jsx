import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Phone,
  Search,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ServiceDetailModal from './components/ServiceDetailModal';
import { marketingServices } from './data/servicesData';

const iconMap = {
  search: Search,
  mousePointer: MousePointerClick,
  megaphone: Megaphone,
  trendingUp: TrendingUp,
  share2: Share2,
  fileText: FileText,
  messageSquare: MessageSquare,
  shieldCheck: ShieldCheck,
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('ta-palette-theme') || 'light';
  });
  const [activeServiceNumber, setActiveServiceNumber] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('ta-palette-theme', theme);
  }, [theme]);

  const activeService =
    marketingServices.find((item) => item.number === activeServiceNumber) || null;
  const ActiveIcon = activeService ? iconMap[activeService.iconKey] || Search : Search;

  const handleNavigate = useCallback(
    (direction) => {
      if (!activeServiceNumber) return;
      const currentIdx = marketingServices.findIndex((item) => item.number === activeServiceNumber);
      const nextIdx = (currentIdx + direction + marketingServices.length) % marketingServices.length;
      setActiveServiceNumber(marketingServices[nextIdx].number);
    },
    [activeServiceNumber]
  );

  return (
    <div>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        {/* Symmetrical 2-Column Hero */}
        <section id="top" className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="hero-eyebrow">
                  <span className="hero-dot" />
                  Digital &amp; Performance Marketing with AI
                </div>

                <h1 className="hero-title">
                  Our <span>8 Core Marketing Services</span> at a Glance
                </h1>

                <p className="hero-desc">
                  A clean, visual summary of Talent Axis Solution’s digital growth stack — covering
                  AI-ready SEO, paid media, social management, content, marketing automation, and
                  reputation management.
                </p>

                <div className="hero-actions">
                  <a href="#services" className="btn-primary">
                    Explore 8 Services
                    <ArrowDown size={15} />
                  </a>
                  <a
                    href="https://wa.me/917250154673"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-emerald"
                  >
                    <MessageCircle size={16} />
                    WhatsApp Us
                  </a>
                </div>

                <div className="hero-meta">
                  <span>
                    <CheckCircle2 size={14} color="#10b981" />
                    8 Focused Services
                  </span>
                  <span>
                    <CheckCircle2 size={14} color="#10b981" />
                    Full-Screen Detail View
                  </span>
                  <span>
                    <CheckCircle2 size={14} color="#10b981" />
                    100% In-House Execution
                  </span>
                </div>
              </div>

              <div className="hero-visual">
                <img
                  src="/images/hero-marketing.jpg"
                  alt="Digital and performance marketing with AI dashboard illustration"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Symmetrical 4x2 Services Grid */}
        <section id="services" className="services-section">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Services Overview</h2>
              <p className="section-subtitle">
                Click any card below to open it in full screen with deliverables, channels, and
                expected outcomes.
              </p>
            </div>

            <div className="services-grid">
              {marketingServices.map((service) => {
                const Icon = iconMap[service.iconKey] || Search;
                return (
                  <button
                    key={service.number}
                    type="button"
                    className="service-card"
                    onClick={() => setActiveServiceNumber(service.number)}
                  >
                    <div className="service-media">
                      <img src={service.image} alt={service.imageAlt} loading="lazy" />
                      <span className="service-num-overlay">{service.number}</span>
                    </div>

                    <div className="service-card-body">
                      <div className="service-title-row">
                        <span className="service-icon">
                          <Icon size={17} />
                        </span>
                        <h3 className="service-title">{service.title}</h3>
                      </div>

                      <p className="service-summary">{service.summary}</p>

                      <ul className="service-list">
                        {service.highlights.map((item) => (
                          <li key={item}>
                            <Check size={13} strokeWidth={3} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="service-card-footer">
                        <span>Open full screen</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="cta-section">
          <div className="container">
            <div className="cta-card">
              <h2 className="cta-title">Need Help Growing Your Digital Channels?</h2>
              <p className="cta-desc">
                Reach out to discuss the right mix of SEO, paid ads, content, automation, or
                reputation management for your business.
              </p>
              <div className="cta-actions">
                <a
                  href="https://wa.me/917250154673"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-emerald"
                >
                  <MessageCircle size={16} />
                  WhatsApp — Get Started
                </a>
                <a href="tel:+917250154673" className="cta-call">
                  <Phone size={15} />
                  Call +91 72501 54673
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ServiceDetailModal
        service={activeService}
        Icon={ActiveIcon}
        onClose={() => setActiveServiceNumber(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
