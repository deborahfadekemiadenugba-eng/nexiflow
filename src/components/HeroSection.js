import React from 'react';
import './HeroSection.css';
import MessageIcon from '../assets/3dicons-chat-text-dynamic-color.png';

const HeroSection = () => {
  return (
    <div className="hero-container">
      <div className="hero-text">
        <h1>Supercharge your productivity with AI</h1>
        <p>An AI-powered platform to streamline your workflow and boost efficiency.</p>
        <button className="hero-btn">Start Free Trial</button>
      </div>
      <div className="hero-image">
        <img src={MessageIcon} alt="Message Icon" />
      </div>
    </div>
  );
};

export default HeroSection;
