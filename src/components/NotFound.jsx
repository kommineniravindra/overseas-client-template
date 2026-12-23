import { Link } from "react-router-dom";
import { Home, Compass, ArrowLeft } from "lucide-react";
import "../css/NotFound.css";

const NotFound = () => {
  return (
    <section className="nf-page">
      <div className="nf-card">
        <span className="nf-code">404</span>
        <h1>Looks Like This Flight Took a Detour</h1>
        <p>
          The page you are looking for doesn&rsquo;t exist or may have moved.
          Head back home or explore our study destinations and tools.
        </p>
        <div className="nf-actions">
          <Link to="/home" className="nf-btn-primary">
            <Home size={16} />
            <span>Back to Home</span>
          </Link>
          <Link to="/tools" className="nf-btn-outline">
            <Compass size={16} />
            <span>Explore Tools</span>
          </Link>
          <button
            type="button"
            className="nf-btn-ghost"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={16} />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
