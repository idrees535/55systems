import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '🎯',
      title: 'Digital Strategy',
      description: 'Comprehensive digital transformation strategies tailored to your business goals with AI-powered insights.',
      features: ['Market Analysis', 'Competitor Research', 'Growth Planning', 'ROI Optimization']
    },
    {
      icon: '📱',
      title: 'Social Media Marketing',
      description: 'Cutting-edge social media campaigns that engage audiences and build lasting brand connections.',
      features: ['Content Creation', 'Community Management', 'Influencer Marketing', 'Social Analytics']
    },
    {
      icon: '🔍',
      title: 'SEO & SEM',
      description: 'Advanced search engine optimization and marketing strategies powered by machine learning algorithms.',
      features: ['Keyword Research', 'Technical SEO', 'Pay-Per-Click', 'Local SEO']
    },
    {
      icon: '💡',
      title: 'Brand Development',
      description: 'Revolutionary brand identity creation using next-gen design principles and consumer psychology.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Messaging']
    },
    {
      icon: '📊',
      title: 'Analytics & Insights',
      description: 'Deep-dive analytics and business intelligence solutions that uncover hidden growth opportunities.',
      features: ['Data Visualization', 'Performance Tracking', 'Predictive Analytics', 'Custom Reports']
    },
    {
      icon: '🚀',
      title: 'Digital Transformation',
      description: 'Complete digital ecosystem transformation with automation, AI integration, and scalable solutions.',
      features: ['Process Automation', 'AI Integration', 'Cloud Migration', 'Digital Infrastructure']
    }
  ];

  return (
    <section className="services">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">
            Our <span className="highlight">Services</span>
          </h2>
          <p className="services-subtitle">
            Pioneering digital marketing solutions that propel your business 
            into the future with cutting-edge technology and innovative strategies.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="service-feature">
                    <span className="feature-bullet">→</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="service-overlay">
                <div className="overlay-content">
                  <button className="service-cta">Learn More</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;