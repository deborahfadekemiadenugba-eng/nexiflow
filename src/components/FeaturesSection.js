// src/components/FeaturesSection.js
import React from 'react';
import './FeaturesSection.css';
import { FaTasks, FaChartLine, FaHeadset } from 'react-icons/fa';

const features = [
  {
    icon: <FaTasks />,
    title: 'Automated Tasks',
    description: 'Let AI take care of repetitive tasks for you.',
  },
  {
    icon: <FaChartLine />,
    title: 'Smart Insights',
    description: 'Gain data-driven insights to make better decisions.',
  },
  {
    icon: <FaHeadset />,
    title: '24/7 Support',
    description: 'Get assistance whenever you need it.',
  },
];

const FeaturesSection = () => {
  return (
   <section className="features-section">
  <div className="features-card">
    <h2 className="features-title">Features</h2>
    <div className="features-container">
      {features.map((feature, index) => (
        <div className="feature-card" key={index}>
          <div className="feature-icon">{feature.icon}</div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};

export default FeaturesSection;
