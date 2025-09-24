import React, { useState, useEffect } from 'react';
import './Hero.css';
import heroImage1 from '../images/hero-image.jpg';
import heroImage2 from '../images/hero-2.jpg';
import buildingImage from '../images/building.jpg';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  
  const heroImages = [heroImage1, heroImage2, buildingImage];
  
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        const nextIndex = prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1;
        return nextIndex;
      });
    }, 4000); // Change image every 4 seconds
    
    return () => {
      clearInterval(interval);
    };
  }, [heroImages.length, isPlaying]);

  return (
    <section className="hero">
      <div className="hero-background">
        {heroImages.map((image, index) => (
          <div 
            key={index}
            className={`hero-slide ${index === currentImageIndex ? 'active' : ''}`}
            style={{ 
              backgroundImage: `url(${image}), linear-gradient(135deg, #002C5F, #004080)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          ></div>
        ))}
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        
        <div className="hero-text">
          <h1>Give Your Child the Gift of Excellence</h1>
          <p className="hero-subtitle">Join 500+ Happy Families at Divine Grace International School</p>
          <p className="hero-description">Where every child discovers their potential, builds character, and prepares for a bright future</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => window.location.href = '/application-form'}>
              <span className="btn-icon">🎓</span>
              Secure Your Child's Future - Apply Now
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              <span className="btn-icon">📅</span>
              Schedule a Campus Visit
            </button>
          </div>
        </div>
      </div>

      {/* Quick Highlights */}
      <div className="hero-highlights">
        <div className="highlight-item">
          <span className="highlight-icon">👨‍👩‍👧‍👦</span>
          <span className="highlight-text">500+ Happy Families</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">🏆</span>
          <span className="highlight-text">95% Success Rate</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">🎓</span>
          <span className="highlight-text">NEP-Aligned Education</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">🛡️</span>
          <span className="highlight-text">Safe & Secure Campus</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">💡</span>
          <span className="highlight-text">Holistic Development</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">📈</span>
          <span className="highlight-text">Future-Ready Skills</span>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-element" style={{ top: '20%', left: '10%' }}>📚</div>
        <div className="floating-element" style={{ top: '60%', right: '15%' }}>🎨</div>
        <div className="floating-element" style={{ top: '30%', right: '25%' }}>🏃</div>
        <div className="floating-element" style={{ top: '70%', left: '20%' }}>🔬</div>
      </div>

      {/* Stats Section */}
      <div className="hero-stats">
        <div className="stat-item">
          <div className="stat-number">500+</div>
          <div className="stat-label">Happy Students</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">25+</div>
          <div className="stat-label">Expert Teachers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10+</div>
          <div className="stat-label">Years of Excellence</div>
        </div>
      </div>

      {/* Slideshow Controls */}
      <div className="slideshow-controls">
        <button 
          className="slideshow-btn prev-btn"
          onClick={() => setCurrentImageIndex(prev => prev === 0 ? heroImages.length - 1 : prev - 1)}
        >
          ‹
        </button>
        
        <div className="slideshow-indicators">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
            ></button>
          ))}
        </div>
        
        <button 
          className="slideshow-btn play-pause-btn"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        
        <button 
          className="slideshow-btn next-btn"
          onClick={() => setCurrentImageIndex(prev => prev === heroImages.length - 1 ? 0 : prev + 1)}
        >
          ›
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;

