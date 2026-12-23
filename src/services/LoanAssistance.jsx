import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Landmark,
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
  Calculator,
} from "lucide-react";
import { ALL_SERVICES } from "./serviceLinks";
import "../servicesStyle/LoanAssistance.css";

const STEPS = [
  {
    num: "01",
    title: "Estimate Total Study Cost",
    desc: "Break down tuition fees, living expenses, travel, and insurance so you know the exact loan amount needed.",
    tip: "Borrow only what you truly need for comfort.",
  },
  {
    num: "02",
    title: "Compare Collateral & Non-Collateral Options",
    desc: "Understand public banks, private lenders, and NBFC options clearly — interest rates, moratorium periods, and repayment.",
    tip: "Ask about study-period grace times before EMIs start.",
  },
  {
    num: "03",
    title: "Organize Student & Co-Applicant Papers",
    desc: "We give you a neat checklist for admission letter, KYC, income proofs, and property documents (if collateral).",
    tip: "Complete files move much faster during approval.",
  },
  {
    num: "04",
    title: "File Submission & Verification",
    desc: "Guidance through lender follow-ups, clarifications, and sanction letter issuance required for your visa.",
    tip: "Keep digital PDF copies of your sanction letter.",
  },
  {
    num: "05",
    title: "Disbursement for Tuition & Visa",
    desc: "Coordinate timely disbursement directly to your university or forex account before your fee deadline.",
    tip: "Plan disbursement 2–3 weeks before visa filing.",
  },
];

const DOCUMENTS = [
  "University Admission Offer Letter & Fee Structure",
  "Student KYC (Passport, Aadhaar, PAN)",
  "Academic Transcripts & Test Scores",
  "Co-Applicant KYC & Address Proof",
  "Last 3 Years ITR / Salary Slips / Bank Statements",
  "Collateral Papers (only for secured loans)",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const LoanAssistance = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "loan-assistance");

  return (
    <div className="la-page">
      <section className="la-hero">
        <div className="la-hero-glow" aria-hidden="true" />
        <div className="la-container la-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="la-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>Loan Assistance</span>
            </nav>

            <span className="la-badge">
              <Landmark size={15} strokeWidth={2.2} />
              <span>Education Finance Help</span>
            </span>

            <h1 className="la-title">
              Education <span>Loan Assistance</span> Made Easy
            </h1>

            <p className="la-subtitle">
              Plan your overseas study funding calmly with clear bank checklists,
              side-by-side option breakdowns, and sanction-letter guidance.
            </p>

            <div className="la-hero-actions">
              <Link to="/contact" className="la-btn-primary">
                <span>Get Free Guidance</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <Link to="/tools?tab=cost" className="la-btn-secondary">
                <Calculator size={17} />
                <span>Cost &amp; EMI Tool</span>
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20need%20help%20with%20Education%20Loan%20Assistance."
                target="_blank"
                rel="noopener noreferrer"
                className="la-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="la-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="la-image-frame">
              <img src="/services/loan-assistance.webp" alt="Education loan planning and calculator" />
            </div>
            <div className="la-float-pill">
              <CheckCircle2 size={18} />
              <span>Sanction Letter Support</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="la-section la-steps-section">
        <div className="la-container">
          <motion.div
            className="la-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="la-kicker">
              <Sparkles size={14} /> Finance Steps
            </span>
            <h2 className="la-section-title">
              Simple <span>Loan Process</span>
            </h2>
            <p className="la-section-sub">
              Easy step-by-step preparation from budgeting to disbursement.
            </p>
          </motion.div>

          <div className="la-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="la-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="la-step-num">{step.num}</div>
                <div className="la-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="la-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="la-section la-docs-section">
        <div className="la-container">
          <motion.div
            className="la-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="la-kicker">
              <FileText size={14} /> Checklist
            </span>
            <h2 className="la-section-title">
              Loan File <span>Documents</span>
            </h2>
            <p className="la-section-sub">
              Check off each paper as you prepare your file ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="la-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`la-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="la-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="la-strip">
        <div className="la-container la-strip-grid">
          <div className="la-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Zero Hidden Charges</strong>
              <p>Clear guidance with full financial transparency.</p>
            </div>
          </div>
          <div className="la-strip-item">
            <Users size={24} />
            <div>
              <strong>Family-Friendly Advice</strong>
              <p>We walk parents through every term simply.</p>
            </div>
          </div>
          <div className="la-strip-item">
            <Clock size={24} />
            <div>
              <strong>Visa-Ready Timing</strong>
              <p>Aligned smoothly with your fee &amp; visa deadlines.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="la-section">
        <div className="la-container">
          <h2 className="la-others-title">Explore Other Services</h2>
          <div className="la-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="la-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="la-cta-box">
            <div>
              <h3>Need Help Planning Your Study Loan?</h3>
              <p>Connect with our Macherla office for a free checklist review.</p>
            </div>
            <Link to="/contact" className="la-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoanAssistance;
