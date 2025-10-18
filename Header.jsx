// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header>
      <img src="https://scholarships360.onrender.com/logo.png" alt="Logo" className="logo" />
      <nav>
        <Link to="/search">Search Bar</Link>
        <Link to="/selected-items">Selected Items</Link>
        <Link to="/profile">Profile</Link> {/* New Link for Profile */}
        <Link to="/about-us">About Us</Link>
      </nav>
    </header>
  );
};

export default Header;