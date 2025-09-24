import React from 'react';
import './AboutUs.css';
import AnimatedSection from './AnimatedSection';

const AboutUs = () => {
  return (
    <section className="about-us" id="about">
      <div className="container">
        {/* Section 1 - Our Story */}
        <AnimatedSection animation="fade-in-bottom">
          <div className="our-story">
            <h2>Our Story</h2>
            <p>
              Founded with a vision to create a school that feels like a second home, DGIS is dedicated to delivering quality education rooted in discipline, creativity, and care. Located in Cheeryala, Hyderabad, our campus provides a safe, welcoming space for every child to discover their potential.
            </p>
          </div>
        </AnimatedSection>

        {/* Section 2 & 3 - Vision & Mission */}
        <AnimatedSection animation="fade-in-bottom" delay={0.2}>
          <div className="vision-mission">
            <div className="vision">
              <h3>Vision</h3>
              <p>To empower students to excel academically, grow in character, and serve society with integrity and compassion.</p>
            </div>
            <div className="mission">
              <h3>Mission</h3>
              <ul>
                <li>Deliver engaging, skill-based learning</li>
                <li>Uphold moral values and respect for traditions</li>
                <li>Encourage creativity, leadership, and teamwork</li>
                <li>Provide a supportive environment for every learner</li>
              </ul>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
};

export default AboutUs;
