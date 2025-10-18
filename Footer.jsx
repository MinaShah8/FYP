// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="footer-left">
        <img src="https://scholarships360.onrender.com/logo.png" alt="Logo" className="logo" />
        <p>Scholarships360 connects students and researchers with scholarships, fellowships, and research opportunities worldwide, using smart search and automated scraping to deliver the latest openings from top universities.</p>
      </div>
      <div className="footer-section">
        <h3>IMPORTANT LINKS</h3>
        <a href="#">Pricing</a>
        <a href="#">Why Us?</a>
        <a href="#">Careers</a>
      </div>
      <div className="footer-section">
        <h3>CONTACT</h3>
        <p>Home Faisalabad, Pakistan</p>
        <p>slashfinder@gmail.com</p>
        <p>+92 317 0758535</p>
      </div>
      <div className="footer-section">
        <h3>FOLLOW US</h3>
        <div className="social-icons">
          <a href="#">img</a>
          <a href="#">TW</a>
          <a href="#">G</a>
          <a href="#">IG</a>
          <a href="#">LI</a>
          <a href="#">YT</a>
        </div>
      </div>
      <p className="copyright">© 2025 Copyright: Scholarships360.onrender.com</p>
    </footer>
  );
};

export default Footer;