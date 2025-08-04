import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import HomePage from './components/Homepage';
import About from './components/about';
import Collections from './components/Collection';
import Cart from './components/Cart';
import InfluencerDashboard from './pages/Dashboard';


const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/cart" element={<Cart />} />

        {/* Dashboard route - Only for Influencers */}
        <Route
          path="/dashboard"
          element={<DashboardRouter />}
        />

        <Route path="/collections/:id" element={<Collections />} />
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
    </Router>
  );
};

// Dashboard Router - Only allows Influencers
const DashboardRouter = () => {
  const userString = localStorage.getItem('user');

  if (!userString) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You need to be logged in as an Influencer to access the dashboard.</p>
        <a href="/login">Go to Login</a>
      </div>
    );
  }

  let user;
  try {
    user = JSON.parse(userString);
  } catch (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Invalid User Data</h2>
        <p>Please log in again.</p>
        <a href="/login">Go to Login</a>
      </div>
    );
  }

  // Only allow Influencers to access dashboard
  if (user.type === 'Influencer') {
    return <InfluencerDashboard />;
  } else {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>Only Influencers can access the dashboard. You are logged in as a {user.type}.</p>
        <p>Customers can browse collections and shop from the homepage.</p>
        <a href="/">Go to Homepage</a>
      </div>
    );
  }
};

export default App;