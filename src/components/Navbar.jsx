import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  BookOpenCheck,
  MessageSquareHeart,
  Award,
  Landmark,
  PlaneTakeoff,
  Home,
  Layers,
  Calculator,
  Route,
  Info,
  PhoneCall,
  MessageCircle,
} from "lucide-react";

const SERVICE_MENU_ITEMS = [
  {
    title: "Student Visa",
    subtitle: "Admissions & study visas",
    path: "/services/student-visa",
    icon: GraduationCap,
    color: "#0a3e97",
  },
  {
    title: "Work Permit",
    subtitle: "Global career pathways",
    path: "/services/work-permit",
    icon: Briefcase,
    color: "#0d9488",
  },
  {
    title: "PR Consultancy",
    subtitle: "Permanent residency help",
    path: "/services/pr-consultancy",
    icon: ShieldCheck,
    color: "#4f46e5",
  },
  {
    title: "IELTS Coaching",
    subtitle: "Test prep & band scores",
    path: "/services/ielts-coaching",
    icon: BookOpenCheck,
    color: "#f46d0a",
  },
  {
    title: "Career Counselling",
    subtitle: "Free course & path advice",
    path: "/services/career-counselling",
    icon: MessageSquareHeart,
    color: "#e11d48",
  },
  {
    title: "Scholarship Guide",
    subtitle: "Merit & funding options",
    path: "/services/scholarship-guide",
    icon: Award,
    color: "#d97706",
  },
  {
    title: "Loan Assistance",
    subtitle: "Education loan checklists",
    path: "/services/loan-assistance",
    icon: Landmark,
    color: "#0284c7",
  },
  {
    title: "Post-Arrival Support",
    subtitle: "Stay & travel orientation",
    path: "/services/post-arrival-support",
    icon: PlaneTakeoff,
    color: "#7c3aed",
  },
];

import "../css/Navbar.css";

import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { pathname } = useLocation();

  const isHomeActive = pathname === "/" || pathname === "/home";
  const isServicesActive = pathname.startsWith("/services");
  const isProcessActive = pathname.startsWith("/process");
  const isToolsActive = pathname.startsWith("/tools");
  const isAboutActive = pathname.startsWith("/about");
  const isContactActive = pathname.startsWith("/contact");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`navbar-wrapper ${isScrolled ? "navbar-scrolled" : ""} ${
        mobileMenuOpen ? "navbar-menu-open" : ""
      }`}
    >
      {/* Top Bar */}
      <div className="navbar-top-bar">
        <div className="navbar-top-bar-marquee">
          <div className="navbar-marquee-content">
            {/* Group 1 */}
            <div className="navbar-marquee-item">
              <Phone size={14} /> <span>9642018657, 9866289853</span>
            </div>
            <div className="navbar-marquee-item">
              <MapPin size={14} /> <span>Macherla, Palnadu Dist, Andhra Pradesh 522426</span>
            </div>
            <div className="navbar-marquee-item">
              <Mail size={14} /> <span>itstimetoflyoverseas02@gmail.com</span>
            </div>
            <div className="navbar-marquee-item navbar-offer">
              <span>🔥 Zero Processing Fee</span>
            </div>
            <div className="navbar-marquee-item">
              <div className="navbar-social-links">
                <a href="#" aria-label="Facebook">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>

            {/* Group 2 (Duplicate for seamless loop) */}
            <div className="navbar-marquee-item">
              <Phone size={14} /> <span>9642018657, 9866289853</span>
            </div>
            <div className="navbar-marquee-item">
              <MapPin size={14} /> <span>Macherla, Palnadu Dist, Andhra Pradesh 522426</span>
            </div>
            <div className="navbar-marquee-item">
              <Mail size={14} /> <span>itstimetoflyoverseas02@gmail.com</span>
            </div>
            <div className="navbar-marquee-item navbar-offer">
              <span>🔥 Zero Processing Fee</span>
            </div>
            <div className="navbar-marquee-item">
              <div className="navbar-social-links">
                <a href="#" aria-label="Facebook">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar-main-nav">
        {/* Subtle Animated Flight Layer on Right Side */}
        <div className="navbar-flight-layer" aria-hidden="true">
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="navbar-flight-svg"
          >
            <defs>
              <path
                id="navRouteOrange"
                d="M 880 60 Q 1120 4 1460 28"
              />
              <path
                id="navRouteBlue"
                d="M 960 12 Q 1200 66 1470 20"
              />
            </defs>

            <use
              href="#navRouteOrange"
              stroke="rgba(244, 109, 10, 0.28)"
              strokeWidth="1.6"
              strokeDasharray="6 7"
              className="navbar-flight-dash"
            />
            <use
              href="#navRouteBlue"
              stroke="rgba(10, 62, 151, 0.22)"
              strokeWidth="1.4"
              strokeDasharray="5 7"
              className="navbar-flight-dash is-slow"
            />

            {/* Pin node */}
            <circle cx="1125" cy="30" r="3" fill="#f46d0a" opacity="0.55" />
            <circle
              cx="1125"
              cy="30"
              r="7"
              stroke="#f46d0a"
              strokeWidth="1.2"
              className="navbar-flight-pulse"
            />

            {/* Animated Orange Jet */}
            <g fill="#f46d0a">
              <path
                d="M -6 -1.5 L -1 -1.5 L -3.5 -6 L -1.5 -6 L 2 -1.5 L 5.5 -1.5 C 6.8 -1.5 7.4 -0.7 7.4 0 C 7.4 0.7 6.8 1.5 5.5 1.5 L 2 1.5 L -1.5 6 L -3.5 6 L -1 1.5 L -6 1.5 L -7.6 3.5 L -8.9 3.5 L -7.9 0 L -8.9 -3.5 L -7.6 -3.5 Z"
              />
              <animateMotion
                dur="9s"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href="#navRouteOrange" />
              </animateMotion>
            </g>

            {/* Animated Royal Blue Jet */}
            <g fill="#0a3e97" opacity="0.88">
              <path
                d="M -5.5 -1.3 L -0.9 -1.3 L -3.1 -5.2 L -1.3 -5.2 L 1.8 -1.3 L 4.8 -1.3 C 6 -1.3 6.6 -0.6 6.6 0 C 6.6 0.6 6 1.3 4.8 1.3 L 1.8 1.3 L -1.3 5.2 L -3.1 5.2 L -0.9 1.3 L -5.5 1.3 L -6.8 3 L -8 3 L -7.1 0 L -8 -3 L -6.8 -3 Z"
              />
              <animateMotion
                dur="11.5s"
                begin="3.5s"
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href="#navRouteBlue" />
              </animateMotion>
            </g>
          </svg>
        </div>

        <div className="navbar-container navbar-nav-content">
          <div className="navbar-logo">
            <a href="/">
              <img
                src="/logo.png"
                alt="Global Overseas Logo"
                className="navbar-logo-img"
              />
            </a>
          </div>

          <ul
            className={`navbar-nav-links ${mobileMenuOpen ? "navbar-active" : ""}`}
          >
            <li className="navbar-mobile-only navbar-drawer-header">
              <span>Navigation</span>
              <button
                type="button"
                className="navbar-drawer-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </li>
            <li>
              <Link
                to="/home"
                className={isHomeActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="navbar-link-icon" aria-hidden="true">
                  <Home size={18} strokeWidth={2.2} />
                </span>
                <span>Home</span>
              </Link>
            </li>
            <li
              className={`navbar-dropdown ${mobileServicesOpen ? "is-mobile-open" : ""}`}
            >
              <div className="navbar-dropdown-trigger">
                <Link
                  to="/services"
                  className={isServicesActive ? "navbar-link-active" : ""}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="navbar-link-icon" aria-hidden="true">
                    <Layers size={18} strokeWidth={2.2} />
                  </span>
                  <span>Services</span>
                  <ChevronDown size={15} strokeWidth={2.4} className="navbar-desktop-chevron" />
                </Link>
                <button
                  type="button"
                  className="navbar-mobile-expand"
                  aria-label="Toggle services submenu"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <ChevronDown size={18} strokeWidth={2.3} />
                </button>
              </div>
              <ul className="navbar-dropdown-menu">
                {SERVICE_MENU_ITEMS.map(({ title, subtitle, path, icon: Icon, color }) => (
                  <li key={title}>
                    <Link
                      to={path}
                      className="navbar-dropdown-item"
                      style={{ "--dd-color": color }}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileServicesOpen(false);
                      }}
                    >
                      <span className="navbar-dropdown-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={2.2} />
                      </span>
                      <span className="navbar-dropdown-text">
                        <strong>{title}</strong>
                        <small>{subtitle}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link
                to="/process"
                className={isProcessActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="navbar-link-icon" aria-hidden="true">
                  <Route size={18} strokeWidth={2.2} />
                </span>
                <span>Process</span>
              </Link>
            </li>
            <li>
              <Link
                to="/tools"
                className={isToolsActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="navbar-link-icon" aria-hidden="true">
                  <Calculator size={18} strokeWidth={2.2} />
                </span>
                <span>Tools</span>
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={isAboutActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="navbar-link-icon" aria-hidden="true">
                  <Info size={18} strokeWidth={2.2} />
                </span>
                <span>About Us</span>
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={isContactActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="navbar-link-icon" aria-hidden="true">
                  <PhoneCall size={18} strokeWidth={2.2} />
                </span>
                <span>Contact Us</span>
              </Link>
            </li>
            <li className="navbar-mobile-only navbar-mobile-contact-item">
              <div className="navbar-mobile-contact">
                <a href="tel:+919642018657" className="navbar-mobile-contact-row">
                  <span className="navbar-contact-badge" aria-hidden="true">
                    <Phone size={15} />
                  </span>
                  <span>+91 9642018657, 9866289853</span>
                </a>
                <a
                  href="mailto:itstimetoflyoverseas02@gmail.com"
                  className="navbar-mobile-contact-row"
                >
                  <span className="navbar-contact-badge" aria-hidden="true">
                    <Mail size={15} />
                  </span>
                  <span>itstimetoflyoverseas02@gmail.com</span>
                </a>
                <div className="navbar-mobile-contact-row">
                  <span className="navbar-contact-badge" aria-hidden="true">
                    <MapPin size={15} />
                  </span>
                  <span>Macherla, Palnadu Dist, Andhra Pradesh 522426</span>
                </div>
              </div>
            </li>
          </ul>

          <div className="navbar-nav-actions">
            <div className="navbar-right-widget">
              <a href="tel:+919642018657" className="navbar-helpline">
                <span className="navbar-helpline-icon" aria-hidden="true">
                  <Phone size={15} strokeWidth={2.4} />
                </span>
                <span className="navbar-helpline-text">
                  <small>Free Helpline</small>
                  <strong>+91 9642018657</strong>
                </span>
              </a>
              <span className="navbar-right-divider" aria-hidden="true" />
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20would%20like%20free%20overseas%20counselling."
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-right-wa"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <MessageCircle size={18} strokeWidth={2.3} />
              </a>
            </div>
            <button
              className="navbar-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="navbar-mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Navbar;
