import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdmissionsBanner.css';

const AdmissionsBanner = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleEnquiryForm = () => {
    navigate('/application-form');
  };

  const handleContactUs = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`admissions-banner ${isExpanded ? 'expanded' : ''}`}>
      <div className="banner-content" onClick={toggleExpanded}>
        <div className="banner-text">
          <span className="main-text">Admissions Open 2025-26</span>
          <span className="sub-text">Limited Seats Available</span>
        </div>
        <div className="banner-arrow">
          <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'}`}></i>
        </div>
      </div>
      
      {isExpanded && (
        <div className="banner-details">
          <div className="details-content">
            <h3>Join Divine Grace International High School</h3>
            <div className="admission-info">
              <div className="info-item">
                <i className="fas fa-calendar"></i>
                <span>Early Bird Discount till January 31st, 2025</span>
              </div>
              <div className="info-item">
                <i className="fas fa-users"></i>
                <span>Classes I to XII - Limited Seats</span>
              </div>
              <div className="info-item">
                <i className="fas fa-star"></i>
                <span>World-Class Education & Facilities</span>
              </div>
            </div>
            <div className="admission-actions">
              <button className="apply-now-btn" onClick={handleEnquiryForm}>Enquiry Form</button>
              <button className="contact-btn" onClick={handleContactUs}>Contact Us</button>
            </div>
            <div className="contact-details">
              <p><i className="fas fa-phone"></i> +91 98765 43210</p>
              <p><i className="fas fa-envelope"></i> admissions@divinegrace.edu.in</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdmissionsBanner;










