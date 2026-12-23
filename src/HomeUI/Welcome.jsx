import { useRef } from "react";
import {
  GraduationCap,
  FileCheck2,
  Briefcase,
  BookOpen,
  BadgeIndianRupee,
  MapPin,
  Sparkles,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import "../Homestyle/Welcome.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 70, damping: 18 },
  },
};

const FEATURES = [
  { icon: GraduationCap, label: "University Admissions" },
  { icon: FileCheck2, label: "Visa & Documentation" },
  { icon: Briefcase, label: "Work & PR Guidance" },
  { icon: BookOpen, label: "IELTS & Prep Support" },
];

function Welcome() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="welcome-section" ref={ref}>
      <div className="welcome-container welcome-grid">
        {/* Left Copy Column */}
        <motion.div
          className="welcome-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="welcome-eyebrow" variants={itemVariants}>
            <Sparkles size={14} strokeWidth={2.3} />
            <span>It&rsquo;s Time to Fly Overseas</span>
          </motion.div>

          <motion.h2 className="welcome-section-title" variants={itemVariants}>
            Your Trusted Partner for{" "}
            <span className="welcome-title-accent">
              Global Education &amp; Visas
            </span>
          </motion.h2>

          <motion.p
            className="welcome-section-description"
            variants={itemVariants}
          >
            Established in Macherla,{" "}
            <strong>IT&rsquo;S TIME TO FLY OVERSEAS</strong> guides students,
            professionals, and travellers step by step toward international
            opportunities — with personalized advice, honest documentation
            support, and zero processing fee.
          </motion.p>

          <motion.ul className="welcome-features" variants={containerVariants}>
            {FEATURES.map(({ icon: Icon, label }) => (
              <motion.li key={label} variants={itemVariants}>
                <span className="welcome-feature-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2.2} />
                </span>
                <span>{label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right Modern Photo Showcase */}
        <motion.div
          className="welcome-visual"
          initial={{ opacity: 0, x: 32, scale: 0.96 }}
          animate={
            isInView
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: 32, scale: 0.96 }
          }
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.15 }}
        >
          <div className="welcome-photo-backdrop" aria-hidden="true" />

          <div className="welcome-photo-frame">
            <img
              src="/welcome-consult.webp"
              alt="Counselor guiding students at It's Time to Fly Overseas"
              className="welcome-photo"
              loading="lazy"
            />
          </div>

          <motion.div
            className="welcome-float-badge is-top"
            initial={{ opacity: 0, y: -14 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span className="welcome-float-icon is-blue" aria-hidden="true">
              <MapPin size={18} strokeWidth={2.2} />
            </span>
            <div>
              <strong>Macherla, AP</strong>
              <p>Local Office, Global Reach</p>
            </div>
          </motion.div>

          <motion.div
            className="welcome-float-badge is-bottom"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <span className="welcome-float-icon is-orange" aria-hidden="true">
              <BadgeIndianRupee size={20} strokeWidth={2.2} />
            </span>
            <div>
              <strong>₹0 Processing Fee</strong>
              <p>100% Honest Guidance</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Welcome;
