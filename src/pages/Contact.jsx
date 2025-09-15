import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you! We\'ll get back to you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 2000);
  };

  const services = [
    'Digital Strategy',
    'SEO & SEM',
    'Social Media Marketing',
    'Brand Development',
    'Analytics & Insights',
    'Digital Transformation',
    'Other'
  ];

  const contactInfo = [
    {
      icon: '📍',
      title: 'Office Location',
      details: ['123 Innovation Drive', 'Tech District, TD 12345']
    },
    {
      icon: '📞',
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543']
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['hello@55systems.com', 'support@55systems.com']
    },
    {
      icon: '🕒',
      title: 'Business Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 2:00 PM']
    }
  ];

  return (
    <div className="contact">
      <div className="contact-hero">
        <div className="contact-container">
          <h1 className="contact-title">
            Get In <span className="highlight">Touch</span>
          </h1>
          <p className="contact-subtitle">
            Ready to transform your digital presence? Let's discuss how we can 
            help you achieve unprecedented growth in the digital frontier.
          </p>
        </div>
      </div>

      <div className="contact-content">
        <div className="contact-container">
          <div className="contact-grid">
            <div className="contact-form-section">
              <h2 className="form-title">Start Your Journey</h2>
              <p className="form-subtitle">
                Fill out the form below and our team will reach out to you within 24 hours.
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="company" className="form-label">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="service" className="form-label">Service Interested In</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    rows="5"
                    placeholder="Tell us about your project and goals..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`form-submit ${isSubmitting ? 'submitting' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <span className="submit-arrow">→</span>
                </button>

                {submitMessage && (
                  <div className="submit-message">
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>

            <div className="contact-info-section">
              <h2 className="info-title">Contact Information</h2>
              <p className="info-subtitle">
                Multiple ways to reach us. We're here to help you succeed.
              </p>

              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <div key={index} className="info-card">
                    <div className="info-icon">{info.icon}</div>
                    <h3 className="info-card-title">{info.title}</h3>
                    <div className="info-details">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="info-detail">{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="cta-section">
                <h3 className="cta-title">Ready to Get Started?</h3>
                <p className="cta-text">
                  Schedule a free consultation to discuss your digital marketing goals.
                </p>
                <button className="cta-button">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;