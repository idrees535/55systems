import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-particles"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">Digital Marketing</span>
            <span className="title-line">
              <span className="highlight">Evolved</span>
            </span>
          </h1>
          
          <p className="hero-subtitle">
            Transforming brands through cutting-edge digital strategies, 
            AI-powered analytics, and futuristic marketing solutions that 
            drive unprecedented growth in the digital frontier.
          </p>
          
          <div className="hero-actions">
            <Link to="/services" className="cta-primary">
              Explore Services
              <span className="cta-arrow">→</span>
            </Link>
            <Link to="/contact" className="cta-secondary">
              Start Your Journey
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Projects Delivered</span>
            </div>
            <div className="stat">
              <span className="stat-number">98%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
            <div className="stat">
              <span className="stat-number">5x</span>
              <span className="stat-label">Average ROI</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-container">
            <div className="floating-element element-1"></div>
            <div className="floating-element element-2"></div>
            <div className="floating-element element-3"></div>
            <div className="center-orb"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;