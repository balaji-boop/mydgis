import React from 'react';
import './Header.css';
import logoImage from '../images/logosymbol.jpg';

const Header = () => {
  return (
    <header className="header">
      {/* Top Contact Bar */}
      {/* <div className="top-contact-bar">
        <div className="contact-info">
          <span className="phone">
            <i className="fas fa-phone"></i>
            +91 98765 43210
          </span>
          <span className="email">
            <i className="fas fa-envelope"></i>
            info@divinegrace.edu.in
          </span>
        </div>
        <div className="quick-links">
          <a href="#admissions">Admissions Open 2025-26</a>
          <a href="#disclosure">Public Disclosure</a>
          <a href="#calendar">School Calendar</a>
          <a href="#careers">Careers</a>
          <a href="#login">Login</a>
          <a href="#contact">Contact Us</a>
        </div>
      </div> */}

      {/* Main Header */}
      <div className="main-header">
        <div className="logo-section">
          <div className="logo">
            <div className="logo-circle">
              <img 
                src={logoImage} 
                alt="Divine Grace Logo" 
                className="logo-image"
              />
            </div>
          </div>
          <div className="school-name">
            <h1>Divine Grace International School</h1>
            <p className="tagline">Nurturing Excellence, Inspiring Character</p>
            <p className="subtitle">Excellence • Innovation • Global Leadership</p>
          </div>
        </div>
        
        <nav className="main-nav">
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#academics">Academics</a></li>
            <li><a href="#co-curricular">Co-curricular</a></li>
            <li><a href="#facilities">Facilities</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#admissions">Admissions</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;




