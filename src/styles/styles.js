const styles = {
  // Global & Layout Styles
  app: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    lineHeight: "1.6",
    color: "#333",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
  },

  // Header Styles
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "1rem 0",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  nav: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
  },

  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },

  tagline: {
    fontSize: "1rem",
  },

  // Hero Styles
  hero: {
    position: "relative",
    minHeight: "500px",
    background:
      "linear-gradient(rgba(102, 126, 234, 0.7), rgba(118, 75, 162, 0.7))",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    color: "white",
    padding: "2rem",
  },

  heroContent: {
    maxWidth: "800px",
    animation: "fadeIn 1s ease-in",
  },

  heroTitle: {
    fontSize: "clamp(1.5rem, 5vw, 3rem)",
    marginBottom: "1rem",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
  },

  heroText: {
    fontSize: "clamp(1rem, 3vw, 1.3rem)",
    marginBottom: "2rem",
    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
  },

  ctaButton: {
    display: "inline-block",
    padding: "1rem 2rem",
    background: "white",
    color: "#667eea",
    textDecoration: "none",
    borderRadius: "50px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    transition: "transform 0.3s, box-shadow 0.3s",
  },

  // Quotes Section Styles
  quotesSection: {
    background: "#f8f9fa",
    padding: "4rem 2rem",
    textAlign: "center",
  },

  sectionTitle: {
    color: "#667eea",
    marginBottom: "2rem",
    fontSize: "clamp(1.5rem, 4vw, 2rem)",
  },

  quoteCard: {
    background: "white",
    padding: "2rem",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    maxWidth: "800px",
    margin: "0 auto",
    minHeight: "150px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },

  quoteText: {
    fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)",
    fontStyle: "italic",
    color: "#555",
    marginBottom: "1rem",
  },

  quoteAuthor: {
    color: "#764ba2",
    fontWeight: "bold",
    fontSize: "1rem",
  },

  loading: {
    color: "#667eea",
    fontStyle: "italic",
  },

  refreshButton: {
    marginTop: "1.5rem",
    padding: "0.7rem 1.5rem",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background 0.3s, transform 0.2s",
  },

  // Contact Section Styles
  contactSection: {
    padding: "4rem 2rem",
    background: "white",
  },

  contactDescription: {
    textAlign: "center",
    color: "#666",
    marginBottom: "3rem",
    fontSize: "1.1rem",
  },

  contactFormContainer: {
    maxWidth: "600px",
    margin: "0 auto",
    background: "#f8f9fa",
    padding: "2rem",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  formGroup: {
    marginBottom: "1.5rem",
    textAlign: "left",
  },

  label: {
    display: "block",
    marginBottom: "0.5rem",
    color: "#555",
    fontWeight: "600",
    fontSize: "0.95rem",
  },

  input: {
    width: "100%",
    padding: "0.8rem",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "1rem",
    transition: "border-color 0.3s",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },

  textarea: {
    width: "100%",
    padding: "0.8rem",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "1rem",
    transition: "border-color 0.3s",
    fontFamily: "inherit",
    resize: "vertical",
    minHeight: "120px",
    boxSizing: "border-box",
  },

  submitButton: {
    width: "100%",
    padding: "1rem",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "1.1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.3s, box-shadow 0.3s",
  },

  // Footer Styles
  footer: {
    background: "#2c3e50",
    color: "white",
    textAlign: "center",
    padding: "2rem",
    marginTop: "auto",
  },

  footerText: {
    margin: "0.5rem 0",
    fontSize: "0.95rem",
  },
};

export default styles;
