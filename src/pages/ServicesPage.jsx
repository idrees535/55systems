import React from 'react';
import Services from '../components/Services';
import './ServicesPage.css';

const ServicesPage = () => {
  const serviceDetails = [
    {
      title: 'Digital Strategy & Consulting',
      description: 'Transform your business with comprehensive digital strategies powered by AI and data analytics.',
      features: [
        'Market Research & Analysis',
        'Digital Transformation Roadmap',
        'Competitive Intelligence',
        'ROI Optimization Strategies',
        'Technology Stack Assessment',
        'Customer Journey Mapping'
      ],
      technologies: ['AI/ML', 'Big Data', 'Cloud Computing', 'Analytics']
    },
    {
      title: 'Advanced SEO & SEM',
      description: 'Dominate search results with next-generation SEO techniques and intelligent paid advertising.',
      features: [
        'Technical SEO Optimization',
        'AI-Powered Keyword Research',
        'Voice Search Optimization',
        'Local SEO & Google My Business',
        'PPC Campaign Management',
        'Shopping Ads & Product Listings'
      ],
      technologies: ['Machine Learning', 'NLP', 'Automation Tools', 'Analytics APIs']
    },
    {
      title: 'Social Media Excellence',
      description: 'Engage audiences across all platforms with data-driven content and community management.',
      features: [
        'Multi-Platform Strategy',
        'Content Creation & Curation',
        'Influencer Partnerships',
        'Social Commerce Integration',
        'Community Management',
        'Social Listening & Sentiment Analysis'
      ],
      technologies: ['Social APIs', 'Content Management', 'Analytics Tools', 'Automation']
    }
  ];

  return (
    <div className="services-page">
      <div className="services-hero">
        <div className="services-container">
          <h1 className="services-page-title">
            Our <span className="highlight">Services</span>
          </h1>
          <p className="services-page-subtitle">
            Cutting-edge digital marketing solutions designed to propel your business 
            into the future with innovative strategies and advanced technology.
          </p>
        </div>
      </div>

      <Services />

      <div className="detailed-services">
        <div className="services-container">
          <h2 className="detailed-title">Detailed Service Offerings</h2>
          
          <div className="service-details-grid">
            {serviceDetails.map((service, index) => (
              <div key={index} className="service-detail-card">
                <h3 className="detail-title">{service.title}</h3>
                <p className="detail-description">{service.description}</p>
                
                <div className="detail-content">
                  <div className="features-section">
                    <h4 className="features-title">What's Included:</h4>
                    <ul className="features-list">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="feature-item">
                          <span className="feature-check">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="technologies-section">
                    <h4 className="tech-title">Technologies Used:</h4>
                    <div className="tech-tags">
                      {service.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="detail-cta">Get Started</button>
              </div>
            ))}
          </div>

          <div className="process-section">
            <h2 className="process-title">Our Process</h2>
            <div className="process-timeline">
              <div className="timeline-item">
                <div className="timeline-marker">1</div>
                <div className="timeline-content">
                  <h3>Discovery & Analysis</h3>
                  <p>Deep dive into your business goals, target audience, and market landscape to create a comprehensive strategy.</p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-marker">2</div>
                <div className="timeline-content">
                  <h3>Strategy Development</h3>
                  <p>Create customized digital marketing strategies using data-driven insights and cutting-edge methodologies.</p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-marker">3</div>
                <div className="timeline-content">
                  <h3>Implementation</h3>
                  <p>Execute campaigns with precision using advanced tools, automation, and continuous monitoring.</p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-marker">4</div>
                <div className="timeline-content">
                  <h3>Optimization</h3>
                  <p>Continuously analyze performance data and optimize campaigns for maximum ROI and growth.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;