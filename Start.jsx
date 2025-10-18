// src/components/Intro.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Start.css';

const Intro = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 10000); // 10 seconds
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="intro-container">
      <div className="bubble dark-blue"></div>
      <div className="bubble purple"></div>
      <div className="bubble cyan"></div>
    </div>
  );
};

export default Intro;