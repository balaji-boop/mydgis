import React, { useState, useEffect } from 'react';
import './ParentTestimonials.css';

const ParentTestimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      child: "Arjun Sharma (Class 5)",
      location: "Hyderabad",
      rating: 5,
      text: "Divine Grace has transformed my son's confidence and academic performance. The teachers are dedicated and the environment is nurturing. Arjun loves going to school every day!",
      image: "👩‍💼",
      achievement: "Arjun won the Science Fair 2024"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      child: "Sneha Kumar (Class 8)",
      location: "Secunderabad",
      rating: 5,
      text: "The holistic approach to education here is remarkable. My daughter has developed not just academically but also in sports and arts. The school truly cares about each child's growth.",
      image: "👨‍💻",
      achievement: "Sneha secured 95% in Class 7"
    },
    {
      id: 3,
      name: "Sunita Reddy",
      child: "Vikram Reddy (Class 3)",
      location: "Kukatpally",
      rating: 5,
      text: "As a working parent, I was worried about my child's care. But Divine Grace provides such a safe and supportive environment. Vikram has become more independent and responsible.",
      image: "👩‍⚕️",
      achievement: "Vikram leads the class in reading"
    },
    {
      id: 4,
      name: "Amit Patel",
      child: "Kavya Patel (Class 6)",
      location: "Gachibowli",
      rating: 5,
      text: "The school's focus on character building alongside academics is what impressed us most. Kavya has learned values that will help her throughout life. Highly recommended!",
      image: "👨‍🏫",
      achievement: "Kavya won the Best Speaker award"
    },
    {
      id: 5,
      name: "Meera Singh",
      child: "Rohan Singh (Class 4)",
      location: "Madhapur",
      rating: 5,
      text: "The teachers here are like family. They understand each child's unique needs and help them grow. Rohan's creativity has flourished, and he's more confident than ever.",
      image: "👩‍🎨",
      achievement: "Rohan's art was featured in school magazine"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : ''}`}>
        ⭐
      </span>
    ));
  };

  return (
    <section className="parent-testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="testimonial-badge">
            <span className="badge-icon">💬</span>
            <span className="badge-text">Parent Reviews</span>
          </div>
          <h2>What Parents Say About Us</h2>
          <p>Join 500+ happy families who trust Divine Grace for their child's future</p>
        </div>

        <div className="testimonials-container">
          <div className="testimonial-card active">
            <div className="testimonial-content">
              <div className="testimonial-header">
                <div className="parent-info">
                  <div className="parent-avatar">{testimonials[currentTestimonial].image}</div>
                  <div className="parent-details">
                    <h4>{testimonials[currentTestimonial].name}</h4>
                    <p className="child-info">{testimonials[currentTestimonial].child}</p>
                    <p className="location">📍 {testimonials[currentTestimonial].location}</p>
                  </div>
                </div>
                <div className="rating">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>
              </div>
              
              <blockquote className="testimonial-text">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              
              <div className="achievement">
                <span className="achievement-icon">🏆</span>
                <span className="achievement-text">{testimonials[currentTestimonial].achievement}</span>
              </div>
            </div>
          </div>

          <div className="testimonial-navigation">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`nav-dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              ></button>
            ))}
          </div>
        </div>

        <div className="testimonial-stats">
          <div className="stat-item">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Parents</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Recommend Us</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentTestimonials;
