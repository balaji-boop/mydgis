import React, { useState, useEffect } from 'react';
import './BusAnimation.css';
import buildingImage from '../images/building.jpg';

const BusAnimation = ({ onAnimationComplete }) => {
  const [animationPhase, setAnimationPhase] = useState('bus-moving');
  const [showSchoolName, setShowSchoolName] = useState(false);

  useEffect(() => {
    // Phase 1: Bus moves from left to center (2 seconds)
    const busTimer = setTimeout(() => {
      setAnimationPhase('bus-stopped');
      setShowSchoolName(true);
    }, 2000);

    // Phase 2: Show school name for 3 seconds, then fade out
    const fadeTimer = setTimeout(() => {
      setAnimationPhase('fade-out');
    }, 5000);

    // Phase 3: Animation complete, call callback
    const completeTimer = setTimeout(() => {
      onAnimationComplete();
    }, 6000);

    return () => {
      clearTimeout(busTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onAnimationComplete]);

  return (
    <div 
      className={`bus-animation ${animationPhase}`}
      style={{ backgroundImage: `url(${buildingImage})` }}
    >
      <div className="animation-container">
        {/* Bus */}
        <div className="bus">
          <div className="bus-body">
            <div className="bus-windows">
              <div className="window"></div>
              <div className="window"></div>
              <div className="window"></div>
            </div>
            <div className="bus-door"></div>
            <div className="bus-wheels">
              <div className="wheel"></div>
              <div className="wheel"></div>
            </div>
          </div>
        </div>
        
        {/* School Name */}
        {showSchoolName && (
          <div className="school-name-animation">
            <h1>DIVINE GRACE INTERNATIONAL SCHOOL</h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusAnimation;
