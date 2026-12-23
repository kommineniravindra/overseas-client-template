import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { DESTINATIONS_DATA } from "../destinations/destinationsData";
import "../Homestyle/Destinations.css";

const Destinations = () => {
  return (
    <section className="dest-section">
      <div className="dest-container">
        <div className="dest-header reveal">
          <span className="dest-subtitle">Choose Your Path</span>
          <h2 className="dest-title">Explore Global Destinations</h2>
        </div>

        <div className="dest-grid">
          {DESTINATIONS_DATA.map((country, index) => (
            <Link
              key={country.slug}
              to={`/destinations/${country.slug}`}
              className="dest-card reveal"
              style={{
                animationDelay: `${index * 0.08}s`,
                textDecoration: "none",
              }}
            >
              <div className="dest-img-wrapper">
                <img
                  src={country.image}
                  alt={`Study in ${country.name}`}
                  className="dest-img"
                  loading="lazy"
                />
                <div className="dest-uni-badge">
                  <MapPin size={14} />
                  <span>{country.intakes}</span>
                </div>
                <div className="dest-overlay">
                  <div className="dest-overlay-content">
                    <span className="dest-slogan">{country.slogan}</span>
                    <h3 className="dest-name">{country.name}</h3>

                    <div className="dest-stats">
                      <div className="dest-stat-item">
                        <span className="dest-stat-value">
                          {country.ielts.split(" ")[0]}
                        </span>
                        <span className="dest-stat-label">IELTS</span>
                      </div>
                      <div className="dest-stat-item">
                        <span className="dest-stat-value">
                          {country.postStudyWork.split(" ").slice(0, 2).join(" ")}
                        </span>
                        <span className="dest-stat-label">Stay Back</span>
                      </div>
                    </div>

                    <span className="dest-view-btn">
                      Explore {country.name}{" "}
                      <ArrowRight
                        size={14}
                        style={{ display: "inline", verticalAlign: "middle" }}
                      />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
