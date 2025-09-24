import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Admissions.css';

const Admissions = () => {
  const navigate = useNavigate();

  const stepsToApply = [
    'Collect application form from the school office or download online',
    'Submit with required documents',
    'Attend interaction/entrance test (if applicable)',
    'Confirm admission with fee payment'
  ];

  const requiredDocuments = [
    'Birth Certificate',
    'Previous school report card',
    'Passport-size photographs',
    'Address proof'
  ];

  const handleEnquiryClick = () => {
    navigate('/application-form');
  };

  return (
    <section className="admissions" id="admissions">
      <div className="container">
        <div className="section-header">
          <div className="admission-badge">
            <span className="badge-icon">🎓</span>
            <span className="badge-text">Admissions Open</span>
          </div>
          <h2>Secure Your Child's Future Today</h2>
          <p className="admission-subtitle">Join 500+ Happy Families at Divine Grace International School</p>
          <p>Give your child the gift of excellence - where academic success meets character development</p>
          <div className="admission-stats">
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Happy Students</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">25+</span>
              <span className="stat-label">Expert Teachers</span>
            </div>
          </div>
        </div>
        
        <div className="admissions-content">
          <div className="steps-section">
            <h3>Steps to Apply</h3>
            <div className="steps-list">
              {stepsToApply.map((step, index) => (
                <div key={index} className="step-item">
                  <div className="step-number">{index + 1}</div>
                  <div className="step-text">{step}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="documents-section">
            <h3>Documents Required</h3>
            <div className="documents-list">
              {requiredDocuments.map((document, index) => (
                <div key={index} className="document-item">
                  <div className="document-icon">📄</div>
                  <span>{document}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="cta-section">
          <div className="cta-content">
            <h3>Ready to Give Your Child the Best Education?</h3>
            <p>Don't wait - limited seats available for 2025-26 academic year</p>
            <div className="cta-buttons">
              <button className="cta-button primary" onClick={handleEnquiryClick}>
                <span className="btn-icon">📝</span>
                Apply Now - Free Enquiry
              </button>
              <button className="cta-button secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                <span className="btn-icon">📞</span>
                Call Now: +91 98765 43210
              </button>
            </div>
            <div className="cta-guarantee">
              <span className="guarantee-icon">✅</span>
              <span className="guarantee-text">100% Confidential & Free Consultation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
