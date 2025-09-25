// src/components/Testimonial.js
import React from 'react';
import './Testimonial.css';

const Testimonial = () => {
  return (
    <section className="testimonial-wrapper">
      <div className="testimonial-card">
        <p className="testimonial-text">
          “NexiFlow has transformed the way we work. Our team is more efficient than ever!”
        </p>
        <div className="testimonial-author">
          <p className="author-name">Alex Johnson</p>
          <p className="author-role">CEO. Tech Solutions</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
