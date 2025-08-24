import React, { useState, useEffect } from 'react';
import './QuoteGenerator.css';

const QuoteGenerator = () => {
  
  const quotes = [
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Do something today that your future self will thank you for.",
    "Dream big and dare to fail.",
    "The harder you work for something, the greater you'll feel when you achieve it.",
    "Don't watch the clock; do what it does. Keep going.",
    "Believe you can and you're halfway there.",
    "The only way to do great work is to love what you do."
  ];

  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentQuote(quotes[0]);
    setCurrentIndex(0);
  }, []);

  const nextQuote = () => {
    if (currentIndex < quotes.length - 1) {
      let newIndex = currentIndex + 1;
      setCurrentQuote(quotes[newIndex]);
      setCurrentIndex(newIndex);
    }
  };

  const previousQuote = () => {
    if (currentIndex > 0) {
      let newIndex = currentIndex - 1;
      setCurrentQuote(quotes[newIndex]);
      setCurrentIndex(newIndex);
    }
  };

  return (
    <div className="container">
      <div className="quote-box">
        <h1 className="title">My Quote Generator</h1>
        
        <button className="plus-button" onClick={nextQuote}>
          +
        </button>
        
        <div className="quote">
          {currentIndex + 1}. "{currentQuote}"
        </div>
        
        <button className="minus-button" onClick={previousQuote}>
          -
        </button>
      </div>
    </div>
  );
};

export default QuoteGenerator;