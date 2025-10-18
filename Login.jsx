// src/components/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // ✅ Fixed backend URL port (8001)
      const res = await axios.post('http://localhost:8001/api/auth/login', {
        email,
        password,
      });

      // ✅ Token save in localStorage
      localStorage.setItem('token', res.data.token);
      alert('✅ Login successful!');
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setError('Invalid email or password. Please try again.');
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
          SmartScholarHub (SSH) connects students and researchers with scholarships, fellowships,
          and research opportunities worldwide using smart search.
        </p>
        <button disabled>Sign up</button>
      </div>

      <div className="right-panel">
        <h1>Login</h1>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

        <a href="#">Forgot password?</a>
        <Link to="/signup">Create account</Link>
      </div>
    </div>
  );
};

export default Login;
