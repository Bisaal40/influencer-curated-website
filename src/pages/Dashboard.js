import React from 'react';
import InfluencerDashboard from '../components/Dashboard';

const DashboardPage = () => {
  const influencer = JSON.parse(localStorage.getItem('influencer'));
  
  return (
    <div>
      <InfluencerDashboard influencer={influencer} />
    </div>
  );
};

export default DashboardPage;