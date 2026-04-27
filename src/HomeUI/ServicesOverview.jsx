import React from "react";
import {
  GraduationCap,
  BookOpen,
  PlaneTakeoff,
  ShieldCheck,
  ArrowRight,
  Phone,
  Award,
  Languages,
  Home,
  Coins,
  MessagesSquare,
  Network
} from "lucide-react";
import "../Homestyle/ServicesOverview.css";

const ServicesOverview = () => {
  const services = [
    // ... existing services (I'll keep them but I need to make sure the JSX is updated)
    {
      id: "01",
      icon: <GraduationCap size={24} />,
      title: "Career Counseling",
      description: "Expert guidance to map your professional future with personalized career assessments and goal-setting strategies.",
      color: "#4f46e5",
      tag: "Foundation"
    },
    {
      id: "02",
      icon: <BookOpen size={24} />,
      title: "University Match",
      description: "Strategic matching with global universities that align with your academic profile and personal aspirations.",
      color: "#10b981",
      tag: "Academics"
    },
    {
      id: "03",
      icon: <PlaneTakeoff size={24} />,
      title: "Visa Excellence",
      description: "End-to-end documentation support and rigorous mock interviews to ensure a high visa success rate.",
      color: "#f59e0b",
      tag: "Logistics"
    },
    {
      id: "04",
      icon: <Award size={24} />,
      title: "Scholarship Guide",
      description: "Identify and apply for prestigious international scholarships to make your global education more affordable.",
      color: "#8b5cf6",
      tag: "Funding"
    },
    {
      id: "05",
      icon: <Languages size={24} />,
      title: "Test Preparation",
      description: "Comprehensive coaching for IELTS, PTE, and TOEFL with proven strategies to achieve your target scores.",
      color: "#ec4899",
      tag: "Coaching"
    },
    {
      id: "06",
      icon: <Coins size={24} />,
      title: "Loan Assistance",
      description: "Hassle-free guidance on securing educational loans from leading banks with competitive interest rates.",
      color: "#06b6d4",
      tag: "Financials"
    },
    {
      id: "07",
      icon: <MessagesSquare size={24} />,
      title: "Interview Prep",
      description: "Personalized mock interview sessions to build confidence for university and embassy interactions.",
      color: "#f97316",
      tag: "Training"
    },
    {
      id: "08",
      icon: <Home size={24} />,
      title: "Post-Arrival",
      description: "Dedicated support for finding accommodation, airport pickup, and settling into your new home.",
      color: "#10b981",
      tag: "Support"
    },
    {
      id: "09",
      icon: <Network size={24} />,
      title: "Alumni Network",
      description: "Connect with our global network of successful alumni for mentorship and career insights.",
      color: "#6366f1",
      tag: "Community"
    },
    {
      id: "10",
      icon: <ShieldCheck size={24} />,
      title: "Health Insurance",
      description: "Simplified assistance in securing mandatory international student health insurance coverage.",
      color: "#ef4444",
      tag: "Safety"
    }
  ];

  return (
    <section className="service-section">
      <div className="service-top-header reveal">
        <h2 className="service-title-main">Unlocking Your <span className="service-gradient-text">Global Potential</span></h2>
      </div>

      <div className="service-marquee-container">
        <div className="service-marquee-track">
          {/* First set of cards */}
          {services.map((service, index) => (
            <div 
              key={`${service.id}-1`} 
              className="service-modern-card"
              style={{ "--service-theme": service.color }}
            >
              <div className="service-card-num">{service.id}</div>
              
              <div className="service-card-header">
                <div className="service-icon-container">
                  <div className="service-icon-inner">
                    {service.icon}
                  </div>
                  <div className="service-icon-glow"></div>
                </div>

                <div className="service-title-group">
                  <span className="service-card-tag">{service.tag}</span>
                  <h3 className="service-card-heading">{service.title}</h3>
                </div>
              </div>

              <div className="service-card-body">
                <p className="service-card-para">{service.description}</p>
              </div>


              <div className="service-card-border"></div>
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {services.map((service, index) => (
            <div 
              key={`${service.id}-2`} 
              className="service-modern-card"
              style={{ "--service-theme": service.color }}
            >
              <div className="service-card-num">{service.id}</div>
              
              <div className="service-card-header">
                <div className="service-icon-container">
                  <div className="service-icon-inner">
                    {service.icon}
                  </div>
                  <div className="service-icon-glow"></div>
                </div>

                <div className="service-title-group">
                  <span className="service-card-tag">{service.tag}</span>
                  <h3 className="service-card-heading">{service.title}</h3>
                </div>
              </div>

              <div className="service-card-body">
                <p className="service-card-para">{service.description}</p>
              </div>


              <div className="service-card-border"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
