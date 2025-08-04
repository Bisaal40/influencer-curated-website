import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    type: 'Customer',
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

    const { name, email, password, confirmPassword } = formData;

    if (!nameRegex.test(name)) {
      alert('Name must contain only letters and spaces.');
      return;
    }

    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (!passwordRegex.test(password)) {
      alert('Password must be at least 8 characters long and include one letter, one number, and one special character.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    const { type } = formData;

    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, type }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Signup failed');
      } else {
        alert('Signup successful! Please login.');
        navigate('/login');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong during signup');
    }
  };

  return (
    <div className="form-container">
      <Link to="/" className="back-link">← Back to Home</Link>
      <h1>Sign up for InfluencerCurated</h1>
      <p className="form-subtitle">Or <Link to="/login">Log in here</Link></p>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          type="text"
          value={formData.name}
          placeholder="Enter your name"
          onChange={handleChange}
          required
        />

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
          placeholder="Create a password"
          onChange={handleChange}
          required
        />

        <label>Confirm Password</label>
        <input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          placeholder="Confirm your password"
          onChange={handleChange}
          required
        />

        <label>User Type</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="Customer">Customer</option>
          <option value="Influencer">Influencer</option>
        </select>

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;