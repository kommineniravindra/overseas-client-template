import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Briefcase,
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
import "../servicesStyle/WorkPermit.css";

const STEPS = [
  {
    num: "01",
    title: "Eligibility & Skills Check",
    desc: "We review your education, job role, years of experience, and target country to identify the best work visa options.",
    tip: "Keep your updated resume ready before the call.",
  },
  {
    num: "02",
    title: "Country & Visa Pathway Plan",
    desc: "Understand the difference between employer-sponsored permits, post-study work visas, and job-seeker visas in simple terms.",
    tip: "Compare salary prospects and processing steps clearly.",
  },
  {
    num: "03",
    title: "Resume & Profile Guidance",
    desc: "Format your CV, cover letter, and experience proofs to match international employer expectations.",
    tip: "Highlight measurable work achievements clearly.",
  },
  {
    num: "04",
    title: "Document & Application Support",
    desc: "We verify your employment letters, degree certificates, passport, and visa forms carefully before filing.",
    tip: "Consistent dates across all letters avoid delays.",
  },
  {
    num: "05",
    title: "Approval & Relocation Readiness",
    desc: "Once approved, receive practical guidance on travel documents, initial stay planning, and settling into your new job.",
    tip: "Keep digital copies of all approvals safely backed up.",
  },
];

const DOCUMENTS = [
  "Valid Passport with blank pages",
  "Updated International-Format Resume / CV",
  "Degree & Diploma Certificates",
  "Work Experience & Relieving Letters",
  "Recent Salary Slips / Bank Statements",
  "Job Offer or Sponsorship Letter (if applicable)",
  "Language Proficiency Score (if required)",
  "Police Clearance Certificate (PCC)",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const WorkPermit = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "work-permit");

  return (
    <div className="wp-page">
      <section className="wp-hero">
        <div className="wp-hero-glow" aria-hidden="true" />
        <div className="wp-container wp-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="wp-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>Work Permit</span>
            </nav>

            <span className="wp-badge">
              <Briefcase size={15} strokeWidth={2.2} />
              <span>International Career Support</span>
            </span>

            <h1 className="wp-title">
              Work <span>Permit</span> Guidance for Global Careers
            </h1>

            <p className="wp-subtitle">
              Clear, honest guidance for skilled professionals and graduates
              exploring international work permits and overseas career moves.
            </p>

            <div className="wp-hero-actions">
              <Link to="/contact" className="wp-btn-primary">
                <span>Book Free Counselling</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20need%20guidance%20for%20Work%20Permit."
                target="_blank"
                rel="noopener noreferrer"
                className="wp-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="wp-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="wp-image-frame">
              <img src="/services/interview-prep.webp" alt="Work permit career interview" />
            </div>
            <div className="wp-float-pill">
              <CheckCircle2 size={18} />
              <span>Step-by-Step Support</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="wp-section wp-steps-section">
        <div className="wp-container">
          <motion.div
            className="wp-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="wp-kicker">
              <Sparkles size={14} /> Clear Process
            </span>
            <h2 className="wp-section-title">
              Simple <span>Work Permit Steps</span>
            </h2>
            <p className="wp-section-sub">
              Understand every stage cleanly before starting your application.
            </p>
          </motion.div>

          <div className="wp-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="wp-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="wp-step-num">{step.num}</div>
                <div className="wp-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="wp-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="wp-section wp-docs-section">
        <div className="wp-container">
          <motion.div
            className="wp-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="wp-kicker">
              <FileText size={14} /> Checklist
            </span>
            <h2 className="wp-section-title">
              Common Documents <span>Needed</span>
            </h2>
            <p className="wp-section-sub">
              Tick off items as you gather them ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="wp-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`wp-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="wp-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wp-strip">
        <div className="wp-container wp-strip-grid">
          <div className="wp-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Transparent Advice</strong>
              <p>Realistic timelines and honest eligibility checks.</p>
            </div>
          </div>
          <div className="wp-strip-item">
            <Users size={24} />
            <div>
              <strong>Personal Mentorship</strong>
              <p>1-on-1 guidance built around your experience.</p>
            </div>
          </div>
          <div className="wp-strip-item">
            <Clock size={24} />
            <div>
              <strong>Careful File Review</strong>
              <p>Every detail double-checked before submission.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wp-section">
        <div className="wp-container">
          <h2 className="wp-others-title">Explore Other Services</h2>
          <div className="wp-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="wp-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="wp-cta-box">
            <div>
              <h3>Explore Your Work Permit Options</h3>
              <p>Speak with our Macherla team for personalized international career guidance.</p>
            </div>
            <Link to="/contact" className="wp-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkPermit;
