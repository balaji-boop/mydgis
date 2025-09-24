import React from 'react';
import './SchoolFacilities.css';

const SchoolFacilities = () => {
  const facilities = [
    {
      id: 1,
      icon: '🏛️',
      title: 'Modern Infrastructure',
      description: 'State-of-the-art classrooms with smart boards and modern amenities'
    },
    {
      id: 2,
      icon: '📚',
      title: 'Digital Library',
      description: 'Extensive collection of books, e-books, and digital resources'
    },
    {
      id: 3,
      icon: '🔬',
      title: 'Science Labs',
      description: 'Well-equipped physics, chemistry, and biology laboratories'
    },
    {
      id: 4,
      icon: '💻',
      title: 'Computer Labs',
      description: 'Advanced computer labs with latest technology and software'
    },
    {
      id: 5,
      icon: '🏃',
      title: 'Sports Complex',
      description: 'Multi-purpose sports facilities including indoor and outdoor games'
    },
    {
      id: 6,
      icon: '🎨',
      title: 'Art & Music',
      description: 'Dedicated spaces for creative arts, music, and performing arts'
    },
    {
      id: 7,
      icon: '🚌',
      title: 'Transportation',
      description: 'Safe and comfortable school transportation services'
    },
    {
      id: 8,
      icon: '🏥',
      title: 'Medical Room',
      description: 'On-campus medical facility with qualified healthcare staff'
    }
  ];

  return (
    <section className="school-facilities">
      <div className="container">
        <div className="section-header">
          <h2>School Facilities</h2>
          <p>Discover our world-class infrastructure designed for excellence</p>
        </div>
        
        <div className="facilities-grid">
          {facilities.map((facility) => (
            <div key={facility.id} className="facility-card">
              <div className="facility-icon">
                <span className="icon">{facility.icon}</span>
              </div>
              <h3 className="facility-title">{facility.title}</h3>
              <p className="facility-description">{facility.description}</p>
            </div>
          ))}
        </div>
        
        <div className="facilities-cta">
          <button className="explore-facilities-btn">
            Explore All Facilities
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SchoolFacilities;

