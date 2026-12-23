import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ArrowRight,
  ChevronRight,
  Check,
  MessageCircle,
  FileText,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Users,
} from "lucide-react";
import { ALL_SERVICES } from "./serviceLinks";
import "../servicesStyle/StudentVisa.css";

const STEPS = [
  {
    num: "01",
    title: "Free Profile & Country Check",
    desc: "Tell us your education marks, preferred country, and budget. We check which student visa route fits you best.",
    tip: "Bring your latest mark sheets and passport copy.",
  },
  {
    num: "02",
    title: "Course & University Offer Letter",
    desc: "We help shortlist universities, submit clean applications, and secure your official admission offer letter.",
    tip: "Apply early to unlock more intakes and options.",
  },
  {
    num: "03",
    title: "Financial & Document Readiness",
    desc: "We give you a clear checklist for bank statements, tuition receipts, SOP, and sponsor papers so nothing is missed.",
    tip: "Keep funds and documents clearly organized.",
  },
  {
    num: "04",
    title: "Visa Application & Biometrics",
    desc: "Step-by-step guidance to fill your online visa form accurately, pay the fee, and book your biometrics slot.",
    tip: "Double-check spelling matches your passport exactly.",
  },
  {
    num: "05",
    title: "Mock Interview & Approval",
    desc: "Practice simple, clear answers for common visa officer questions so you walk into the interview feeling calm and ready.",
    tip: "Be clear about your course, goals, and funding.",
  },
];

const DOCUMENTS = [
  "Valid Passport (minimum 6 months validity)",
  "10th, 12th & Degree Academic Transcripts",
  "University Admission Offer Letter",
  "IELTS / PTE / TOEFL Scorecard",
  "Statement of Purpose (SOP)",
  "Bank Statements & Financial Sponsor Proof",
  "Passport-size Photographs",
  "Medical & Travel Insurance Details (if required)",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const StudentVisa = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);

  const toggleDoc = (doc) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  };

  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "student-visa");

  return (
    <div className="sv-page">
      {/* Hero Banner */}
      <section className="sv-hero">
        <div className="sv-hero-glow" aria-hidden="true" />
        <div className="sv-container sv-hero-grid">
          <motion.div
            className="sv-hero-copy"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="sv-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>Student Visa</span>
            </nav>

            <span className="sv-badge">
              <GraduationCap size={15} strokeWidth={2.2} />
              <span>Study Abroad Visa Support</span>
            </span>

            <h1 className="sv-title">
              Student <span>Visa</span> Guidance Made Simple
            </h1>

            <p className="sv-subtitle">
              From your admission offer letter to visa filing and interview
              practice — we guide every step clearly so you can focus on your
              studies abroad.
            </p>

            <div className="sv-hero-actions">
              <Link to="/contact" className="sv-btn-primary">
                <span>Book Free Counselling</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20need%20guidance%20for%20Student%20Visa."
                target="_blank"
                rel="noopener noreferrer"
                className="sv-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="sv-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="sv-image-frame">
              <img src="/services/visa-excellence.webp" alt="Student Visa passport and stamps" />
            </div>
            <div className="sv-float-pill">
              <CheckCircle2 size={18} />
              <span>Zero Processing Fee</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="sv-section sv-steps-section">
        <div className="sv-container">
          <motion.div
            className="sv-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="sv-kicker">
              <Sparkles size={14} /> Simple Roadmap
            </span>
            <h2 className="sv-section-title">
              Step-by-Step <span>Student Visa Process</span>
            </h2>
            <p className="sv-section-sub">
              No confusing terms — follow these 5 easy steps with our advisor beside you.
            </p>
          </motion.div>

          <div className="sv-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="sv-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="sv-step-num">{step.num}</div>
                <div className="sv-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="sv-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Document Checklist */}
      <section className="sv-section sv-docs-section">
        <div className="sv-container">
          <motion.div
            className="sv-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="sv-kicker">
              <FileText size={14} /> Interactive Checklist
            </span>
            <h2 className="sv-section-title">
              Documents to Keep <span>Ready</span>
            </h2>
            <p className="sv-section-sub">
              Click each item as you collect it ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="sv-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`sv-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="sv-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Promises Strip */}
      <section className="sv-strip">
        <div className="sv-container sv-strip-grid">
          <div className="sv-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Honest Guidance</strong>
              <p>Clear advice with zero hidden charges.</p>
            </div>
          </div>
          <div className="sv-strip-item">
            <Users size={24} />
            <div>
              <strong>1-on-1 Support</strong>
              <p>Dedicated advisor for your visa file.</p>
            </div>
          </div>
          <div className="sv-strip-item">
            <Clock size={24} />
            <div>
              <strong>Timely Updates</strong>
              <p>Stay informed at every application stage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="sv-section sv-others-section">
        <div className="sv-container">
          <h2 className="sv-others-title">Explore Other Services</h2>
          <div className="sv-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="sv-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>

          <div className="sv-cta-box">
            <div>
              <h3>Ready to Start Your Student Visa?</h3>
              <p>Visit our Macherla office or message us for free step-by-step guidance.</p>
            </div>
            <Link to="/contact" className="sv-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentVisa;
