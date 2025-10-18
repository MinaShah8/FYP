// src/components/Dashboard.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';
import Header from './Header';
import Footer from './Footer';

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      // Verify token if needed
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, [navigate]);

  const handleGetStarted = () => {
    navigate('/search');
  };

  return (
    <div className="dashboard">
      <Header />
      <section className="banner">
        <button onClick={handleGetStarted}>Let's Get Started!</button>
      </section>
      <Footer />
    </div>
  );
};

export default Dashboard;