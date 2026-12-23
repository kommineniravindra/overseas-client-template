import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Wallet,
  Home,
  Briefcase,
  Calendar,
  BookOpenCheck,
  Clock,
  GraduationCap,
  MapPin,
  Sparkles,
  CheckCircle2,
  Calculator,
  Compass,
} from "lucide-react";
import { DESTINATIONS_DATA, getDestinationBySlug } from "./destinationsData";
import NotFound from "../components/NotFound";
import "../destinationsStyle/DestinationDetail.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: "easeOut" },
  }),
};

const DestinationDetail = () => {
  const { slug } = useParams();
  const country = getDestinationBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!country) {
    return <NotFound />;
  }

  const otherDestinations = DESTINATIONS_DATA.filter((d) => d.slug !== country.slug);

  const facts = [
    { icon: Wallet, label: "Typical Tuition", value: country.tuition },
    { icon: Home, label: "Est. Living Cost", value: country.living },
    { icon: Briefcase, label: "Post-Study Work", value: country.postStudyWork },
    { icon: Calendar, label: "Main Intakes", value: country.intakes },
    { icon: BookOpenCheck, label: "Typical IELTS", value: country.ielts },
    { icon: Clock, label: "Part-Time Work", value: country.partTime },
  ];

  const whatsappText = encodeURIComponent(
    `Hi! I'm interested in studying in ${country.name}. Please share suitable universities, intakes, and zero-fee counselling details.`
  );

  return (
    <div
      className="dd-page"
      style={{ "--dd-accent": country.color }}
    >
      {/* Hero Banner */}
      <section className="dd-hero">
        <img
          src={country.heroImage}
          alt={`Study in ${country.fullName}`}
          className="dd-hero-bg"
        />
        <div className="dd-hero-overlay" aria-hidden="true" />
        <div className="dd-container dd-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <nav className="dd-breadcrumb" aria-label="Breadcrumb">
              <Link to="/home">Home</Link>
              <ChevronRight size={14} />
              <span>Destinations</span>
              <ChevronRight size={14} />
              <span>{country.name}</span>
            </nav>

            <span className="dd-badge">
              <Sparkles size={14} strokeWidth={2.3} />
              <span>
                {country.code} &bull; {country.slogan}
              </span>
            </span>

            <h1 className="dd-title">
              Study in <span>{country.name}</span>
            </h1>
            <p className="dd-subtitle">{country.tagline}</p>

            <div className="dd-hero-actions">
              <Link to="/contact" className="dd-btn-primary">
                <span>Book Free Counselling</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <Link to="/tools?tab=cost" className="dd-btn-glass">
                <Calculator size={16} />
                <span>Estimate Cost &amp; EMI</span>
              </Link>
              <a
                href={`https://wa.me/919642018657?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn-whatsapp"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Advisor</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Facts Strip */}
      <section className="dd-facts-wrap">
        <div className="dd-container">
          <div className="dd-facts-grid">
            {facts.map(({ icon: Icon, label, value }, idx) => (
              <motion.div
                className="dd-fact-card"
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
              >
                <span className="dd-fact-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.2} />
                </span>
                <div>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Study */}
      <section className="dd-section">
        <div className="dd-container">
          <div className="dd-section-head">
            <span className="dd-eyebrow">Why Choose {country.name}</span>
            <h2>Key Highlights for Indian Students</h2>
          </div>

          <div className="dd-why-grid">
            {country.whyStudy.map((item, idx) => (
              <motion.div
                key={item.title}
                className="dd-why-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
              >
                <span className="dd-why-check" aria-hidden="true">
                  <CheckCircle2 size={20} strokeWidth={2.2} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses, Cities & Example Universities */}
      <section className="dd-section is-tinted">
        <div className="dd-container dd-two-col">
          <div className="dd-info-panel">
            <h3>
              <GraduationCap size={20} /> Popular Courses
            </h3>
            <div className="dd-chip-wrap">
              {country.courses.map((course) => (
                <span key={course} className="dd-chip">
                  {course}
                </span>
              ))}
            </div>

            <h3 style={{ marginTop: 26 }}>
              <MapPin size={20} /> Top Student Cities
            </h3>
            <div className="dd-chip-wrap">
              {country.cities.map((city) => (
                <span key={city} className="dd-chip is-city">
                  {city}
                </span>
              ))}
            </div>
          </div>

          <div className="dd-info-panel">
            <h3>
              <Sparkles size={20} /> Well-Known Universities
            </h3>
            <p className="dd-panel-note">
              Popular examples students frequently ask about (we shortlist based
              on your exact marks and budget):
            </p>
            <ul className="dd-uni-list">
              {country.universities.map((uni) => (
                <li key={uni}>
                  <CheckCircle2 size={16} />
                  <span>{uni}</span>
                </li>
              ))}
            </ul>
            <div className="dd-panel-actions">
              <Link to="/tools?tab=eligibility" className="dd-link-pill">
                <Compass size={15} />
                <span>Check Eligibility</span>
              </Link>
              <Link to="/tools?tab=ielts" className="dd-link-pill">
                <BookOpenCheck size={15} />
                <span>IELTS Calculator</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Pathway */}
      <section className="dd-section">
        <div className="dd-container">
          <div className="dd-section-head">
            <span className="dd-eyebrow">Simple Roadmap</span>
            <h2>Step-by-Step Process for {country.name}</h2>
          </div>

          <div className="dd-steps-grid">
            {country.steps.map((step, idx) => (
              <motion.div
                key={step.title}
                className="dd-step-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
              >
                <span className="dd-step-num">0{idx + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Switch to Other Destinations */}
      <section className="dd-switcher">
        <div className="dd-container">
          <h3>Explore Other Destinations</h3>
          <div className="dd-switch-grid">
            {otherDestinations.map((item) => (
              <Link
                key={item.slug}
                to={`/destinations/${item.slug}`}
                className="dd-switch-pill"
                style={{ "--sw-color": item.color }}
              >
                <span className="dd-switch-code">{item.code}</span>
                <span>{item.name}</span>
                <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DestinationDetail;
