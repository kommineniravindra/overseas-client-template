import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  User,
  Globe,
  MessageSquareText,
  ChevronDown,
  ShieldCheck,
  Handshake,
  Plane,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import "../css/Contact.css";

const SERVICES = [
  "Student Visa",
  "Work Permit",
  "PR Consultancy",
  "IELTS Coaching",
  "Career Counselling",
  "Scholarship Guide",
  "Loan Assistance",
  "Post-Arrival Support",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
  };

  const whatsappText = encodeURIComponent(
    `Hello! My name is ${formData.name || "a prospective student"}.${
      formData.service ? ` I am interested in ${formData.service}.` : ""
    }${formData.message ? ` ${formData.message}` : ""}`
  );

  return (
    <section className="contact-page">
      {/* Main Content Grid */}
      <div className="contact-inner">
        {/* Left Column: Heading, Details, Tagline */}
        <div className="contact-left">
          <div>
            <h1 className="contact-heading">
              Get in Touch
              <br />
              with{" "}
              <span className="contact-heading-highlight">
                Us
                <svg
                  className="contact-heading-underline"
                  viewBox="0 0 180 22"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 17C48 6 122 3 176 9"
                    stroke="#f46d0a"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="contact-subtitle">
              Have questions? We&rsquo;re here to help you plan your
              international education journey.
            </p>

            <ul className="contact-details">
              <li className="contact-detail-item">
                <span className="contact-icon-circle" aria-hidden="true">
                  <Phone size={20} strokeWidth={2.2} />
                </span>
                <div className="contact-detail-text">
                  <a href="tel:+919642018657" className="contact-detail-link">
                    +91 9642018657
                  </a>
                  <a href="tel:+919866289853" className="contact-detail-link">
                    +91 9866289853
                  </a>
                </div>
              </li>

              <li className="contact-detail-item">
                <span className="contact-icon-circle" aria-hidden="true">
                  <Mail size={20} strokeWidth={2.2} />
                </span>
                <div className="contact-detail-text">
                  <a
                    href="mailto:itstimetoflyoverseas02@gmail.com"
                    className="contact-detail-link"
                  >
                    itstimetoflyoverseas02@gmail.com
                  </a>
                </div>
              </li>

              <li className="contact-detail-item">
                <span className="contact-icon-circle" aria-hidden="true">
                  <MapPin size={20} strokeWidth={2.2} />
                </span>
                <div className="contact-detail-text">
                  <span className="contact-detail-address">
                    Macherla, Palnadu Dist, Andhra Pradesh 522426
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-tagline">
            <p className="contact-tagline-top">Your Overseas Dreams...</p>
            <p className="contact-tagline-bottom">
              Our Commitment!
              <svg
                className="contact-tagline-underline"
                viewBox="0 0 260 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 13C72 4 176 3 256 9"
                  stroke="#f46d0a"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </p>
          </div>
        </div>

        {/* Center Spacer to Showcase Plane, Landmarks & Students */}
        <div className="contact-center-spacer" aria-hidden="true" />

        {/* Right Column: Floating Contact Form Card */}
        <div className="contact-form-wrapper">
          <div className="contact-form-badge">
            <Send size={17} strokeWidth={2.2} />
            <span>Send Us a Message</span>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <div className="contact-success-icon">
                  <CheckCircle2 size={32} />
                </div>
                <h3>Thank You, {formData.name || "Friend"}!</h3>
                <p>
                  We&rsquo;ve received your inquiry. Our education consultant
                  will contact you shortly on{" "}
                  <strong>{formData.phone || formData.email}</strong>.
                </p>
                <div className="contact-success-actions">
                  <a
                    href={`https://wa.me/919642018657?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-whatsapp-btn"
                  >
                    <MessageCircle size={18} />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    className="contact-reset-btn"
                    onClick={handleReset}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-input-group">
                  <span className="contact-input-icon" aria-hidden="true">
                    <User size={18} />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name *"
                    className="contact-input"
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <span className="contact-input-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email *"
                    className="contact-input"
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <span className="contact-input-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your Mobile Number *"
                    className="contact-input"
                    required
                  />
                </div>

                <div className="contact-input-group">
                  <span className="contact-input-icon" aria-hidden="true">
                    <Globe size={18} />
                  </span>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="contact-select"
                    aria-label="Select Service"
                  >
                    <option value="">Select Service</option>
                    {SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="contact-select-arrow" />
                </div>

                <div className="contact-input-group is-textarea">
                  <span className="contact-input-icon" aria-hidden="true">
                    <MessageSquareText size={18} />
                  </span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message *"
                    className="contact-textarea"
                    rows={3}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  <Send size={17} strokeWidth={2.2} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Floating Trust Highlights Pill Bar */}
      <div className="contact-trust-wrapper">
        <div className="contact-trust-bar">
          <div className="contact-trust-item">
            <span className="contact-trust-icon" aria-hidden="true">
              <Globe size={30} strokeWidth={1.8} />
            </span>
            <p className="contact-trust-text">
              Global Study
              <br />
              Opportunities
            </p>
          </div>

          <div className="contact-trust-item">
            <span className="contact-trust-icon" aria-hidden="true">
              <ShieldCheck size={30} strokeWidth={1.8} />
            </span>
            <p className="contact-trust-text">
              Expert Guidance
              <br />
              at Every Step
            </p>
          </div>

          <div className="contact-trust-item">
            <span className="contact-trust-icon" aria-hidden="true">
              <Handshake size={30} strokeWidth={1.8} />
            </span>
            <p className="contact-trust-text">
              Trusted Consultancy
              <br />
              for Your Global Journey
            </p>
          </div>

          <div className="contact-trust-item">
            <span className="contact-trust-icon" aria-hidden="true">
              <Plane size={30} strokeWidth={1.8} />
            </span>
            <p className="contact-trust-text">
              Turn Your Dreams
              <br />
              into Reality
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
