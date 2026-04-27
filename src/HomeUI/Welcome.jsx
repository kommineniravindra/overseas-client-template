import React, { useRef } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import '../Homestyle/Welcome.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { x: -30, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 60, damping: 20 }
  }
};

const cardVariantsRight = {
  hidden: { x: 50, opacity: 0, scale: 0.9 },
  visible: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 50, damping: 20, delay: 0.4 }
  }
};

const cardVariantsBottom = {
  hidden: { y: 50, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 50, damping: 20, delay: 0.6 }
  }
};

function Welcome() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="welcome-section" ref={ref}>
      <div className="welcome-container welcome-grid">
        <motion.div 
          className="welcome-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2 className="welcome-section-title" variants={itemVariants}>
            Your Gateway to <span>Global Education Excellence</span>
          </motion.h2>
          <motion.p className="welcome-section-description" variants={itemVariants}>
            At Global Overseas, we transform your international aspirations into reality. With over two decades of expertise, we provide comprehensive guidance for students and professionals seeking to expand their horizons across the globe.
          </motion.p>
          
          <motion.ul className="welcome-features" variants={containerVariants}>
            {[
              "Expert Visa Documentation",
              "Top University Admissions",
              "PR & Work Permit Support",
              "IELTS & PTE Training"
            ].map((feature, idx) => (
              <motion.li key={idx} variants={itemVariants}>
                <CheckCircle2 className="welcome-feature-icon" size={20} />
                <span>{feature}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div className="welcome-actions" variants={itemVariants}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/services" className="welcome-primary-btn">
                Our Services <ArrowRight size={18} />
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/about" className="welcome-text-btn">
                Learn More About Us
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="welcome-visual">
          <motion.div 
            className="welcome-image-card welcome-main-card"
            variants={cardVariantsRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover={{ y: -5, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.2)" }}
          >
            <div className="welcome-card-overlay"></div>
            <img src="/logo.png" alt="Global Overseas" className="welcome-card-logo" />
            <div className="welcome-card-content">
              <h3>20+ Years</h3>
              <p>Of Global Success</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="welcome-image-card welcome-stats-card"
            variants={cardVariantsBottom}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover={{ y: -5, x: 5, boxShadow: "0 25px 50px rgba(0, 0, 0, 0.2)" }}
          >
            <div className="welcome-stats-icon">
              <ShieldCheck size={32} />
            </div>
            <div className="welcome-stats-text">
              <h3>10k+</h3>
              <p>Visas Approved Yearly</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
