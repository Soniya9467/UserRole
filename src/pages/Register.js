import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // Validate mobile number (must be exactly 10 digits)
    if (!/^\d{10}$/.test(mobile)) {
      setError('Mobile number must be exactly 10 digits');
      return;
    }

    setError(''); // clear error if valid
    try {
      await axios.post('http://localhost:5000/api/register', {
        name,
        mobile,
        email,
        password,
      });
      alert('Registration successful. Please login.');
      navigate('/login');
    } catch (err) {
      alert('Error registering');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src="/logo192.png" alt="logo" className="logo" />
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
          {/* Mobile error message */}
          {error && <p className="error-message">{error}</p>}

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

          <button type="submit">Register</button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
