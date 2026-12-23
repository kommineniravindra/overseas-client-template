import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  Check,
  MessageCircle,
  FileText,
  Sparkles,
  CheckCircle2,
  Clock,
  Users,
} from "lucide-react";
import { ALL_SERVICES } from "./serviceLinks";
import "../servicesStyle/PrConsultancy.css";

const STEPS = [
  {
    num: "01",
    title: "PR Eligibility Assessment",
    desc: "We check your age, education, work experience, and language level to see which countries offer the strongest PR pathways.",
    tip: "Countries differ greatly in their points systems.",
  },
  {
    num: "02",
    title: "Points & Strategy Plan",
    desc: "Learn clearly how points are calculated and simple ways to improve your score through exams, education, or experience.",
    tip: "Small language score boosts can add big points.",
  },
  {
    num: "03",
    title: "Skills Assessment & Exams",
    desc: "Guidance on preparing required English tests and getting your academic/work credentials officially assessed.",
    tip: "Start credential evaluation early to save time.",
  },
  {
    num: "04",
    title: "Expression of Interest & Documentation",
    desc: "Careful review of your experience letters, marital/family records, and funds before submitting your PR profile.",
    tip: "Ensure every document matches your profile claims.",
  },
  {
    num: "05",
    title: "Final Filing & Settlement Prep",
    desc: "Support through medicals, police clearance, final submission, and practical settlement planning for your move.",
    tip: "Keep PCC and medical results up to date.",
  },
];

const DOCUMENTS = [
  "Valid Passport & Identity Proof",
  "Academic Degrees & ECA / Credential Reports",
  "IELTS / PTE / Language Test Results",
  "Detailed Work Experience & Tax/Pay Proofs",
  "Skills Assessment Confirmation (if required)",
  "Police Clearance Certificates (PCC)",
  "Proof of Settlement Funds",
  "Birth / Marriage Certificates (if applying with family)",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const PrConsultancy = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "pr-consultancy");

  return (
    <div className="pr-page">
      <section className="pr-hero">
        <div className="pr-hero-glow" aria-hidden="true" />
        <div className="pr-container pr-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="pr-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>PR Consultancy</span>
            </nav>

            <span className="pr-badge">
              <ShieldCheck size={15} strokeWidth={2.2} />
              <span>Permanent Residency Guidance</span>
            </span>

            <h1 className="pr-title">
              PR <span>Consultancy</span> Explained Simply
            </h1>

            <p className="pr-subtitle">
              Plan your long-term international future with realistic points
              checks, structured documentation help, and clear PR pathways.
            </p>

            <div className="pr-hero-actions">
              <Link to="/contact" className="pr-btn-primary">
                <span>Check Your Eligibility</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20need%20guidance%20for%20PR%20Consultancy."
                target="_blank"
                rel="noopener noreferrer"
                className="pr-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="pr-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="pr-image-frame">
              <img src="/services/pr-immigration.webp" alt="PR Consultancy immigration passport" />
            </div>
            <div className="pr-float-pill">
              <CheckCircle2 size={18} />
              <span>Clear Points Roadmap</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pr-section pr-steps-section">
        <div className="pr-container">
          <motion.div
            className="pr-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="pr-kicker">
              <Sparkles size={14} /> Step-by-Step
            </span>
            <h2 className="pr-section-title">
              Simple <span>PR Pathway Process</span>
            </h2>
            <p className="pr-section-sub">
              Easy-to-understand milestones from eligibility check to final filing.
            </p>
          </motion.div>

          <div className="pr-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="pr-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="pr-step-num">{step.num}</div>
                <div className="pr-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="pr-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="pr-section pr-docs-section">
        <div className="pr-container">
          <motion.div
            className="pr-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="pr-kicker">
              <FileText size={14} /> Interactive Checklist
            </span>
            <h2 className="pr-section-title">
              Typical PR <span>Documents</span>
            </h2>
            <p className="pr-section-sub">
              Check off each document as you prepare it ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="pr-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`pr-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="pr-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pr-strip">
        <div className="pr-container pr-strip-grid">
          <div className="pr-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Honest Points Check</strong>
              <p>Realistic advice — no false guarantees.</p>
            </div>
          </div>
          <div className="pr-strip-item">
            <Users size={24} />
            <div>
              <strong>Individual &amp; Family Files</strong>
              <p>Clear guidance for solo or family applications.</p>
            </div>
          </div>
          <div className="pr-strip-item">
            <Clock size={24} />
            <div>
              <strong>Organized Checklists</strong>
              <p>Stay ahead of every deadline smoothly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pr-section">
        <div className="pr-container">
          <h2 className="pr-others-title">Explore Other Services</h2>
          <div className="pr-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="pr-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="pr-cta-box">
            <div>
              <h3>Thinking About Permanent Residency?</h3>
              <p>Book a free session at our Macherla office to understand your options clearly.</p>
            </div>
            <Link to="/contact" className="pr-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrConsultancy;
