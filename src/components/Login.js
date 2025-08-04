import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Signup.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Store user info with proper field names - use 'id' instead of '_id'
        const userInfo = {
          id: data.user.id,  // Changed from _id to id
          name: data.user.name,
          email: data.user.email,
          type: data.user.type
        };

        localStorage.setItem('user', JSON.stringify(userInfo));

        setFormData({ email: '', password: '' });

        // Show success message based on user type
        if (userInfo.type === 'Influencer') {
          alert(`Welcome ${userInfo.name}! You can access your dashboard from the homepage.`);
        } else {
          alert(`Welcome ${userInfo.name}! You can now browse and shop collections.`);
        }

        // Always redirect to homepage after login
        navigate('/');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong during login');
    }
  };

  return (
    <div className="form-container">
      <Link to="/" className="back-link">← Back to Home</Link>
      <h1>Log in to InfluencerCurated</h1>
      <p className="form-subtitle">Or <Link to="/signup">Sign up here</Link></p>

      <form onSubmit={handleSubmit}>
        <label>Email address</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          placeholder="Enter your email"
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          placeholder="Enter your password"
          onChange={handleChange}
          required
        />

        <button type="submit">Log In</button>
      </form>
    </div>
  );
};

export default Login;