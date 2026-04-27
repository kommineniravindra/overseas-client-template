import React from 'react';
import { Users, BookOpen, Award, Globe } from 'lucide-react';
import '../Homestyle/Stats.css';

const Stats = () => {
  const stats = [
    { 
      icon: <Globe size={28} />, 
      value: '15+', 
      label: 'Years of Excellence',
      color: '#3b82f6' 
    },
    { 
      icon: <Users size={28} />, 
      value: '10k+', 
      label: 'Students Assisted',
      color: '#10b981' 
    },
    { 
      icon: <BookOpen size={28} />, 
      value: '500+', 
      label: 'Partner Universities',
      color: '#8b5cf6' 
    },
    { 
      icon: <Award size={28} />, 
      value: '99%', 
      label: 'Visa Success Rate',
      color: '#f59e0b' 
    },
  ];

  return (
    <section className="stat-section">
      <div className="stat-container">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="stat-card reveal" 
            style={{ 
              animationDelay: `${index * 0.1}s`,
              '--item-color': stat.color 
            }}
          >
            <div className="stat-icon-box">{stat.icon}</div>
            <div className="stat-content">
              <h2 className="stat-number">{stat.value}</h2>
              <p className="stat-desc">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
