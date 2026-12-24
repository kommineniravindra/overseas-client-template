import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import "../Homestyle/Footer.css";

const QUICK_LINKS = [
  { label: "Home", to: "/home" },
  { label: "Services", to: "/services" },
  { label: "Tools & Calculators", to: "/tools" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const DESTINATIONS = [
  { label: "Study in USA", to: "/destinations/usa" },
  { label: "Study in UK", to: "/destinations/uk" },
  { label: "Study in Canada", to: "/destinations/canada" },
  { label: "Study in Australia", to: "/destinations/australia" },
  { label: "Study in Germany", to: "/destinations/germany" },
  { label: "Study in Ireland", to: "/destinations/ireland" },
  { label: "Study in New Zealand", to: "/destinations/new-zealand" },
  { label: "Study in Singapore", to: "/destinations/singapore" },
  { label: "Study in Malaysia", to: "/destinations/malaysia" },
  { label: "Study in France", to: "/destinations/france" },
];

const Footer = () => {
  return (
    <>
      {/* CTA Banner Cleanly Above Footer */}
      <div className="footer-cta-section">
        <div className="footer-cta-wrap">
          <div className="footer-cta-card">
            <div className="footer-cta-copy">
              <h2>Ready to Fly Overseas?</h2>
              <p>
                Book your free, zero-processing-fee counselling session with our
                Macherla advisors today.
              </p>
            </div>
            <div className="footer-cta-actions">
              <Link to="/contact" className="footer-cta-primary">
                <span>Get Free Guidance</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <a
                href="https://wa.me/919642018657"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-cta-whatsapp"
              >
                <MessageCircle size={17} strokeWidth={2.2} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-top-accent" aria-hidden="true" />
        <div className="footer-bg-pattern" aria-hidden="true" />
        <div className="footer-glow is-blue" aria-hidden="true" />
        <div className="footer-glow is-orange" aria-hidden="true" />
        <div className="footer-flights-layer" aria-hidden="true">
          <svg
            className="footer-flight-map"
            viewBox="0 0 1440 340"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Route 1: wide soaring arc across top-middle to right */}
            <path
              d="M-40 270 C280 40 760 20 1180 120 C1310 150 1400 115 1490 60"
              stroke="rgba(148,197,255,0.22)"
              strokeWidth="1.6"
              strokeDasharray="7 8"
            />
            {/* Route 2: graceful diagonal route from bottom-left to top-center */}
            <path
              d="M120 330 C420 150 720 140 1050 220 C1230 264 1340 220 1470 155"
              stroke="rgba(255,168,76,0.22)"
              strokeWidth="1.5"
              strokeDasharray="6 9"
            />
            {/* Route 3: lower sweeping international arc */}
            <path
              d="M640 340 C860 190 1120 175 1460 265"
              stroke="rgba(56,189,248,0.2)"
              strokeWidth="1.4"
              strokeDasharray="5 9"
            />

            {/* Subtle destination pin nodes */}
            <g className="footer-node">
              <circle cx="380" cy="128" r="4" fill="#38bdf8" />
              <circle cx="380" cy="128" r="11" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="1.5" className="footer-node-pulse" />
            </g>
            <g className="footer-node">
              <circle cx="790" cy="70" r="4.5" fill="#ff8a1f" />
              <circle cx="790" cy="70" r="12" stroke="#ff8a1f" strokeOpacity="0.45" strokeWidth="1.5" className="footer-node-pulse is-delayed" />
            </g>
            <g className="footer-node">
              <circle cx="1180" cy="120" r="4.5" fill="#ffd400" />
              <circle cx="1180" cy="120" r="12" stroke="#ffd400" strokeOpacity="0.4" strokeWidth="1.5" className="footer-node-pulse" />
            </g>
            <g className="footer-node">
              <circle cx="1050" cy="220" r="4" fill="#38bdf8" />
              <circle cx="1050" cy="220" r="10" stroke="#38bdf8" strokeOpacity="0.38" strokeWidth="1.5" className="footer-node-pulse is-delayed" />
            </g>
          </svg>

          {/* Animated gliding airplanes along the flight routes */}
          <svg className="footer-plane is-route-1" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
          <svg className="footer-plane is-route-2" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
          <svg className="footer-plane is-route-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
        </div>

        {/* Main Footer Columns */}
      <div className="footer-main">
        <div className="footer-container footer-grid">
          <div className="footer-col footer-brand">
            <div className="footer-logo-box">
              <img
                src="/logo.png"
                alt="It's Time to Fly Overseas"
                className="footer-logo-img"
              />
            </div>
            <p className="footer-desc">
              IT&rsquo;S TIME TO FLY OVERSEAS is an overseas education and visa
              consultancy established in Macherla, dedicated to guiding
              students, professionals, and travellers toward global
              opportunities with honesty and care.
            </p>
          </div>

          <div className="footer-col footer-quick-col">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>
                    <ChevronRight size={14} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-destinations-col">
            <h3 className="footer-col-title">Top Destinations</h3>
            <ul className="footer-links footer-links-2col">
              {DESTINATIONS.map((dest) => (
                <li key={dest.label}>
                  <Link to={dest.to}>
                    <ChevronRight size={14} />
                    <span>{dest.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Contact Details</h3>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <Phone size={15} />
                </span>
                <div>
                  <a href="tel:+919642018657">+91 9642018657</a>
                  <a href="tel:+919866289853">+91 9866289853</a>
                </div>
              </li>
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <Mail size={15} />
                </span>
                <a href="mailto:itstimetoflyoverseas02@gmail.com">
                  itstimetoflyoverseas02@gmail.com
                </a>
              </li>
              <li>
                <span className="footer-contact-icon" aria-hidden="true">
                  <MapPin size={15} />
                </span>
                <span>Macherla, Palnadu Dist, Andhra Pradesh 522426</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container footer-bottom-inner">
          <p>
            &copy; {new Date().getFullYear()} IT&rsquo;S TIME TO FLY OVERSEAS.
            All rights reserved.
          </p>
          <p>Zero Processing Fee &bull; Honest Global Guidance</p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
