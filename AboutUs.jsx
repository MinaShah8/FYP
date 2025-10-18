// src/components/AboutUs.jsx
import React, { useRef } from 'react';
import Header from './Header';
import Footer from './Footer';
import './AboutUs.css'; // Updated CSS file

const AboutUs = () => {
  const videoRef = useRef(null); // Reference to the video element

  // Function to handle video end
  const handleVideoEnd = () => {
    if (videoRef.current) {
      videoRef.current.pause(); // Pause at the last frame
    }
  };

  return (
    <div className="about-us-container">
      <Header />
      <div className="video-container">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsinline
          onEnded={handleVideoEnd} // Pause when video ends
        >
          <source src="https://scholarships360.onrender.com/Animations/Info.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;