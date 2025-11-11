import React from 'react';
import ContactForm from './ContactForm';
import styles from '../styles/styles';

const ContactSection = React.forwardRef((props, ref) => {
    return (
      <section ref={ref} style={styles.contactSection}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Contact Us</h2>
          <p style={styles.contactDescription}>
            Have questions or want to get involved? We'd love to hear from you.
          </p>
          <ContactForm />
        </div>
      </section>
    );
  });

  export default ContactSection;