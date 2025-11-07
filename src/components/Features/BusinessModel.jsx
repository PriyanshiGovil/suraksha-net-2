import { useState } from 'react';
import './BusinessModel.css';

const BusinessModel = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const pricingPlans = [
    {
      id: 1,
      name: 'Premium Plan-Tech Stack Detection & CVE Analysis',
      price: '₹999',
      period: 'per month',
      features: [
        'Identifying technologies',
        'Mapping CVEs',
        'Risk prioritization and remediation'
      ],
      borderColor: '#00bcd4'
    },
    {
      id: 2,
      name: 'Advance Plan-CVE Analysis and Website Defacement Detection and Automated Response',
      price: '₹1999',
      period: 'per month',
      features: [
        'Risk Prioritization and remediation of tech stack in websites',
        'Monitoring for defacement and alert admins',
        'Incident response workflows like passwprd reset,forensics,attack logging through WAF',
        'Deep analytics'
      ],
      borderColor: '#00ff96',
      highlight: true
    },
    {
      id: 3,
      name: 'Custom Plan-Web Security Package',
      price: '₹4999',
      period: 'per month',
      features: [
        'Risk Prioritization and remediation of tech stack in websites',
        'Automated Google Dorking',
        'Monitoring for defacement and alert admins',
        'Deep analytics',
        'Vulnerability checker',
        'Bug Hunter'
      ],
      borderColor: '#00bcd4'
    }
  ];

  return (
    <div className="business-model">
      <div className="business-model-header">
        <h1 className="business-title">PRICING TABLE</h1>
        <p className="business-subtitle">
          Detailed pricing for each of our services,<br />
          with no hidden fees.
        </p>
      </div>

      <div className="pricing-container">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            className={`pricing-card ${plan.highlight ? 'highlighted' : ''} ${hoveredCard === plan.id ? 'hovered' : ''}`}
            style={{ '--border-color': plan.borderColor }}
            onMouseEnter={() => setHoveredCard(plan.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="pricing-header">
              <h2 className="plan-name">{plan.name}</h2>
              <div className="price-section">
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
                <div className="price-dot"></div>
              </div>
            </div>

            <div className="pricing-body">
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <svg className="check-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessModel;
