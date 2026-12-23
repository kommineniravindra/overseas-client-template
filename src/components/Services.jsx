import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Briefcase,
  ShieldCheck,
  BookOpenCheck,
  MessageSquareHeart,
  Award,
  Landmark,
  PlaneTakeoff,
  Sparkles,
} from "lucide-react";
import { ALL_SERVICES } from "../services/serviceLinks";
import "../css/Services.css";

const ICON_MAP = {
  "student-visa": GraduationCap,
  "work-permit": Briefcase,
  "pr-consultancy": ShieldCheck,
  "ielts-coaching": BookOpenCheck,
  "career-counselling": MessageSquareHeart,
  "scholarship-guide": Award,
  "loan-assistance": Landmark,
  "post-arrival-support": PlaneTakeoff,
};

const Services = () => {
  return (
    <div className="srv-page">
      <section className="srv-hero">
        <div className="srv-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="srv-badge">
              <Sparkles size={14} strokeWidth={2.3} />
              <span>What We Offer</span>
            </span>
            <h1 className="srv-title">
              Our Overseas <span>Services</span>
            </h1>
            <p className="srv-subtitle">
              Choose any service below to explore its simple step-by-step
              process, required document checklist, and free guidance options.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="srv-list-section">
        <div className="srv-container">
          <div className="srv-grid">
            {ALL_SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.slug] || GraduationCap;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <Link
                    to={service.path}
                    className="srv-card"
                    style={{ "--srv-color": service.color }}
                  >
                    <div className="srv-card-img">
                      <img src={service.image} alt={service.title} loading="lazy" />
                      <span className="srv-card-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={2.2} />
                      </span>
                    </div>
                    <div className="srv-card-body">
                      <h2>{service.title}</h2>
                      <p>{service.summary}</p>
                      <span className="srv-card-link">
                        <span>View Step-by-Step Guide</span>
                        <ArrowRight size={15} strokeWidth={2.3} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
