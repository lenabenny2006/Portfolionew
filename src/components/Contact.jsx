import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactDetails = [
    {
      icon: Mail,
      title: 'Email Address',
      value: 'lenabenny2006@gmail.com',
      href: 'mailto:lenabenny2006@gmail.com',
    },
    {
      icon: Phone,
      title: 'Phone Number',
      value: '7356134900',
      href: 'tel:7356134900',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Aluva, Kerala, India',
      href: null,
    }
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        
        <div className="section-header">
          <div className="section-badge-editorial">
            <Sparkles size={14} />
            <span>VAMOS TRABALHAR JUNTOS / GET IN TOUCH</span>
          </div>
          <h2 className="section-title-editorial">Contact Me</h2>
          <p className="section-subtitle-editorial">
            Feel free to reach out for academic inquiries, internship opportunities, or tech discussions.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Left Column: Direct Contact Info Card */}
          <div className="contact-info-column">
            <div className="contact-info-card glass-card-burgundy">
              <h3 className="info-card-title-gold">Contact Information</h3>
              <p className="info-card-sub-cream">
                Reach out directly via email or phone. I am actively looking for AI/ML and software learning opportunities.
              </p>

              <div className="contact-details-list">
                {contactDetails.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className="detail-item-editorial">
                      <div className="detail-icon-gold">
                        <IconComp size={20} />
                      </div>
                      <div className="detail-content">
                        <span className="detail-title-gold">{item.title}</span>
                        {item.href ? (
                          <a href={item.href} className="detail-value-link-gold">
                            {item.value}
                          </a>
                        ) : (
                          <span className="detail-value-cream">{item.value}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Warm Cream Contact Form */}
          <div className="contact-form-column glass-card-cream">
            <h3 className="form-title-burgundy">Send a Message</h3>
            
            {isSubmitted && (
              <div className="form-success-banner-burgundy">
                <CheckCircle2 size={20} className="success-icon-burgundy" />
                <div>
                  <strong>Message Sent Successfully!</strong>
                  <p>Thank you for reaching out. Lena will review your message soon.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="contact-form">
              
              <div className="form-group">
                <label htmlFor="name" className="form-label-burgundy">
                  Your Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g., Alex Johnson"
                  className={`form-input-cream ${errors.name ? 'error' : ''}`}
                />
                {errors.name && (
                  <span className="error-message-burgundy">
                    <AlertCircle size={13} /> {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label-burgundy">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., alex@example.com"
                  className={`form-input-cream ${errors.email ? 'error' : ''}`}
                />
                {errors.email && (
                  <span className="error-message-burgundy">
                    <AlertCircle size={13} /> {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label-burgundy">
                  Your Message <span className="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message or inquiry here..."
                  className={`form-input-cream textarea ${errors.message ? 'error' : ''}`}
                ></textarea>
                {errors.message && (
                  <span className="error-message-burgundy">
                    <AlertCircle size={13} /> {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn-gold submit-btn-gold">
                <Send size={18} /> Send Message
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
