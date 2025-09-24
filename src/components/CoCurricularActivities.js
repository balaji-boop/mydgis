import React from 'react';
import './CoCurricularActivities.css';

const CoCurricularActivities = () => {
  const activities = [
    {
      category: 'Sports & Fitness',
      icon: '⚽',
      color: '#28A745',
      activities: [
        'Athletics and track events',
        'Team sports (Cricket, Football, Basketball)',
        'Yoga and physical fitness programs',
        'Indoor games and table tennis',
        'Annual sports day celebrations'
      ]
    },
    {
      category: 'Cultural Activities',
      icon: '🎭',
      color: '#F1C40F',
      activities: [
        'Classical and contemporary dance',
        'Vocal and instrumental music',
        'Drama and theatrical performances',
        'Art exhibitions and craft workshops',
        'Cultural festivals and celebrations'
      ]
    },
    {
      category: 'Clubs & Competitions',
      icon: '🏆',
      color: '#002C5F',
      activities: [
        'Science club and experiments',
        'Public speaking and debate competitions',
        'Quiz competitions and academic challenges',
        'Creative writing and storytelling',
        'Mathematics and logic puzzles'
      ]
    },
    {
      category: 'Community Engagement',
      icon: '🤝',
      color: '#E74C3C',
      activities: [
        'Charity drives and fundraisers',
        'Eco-friendly initiatives and tree planting',
        'Cultural celebrations and diversity awareness',
        'Social service and community outreach',
        'Environmental conservation projects'
      ]
    }
  ];

  return (
    <section className="co-curricular" id="co-curricular">
      <div className="container">
        <div className="section-header">
          <h2>Learning Beyond the Classroom</h2>
          <p>Discover the diverse range of activities that help students develop their talents, build character, and create lasting memories</p>
        </div>
        
        <div className="activities-grid">
          {activities.map((category, index) => (
            <div key={index} className="activity-category">
              <div className="category-header" style={{ backgroundColor: category.color }}>
                <div className="category-icon">{category.icon}</div>
                <h3>{category.category}</h3>
              </div>
              <div className="category-content">
                <ul>
                  {category.activities.map((activity, actIndex) => (
                    <li key={actIndex}>{activity}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoCurricularActivities;
