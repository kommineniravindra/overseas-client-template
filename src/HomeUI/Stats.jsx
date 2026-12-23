import { Users, FileCheck2, ShieldCheck, BadgeIndianRupee } from 'lucide-react';
import '../Homestyle/Stats.css';

const Stats = () => {
  const stats = [
    { 
      icon: <BadgeIndianRupee size={28} />, 
      value: '₹0', 
      label: 'Processing Fee',
      color: '#0a58ca',
      colorEnd: '#2563eb'
    },
    { 
      icon: <Users size={28} />, 
      value: '1-on-1', 
      label: 'Personal Guidance',
      color: '#0d9488',
      colorEnd: '#14b8a6'
    },
    { 
      icon: <FileCheck2 size={28} />, 
      value: 'End-to-End', 
      label: 'Visa & Docs Support',
      color: '#e65100',
      colorEnd: '#ff8a1f'
    },
    { 
      icon: <ShieldCheck size={28} />, 
      value: '100%', 
      label: 'Transparent Process',
      color: '#6d28d9',
      colorEnd: '#8b5cf6'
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
              '--item-color': stat.color,
              '--item-color-end': stat.colorEnd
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
