import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Calculator,
  BookOpenCheck,
  Sparkles,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Info,
} from "lucide-react";
import EligibilityChecker from "./EligibilityChecker";
import IeltsCalculator from "./IeltsCalculator";
import CostEmiCalculator from "./CostEmiCalculator";
import "../toolsStyle/Tools.css";

const TABS = [
  {
    id: "eligibility",
    label: "Eligibility Checker",
    subtitle: "Find best-fit countries in 60s",
    icon: Compass,
    color: "#0a3e97",
  },
  {
    id: "ielts",
    label: "IELTS Band Calculator",
    subtitle: "Exact rounding & readiness",
    icon: BookOpenCheck,
    color: "#f46d0a",
  },
  {
    id: "cost",
    label: "Cost & EMI Calculator",
    subtitle: "Budget in ₹ + loan EMI",
    icon: Calculator,
    color: "#0d9488",
  },
];

const Tools = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab = TABS.some((t) => t.id === rawTab) ? rawTab : "eligibility";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSelectTab = (tabId) => {
    setSearchParams({ tab: tabId }, { replace: true });
  };

  return (
    <div className="tl-page">
      {/* Hero */}
      <section className="tl-hero">
        <div className="tl-hero-glow tl-glow-blue" aria-hidden="true" />
        <div className="tl-hero-glow tl-glow-orange" aria-hidden="true" />
        <div className="tl-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <nav className="tl-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <span>Interactive Tools</span>
            </nav>

            <span className="tl-badge">
              <Sparkles size={14} strokeWidth={2.3} />
              <span>Free Student Planning Suite</span>
            </span>

            <h1 className="tl-title">
              Smart Overseas <span>Calculators &amp; Tools</span>
            </h1>

            <p className="tl-subtitle">
              Check which countries fit your profile, calculate your official
              IELTS band score, and estimate study costs with education loan
              EMIs — all in one place.
            </p>
          </motion.div>

          {/* Interactive Tab Switcher */}
          <div className="tl-tabs" role="tablist" aria-label="Study abroad calculators">
            {TABS.map(({ id, label, subtitle, icon: Icon, color }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`tl-tab-btn ${isActive ? "is-active" : ""}`}
                  style={{ "--tl-tab-color": color }}
                  onClick={() => handleSelectTab(id)}
                >
                  <span className="tl-tab-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={2.2} />
                  </span>
                  <span className="tl-tab-text">
                    <strong>{label}</strong>
                    <small>{subtitle}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Tool Body */}
      <section className="tl-workspace">
        <div className="tl-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeTab === "eligibility" && <EligibilityChecker />}
              {activeTab === "ielts" && <IeltsCalculator />}
              {activeTab === "cost" && <CostEmiCalculator />}
            </motion.div>
          </AnimatePresence>

          {/* Honest Disclaimer */}
          <div className="tl-disclaimer">
            <Info size={18} strokeWidth={2.2} />
            <p>
              <strong>Note:</strong> All figures, exchange rates, tuition ranges,
              and country match suggestions are indicative estimates for initial
              planning. Final university entry criteria, visa funds, and bank
              interest rates vary by intake and profile — confirm with our
              Macherla advisors during your free counselling session.
            </p>
          </div>

          {/* Bottom CTA */}
          <div className="tl-cta-strip">
            <div>
              <h2>Want a Personalized Plan Based on Your Results?</h2>
              <p>
                Talk to our team for zero-processing-fee shortlisting, exact fee
                sheets, and step-by-step visa guidance.
              </p>
            </div>
            <div className="tl-cta-actions">
              <Link to="/contact" className="tl-btn-primary">
                <span>Book Free Counselling</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <a
                href="https://wa.me/919642018657?text=Hi%2C%20I%20used%20your%20online%20calculators%20and%20would%20like%20free%20guidance."
                target="_blank"
                rel="noopener noreferrer"
                className="tl-btn-whatsapp"
              >
                <MessageCircle size={17} strokeWidth={2.2} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tools;
