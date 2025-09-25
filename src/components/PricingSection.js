
   // src/components/PricingSection.js
import React from 'react';
import '../components/PricingSection.css';

const PricingSection = () => {
  return (
    <section className="pricing-section">
      <h2 className="pricing-heading">Choose Your Plan</h2>
      <div className="pricing-cards">
        <div className="card">
          <h3>Starter</h3>
          <p className="price">$0<span>/mo</span></p>
          <ul>
            <li>✔ 1 Workspace</li>
            <li>✔ 3 Projects</li>
            <li>✔ Basic AI Access</li>
          </ul>
          <button>Select</button>
        </div>

        <div className="card highlighted">
          <h3>Pro</h3>
          <p className="price">$15<span>/mo</span></p>
          <ul>
            <li>✔ 5 Workspaces</li>
            <li>✔ Unlimited Projects</li>
            <li>✔ Full AI Tools</li>
          </ul>
          <button>Select</button>
        </div>

        <div className="card">
          <h3>Enterprise</h3>
          <p className="price">Custom</p>
          <ul>
            <li>✔ Everything in Pro</li>
            <li>✔ Priority Support</li>
            <li>✔ Custom Integrations</li>
          </ul>
          <button>Contact Us</button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
