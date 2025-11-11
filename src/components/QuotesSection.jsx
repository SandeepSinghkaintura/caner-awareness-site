import styles from '../styles/styles';
import React , {useState,useEffect} from 'react';

const QuotesSection = () => {
    const [quote, setQuote] = useState({ content: '', author: '' });
    const [loading, setLoading] = useState(true);
    const [buttonHovered, setButtonHovered] = useState(false);
  
    const fetchQuote = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://api.quotable.io/random?tags=inspirational|wisdom|life');
        const data = await response.json();
        setQuote({ content: data.content, author: data.author });
      } catch (error) {
        // Fallback quote if API fails
        setQuote({
          content: 'The human spirit is stronger than anything that can happen to it.',
          author: 'C.C. Scott'
        });
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchQuote();
    }, []);
  
    const refreshButtonStyle = {
      ...styles.refreshButton,
      background: buttonHovered ? '#764ba2' : '#667eea',
      transform: buttonHovered ? 'translateY(-1px)' : 'translateY(0)',
    };
  
    return (
      <section style={styles.quotesSection}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Daily Inspiration</h2>
          <div style={styles.quoteCard}>
            <div style={loading ? { ...styles.quoteText, ...styles.loading } : styles.quoteText}>
              {loading ? 'Loading inspirational quote...' : `"${quote.content}"`}
            </div>
            {!loading && (
              <div style={styles.quoteAuthor}>— {quote.author}</div>
            )}
          </div>
          <button
            style={refreshButtonStyle}
            onClick={fetchQuote}
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
          >
            Get New Quote
          </button>
        </div>
      </section>
    );
  };


  export default QuotesSection;