import styles from '../styles/styles';

const Header = () => {
    return (
      <header style={styles.header}>
        <nav style={styles.nav}>
          <div style={styles.logo}>🎗️ Cancer Awareness</div>
          <div style={styles.tagline}>Together We Fight</div>
        </nav>
      </header>
    );
  };

  export default Header;