import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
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
import "../servicesStyle/ScholarshipGuide.css";

const STEPS = [
  {
    num: "01",
    title: "Check Scholarship Eligibility",
    desc: "We look at your academic scores, test results, projects, and target country to spot scholarships you qualify for.",
    tip: "Many universities offer automatic merit awards.",
  },
  {
    num: "02",
    title: "Match University & External Grants",
    desc: "Explore tuition discounts, departmental bursaries, and government-backed funding options side by side.",
    tip: "Always check early-bird deadlines carefully.",
  },
  {
    num: "03",
    title: "Write a Strong Scholarship Essay",
    desc: "Get clear structure tips so your story, achievements, and future goals stand out honestly to reviewers.",
    tip: "Specific examples make your essay memorable.",
  },
  {
    num: "04",
    title: "Collect References & Submit Early",
    desc: "Organize recommendation letters, transcripts, and clean application forms well before the closing date.",
    tip: "Submit at least 1–2 weeks before the deadline.",
  },
  {
    num: "05",
    title: "Accept Award & Reduce Fees",
    desc: "Review scholarship renewal conditions carefully so your tuition benefit continues smoothly each semester.",
    tip: "Maintain required GPA/attendance for renewals.",
  },
];

const DOCUMENTS = [
  "Academic Transcripts & Percentage Proofs",
  "University Offer / Application Reference",
  "IELTS / PTE / TOEFL Scorecard",
  "Scholarship Statement / Motivation Essay",
  "Letters of Recommendation (LORs)",
  "Achievements, Awards & Project Certificates",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const ScholarshipGuide = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "scholarship-guide");

  return (
    <div className="sg-page">
      <section className="sg-hero">
        <div className="sg-hero-glow" aria-hidden="true" />
        <div className="sg-container sg-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="sg-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>Scholarship Guide</span>
            </nav>

            <span className="sg-badge">
              <Award size={15} strokeWidth={2.2} />
              <span>Merit &amp; Funding Support</span>
            </span>

            <h1 className="sg-title">
              Scholarship <span>Guide</span> to Lower Tuition
            </h1>

            <p className="sg-subtitle">
              Discover university merit grants and partial fee waivers with
              simple step-by-step help preparing standout applications.
            </p>

            <div className="sg-hero-actions">
              <Link to="/contact" className="sg-btn-primary">
                <span>Check Scholarships</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20want%20to%20know%20about%20Scholarships."
                target="_blank"
                rel="noopener noreferrer"
                className="sg-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="sg-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="sg-image-frame">
              <img src="/services/scholarship-guide.webp" alt="Graduation cap celebration at university" />
            </div>
            <div className="sg-float-pill">
              <CheckCircle2 size={18} />
              <span>Merit Grant Matching</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="sg-section sg-steps-section">
        <div className="sg-container">
          <motion.div
            className="sg-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="sg-kicker">
              <Sparkles size={14} /> Funding Roadmap
            </span>
            <h2 className="sg-section-title">
              Simple <span>Scholarship Steps</span>
            </h2>
            <p className="sg-section-sub">
              Apply smartly and on time to maximize your chances of tuition support.
            </p>
          </motion.div>

          <div className="sg-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="sg-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="sg-step-num">{step.num}</div>
                <div className="sg-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="sg-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-section sg-docs-section">
        <div className="sg-container">
          <motion.div
            className="sg-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="sg-kicker">
              <FileText size={14} /> Checklist
            </span>
            <h2 className="sg-section-title">
              Scholarship <span>Documents</span>
            </h2>
            <p className="sg-section-sub">
              Tick off items you already have ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="sg-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`sg-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="sg-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sg-strip">
        <div className="sg-container sg-strip-grid">
          <div className="sg-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Real Deadlines</strong>
              <p>Track closing dates so you never miss an intake.</p>
            </div>
          </div>
          <div className="sg-strip-item">
            <Users size={24} />
            <div>
              <strong>Essay Guidance</strong>
              <p>Present your strengths clearly and honestly.</p>
            </div>
          </div>
          <div className="sg-strip-item">
            <Clock size={24} />
            <div>
              <strong>Lower Study Costs</strong>
              <p>Combine scholarships smartly with education budgets.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-section">
        <div className="sg-container">
          <h2 className="sg-others-title">Explore Other Services</h2>
          <div className="sg-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="sg-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="sg-cta-box">
            <div>
              <h3>See Which Scholarships You Qualify For</h3>
              <p>Share your marks with our Macherla advisors for a free scholarship scan.</p>
            </div>
            <Link to="/contact" className="sg-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScholarshipGuide;
