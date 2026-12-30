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
import { featuredClients } from './data/showcaseData';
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

function getLinkedClient(serviceNumber) {
  if (serviceNumber === '01') return featuredClients[0]; // Talent Axis Solution
  if (serviceNumber === '02') return featuredClients[1]; // Shift Go Logistics
  return null;
}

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
  const activeClient = activeService ? getLinkedClient(activeService.number) : null;

  const handleNavigateService = useCallback(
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
        {/* Hero with Real Talent Axis Homepage Screenshot */}
        <section id="top" className="hero">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="hero-eyebrow">
                  <span className="hero-dot" />
                  AI-Powered Digital Growth &amp; Client Showcase
                </div>

                <h1 className="hero-title">
                  Our <span>8 Core Marketing Services</span> at a Glance
                </h1>

                <p className="hero-desc">
                  Explore Talent Axis Solution’s digital growth stack — with the real{' '}
                  <strong>Talent Axis</strong> profile built inside Card 01 and{' '}
                  <strong>Shift Go Logistics</strong> built inside Card 02.
                </p>

                <div className="hero-actions">
                  <a href="#services" className="btn-primary">
                    Explore 8 Services
                    <ArrowDown size={15} />
                  </a>
                  <a
                    href="https://wa.me/918448229262"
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
                    Real Client Cards Inside 01 &amp; 02
                  </span>
                  <span>
                    <CheckCircle2 size={14} color="#10b981" />
                    Full-Screen Detail View
                  </span>
                </div>
              </div>

              <div className="hero-visual">
                <img
                  src="/images/talentaxis-hero-ss.jpg"
                  alt="Talent Axis Solution official homepage preview"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Symmetrical 4x2 Services Grid — with Talent Axis card inside 01 & Shift Go card inside 02 */}
        <section id="services" className="services-section">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Services Overview</h2>
              <p className="section-subtitle">
                Click any card to open full-screen details — Card 01 includes the real Talent Axis
                Solution profile, and Card 02 includes the real Shift Go Logistics client profile.
              </p>
            </div>

            <div className="services-grid">
              {marketingServices.map((service) => {
                const Icon = iconMap[service.iconKey] || Search;
                const linkedClient = getLinkedClient(service.number);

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

                      {/* Embedded mini Talent Axis / Shift Go card right inside Card 01 & Card 02 */}
                      {linkedClient && (
                        <div
                          className={`mini-client-card${
                            linkedClient.id === 'shiftgo' ? ' shiftgo' : ''
                          }`}
                        >
                          <div className="mini-client-head">
                            <span className="mini-client-logo">
                              <img src={linkedClient.logo} alt={`${linkedClient.name} logo`} />
                            </span>
                            <div className="mini-client-meta">
                              <span className="mini-client-name">{linkedClient.name}</span>
                              <span className="mini-client-domain">
                                {linkedClient.websiteLabel}
                              </span>
                            </div>
                          </div>
                          <div className="mini-client-stats">
                            {linkedClient.stats.slice(0, 2).map((stat) => (
                              <span key={stat.label}>
                                <strong>{stat.value}</strong> {stat.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <ul className="service-list">
                        {service.highlights.map((item) => (
                          <li key={item}>
                            <Check size={13} strokeWidth={3} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="service-card-footer">
                        <span>
                          {linkedClient
                            ? `Open service + ${linkedClient.name}`
                            : 'Open full screen'}
                        </span>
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
                Reach out to Talent Axis Solution to discuss SEO, paid ads, content, automation, or
                a complete digital showcase like Shift Go Logistics.
              </p>
              <div className="cta-actions">
                <a
                  href="https://wa.me/918448229262"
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

      {/* Full-Screen Service View (with embedded TalentAxis card inside 01 & ShiftGo card inside 02) */}
      <ServiceDetailModal
        service={activeService}
        Icon={ActiveIcon}
        client={activeClient}
        onClose={() => setActiveServiceNumber(null)}
        onNavigate={handleNavigateService}
      />
    </div>
  );
}
