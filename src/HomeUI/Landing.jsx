import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import "../Homestyle/Landing.css";

const SLIDES = [
  {
    id: 1,
    image: "/hero-usa.webp",
    country: "USA",
    tagline: "World-class research universities, cutting-edge innovation, and global career pathways.",
    highlights: ["Top Ranked Universities", "OPT Work Pathways", "Scholarship Guidance"],
    alt: "Study in USA - New York skyline and campus",
  },
  {
    id: 2,
    image: "/hero-canada.webp",
    country: "Canada",
    tagline: "High-quality education, welcoming campuses, and strong post-study work opportunities.",
    highlights: ["PGWP Opportunities", "Safe & Diverse Cities", "Quality Education"],
    alt: "Study in Canada - Toronto skyline and CN Tower",
  },
  {
    id: 3,
    image: "/hero-uk.webp",
    country: "UK",
    tagline: "Globally recognized degrees with shorter course durations and vibrant student life.",
    highlights: ["1-Year Master's", "Graduate Route Visa", "Historic Campuses"],
    alt: "Study in UK - London skyline and Big Ben",
  },
  {
    id: 4,
    image: "/hero-new-zealand.webp",
    country: "New Zealand",
    tagline: "Practical, future-focused learning surrounded by breathtaking landscapes and innovation.",
    highlights: ["Work While Studying", "Research Excellence", "Peaceful Lifestyle"],
    alt: "Study in New Zealand - Auckland waterfront and mountains",
  },
  {
    id: 5,
    image: "/hero-australia.webp",
    country: "Australia",
    tagline: "Top global institutions paired with dynamic cities and rewarding post-study options.",
    highlights: ["Go8 Universities", "Post-Study Work Rights", "Vibrant Culture"],
    alt: "Study in Australia - Sydney Opera House and harbour",
  },
  {
    id: 6,
    image: "/hero-germany.webp",
    country: "Germany",
    tagline: "Engineering and technology excellence in Europe's strongest innovation economy.",
    highlights: ["Low Tuition Options", "Strong Tech Ecosystem", "Job Seeker Visa"],
    alt: "Study in Germany - Berlin skyline and Brandenburg Gate",
  },
  {
    id: 7,
    image: "/hero-ireland.webp",
    country: "Ireland",
    tagline: "Europe's fast-growing hub for technology, pharma, and English-taught global degrees.",
    highlights: ["2-Year Stay-Back", "Global Tech Hub", "Friendly Campuses"],
    alt: "Study in Ireland - Dublin historic university and River Liffey",
  },
];

const Landing = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="landing-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="landing-carousel">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`landing-slide ${isActive ? "active" : ""}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="landing-img"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="landing-overlay" />

              <div className="landing-content-container">
                <div className="landing-content">
                  <div className="landing-badge">
                    <Sparkles size={14} strokeWidth={2.3} />
                    <span>Admissions Open &bull; Zero Processing Fee</span>
                  </div>

                  <h1 className="landing-title">
                    Study in{" "}
                    <span className="landing-title-country">
                      {slide.country}
                    </span>
                  </h1>

                  <p className="landing-tagline">{slide.tagline}</p>

                  <ul className="landing-highlights">
                    {slide.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} strokeWidth={2.4} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="landing-actions">
                    <Link to="/contact" className="landing-btn-primary">
                      <span>Get Free Guidance</span>
                      <ArrowRight size={16} strokeWidth={2.4} />
                    </Link>
                    <Link to="/services" className="landing-btn-secondary">
                      <span>Explore Services</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          className="landing-control prev"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={26} strokeWidth={2.2} />
        </button>
        <button
          className="landing-control next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={26} strokeWidth={2.2} />
        </button>

        <div className="landing-dots" role="tablist" aria-label="Slide selector">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === currentSlide}
              className={`landing-dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`View ${slide.country} slide`}
            />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Landing;
