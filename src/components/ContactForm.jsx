import React, { useState } from 'react';
import styles from '../styles/styles';

const ContactForm = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      message: ''
    });
    const [focusedField, setFocusedField] = useState(null);
    const [submitHovered, setSubmitHovered] = useState(false);
  
    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      
      // Validate form
      if (!formData.name || !formData.email || !formData.message) {
        alert('Please fill in all fields.');
        return;
      }
  
      alert(`Thank you, ${formData.name}! Your message has been received.\n\nWe'll get back to you at ${formData.email} soon.`);
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
    };
  
    const getInputStyle = (fieldName) => ({
      ...styles.input,
      borderColor: focusedField === fieldName ? '#667eea' : '#e0e0e0',
    });
  
    const getTextareaStyle = (fieldName) => ({
      ...styles.textarea,
      borderColor: focusedField === fieldName ? '#667eea' : '#e0e0e0',
    });
  
    const submitButtonStyle = {
      ...styles.submitButton,
      transform: submitHovered ? 'translateY(-2px)' : 'translateY(0)',
      boxShadow: submitHovered ? '0 5px 15px rgba(102, 126, 234, 0.4)' : 'none',
    };
  
    return (
      <div style={styles.contactFormContainer}>
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            required
            placeholder="Your full name"
            style={getInputStyle('name')}
          />
        </div>
  
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            required
            placeholder="your.email@example.com"
            style={getInputStyle('email')}
          />
        </div>
  
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            onFocus={() => setFocusedField('message')}
            onBlur={() => setFocusedField(null)}
            required
            placeholder="Tell us how we can help or how you'd like to contribute..."
            style={getTextareaStyle('message')}
          />
        </div>
  
        <button
          type="button"
          onClick={handleSubmit}
          style={submitButtonStyle}
          onMouseEnter={() => setSubmitHovered(true)}
          onMouseLeave={() => setSubmitHovered(false)}
        >
          Send Message
        </button>
      </div>
    );
  };

  export default ContactForm;