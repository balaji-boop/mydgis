import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './ScrollAnimations.css';

const AnimatedSection = ({ 
  children, 
  animation = 'fade-in-bottom', 
  className = '', 
  threshold = 0.1,
  delay = 0 
}) => {
  const [ref, isVisible] = useScrollAnimation(threshold);

  return (
    <div 
      ref={ref}
      className={`${animation} ${isVisible ? 'animate' : ''} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
