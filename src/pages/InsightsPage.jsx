import React from 'react';
import Header from '../components/Header';
import InsightsPanel from '../components/InsightsPanel';
import { useAppContext } from '../context/AppContext';
import { Line } from 'react-chartjs-2';

const CalendarHeatmap = () => {
  const { transactions } = useAppContext();
  const expenses = transactions.filter(t => t.type === 'Expense').slice(0, 30);
  const maxExpense = Math.max(...expenses.map(t => Number(t.amount)), 1);

  const days = Array.from({ length: 30 }, (_, i) => {
    const t = expenses[i];
    const intensity = t ? (Number(t.amount) / maxExpense) : 0.1;

    let bg = 'rgba(255,255,255,0.05)';
    if (intensity > 0.7) bg = 'var(--danger)'; 
    else if (intensity > 0.4) bg = 'var(--accent-purple)'; 
    else if (intensity > 0.15) bg = 'var(--accent-blue)'; 

    return (
      <div 
        key={i} 
        title={t ? `${t.date}: ${t.description} - ₹${t.amount}` : `Day ${i+1}`}
        style={{
          aspectRatio: '1',
          background: bg,
          borderRadius: '4px',
          opacity: intensity > 0.2 ? 0.8 : 0.4,
          transition: 'transform 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      />
    );
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
      {['M','T','W','T','F','S','S'].map((d,i) => <div key={i} style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>{d}</div>)}
      {days}
    </div>
  );
};

const InsightsPage = () => {
  const { summaryData } = useAppContext();

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } }
    }
  };

  const lineData = {
    labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    datasets: [{
      label: 'Projected Savings',
      data: [
        summaryData.savings, 
        summaryData.savings * 1.05, 
        summaryData.savings * 1.12, 
        summaryData.savings * 1.18, 
        summaryData.savings * 1.25, 
        summaryData.savings * 1.30
      ],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16,185,129,0.2)',
      fill: true,
      tension: 0.4,
      borderDash: [5, 5] // make it look projected
    }]
  };

  return (
    <>
      <Header title="Smart Insights" />
      <div style={{ padding: 'clamp(16px, 5vw, 32px)', maxWidth: '1440px', margin: '0 auto' }}>
        <InsightsPanel />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Monthly Spending Heatmap</h3>
            <div style={{ padding: '8px' }}>
              <CalendarHeatmap />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginTop: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <span>Less</span>
              <div style={{ width: '12px', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}/>
              <div style={{ width: '12px', height: '12px', background: 'var(--accent-blue)', opacity: 0.8, borderRadius: '2px' }}/>
              <div style={{ width: '12px', height: '12px', background: 'var(--accent-purple)', opacity: 0.8, borderRadius: '2px' }}/>
              <div style={{ width: '12px', height: '12px', background: 'var(--danger)', opacity: 0.8, borderRadius: '2px' }}/>
              <span>More</span>
            </div>
          </div>
          
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Projected Savings (6 Mo)</h3>
            <div style={{ height: '260px' }}>
              <Line options={lineOptions} data={lineData} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InsightsPage;
