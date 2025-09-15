import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-hero">
        <div className="about-container">
          <h1 className="about-title">
            About <span className="highlight">55 Systems</span>
          </h1>
          <p className="about-subtitle">
            Pioneering the future of digital marketing through innovation, 
            technology, and unwavering commitment to client success.
          </p>
        </div>
      </div>

      <div className="about-content">
        <div className="about-container">
          <div className="content-grid">
            <div className="content-section">
              <h2 className="section-title">Our Mission</h2>
              <p className="section-text">
                To revolutionize digital marketing by leveraging cutting-edge technology, 
                data-driven insights, and creative excellence. We empower businesses to 
                thrive in the digital frontier through innovative strategies that deliver 
                measurable results and sustainable growth.
              </p>
            </div>

            <div className="content-section">
              <h2 className="section-title">Our Vision</h2>
              <p className="section-text">
                To become the global leader in next-generation digital marketing solutions, 
                setting new industry standards through AI-powered campaigns, predictive 
                analytics, and immersive brand experiences that connect businesses with 
                their audiences in meaningful ways.
              </p>
            </div>

            <div className="content-section">
              <h2 className="section-title">Our Values</h2>
              <div className="values-grid">
                <div className="value-item">
                  <h3>Innovation</h3>
                  <p>Constantly pushing boundaries with emerging technologies</p>
                </div>
                <div className="value-item">
                  <h3>Excellence</h3>
                  <p>Delivering superior results that exceed expectations</p>
                </div>
                <div className="value-item">
                  <h3>Transparency</h3>
                  <p>Building trust through honest communication</p>
                </div>
                <div className="value-item">
                  <h3>Partnership</h3>
                  <p>Creating lasting relationships with our clients</p>
                </div>
              </div>
            </div>
          </div>

          <div className="team-section">
            <h2 className="section-title">Our Team</h2>
            <p className="section-text">
              Our diverse team of digital marketing experts, data scientists, creative designers, 
              and technology specialists brings together decades of combined experience from 
              Fortune 500 companies, innovative startups, and leading agencies worldwide.
            </p>
            
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Expert Team Members</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">25+</span>
                <span className="stat-label">Industry Awards</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Successful Projects</span>
              </div>
            </div>
          </div>

          <div className="approach-section">
            <h2 className="section-title">Our Approach</h2>
            <div className="approach-grid">
              <div className="approach-step">
                <div className="step-number">01</div>
                <h3>Discovery</h3>
                <p>Deep dive into your business, audience, and market landscape</p>
              </div>
              <div className="approach-step">
                <div className="step-number">02</div>
                <h3>Strategy</h3>
                <p>Develop data-driven strategies tailored to your unique goals</p>
              </div>
              <div className="approach-step">
                <div className="step-number">03</div>
                <h3>Execution</h3>
                <p>Implement campaigns with precision and cutting-edge technology</p>
              </div>
              <div className="approach-step">
                <div className="step-number">04</div>
                <h3>Optimization</h3>
                <p>Continuously refine and improve performance based on real-time data</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;