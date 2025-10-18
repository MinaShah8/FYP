// src/components/Signup.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:8001/api/auth/register', {
        username,
        password,
        email,
        contact,
      });

      if (res.status === 201) {
        alert('Signup successful!');
        navigate('/login');
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError(err.response?.data?.error || 'Signup failed. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="left-panel">
        <img
          src="https://scholarships360.onrender.com/logo.png"
          alt="Books and Cap"
          style={{ width: '100px', height: 'auto' }}
        />
        <p>
          GlobalScholarHub connects students and researchers with scholarships,
          fellowships, and research opportunities worldwide using smart search.
        </p>
        <button type="button" onClick={() => navigate('/login')}>Login</button>
      </div>

      <div className="right-panel">
        <h1>Sign Up</h1>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
          <button type="submit">Sign Up</button>
        </form>

        <a href="#">Forgot password?</a>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
};

export default Signup;
