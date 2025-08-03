import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
 
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
   // e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', { mobile, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src="/logo192.png" alt="logo" className="logo" />
        <h2>Login Here</h2>
        <form onSubmit={handleLogin}>
          <input type="mobile" placeholder="Mobile" value={mobile} onChange={(e)=>setMobile(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          <button type="submit">Logihhhhn</button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  );
};

export default Login;
