import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Services', path: '/services' },
      { name: 'Contact', path: '/contact' },
      { name: 'Careers', path: '#' }
    ],
    services: [
      { name: 'Digital Strategy', path: '/services' },
      { name: 'SEO & SEM', path: '/services' },
      { name: 'Social Media', path: '/services' },
      { name: 'Analytics', path: '/services' }
    ],
    resources: [
      { name: 'Blog', path: '#' },
      { name: 'Case Studies', path: '#' },
      { name: 'White Papers', path: '#' },
      { name: 'Webinars', path: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', path: '#' },
      { name: 'Terms of Service', path: '#' },
      { name: 'Cookie Policy', path: '#' },
      { name: 'GDPR', path: '#' }
    ]
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'Facebook', icon: '📘', url: '#' },
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'YouTube', icon: '📺', url: '#' }
  ];

  return (
    <footer className="footer">
      <div className="footer-background">
        <div className="footer-grid-overlay"></div>
      </div>
      
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-text">55</span>
                <span className="logo-accent">SYSTEMS</span>
              </div>
              <p className="footer-description">
                Pioneering the future of digital marketing through innovation, 
                technology, and unwavering commitment to client success.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="social-link"
                    aria-label={social.name}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-links-grid">
              <div className="footer-column">
                <h3 className="footer-column-title">Company</h3>
                <ul className="footer-links">
                  {footerLinks.company.map((link, index) => (
                    <li key={index}>
                      <Link to={link.path} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-column">
                <h3 className="footer-column-title">Services</h3>
                <ul className="footer-links">
                  {footerLinks.services.map((link, index) => (
                    <li key={index}>
                      <Link to={link.path} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-column">
                <h3 className="footer-column-title">Resources</h3>
                <ul className="footer-links">
                  {footerLinks.resources.map((link, index) => (
                    <li key={index}>
                      <a href={link.path} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-column">
                <h3 className="footer-column-title">Legal</h3>
                <ul className="footer-links">
                  {footerLinks.legal.map((link, index) => (
                    <li key={index}>
                      <a href={link.path} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-cta">
            <h3 className="cta-title">Ready to Transform Your Business?</h3>
            <p className="cta-text">
              Join hundreds of companies that trust 55 Systems for their digital marketing success.
            </p>
            <Link to="/contact" className="cta-button">
              Get Started Today
              <span className="cta-arrow">→</span>
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} 55 Systems. All rights reserved.
            </p>
            <p className="tagline">
              Engineered for the future. Built for success.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;