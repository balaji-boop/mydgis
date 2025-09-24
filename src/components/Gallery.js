

import React, { useState } from 'react';
import './Gallery.css';
import AnimatedSection from './AnimatedSection';
import buildingImage from '../images/campus-life/school-building/building.jpg';
import schoolLogoImage from '../images/campus-life/school-building/school-logo.jpg';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'campus-life', name: 'Campus Life' },
    { id: 'classrooms-labs', name: 'Classrooms & Labs' },
    { id: 'events-celebrations', name: 'Events & Celebrations' },
    { id: 'sports-activities', name: 'Sports & Activities' }
  ];

  const galleryItems = [
    // Campus Life
    { id: 1, category: 'campus-life', title: 'School Building', description: 'Main school building with modern architecture', image: buildingImage },
    { id: 2, category: 'campus-life', title: 'School Logo', description: 'Official school logo and emblem', image: schoolLogoImage },
    { id: 3, category: 'campus-life', title: 'School Entrance', description: 'Welcoming entrance to our campus' },
    { id: 4, category: 'campus-life', title: 'Garden Area', description: 'Beautiful garden spaces for students' },
    
    // Classrooms & Labs
    { id: 5, category: 'classrooms-labs', title: 'Smart Classroom', description: 'Interactive learning environment' },
    { id: 6, category: 'classrooms-labs', title: 'Science Lab', description: 'Well-equipped science laboratory' },
    { id: 7, category: 'classrooms-labs', title: 'Computer Lab', description: 'Modern computer lab for digital learning' },
    { id: 8, category: 'classrooms-labs', title: 'Library', description: 'Extensive collection of books and resources' },
    
    // Events & Celebrations
    { id: 9, category: 'events-celebrations', title: 'Annual Day', description: 'Celebrating student achievements' },
    { id: 10, category: 'events-celebrations', title: 'Independence Day', description: 'Patriotic celebrations' },
    { id: 11, category: 'events-celebrations', title: 'Cultural Festival', description: 'Showcasing diverse talents' },
    
    // Sports & Activities
    { id: 12, category: 'sports-activities', title: 'Sports Day', description: 'Annual sports competition' },
    { id: 13, category: 'sports-activities', title: 'Yoga Session', description: 'Physical fitness and wellness' },
    { id: 14, category: 'sports-activities', title: 'Art Workshop', description: 'Creative expression through art' },
    { id: 15, category: 'sports-activities', title: 'Dance Performance', description: 'Cultural dance performances' }
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const itemsWithImages = filteredItems.filter(item => item.image);

  const openImageModal = (item, index) => {
    if (item.image) {
      setSelectedImage(item);
      setCurrentImageIndex(index);
    }
  };

  const closeImageModal = () => {
    setSelectedImage(null);
    setCurrentImageIndex(0);
  };

  const goToPreviousImage = () => {
    if (itemsWithImages.length > 0) {
      const newIndex = currentImageIndex === 0 ? itemsWithImages.length - 1 : currentImageIndex - 1;
      setCurrentImageIndex(newIndex);
      setSelectedImage(itemsWithImages[newIndex]);
    }
  };

  const goToNextImage = () => {
    if (itemsWithImages.length > 0) {
      const newIndex = currentImageIndex === itemsWithImages.length - 1 ? 0 : currentImageIndex + 1;
      setCurrentImageIndex(newIndex);
      setSelectedImage(itemsWithImages[newIndex]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeImageModal();
    } else if (e.key === 'ArrowLeft') {
      goToPreviousImage();
    } else if (e.key === 'ArrowRight') {
      goToNextImage();
    }
  };

  return (
    <>
      <section className="gallery" id="gallery">
        <div className="container">
          <div className="section-header">
            <h2>Photo Gallery</h2>
            <p>Explore our vibrant school life through these beautiful moments captured on campus</p>
          </div>
          
          <div className="gallery-categories">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <AnimatedSection 
                key={item.id} 
                animation="scale-in" 
                delay={index * 0.1}
                className="gallery-item-wrapper"
              >
                <div className="gallery-item animated-card">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="gallery-image" 
                    onClick={() => openImageModal(item, index)}
                    style={{ cursor: 'pointer' }}
                  />
                ) : (
                  <div className="image-placeholder">
                    <div className="image-icon">📸</div>
                    <p>{item.title}</p>
                  </div>
                )}
                <div className="item-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal Popup */}
      {selectedImage && (
        <div className="image-modal-overlay" onClick={closeImageModal}>
          <div className="image-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeImageModal}>
              ×
            </button>
            
            <div className="modal-image-container">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title} 
                className="modal-image"
                onKeyDown={handleKeyDown}
                tabIndex={0}
              />
              
              {itemsWithImages.length > 1 && (
                <>
                  <button 
                    className="modal-nav-btn modal-prev-btn" 
                    onClick={goToPreviousImage}
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button 
                    className="modal-nav-btn modal-next-btn" 
                    onClick={goToNextImage}
                    aria-label="Next image"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
            
            <div className="modal-content">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
              <div className="image-counter">
                {currentImageIndex + 1} of {itemsWithImages.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
