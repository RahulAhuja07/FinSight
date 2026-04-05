import React from 'react';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import Charts from '../components/Charts';
import Transactions from '../components/Transactions';
import InsightsPanel from '../components/InsightsPanel';

const Dashboard = () => {
  return (
    <>
      <Header title="Dashboard" />
      <div style={{ padding: 'clamp(16px, 5vw, 32px)', maxWidth: '1440px', margin: '0 auto' }}>
        <SummaryCards />
        <Charts />
        <Transactions />
        <InsightsPanel />
      </div>
    </>
  );
};

export default Dashboard;
