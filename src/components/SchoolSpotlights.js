import React from 'react';
import './SchoolSpotlights.css';

const SchoolSpotlights = () => {
  const spotlights = [
    {
      icon: '🏆',
      title: 'Academic Excellence',
      description: 'Consistently achieving outstanding board results with 100% pass rate',
      color: '#002C5F'
    },
    {
      icon: '🌟',
      title: 'Student Achievements',
      description: 'Students winning competitions at district and state levels',
      color: '#F1C40F'
    },
    {
      icon: '🎯',
      title: 'Innovation Hub',
      description: 'State-of-the-art STEM labs fostering creativity and innovation',
      color: '#28A745'
    },
    {
      icon: '🤝',
      title: 'Community Service',
      description: 'Active participation in social causes and environmental initiatives',
      color: '#E74C3C'
    }
  ];

  return (
    <section className="school-spotlights">
      <div className="container">
        <div className="section-header">
          <h2>School Spotlights</h2>
          <p>Discover the achievements and highlights that make DGIS stand out</p>
        </div>
        
        <div className="spotlights-grid">
          {spotlights.map((spotlight, index) => (
            <div key={index} className="spotlight-card">
              <div className="spotlight-icon" style={{ backgroundColor: spotlight.color }}>
                <span>{spotlight.icon}</span>
              </div>
              <h3>{spotlight.title}</h3>
              <p>{spotlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolSpotlights;
