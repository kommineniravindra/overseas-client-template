import React, { useState, useEffect } from "react";
import "../Homestyle/Landing.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Landing = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 1, image: "/usa.webp", alt: "Overseas Education Excellence" },
    { id: 2, image: "/canada.webp", alt: "Global University Gateway" },
    { id: 3, image: "/uk.webp", alt: "Transform Your Future" },
    { id: 4, image: "/new-zealand.webp", alt: "Study in Top Destinations" },
    { id: 5, image: "/australia.webp", alt: "Your Success Our Commitment" },
    { id: 6, image: "/germany.webp", alt: "Your Success Our Commitment" },
    { id: 7, image: "/ireland.webp", alt: "Your Success Our Commitment" },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="landing-section">
      <div className="landing-carousel">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`landing-slide ${index === currentSlide ? "active" : ""}`}
          >
            <img src={slide.image} alt={slide.alt} className="landing-img" />
            <div className="landing-overlay"></div>
          </div>
        ))}

        <button
          className="landing-control prev"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={30} />
        </button>
        <button
          className="landing-control next"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={30} />
        </button>

        <div className="landing-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`landing-dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Landing;
