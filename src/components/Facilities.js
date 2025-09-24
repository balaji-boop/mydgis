import React from 'react';
import './Facilities.css';

const Facilities = () => {
  const facilities = [
    {
      name: 'Smart Classrooms',
      description: 'Modern classrooms equipped with interactive smart boards, projectors, and digital learning tools to enhance the learning experience.',
      icon: '💻'
    },
    {
      name: 'Science & Computer Labs',
      description: 'Well-equipped laboratories for practical experiments in Physics, Chemistry, Biology, and Computer Science with modern equipment.',
      icon: '🔬'
    },
    {
      name: 'Library',
      description: 'Extensive collection of books, reference materials, and digital resources with dedicated story and reference sections for all age groups.',
      icon: '📚'
    },
    {
      name: 'Playground & Indoor Games',
      description: 'Spacious outdoor playground for sports activities and indoor games area for table tennis, chess, and other indoor activities.',
      icon: '⚽'
    },
    {
      name: 'Safe School Transport',
      description: 'Well-maintained school buses with trained drivers and conductors ensuring safe and comfortable transportation for students.',
      icon: '🚌'
    },
    {
      name: 'CCTV Surveillance & First Aid',
      description: 'Comprehensive security system with CCTV cameras throughout the campus and first aid support for student safety and well-being.',
      icon: '🛡️'
    }
  ];

  return (
    <section className="facilities" id="facilities">
      <div className="container">
        <div className="section-header">
          <h2>School Facilities</h2>
          <p>State-of-the-art infrastructure designed to provide the best learning environment for our students</p>
        </div>
        
        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div key={index} className="facility-card">
              <div className="facility-icon">
                <span>{facility.icon}</span>
              </div>
              <h3>{facility.name}</h3>
              <p>{facility.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
