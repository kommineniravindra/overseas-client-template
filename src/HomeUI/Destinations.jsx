import React from 'react';
import { MapPin, GraduationCap, Users, Globe } from 'lucide-react';
import '../Homestyle/Destinations.css';

const Destinations = () => {
  const countries = [
    { 
      name: 'USA', 
      image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=2000&auto=format&fit=crop', 
      universities: '300+', 
      slogan: 'Leading the Innovation',
      students: '1M+',
      rank: '#1 Global'
    },
    { 
      name: 'UK', 
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2000&auto=format&fit=crop', 
      universities: '150+', 
      slogan: 'Academic Excellence',
      students: '500K+',
      rank: '#2 Global'
    },
    { 
      name: 'Canada', 
      image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2000&auto=format&fit=crop', 
      universities: '100+', 
      slogan: 'Quality Education',
      students: '400K+',
      rank: '#3 Global'
    },
    { 
      name: 'Australia', 
      image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2000&auto=format&fit=crop', 
      universities: '80+', 
      slogan: 'Vibrant Lifestyle',
      students: '300K+',
      rank: '#4 Global'
    },
    { 
      name: 'Germany', 
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2000&auto=format&fit=crop', 
      universities: '50+', 
      slogan: 'Engineering Powerhouse',
      students: '200K+',
      rank: '#5 Global'
    },
    { 
      name: 'Ireland', 
      image: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?q=80&w=2000&auto=format&fit=crop', 
      universities: '30+', 
      slogan: 'Tech Innovation Hub',
      students: '100K+',
      rank: '#6 Global'
    },
    {
      name: 'New Zealand', 
      image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=2000&auto=format&fit=crop', 
      universities: '50+', 
      slogan: 'Natural Beauty',
      students: '150K+',
      rank: '#7 Global'
    },
    {
      name: 'France', 
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop', 
      universities: '40+', 
      slogan: 'Cultural Richness',
      students: '250K+',
      rank: '#8 Global'
    }
  ];

  return (
    <section className="dest-section">
      <div className="dest-container">
        <div className="dest-header reveal">
          <span className="dest-subtitle">Choose Your Path</span>
          <h2 className="dest-title">Explore Global Destinations</h2>
        </div>
        
        <div className="dest-grid">
          {countries.map((country, index) => (
            <div key={index} className="dest-card reveal" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="dest-img-wrapper">
                <img src={country.image} alt={country.name} className="dest-img" />
                <div className="dest-uni-badge">
                  <MapPin size={14} />
                  <span>{country.universities} Universities</span>
                </div>
                <div className="dest-overlay">
                  <div className="dest-overlay-content">
                    <span className="dest-slogan">{country.slogan}</span>
                    <h3 className="dest-name">{country.name}</h3>
                    
                    <div className="dest-stats">
                      <div className="dest-stat-item">
                        <span className="dest-stat-value">{country.students}</span>
                        <span className="dest-stat-label">Students</span>
                      </div>
                      <div className="dest-stat-item">
                        <span className="dest-stat-value">{country.rank}</span>
                        <span className="dest-stat-label">Ranking</span>
                      </div>
                    </div>
                    
                    <button className="dest-view-btn">Explore Now</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
