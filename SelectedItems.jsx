// src/components/SelectedItems.jsx
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './SelectedItems.css'; // New CSS file

const SelectedItems = () => {
  return (
    <div className="selected-items-container">
      <Header />
      <Footer />
      <main className="content-area"></main> {/* Blank white area */}
    </div>
  );
};

export default SelectedItems;