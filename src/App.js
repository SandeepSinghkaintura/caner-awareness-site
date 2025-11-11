import React, { useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import QuotesSection from "./components/QuotesSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import styles from "./styles/styles";

const App = () => {
  const contactRef = useRef(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={styles.app}>
      <Header />
      <Hero onContactClick={scrollToContact} />
      <QuotesSection />
      <ContactSection ref={contactRef} />
      <Footer />
    </div>
  );
};

export default App;
