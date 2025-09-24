import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About Us</h3>
              <p>Divine Grace International High School is committed to providing world-class education that nurtures excellence, builds character, and shapes future leaders.</p>
              <div className="social-links">
                <a href="#facebook" className="social-link">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="#twitter" className="social-link">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#instagram" className="social-link">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#linkedin" className="social-link">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#youtube" className="social-link">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
            
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#admissions">Admissions</a></li>
                <li><a href="#academics">Academics</a></li>
                <li><a href="#facilities">Facilities</a></li>
                <li><a href="#events">Events</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Academic</h3>
              <ul className="footer-links">
                <li><a href="#curriculum">Curriculum</a></li>
                <li><a href="#departments">Departments</a></li>
                <li><a href="#labs">Laboratories</a></li>
                <li><a href="#library">Library</a></li>
                <li><a href="#sports">Sports</a></li>
                <li><a href="#activities">Activities</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Explore</h3>
              <ul className="footer-links">
                <li><a href="#campus">Campus Life</a></li>
                <li><a href="#achievements">Achievements</a></li>
                <li><a href="#news">News & Updates</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#alumni">Alumni</a></li>
                <li><a href="#partners">Partners</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h3>Contact Us</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>123 Education Street, Knowledge City, State - 500001</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>+91 98765 43210</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>info@divinegrace.edu.in</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-clock"></i>
                  <span>Mon - Fri: 8:00 AM - 4:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2025 Divine Grace International High School. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;










