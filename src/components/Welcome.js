import React from 'react';
import './Welcome.css';

const Welcome = () => {
  return (
    <section className="welcome">
      <div className="container">
        <div className="welcome-content">
          <div className="welcome-image">
            <div className="chairman-section">
              <div className="chairman-image">
                <div className="image-placeholder">
                  <div className="image-icon">👨‍💼</div>
                  <p>Chairman's Photo</p>
                </div>
              </div>
              <div className="chairman-info">
                <h3>Chairman's Message</h3>
                <div className="chairman-details">
                  <h4>Mr. [Chairman Name]</h4>
                  <p className="chairman-qualification">
                    <strong>Qualification:</strong> [Chairman's Qualification]
                  </p>
                  <p className="chairman-message">
                    "Welcome to Divine Grace International School. Our commitment is to provide 
                    excellence in education while fostering character development and leadership skills 
                    in every student."
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="welcome-text">
            <h2>Welcome to Divine Grace International School</h2>
            <p className="intro-paragraph">
              At Divine Grace International School, Cheeryala, we aim to educate the mind and nurture the heart. Our approach blends academic rigor with strong moral values, ensuring our students grow into confident, responsible, and compassionate individuals.
            </p>
            <div className="welcome-features">
              <div className="feature">
                <span className="feature-icon">🎯</span>
                <span>Holistic Development</span>
              </div>
              <div className="feature">
                <span className="feature-icon">💡</span>
                <span>Innovative Teaching</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🌟</span>
                <span>Strong Values</span>
              </div>
            </div>
            <div className="welcome-links">
              <a href="#about" className="welcome-link">Learn More About DGIS</a>
              <a href="#academics" className="welcome-link">Explore Our Programs</a>
              <a href="#gallery" className="welcome-link">Take a Virtual Tour</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
