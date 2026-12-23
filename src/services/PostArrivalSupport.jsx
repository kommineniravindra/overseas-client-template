import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PlaneTakeoff,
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
import "../servicesStyle/PostArrivalSupport.css";

const STEPS = [
  {
    num: "01",
    title: "Pre-Departure Briefing",
    desc: "Learn baggage rules, climate packing tips, currency/forex cards, and essential documents to carry in your cabin bag.",
    tip: "Never pack your passport or offer letter in check-in luggage.",
  },
  {
    num: "02",
    title: "Accommodation Planning",
    desc: "Compare on-campus halls, student residences, and shared housing safely before you fly.",
    tip: "Verify contracts carefully before paying deposits.",
  },
  {
    num: "03",
    title: "Airport Arrival & Pickup Tips",
    desc: "Know what to expect at immigration counters, how to reach your residence, and local transport apps to install.",
    tip: "Keep your university address saved offline on your phone.",
  },
  {
    num: "04",
    title: "Local Setup Essentials",
    desc: "Simple checklist for getting your local SIM card, student bank account, transit pass, and health registration.",
    tip: "Complete university orientation week to meet peers.",
  },
  {
    num: "05",
    title: "Settle In & Grow Confidently",
    desc: "Ongoing encouragement and guidance as you adjust to classes, part-time work rules, and life in your new city.",
    tip: "Always stay aware of student visa work-hour limits.",
  },
];

const DOCUMENTS = [
  "Original Passport & Valid Visa Copy",
  "Printed University Offer & Confirmation Letter",
  "Flight Tickets & Travel Insurance Copy",
  "Accommodation Booking Confirmation",
  "Forex Card / Initial Emergency Cash",
  "Prescription Medicines & Adapter Plugs",
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const PostArrivalSupport = () => {
  const [checkedDocs, setCheckedDocs] = useState([]);
  const toggleDoc = (doc) =>
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc]
    );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== "post-arrival-support");

  return (
    <div className="pa-page">
      <section className="pa-hero">
        <div className="pa-hero-glow" aria-hidden="true" />
        <div className="pa-container pa-hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <nav className="pa-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} />
              <span>Post-Arrival Support</span>
            </nav>

            <span className="pa-badge">
              <PlaneTakeoff size={15} strokeWidth={2.2} />
              <span>Travel &amp; Settlement Guide</span>
            </span>

            <h1 className="pa-title">
              Post-Arrival <span>Support</span> After You Land
            </h1>

            <p className="pa-subtitle">
              Our care doesn&rsquo;t stop at your visa approval — prepare calmly
              for airport arrival, housing, SIM cards, and settling into campus life.
            </p>

            <div className="pa-hero-actions">
              <Link to="/contact" className="pa-btn-primary">
                <span>Get Travel Checklist</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20need%20Post-Arrival%20Support%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="pa-btn-secondary"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="pa-hero-visual"
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="pa-image-frame">
              <img src="/services/post-arrival.webp" alt="Travelers arriving with luggage at airport" />
            </div>
            <div className="pa-float-pill">
              <CheckCircle2 size={18} />
              <span>Ready to Fly Abroad</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pa-section pa-steps-section">
        <div className="pa-container">
          <motion.div
            className="pa-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="pa-kicker">
              <Sparkles size={14} /> Journey Checklist
            </span>
            <h2 className="pa-section-title">
              Simple <span>Departure &amp; Arrival Steps</span>
            </h2>
            <p className="pa-section-sub">
              Feel prepared and supported from packing your bags to your first week abroad.
            </p>
          </motion.div>

          <div className="pa-timeline">
            {STEPS.map((step, index) => (
              <motion.article
                key={step.num}
                className="pa-step-card"
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <div className="pa-step-num">{step.num}</div>
                <div className="pa-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="pa-step-tip">Tip: {step.tip}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="pa-section pa-docs-section">
        <div className="pa-container">
          <motion.div
            className="pa-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
          >
            <span className="pa-kicker">
              <FileText size={14} /> Packing &amp; Travel Check
            </span>
            <h2 className="pa-section-title">
              Carry-On <span>Essentials</span>
            </h2>
            <p className="pa-section-sub">
              Tick off items before heading to the airport ({checkedDocs.length} / {DOCUMENTS.length} packed).
            </p>
          </motion.div>

          <div className="pa-docs-grid">
            {DOCUMENTS.map((doc) => {
              const isChecked = checkedDocs.includes(doc);
              return (
                <button
                  type="button"
                  key={doc}
                  onClick={() => toggleDoc(doc)}
                  className={`pa-doc-item ${isChecked ? "is-checked" : ""}`}
                >
                  <span className="pa-doc-box" aria-hidden="true">
                    {isChecked && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span>{doc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pa-strip">
        <div className="pa-container pa-strip-grid">
          <div className="pa-strip-item">
            <ShieldCheck size={24} />
            <div>
              <strong>Safe Planning</strong>
              <p>Clear guidance to avoid housing or travel stress.</p>
            </div>
          </div>
          <div className="pa-strip-item">
            <Users size={24} />
            <div>
              <strong>Ongoing Support</strong>
              <p>Just a call or WhatsApp message away anytime.</p>
            </div>
          </div>
          <div className="pa-strip-item">
            <Clock size={24} />
            <div>
              <strong>Smooth First Week</strong>
              <p>Quick checklist for SIM, bank &amp; campus onboarding.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pa-section">
        <div className="pa-container">
          <h2 className="pa-others-title">Explore Other Services</h2>
          <div className="pa-others-grid">
            {otherServices.map((item) => (
              <Link key={item.slug} to={item.path} className="pa-other-pill">
                <span>{item.title}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <div className="pa-cta-box">
            <div>
              <h3>Flying Soon? Get Our Free Checklist</h3>
              <p>Reach out to our Macherla team for a calm, step-by-step departure briefing.</p>
            </div>
            <Link to="/contact" className="pa-btn-primary">
              <span>Contact Us Today</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PostArrivalSupport;
