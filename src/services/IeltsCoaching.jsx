import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpenCheck,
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
import "../servicesStyle/IeltsCoaching.css";

const STEPS = [
  {
    num: "01",
    title: "Choose the Right Exam & Target Band",
    desc: "We help you pick between IELTS, PTE, or TOEFL based on your target country and university entry score.",
    tip: "Most universities accept band 6.0–7.0 equivalent.",
  },
  {
    num: "02",
    title: "Baseline Diagnostic Assessment",
    desc: "Identify your current comfort level across Listening, Reading, Writing, and Speaking so training focuses where it matters most.",
    tip: "Knowing weak spots early speeds up progress.",
  },
  {
    num: "03",
    title: "Structured Module Practice",
    desc: "Daily guided practice covering essay structure, time management in Reading, listening cues, and fluent speaking.",
    tip: "Consistent 1-hour practice beats cramming.",
  },
  {
    num: "04",
    title: "Full Mock Tests & Feedback",
    desc: "Timed practice tests with clear feedback on grammar, vocabulary, pronunciation, and scoring patterns.",
    tip: "Review mistakes after every single mock test.",
  },
  {
    num: "05",
    title: "Exam Booking & Test-Day Tips",
    desc: "Help choosing a convenient test center and date, plus simple tips to stay calm and confident on exam day.",
    tip: "Carry your exact original passport to the exam hall.",
  },
];

const DOCUMENTS = [
  "Original Valid Passport (mandatory for exam booking)",
  "Preferred Test Choice (IELTS / PTE / TOEFL)",
  "Target Band Score from University Checklist",
  "Quiet Space & Headphones for Listening Practice",
  "Dedicated Notebook for Vocabulary & Speaking Prompts",
  "Exam Registration Confirmation Receipt",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const IeltsCoaching = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "ielts-coaching");

  return (
    <div className="ie-page">
      <section className="ie-hero">
        <div className="ie-hero-glow" aria-hidden="true" />
        <div className="ie-container ie-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="ie-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>IELTS Coaching</span>
            </nav>

            <span className="ie-badge">
              <BookOpenCheck size={15} strokeWidth={2.2} />
              <span>IELTS • PTE • TOEFL Prep</span>
            </span>

            <h1 className="ie-title">
              IELTS <span>Coaching</span> &amp; Score Strategy
            </h1>

            <p className="ie-subtitle">
              Simple, practical test preparation strategies across all four
              skills so you can achieve the score needed for your dream campus.
            </p>

            <div className="ie-hero-actions">
              <Link to="/contact" className="ie-btn-primary">
                <span>Start Free Guidance</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <Link to="/tools?tab=ielts" className="ie-btn-secondary">
                <Calculator size={17} />
                <span>IELTS Calculator</span>
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20want%20details%20about%20IELTS%20Coaching."
                target="_blank"
                rel="noopener noreferrer"
                className="ie-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="ie-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="ie-image-frame">
              <img src="/services/test-preparation.webp" alt="Student studying for IELTS in library" />
            </div>
            <div className="ie-float-pill">
              <CheckCircle2 size={18} />
              <span>All 4 Skills Covered</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="ie-section ie-steps-section">
        <div className="ie-container">
          <motion.div
            className="ie-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="ie-kicker">
              <Sparkles size={14} /> Prep Roadmap
            </span>
            <h2 className="ie-section-title">
              Simple <span>5-Step Test Plan</span>
            </h2>
            <p className="ie-section-sub">
              Clear preparation from your first practice test to exam day.
            </p>
          </motion.div>

          <div className="ie-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="ie-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="ie-step-num">{step.num}</div>
                <div className="ie-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="ie-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="ie-section ie-docs-section">
        <div className="ie-container">
          <motion.div
            className="ie-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="ie-kicker">
              <FileText size={14} /> Readiness Check
            </span>
            <h2 className="ie-section-title">
              Exam Prep <span>Checklist</span>
            </h2>
            <p className="ie-section-sub">
              Track your preparation essentials ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="ie-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`ie-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="ie-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ie-strip">
        <div className="ie-container ie-strip-grid">
          <div className="ie-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Simple Strategies</strong>
              <p>Clear methods for Reading, Writing, Listening &amp; Speaking.</p>
            </div>
          </div>
          <div className="ie-strip-item">
            <Users size={24} />
            <div>
              <strong>Personal Feedback</strong>
              <p>Focus directly on the areas that raise your score.</p>
            </div>
          </div>
          <div className="ie-strip-item">
            <Clock size={24} />
            <div>
              <strong>Flexible Timing</strong>
              <p>Easy guidance aligned to your university intake.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ie-section">
        <div className="ie-container">
          <h2 className="ie-others-title">Explore Other Services</h2>
          <div className="ie-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="ie-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="ie-cta-box">
            <div>
              <h3>Ready to Boost Your Band Score?</h3>
              <p>Talk with our team in Macherla for a personalized exam plan.</p>
            </div>
            <Link to="/contact" className="ie-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IeltsCoaching;
