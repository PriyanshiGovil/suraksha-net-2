import React from 'react';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1 className="about-title">About C0mrades</h1>
          <p className="about-subtitle">
            Pioneering the future of digital security and intelligent command.
          </p>
        </div>

        <div className="about-content">
          {/* --- YAHAN AAPKA CONTENT ADD KIYA GAYA HAI --- */}
          <div className="about-section">
            <h2 className="section-heading">Our Platform</h2>
            <p className="section-text">
              Our platform is an all-in-one SaaS solution built to protect websites from modern cyber threats through intelligent automation and continuous monitoring. It detects security vulnerabilities, monitors for unauthorized content changes or defacement, and uncovers exposed data or misconfigurations from public sources. By combining advanced threat intelligence, machine learning–based anomaly detection, and automated incident response, the platform ensures real-time protection, faster remediation, and complete visibility across your digital assets. Designed for scalability, compliance, and precision, it empowers organizations to stay one step ahead of evolving security risks — keeping every website secure, reliable, and resilient.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;