import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer no-print">
      <div className="footer-content">
        <div className="footer-left">
          <p>
            © {currentYear} NMB Laghubitta Bittiya Sanstha Limited. All Rights Reserved.
          </p>
        </div>
        <div className="footer-right">
          <a href="tel:061-400427">061-400427</a>
          <span className="footer-separator">|</span>
          <a href="mailto:info@nmbmicrofinance.com">info@nmbmicrofinance.com</a>
          <span className="footer-separator">|</span>
          <a href="https://nmbmicrofinance.com" target="_blank" rel="noopener noreferrer">
            nmbmicrofinance.com
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
