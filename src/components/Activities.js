import React from 'react';
import './Activities.css';

const Activities = () => {
  const activities = [
    {
      id: 1,
      icon: '👥',
      title: 'Student Council',
      description: 'Student leadership and governance opportunities'
    },
    {
      id: 2,
      icon: '🎓',
      title: 'Workshops & Seminars',
      description: 'Interactive learning sessions with experts'
    },
    {
      id: 3,
      icon: '🏆',
      title: 'Sports Day',
      description: 'Annual celebration of athletic excellence'
    },
    {
      id: 4,
      icon: '🎨',
      title: 'Co-curricular Activities',
      description: 'Art, music, dance, and creative expression'
    },
    {
      id: 5,
      icon: '🔬',
      title: 'Clubs & Societies',
      description: 'Science, math, literature, and cultural clubs'
    },
    {
      id: 6,
      icon: '🎭',
      title: 'Cultural Extravaganza',
      description: 'Grand celebration of arts and culture'
    },
    {
      id: 7,
      icon: '🚌',
      title: 'Educational Tours',
      description: 'Learning beyond classroom boundaries'
    },
    {
      id: 8,
      icon: '🌱',
      title: 'Environmental Club',
      description: 'Promoting sustainability and eco-awareness'
    }
  ];

  return (
    <section className="activities">
      <div className="container">
        <div className="section-header">
          <h2>School Activities & Departments</h2>
          <p>Explore the diverse range of activities that enrich our students' learning experience</p>
        </div>
        
        <div className="activities-grid">
          {activities.map((activity) => (
            <div key={activity.id} className="activity-card">
              <div className="activity-icon">
                <span className="icon">{activity.icon}</span>
              </div>
              <h3 className="activity-title">{activity.title}</h3>
              <p className="activity-description">{activity.description}</p>
              <div className="activity-hover">
                <button className="learn-more-btn">Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;










