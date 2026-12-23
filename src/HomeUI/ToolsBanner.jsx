import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Compass,
  BookOpenCheck,
  Calculator,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import "../Homestyle/ToolsBanner.css";

const TOOL_CARDS = [
  {
    id: "eligibility",
    title: "Eligibility Checker",
    desc: "Answer 4 quick questions to see which countries best match your marks, English score, and budget.",
    cta: "Check My Eligibility",
    path: "/tools?tab=eligibility",
    icon: Compass,
    color: "#0a3e97",
  },
  {
    id: "ielts",
    title: "IELTS Band Calculator",
    desc: "Calculate your official overall band score from raw scores or bands and compare country readiness.",
    cta: "Calculate Band Score",
    path: "/tools?tab=ielts",
    icon: BookOpenCheck,
    color: "#f46d0a",
  },
  {
    id: "cost",
    title: "Cost & Loan EMI Calculator",
    desc: "Estimate tuition and living costs in ₹ & local currency, plus monthly education loan EMIs.",
    cta: "Estimate Budget & EMI",
    path: "/tools?tab=cost",
    icon: Calculator,
    color: "#0d9488",
  },
];

const ToolsBanner = () => {
  return (
    <section className="tb-section">
      <div className="tb-container">
        <div className="tb-header">
          <span className="tb-eyebrow">
            <Sparkles size={14} strokeWidth={2.3} />
            <span>Free Interactive Tools</span>
          </span>
          <h2 className="tb-title">
            Plan Smarter Before You <span>Apply</span>
          </h2>
          <p className="tb-subtitle">
            Use our free student calculators to check eligibility, estimate
            IELTS scores, and plan your overseas budget in minutes.
          </p>
        </div>

        <div className="tb-grid">
          {TOOL_CARDS.map(({ id, title, desc, cta, path, icon: Icon, color }, idx) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                to={path}
                className="tb-card"
                style={{ "--tb-color": color }}
              >
                <span className="tb-card-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={2.2} />
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="tb-card-cta">
                  <span>{cta}</span>
                  <ArrowRight size={16} strokeWidth={2.4} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsBanner;
