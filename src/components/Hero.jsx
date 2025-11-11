import styles from '../styles/styles.js';
import React, {useState} from 'react';

const Hero = ({ onContactClick }) => {
    const [isHovered, setIsHovered] = useState(false);
  
    const buttonStyle = {
      ...styles.ctaButton,
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
      boxShadow: isHovered ? '0 6px 20px rgba(0,0,0,0.3)' : '0 4px 15px rgba(0,0,0,0.2)',
    };
  
    return (
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Hope, Strength & Support</h1>
          <p style={styles.heroText}>
            Join us in raising awareness and supporting those affected by cancer. 
            Together, we can make a difference in the fight against cancer.
          </p>
          <button
            style={buttonStyle}
            onClick={onContactClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Get In Touch
          </button>
        </div>
      </section>
    );
  };

  export default Hero;