import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FloatingActionButton.css';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleQuickEnquiry = () => {
    navigate('/application-form');
    setIsOpen(false);
  };

  const handleCall = () => {
    window.open('tel:+919876543210');
    setIsOpen(false);
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi, I am interested in admissions for my child at Divine Grace International School.');
    setIsOpen(false);
  };

  const handleVirtualTour = () => {
    // Scroll to gallery section for now, can be enhanced with actual virtual tour
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/instagram?igsh=MWNudTRyMG1vNHM0MA==', '_blank');
  };

  const handleFacebook = () => {
    window.open('https://www.facebook.com/share/16zXf1ynUs/?mibextid=wwXIfr', '_blank');
  };

  const handleYouTube = () => {
    window.open('https://youtube.com/@divinegraceinternationalsc8569?feature=shared', '_blank');
  };

  return (
    <div className="floating-action-container">
      <div className={`fab-menu ${isOpen ? 'open' : ''}`}>
        <div className="fab-item" onClick={handleQuickEnquiry}>
          <span className="fab-icon">📝</span>
          <span className="fab-label">Quick Enquiry</span>
        </div>
        <div className="fab-item" onClick={handleCall}>
          <span className="fab-icon">📞</span>
          <span className="fab-label">Call Now</span>
        </div>
        <div className="fab-item" onClick={handleWhatsApp}>
          <span className="fab-icon">💬</span>
          <span className="fab-label">WhatsApp</span>
        </div>
        <div className="fab-item" onClick={handleVirtualTour}>
          <span className="fab-icon">🏫</span>
          <span className="fab-label">Virtual Tour</span>
        </div>
      </div>
      
      <div className="bottom-buttons">
        {/* Social Media Icons */}
        <div className="social-media-icons">
          <button className="social-btn instagram" onClick={handleInstagram} title="Follow us on Instagram">
            <span className="social-icon">📷</span>
          </button>
          <button className="social-btn facebook" onClick={handleFacebook} title="Like us on Facebook">
            <span className="social-icon">📘</span>
          </button>
          <button className="social-btn youtube" onClick={handleYouTube} title="Subscribe to our YouTube">
            <span className="social-icon">📺</span>
          </button>
        </div>
        
        <button 
          className={`fab-main ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`fab-icon-main ${isOpen ? 'open' : ''}`}>
            {isOpen ? '✕' : '💬'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default FloatingActionButton;
