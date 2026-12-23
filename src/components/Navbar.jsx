import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Send,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  BookOpenCheck,
  MessageSquareHeart,
  Award,
  Landmark,
  PlaneTakeoff,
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
  const { pathname } = useLocation();

  const isHomeActive = pathname === "/" || pathname === "/home";
  const isServicesActive = pathname.startsWith("/services");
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

  return (
    <header className={`navbar-wrapper ${isScrolled ? "navbar-scrolled" : ""}`}>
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
            <li>
              <Link
                to="/home"
                className={isHomeActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li className="navbar-dropdown">
              <Link
                to="/services"
                className={isServicesActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                Services <ChevronDown size={15} strokeWidth={2.4} />
              </Link>
              <ul className="navbar-dropdown-menu">
                {SERVICE_MENU_ITEMS.map(({ title, subtitle, path, icon: Icon, color }) => (
                  <li key={title}>
                    <Link
                      to={path}
                      className="navbar-dropdown-item"
                      style={{ "--dd-color": color }}
                      onClick={() => setMobileMenuOpen(false)}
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
                to="/tools"
                className={isToolsActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                Tools
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={isAboutActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={isContactActive ? "navbar-link-active" : ""}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </li>
            <li className="navbar-mobile-only">
              <div className="navbar-mobile-contact">
                <p>
                  <Phone size={16} /> 9642018657, 9866289853
                </p>
                <p>
                  <Mail size={16} /> itstimetoflyoverseas02@gmail.com
                </p>
                <p>
                  <MapPin size={16} /> Macherla, Palnadu Dist, Andhra Pradesh 522426
                </p>
              </div>
            </li>
          </ul>

          <div className="navbar-nav-actions">
            <Link to="/contact" className="navbar-btn-quote">
              <Send size={15} strokeWidth={2.3} />
              <span>Get Free Guidance</span>
            </Link>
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
