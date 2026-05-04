import React from "react";
import {
  GraduationCap,
  BookOpen,
  PlaneTakeoff,
  Award,
  Languages,
  Coins,
  MessagesSquare,
  Home,
  Network,
  ShieldCheck,
} from "lucide-react";
import "../Homestyle/ServicesOverview.css";

const ServicesOverview = () => {
  const services = [
    {
      id: "01",
      icon: <GraduationCap size={20} />,
      title: "Career Counselling",
      description: "Masters Visa provides free career counseling to help individuals navigate their career paths, aiding in selecting the ideal course and institute.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s1.png"
    },
    {
      id: "02",
      icon: <PlaneTakeoff size={20} />,
      title: "Visa Excellence",
      description: "Comprehensive visa documentation and expert mock interview sessions to ensure your smooth transition to international education.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s2.png"
    },
    {
      id: "03",
      icon: <BookOpen size={20} />,
      title: "University Match",
      description: "Strategic matching with top global universities that align with your academic profile, budget, and future career goals.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s3.png"
    },
    {
      id: "04",
      icon: <Award size={20} />,
      title: "Scholarship Guide",
      description: "Helping you identify and apply for fully-funded and partial scholarships to make your global dreams more affordable.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s1.png"
    },
    {
      id: "05",
      icon: <Languages size={20} />,
      title: "Test Preparation",
      description: "Expert coaching for IELTS, PTE, and TOEFL with personalized strategies to help you achieve your desired band scores.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s2.png"
    },
    {
      id: "06",
      icon: <Coins size={20} />,
      title: "Loan Assistance",
      description: "End-to-end support for educational loans through our partner banks with competitive interest rates and quick processing.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s3.png"
    },
    {
      id: "07",
      icon: <MessagesSquare size={20} />,
      title: "Interview Prep",
      description: "Specialized training for university panel interviews and embassy interactions to build your confidence and success rate.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s1.png"
    },
    {
      id: "08",
      icon: <Home size={20} />,
      title: "Post-Arrival",
      description: "Stay worry-free with our post-arrival services including airport pickup, accommodation assistance, and local orientation.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s2.png"
    },
    {
      id: "09",
      icon: <Network size={20} />,
      title: "Alumni Network",
      description: "Join a global community of our successful alumni to get first-hand insights and networking opportunities abroad.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s3.png"
    },
    {
      id: "10",
      icon: <ShieldCheck size={20} />,
      title: "PR & Immigration",
      description: "Expert guidance on permanent residency pathways and work permits for various countries post your education completion.",
      color: "#8FB8D9",
      btnColor: "#0A4D9A",
      image: "/s1.png"
    }
,
  ];

  return (
    <section className="service-section">
      <div className="service-top-header">
        <h2 className="service-title-main">
          Unlocking Your{" "}
          <span className="service-gradient-text">Global Potential</span>
        </h2>
      </div>

      <div className="service-marquee-container">
        <div className="service-marquee-track">
          {/* Loop twice for seamless marquee */}
          {[...services, ...services].map((service, index) => (
            <div
              key={`${service.id}-${index}`}
              className="premium-service-card"
            >
              <div className="card-image-area">
                <img
                  src="https://images.unsplash.com/photo-1523240715632-d984bc4b99d1?q=80&w=1470&auto=format&fit=crop"
                  alt="Student"
                  className="student-img"
                />
                <div className="floating-service-icon">{service.icon}</div>
              </div>

              <div className="card-content-area">
                <h3 className="card-service-title">{service.title}</h3>
                <p className="card-service-desc">{service.description}</p>
                <button className="card-read-more">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
