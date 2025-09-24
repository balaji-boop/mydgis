import React from 'react';
import './LatestUpdates.css';

const LatestUpdates = () => {
  const updates = [
    {
      id: 1,
      type: 'job-opening',
      title: 'We are Hiring!',
      content: 'Divine Grace International High School is looking for experienced and qualified teachers for the academic year 2025-26. Positions available for English, Mathematics, Science, and Computer Science.',
      contact: 'hr@divinegrace.edu.in',
      date: '2025-01-15'
    },
    {
      id: 2,
      type: 'achievement',
      title: 'National Science Olympiad Winners!',
      content: 'Congratulations to our students for achieving outstanding results in the National Science Olympiad 2024! Three students secured top positions and will represent our school at the international level.',
      date: '2025-01-10'
    },
    {
      id: 3,
      type: 'event',
      title: 'Annual Sports Meet 2025',
      content: 'Join us for our spectacular Annual Sports Meet "Unity Through Sports" on February 15th, 2025. Students from classes V to X will showcase their athletic talents and sportsmanship.',
      date: '2025-01-08'
    },
    {
      id: 4,
      type: 'admission',
      title: 'Admissions Open for 2025-26',
      content: 'Applications are now open for the academic year 2025-26. Limited seats available in all classes. Early bird discount available till January 31st, 2025.',
      date: '2025-01-05'
    }
  ];

  return (
    <section className="latest-updates">
      <div className="container">
        <div className="section-header">
          <h2>Latest Updates</h2>
          <p>Stay informed about the latest news and announcements</p>
        </div>
        
        <div className="updates-grid">
          {updates.map((update) => (
            <div key={update.id} className={`update-card ${update.type}`}>
              <div className="update-header">
                <span className={`update-type ${update.type}`}>
                  {update.type === 'job-opening' && '💼 Job Opening'}
                  {update.type === 'achievement' && '🏆 Achievement'}
                  {update.type === 'event' && '📅 Event'}
                  {update.type === 'admission' && '🎓 Admission'}
                </span>
                <span className="update-date">{new Date(update.date).toLocaleDateString()}</span>
              </div>
              
              <h3 className="update-title">{update.title}</h3>
              <p className="update-content">{update.content}</p>
              
              {update.contact && (
                <div className="update-contact">
                  <strong>Contact:</strong> {update.contact}
                </div>
              )}
              
              <button className="read-more-btn">Read More</button>
            </div>
          ))}
        </div>
        
        <div className="view-all-section">
          <button className="view-all-btn">
            View All Updates
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LatestUpdates;

