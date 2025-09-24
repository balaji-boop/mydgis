import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <section className="contact-us" id="contact">
      <div className="container">
        <div className="section-header">
          <h2>Contact Us</h2>
          <p>Get in touch with us for any inquiries or to schedule a visit to our campus</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h4>School Address</h4>
                <p>Divine Grace International School<br />
                Cheeryala, Hyderabad<br />
                Telangana, India</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-details">
                <h4>Email</h4>
                <p>info@divinegrace.edu.in</p>
              </div>
            </div>
            
            <div className="map-placeholder">
              <div className="map-icon">🗺️</div>
              <p>Google Map Embed for easy directions</p>
            </div>
          </div>
          
          <div className="contact-form">
            <h3>Send us a Message</h3>
            <form>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              
              <button type="submit" className="submit-button">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
