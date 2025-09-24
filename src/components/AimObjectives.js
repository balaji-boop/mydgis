import React from 'react';
import './AimObjectives.css';

const AimObjectives = () => {
  return (
    <section className="aim-objectives">
      <div className="container">
        <div className="section-header">
          <h2>Divine Grace International High School</h2>
          <h3>Aim & Objectives</h3>
        </div>
        
        <div className="objectives-content">
          <div className="objective-item">
            <div className="objective-icon">🎯</div>
            <div className="objective-text">
              <h4>Academic Excellence</h4>
              <p>To provide world-class education that nurtures intellectual curiosity, critical thinking, and a lifelong love for learning, preparing students for global challenges and opportunities.</p>
            </div>
          </div>
          
          <div className="objective-item">
            <div className="objective-icon">🌟</div>
            <div className="objective-text">
              <h4>Character Development</h4>
              <p>To instill strong moral values, integrity, and ethical principles in students, fostering responsible citizenship and leadership qualities that contribute positively to society.</p>
            </div>
          </div>
          
          <div className="objective-item">
            <div className="objective-icon">🌍</div>
            <div className="objective-text">
              <h4>Global Perspective</h4>
              <p>To develop international awareness, cultural sensitivity, and cross-cultural communication skills, preparing students to thrive in an interconnected world.</p>
            </div>
          </div>
          
          <div className="objective-item">
            <div className="objective-icon">💪</div>
            <div className="objective-text">
              <h4>Holistic Growth</h4>
              <p>To nurture physical, emotional, social, and spiritual well-being through comprehensive development programs, sports, arts, and co-curricular activities.</p>
            </div>
          </div>
          
          <div className="objective-item">
            <div className="objective-icon">🔬</div>
            <div className="objective-text">
              <h4>Innovation & Creativity</h4>
              <p>To encourage creative thinking, problem-solving skills, and technological innovation, preparing students for future careers in emerging fields.</p>
            </div>
          </div>
          
          <div className="objective-item">
            <div className="objective-icon">🤝</div>
            <div className="objective-text">
              <h4>Community Service</h4>
              <p>To develop empathy, compassion, and a sense of social responsibility, encouraging students to actively contribute to their communities and make a positive impact.</p>
            </div>
          </div>
        </div>
        
        <div className="mission-statement">
          <div className="mission-content">
            <h3>Our Mission</h3>
            <p>"To empower students with knowledge, skills, and values that enable them to become confident, compassionate, and successful global citizens who contribute meaningfully to society and make a positive difference in the world."</p>
          </div>
        </div>
        
        <div className="cta-section">
          <button className="read-more-btn">
            Read More About Us
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AimObjectives;










