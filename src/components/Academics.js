import React from 'react';
import './Academics.css';

const Academics = () => {
  const academicLevels = [
    {
      level: 'Pre-Primary',
      grades: 'Nursery, LKG, UKG',
      description: 'Play-based and activity-driven learning approach',
      icon: '🎨',
      color: '#28A745'
    },
    {
      level: 'Primary School',
      grades: 'Classes 1–5',
      description: 'Building strong foundations in language, math, and science',
      icon: '📚',
      color: '#F1C40F'
    },
    {
      level: 'Middle School',
      grades: 'Classes 6–8',
      description: 'Developing critical thinking and communication skills',
      icon: '🔬',
      color: '#002C5F'
    },
    {
      level: 'Secondary School',
      grades: 'Classes 9–10',
      description: 'Preparing for board examinations and future pathways',
      icon: '🎯',
      color: '#E74C3C'
    }
  ];

  const teachingMethods = [
    {
      method: 'Interactive Smart Classes',
      description: 'Technology-enhanced learning with smart boards and digital content',
      icon: '💻'
    },
    {
      method: 'Project-Based Learning',
      description: 'Hands-on projects that develop practical skills and creativity',
      icon: '📋'
    },
    {
      method: 'Hands-On Science Experiments',
      description: 'Practical experiments to understand scientific concepts',
      icon: '🧪'
    },
    {
      method: 'Creative Arts Integration',
      description: 'Arts and crafts integrated into core subjects for holistic learning',
      icon: '🎭'
    }
  ];

  return (
    <section className="academics" id="academics">
      <div className="container">
        <div className="section-header">
          <h2>Academics</h2>
          <p>Building strong foundations for lifelong learning and success</p>
        </div>

        {/* Academic Overview */}
        <div className="overview-section">
          <h3>Academic Overview</h3>
          <p className="overview-text">
            We follow the National Education Policy (NEP 2020) guidelines, ensuring a balance between core subjects, skill development, and life lessons. Our curriculum is designed to nurture curiosity, creativity, and critical thinking in every student.
          </p>
          <div className="levels-grid">
            {academicLevels.map((level, index) => (
              <div key={index} className="level-card" style={{ borderTopColor: level.color }}>
                <div className="level-icon" style={{ backgroundColor: level.color }}>
                  <span>{level.icon}</span>
                </div>
                <h4>{level.level}</h4>
                <p className="grades">{level.grades}</p>
                <p className="description">{level.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching Methods */}
        <div className="teaching-approach">
          <h3>Teaching Methods</h3>
          <p className="approach-text">
            Our innovative teaching methodologies ensure that learning is engaging, effective, and enjoyable for every student.
          </p>
          <div className="approaches-grid">
            {teachingMethods.map((method, index) => (
              <div key={index} className="approach-item">
                <div className="approach-icon">
                  <span>{method.icon}</span>
                </div>
                <h4>{method.method}</h4>
                <p>{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;
