import { Link } from "react-router-dom";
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
  ArrowRight,
} from "lucide-react";
import "../Homestyle/ServicesOverview.css";

const SERVICES = [
  {
    id: "01",
    icon: <GraduationCap size={18} />,
    title: "Career Counselling",
    path: "/services/career-counselling",
    description:
      "IT'S TIME TO FLY OVERSEAS provides free career counselling to help students choose the right course, country, and university.",
    image: "/services/career-counselling.webp",
  },
  {
    id: "02",
    icon: <PlaneTakeoff size={18} />,
    title: "Visa Excellence",
    path: "/services/student-visa",
    description:
      "Comprehensive visa documentation and expert mock interview sessions to ensure your smooth transition to international education.",
    image: "/services/visa-excellence.webp",
  },
  {
    id: "03",
    icon: <BookOpen size={18} />,
    title: "University Match",
    path: "/services/career-counselling",
    description:
      "Strategic matching with top global universities that align with your academic profile, budget, and future career goals.",
    image: "/services/university-match.webp",
  },
  {
    id: "04",
    icon: <Award size={18} />,
    title: "Scholarship Guide",
    path: "/services/scholarship-guide",
    description:
      "Helping you identify and apply for fully-funded and partial scholarships to make your global dreams more affordable.",
    image: "/services/scholarship-guide.webp",
  },
  {
    id: "05",
    icon: <Languages size={18} />,
    title: "Test Preparation",
    path: "/services/ielts-coaching",
    description:
      "Expert coaching for IELTS, PTE, and TOEFL with personalized strategies to help you achieve your desired band scores.",
    image: "/services/test-preparation.webp",
  },
  {
    id: "06",
    icon: <Coins size={18} />,
    title: "Loan Assistance",
    path: "/services/loan-assistance",
    description:
      "End-to-end support for educational loans through our partner banks with competitive interest rates and quick processing.",
    image: "/services/loan-assistance.webp",
  },
  {
    id: "07",
    icon: <MessagesSquare size={18} />,
    title: "Interview Prep",
    path: "/services/work-permit",
    description:
      "Specialized training for university panel interviews and embassy interactions to build your confidence and success rate.",
    image: "/services/interview-prep.webp",
  },
  {
    id: "08",
    icon: <Home size={18} />,
    title: "Post-Arrival",
    path: "/services/post-arrival-support",
    description:
      "Stay worry-free with our post-arrival services including airport pickup, accommodation assistance, and local orientation.",
    image: "/services/post-arrival.webp",
  },
  {
    id: "09",
    icon: <Network size={18} />,
    title: "Alumni Network",
    path: "/services/post-arrival-support",
    description:
      "Connect with a supportive community of overseas students for first-hand insights, tips, and networking opportunities abroad.",
    image: "/services/alumni-network.webp",
  },
  {
    id: "10",
    icon: <ShieldCheck size={18} />,
    title: "PR & Immigration",
    path: "/services/pr-consultancy",
    description:
      "Expert guidance on permanent residency pathways and work permits for various countries after completing your education.",
    image: "/services/pr-immigration.webp",
  },
];

const ServicesOverview = () => {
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
          {[...SERVICES, ...SERVICES].map((service, index) => (
            <div
              key={`${service.id}-${index}`}
              className="premium-service-card"
            >
              <div className="card-image-area">
                <img
                  src={service.image}
                  alt={service.title}
                  className="student-img"
                  loading="lazy"
                />
                <div className="card-image-scrim" aria-hidden="true" />
                <span className="card-number-pill">{service.id}</span>
              </div>

              <div className="card-content-area">
                <div className="floating-service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3 className="card-service-title">{service.title}</h3>
                <p className="card-service-desc">{service.description}</p>
                <Link to={service.path} className="card-read-more">
                  <span>Read More</span>
                  <ArrowRight size={15} strokeWidth={2.4} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
