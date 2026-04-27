import React, { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from "lucide-react";

import "../css/Navbar.css";

import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              <Phone size={14} /> <span>+1 (800) 123-4567</span>
            </div>
            <div className="navbar-marquee-item">
              <MapPin size={14} /> <span>Global Plaza, Suite 400, NY</span>
            </div>
            <div className="navbar-marquee-item">
              <Mail size={14} /> <span>info@globaloverseas.com</span>
            </div>
            <div className="navbar-marquee-item navbar-offer">
              <span>🔥 Special Offer: 20% Off on Student Visa Processing!</span>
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
              <Phone size={14} /> <span>+1 (800) 123-4567</span>
            </div>
            <div className="navbar-marquee-item">
              <MapPin size={14} /> <span>Global Plaza, Suite 400, NY</span>
            </div>
            <div className="navbar-marquee-item">
              <Mail size={14} /> <span>info@globaloverseas.com</span>
            </div>
            <div className="navbar-marquee-item navbar-offer">
              <span>🔥 Special Offer: 20% Off on Student Visa Processing!</span>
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
              <span className="navbar-logo-text">
                GLOBAL<span>OVERSEAS</span>
              </span>
            </a>
          </div>

          <ul
            className={`navbar-nav-links ${mobileMenuOpen ? "navbar-active" : ""}`}
          >
            <li>
              <Link to="/home" className="navbar-link-active">
                HOME
              </Link>
            </li>
            <li className="navbar-dropdown">
              <Link to="/services">
                Services <ChevronDown size={14} />
              </Link>
              <ul className="navbar-dropdown-menu">
                <li>
                  <Link to="/services">Student Visa</Link>
                </li>
                <li>
                  <Link to="/services">Work Permit</Link>
                </li>
                <li>
                  <Link to="/services">PR Consultancy</Link>
                </li>
                <li>
                  <Link to="/services">IELTS Coaching</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li className="navbar-mobile-only">
              <div className="navbar-mobile-contact">
                <p>
                  <Phone size={16} /> +1 (800) 123-4567
                </p>
                <p>
                  <MapPin size={16} /> Global Plaza, Suite 400, NY
                </p>
              </div>
            </li>
          </ul>

          <div className="navbar-nav-actions">
            <button className="navbar-btn-quote">Get Free Quote</button>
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
