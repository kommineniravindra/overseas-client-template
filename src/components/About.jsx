import { Link } from "react-router-dom";
import {
  Building2,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  HeartHandshake,
  Award,
  Smile,
  Sparkles,
  Target,
  Eye,
  Briefcase,
  FileCheck2,
  PlaneTakeoff,
  BadgePercent,
  Compass,
  Users,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import "../css/About.css";

const CORE_VALUES = [
  {
    label: "Trust & Transparency",
    icon: ShieldCheck,
  },
  {
    label: "Professional Guidance",
    icon: GraduationCap,
  },
  {
    label: "Personalized Support",
    icon: HeartHandshake,
  },
  {
    label: "Commitment to Excellence",
    icon: Award,
  },
  {
    label: "Client Satisfaction",
    icon: Smile,
  },
];

const SUPPORT_PILLARS = [
  {
    icon: GraduationCap,
    title: "Overseas Education",
    desc: "Course selection, university shortlisting, and application guidance tailored to your academic background and future goals.",
  },
  {
    icon: FileCheck2,
    title: "Documentation & Visa Support",
    desc: "Careful document review, SOP guidance, financial checklists, and thorough visa file preparation for a smooth submission.",
  },
  {
    icon: Briefcase,
    title: "Professionals & Work Pathways",
    desc: "Structured advice and consultation for skilled professionals exploring international work and career opportunities.",
  },
  {
    icon: PlaneTakeoff,
    title: "Pre-Departure & Travel Guidance",
    desc: "Practical orientation covering travel planning, accommodation tips, and arrival readiness so you fly with confidence.",
  },
];

const WHY_CHOOSE = [
  {
    icon: BadgePercent,
    title: "Zero Processing Fee",
    desc: "Honest consultation with zero hidden processing charges.",
  },
  {
    icon: Compass,
    title: "End-to-End Guidance",
    desc: "From your first counselling session through visa approval and departure.",
  },
  {
    icon: Users,
    title: "Personalized Attention",
    desc: "Dedicated one-on-one support built around your profile and ambitions.",
  },
  {
    icon: CheckCircle2,
    title: "Transparent Process",
    desc: "Clear timelines, realistic advice, and updates at every milestone.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free Counselling",
    desc: "Share your goals, education background, and preferred destination with our team.",
  },
  {
    step: "02",
    title: "Pathway Selection",
    desc: "Shortlist the right country, university, course, or visa route for your profile.",
  },
  {
    step: "03",
    title: "Applications & Docs",
    desc: "Prepare strong applications and verify every required document carefully.",
  },
  {
    step: "04",
    title: "Visa & Fly Ready",
    desc: "Complete visa filing support, interview prep, and pre-departure briefing.",
  },
];

const About = () => {
  return (
    <div className="about-wrapper">
      {/* Hero Banner */}
      <section className="about-page">
        <div className="about-inner">
          <div className="about-content">
            <div className="about-eyebrow">
              <Building2 size={15} strokeWidth={2.2} />
              <span>About Our Company</span>
            </div>

            <h1 className="about-heading">
              YOUR GLOBAL JOURNEY
              <br />
              STARTS{" "}
              <span className="about-heading-highlight">
                HERE!
                <svg
                  className="about-heading-underline"
                  viewBox="0 0 180 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 15C48 5 122 3 176 9"
                    stroke="#f46d0a"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="about-text">
              <span className="about-brand">IT&rsquo;S TIME TO FLY OVERSEAS</span>{" "}
              is an overseas education and visa consultancy established in
              Macherla, dedicated to guiding students, professionals, and
              travellers towards international opportunities.
            </p>

            <p className="about-text">
              We provide personalized consultation, application guidance,
              documentation assistance, and visa process support to help
              individuals pursue their global ambitions.
            </p>

            <div className="about-actions">
              <Link to="/contact" className="about-btn-primary">
                <span>Start Your Journey</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
              <Link to="/services" className="about-btn-secondary">
                <span>Explore Services</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Floating Core Values Bar */}
        <div className="about-values-wrapper">
          <div className="about-values-badge">
            <Sparkles size={15} strokeWidth={2.2} />
            <span>Our Core Values</span>
          </div>

          <div className="about-values-bar">
            {CORE_VALUES.map(({ label, icon: Icon }) => (
              <div className="about-value-item" key={label}>
                <span className="about-value-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2.1} />
                </span>
                <p className="about-value-text">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-section about-mv-section">
        <div className="about-section-container">
          <div className="about-mv-grid">
            <article className="about-mv-card">
              <div className="about-mv-icon is-blue" aria-hidden="true">
                <Target size={26} strokeWidth={2.1} />
              </div>
              <span className="about-mv-tag">Our Purpose</span>
              <h2 className="about-mv-title">Our Mission</h2>
              <p className="about-mv-desc">
                To empower students, professionals, and travellers from Macherla
                and across Andhra Pradesh with honest, reliable, and
                personalized overseas guidance — simplifying every step from
                initial counselling to successful international departure.
              </p>
            </article>

            <article className="about-mv-card">
              <div className="about-mv-icon is-orange" aria-hidden="true">
                <Eye size={26} strokeWidth={2.1} />
              </div>
              <span className="about-mv-tag is-orange">Our Direction</span>
              <h2 className="about-mv-title">Our Vision</h2>
              <p className="about-mv-desc">
                To be the region&rsquo;s most trusted overseas education and
                visa consultancy, known for integrity, transparency, zero
                processing fee commitment, and helping every client achieve
                their global dreams with confidence.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* What We Do / Support Pillars */}
      <section className="about-section about-pillars-section">
        <div className="about-section-container">
          <div className="about-section-header">
            <span className="about-section-kicker">How We Help You</span>
            <h2 className="about-section-title">
              Complete Guidance for Your{" "}
              <span className="about-accent">Global Goals</span>
            </h2>
            <p className="about-section-subtitle">
              Whether you are applying to an international university, preparing
              your visa file, or planning your move abroad, our team supports
              you at every stage.
            </p>
          </div>

          <div className="about-pillars-grid">
            {SUPPORT_PILLARS.map(({ icon: Icon, title, desc }) => (
              <article className="about-pillar-card" key={title}>
                <div className="about-pillar-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={2.1} />
                </div>
                <h3 className="about-pillar-title">{title}</h3>
                <p className="about-pillar-desc">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Band */}
      <section className="about-why-band">
        <div className="about-section-container">
          <div className="about-section-header is-light">
            <span className="about-section-kicker is-light">Why Choose Us</span>
            <h2 className="about-section-title is-light">
              Dedicated to Your{" "}
              <span className="about-accent-gold">Success Abroad</span>
            </h2>
          </div>

          <div className="about-why-grid">
            {WHY_CHOOSE.map(({ icon: Icon, title, desc }) => (
              <div className="about-why-card" key={title}>
                <div className="about-why-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2.1} />
                </div>
                <h3 className="about-why-title">{title}</h3>
                <p className="about-why-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="about-section about-process-section">
        <div className="about-section-container">
          <div className="about-section-header">
            <span className="about-section-kicker">Our Process</span>
            <h2 className="about-section-title">
              Four Simple Steps to{" "}
              <span className="about-accent">Fly Overseas</span>
            </h2>
          </div>

          <div className="about-process-grid">
            {PROCESS_STEPS.map(({ step, title, desc }) => (
              <div className="about-process-card" key={step}>
                <span className="about-process-step">{step}</span>
                <h3 className="about-process-title">{title}</h3>
                <p className="about-process-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="about-cta-section">
        <div className="about-section-container">
          <div className="about-cta-card">
            <div className="about-cta-copy">
              <h2 className="about-cta-title">
                Ready to Take the First Step?
              </h2>
              <p className="about-cta-desc">
                Visit our office in Macherla or reach out today for personalized
                overseas education and visa guidance.
              </p>
              <div className="about-cta-meta">
                <a href="tel:+919642018657" className="about-cta-link">
                  <Phone size={15} />
                  <span>+91 9642018657</span>
                </a>
                <a href="tel:+919866289853" className="about-cta-link">
                  <Phone size={15} />
                  <span>+91 9866289853</span>
                </a>
                <a
                  href="mailto:itstimetoflyoverseas02@gmail.com"
                  className="about-cta-link"
                >
                  <Mail size={15} />
                  <span>itstimetoflyoverseas02@gmail.com</span>
                </a>
                <span className="about-cta-link">
                  <MapPin size={15} />
                  <span>Macherla, Palnadu Dist, Andhra Pradesh 522426</span>
                </span>
              </div>
            </div>

            <Link to="/contact" className="about-btn-primary about-cta-btn">
              <span>Contact Us Today</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
