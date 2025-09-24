import React from 'react';
import './WhyChooseDGIS.css';

const WhyChooseDGIS = () => {
  const reasons = [
    {
      icon: '🎓',
      title: 'Quality Education',
      description: 'NEP 2020-aligned curriculum from Pre-Primary to Class 10'
    },
    {
      icon: '📚',
      title: 'Value-Based Learning',
      description: 'Rooted in respect, discipline, and tradition'
    },
    {
      icon: '❤️',
      title: 'Holistic Development',
      description: 'Sports, arts, leadership, and community service'
    },
    {
      icon: '🏆',
      title: 'Safe & Modern Campus',
      description: 'CCTV surveillance, smart classrooms, and well-equipped labs'
    }
  ];

  return (
    <section className="why-choose-dgis">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose DGIS</h2>
          <p>Discover what makes Divine Grace International School the perfect choice for your child's education</p>
        </div>
        
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon">
                <span>{reason.icon}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseDGIS;
