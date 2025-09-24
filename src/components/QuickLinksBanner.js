import React from 'react';
import './QuickLinksBanner.css';

const QuickLinksBanner = () => {
  const quickLinks = [
    { icon: '📚', text: 'Academics', href: '#academics' },
    { icon: '🎓', text: 'Admissions', href: '#admissions' },
    { icon: '🏫', text: 'Facilities', href: '#facilities' },
    { icon: '📞', text: 'Contact Us', href: '#contact' }
  ];

  return (
    <section className="quick-links-banner">
      <div className="container">
        <div className="banner-content">
          {quickLinks.map((link, index) => (
            <a key={index} href={link.href} className="quick-link-item">
              <span className="link-icon">{link.icon}</span>
              <span className="link-text">{link.text}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinksBanner;
