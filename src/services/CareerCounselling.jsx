import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MessageSquareHeart,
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
  Compass,
} from "lucide-react";
import { ALL_SERVICES } from "./serviceLinks";
import "../servicesStyle/CareerCounselling.css";

const STEPS = [
  {
    num: "01",
    title: "Friendly One-on-One Discussion",
    desc: "Sit down in person at Macherla or over a call. We listen carefully to your interests, strengths, and career dreams.",
    tip: "Parents are always welcome to join the session.",
  },
  {
    num: "02",
    title: "Academic & Budget Review",
    desc: "We look honestly at your marks, backlogs (if any), work experience, and total comfortable budget.",
    tip: "No judgement — every profile has good options.",
  },
  {
    num: "03",
    title: "Best Country Comparison",
    desc: "Compare tuition costs, part-time work rules, living expenses, and post-study stay-back options side by side.",
    tip: "Pick the country that fits both your goals and budget.",
  },
  {
    num: "04",
    title: "Course & University Shortlist",
    desc: "Receive a clear list of matching courses and accredited universities grouped into safe, target, and ambitious choices.",
    tip: "Focus on programs with strong job demand.",
  },
  {
    num: "05",
    title: "Action Plan & Next Steps",
    desc: "Walk away with a clear calendar covering English tests, application dates, loan planning, and visa timing.",
    tip: "Starting early keeps everything calm and stress-free.",
  },
];

const DOCUMENTS = [
  "10th, 12th / Intermediate & Degree Marks",
  "List of Preferred Countries (if any)",
  "Rough Education Budget Estimate",
  "Current Resume (if you have work experience)",
  "English Test Score (if already taken)",
  "Any Questions About Courses or Stay-Back Rules",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const CareerCounselling = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "career-counselling");

  return (
    <div className="cc-page">
      <section className="cc-hero">
        <div className="cc-hero-glow" aria-hidden="true" />
        <div className="cc-container cc-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="cc-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>Career Counselling</span>
            </nav>

            <span className="cc-badge">
              <MessageSquareHeart size={15} strokeWidth={2.2} />
              <span>Free Personalized Guidance</span>
            </span>

            <h1 className="cc-title">
              Career <span>Counselling</span> You Can Trust
            </h1>

            <p className="cc-subtitle">
              Not sure which course or country is right for you? Get calm,
              honest, zero-fee counselling built around your future goals.
            </p>

            <div className="cc-hero-actions">
              <Link to="/contact" className="cc-btn-primary">
                <span>Book Free Session</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <Link to="/tools?tab=eligibility" className="cc-btn-secondary">
                <Compass size={17} />
                <span>Eligibility Checker</span>
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20want%20to%20book%20free%20Career%20Counselling."
                target="_blank"
                rel="noopener noreferrer"
                className="cc-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="cc-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="cc-image-frame">
              <img src="/services/career-counselling.webp" alt="Advisor guiding students during counselling" />
            </div>
            <div className="cc-float-pill">
              <CheckCircle2 size={18} />
              <span>100% Free Session</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="cc-section cc-steps-section">
        <div className="cc-container">
          <motion.div
            className="cc-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="cc-kicker">
              <Sparkles size={14} /> How We Help
            </span>
            <h2 className="cc-section-title">
              Simple <span>Counselling Steps</span>
            </h2>
            <p className="cc-section-sub">
              Leave with total clarity on your best overseas path.
            </p>
          </motion.div>

          <div className="cc-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="cc-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="cc-step-num">{step.num}</div>
                <div className="cc-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="cc-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="cc-section cc-docs-section">
        <div className="cc-container">
          <motion.div
            className="cc-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="cc-kicker">
              <FileText size={14} /> Helpful Checklist
            </span>
            <h2 className="cc-section-title">
              What to Bring <span>Along</span>
            </h2>
            <p className="cc-section-sub">
              Optional items that make your session extra useful ({checkedDocs.length} / {DOCUMENTS.length} ready).
            </p>
          </motion.div>

          <div className="cc-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`cc-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="cc-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cc-strip">
        <div className="cc-container cc-strip-grid">
          <div className="cc-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Zero Pressure</strong>
              <p>Honest guidance tailored to your family&rsquo;s comfort.</p>
            </div>
          </div>
          <div className="cc-strip-item">
            <Users size={24} />
            <div>
              <strong>Parents Welcome</strong>
              <p>We answer every family question clearly and patiently.</p>
            </div>
          </div>
          <div className="cc-strip-item">
            <Clock size={24} />
            <div>
              <strong>Quick Clarity</strong>
              <p>Walk out with a realistic, easy-to-follow roadmap.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cc-section">
        <div className="cc-container">
          <h2 className="cc-others-title">Explore Other Services</h2>
          <div className="cc-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="cc-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="cc-cta-box">
            <div>
              <h3>Book Your Free Counselling Today</h3>
              <p>Visit us in Macherla or schedule a phone call whenever you are ready.</p>
            </div>
            <Link to="/contact" className="cc-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerCounselling;
