import React from 'react';
import Header from '../components/Header';
import { chartData } from '../data/mockData';
import { useAppContext } from '../context/AppContext';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Analytics = () => {
  const { summaryData, transactions } = useAppContext();

  const categoryMap = {};
  transactions.filter(t => t.type === 'Expense').forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + Number(t.amount);
  });
  const colors = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];
  const dynamicDonutData = Object.entries(categoryMap)
    .sort((a,b) => b[1] - a[1])
    .slice(0, 4)
    .map(([label, value], i) => ({ label, value, color: colors[i % colors.length] }));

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
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', ...chartData.lineLabels],
    datasets: [{
      label: 'Balance',
      data: [150000, 155000, 160000, 172000, 178000, ...chartData.lineData.slice(0, -1), summaryData.balance],
      borderColor: '#8B5CF6',
      backgroundColor: 'rgba(139,92,246,0.2)',
      fill: true,
      tension: 0.4,
    }]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94A3B8', usePointStyle: true, boxWidth: 8 }
      }
    },
    scales: {
      x: { grid: { color: 'transparent' }, ticks: { color: '#94A3B8' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } }
    }
  };

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      {
        label: 'Income',
        data: [75000, 82000, 97000, summaryData.income],
        backgroundColor: '#10B981',
        borderRadius: 4
      },
      {
        label: 'Expenses',
        data: [45000, 41000, 39100, summaryData.expenses],
        backgroundColor: '#EF4444',
        borderRadius: 4
      }
    ]
  };

  return (
    <>
      <Header title="Analytics Deep Dive" />
      <div style={{ padding: 'clamp(16px, 5vw, 32px)', maxWidth: '1440px', margin: '0 auto' }}>
        <div className="glass-panel" style={{ padding: '24px', height: '400px', marginBottom: '40px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>12-Month Balance Trend</h3>
          <div style={{ height: '300px' }}>
             <Line options={lineOptions} data={lineData} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
           <div className="glass-panel" style={{ padding: '24px', height: '400px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Income vs Expense</h3>
              <div style={{ height: '300px' }}>
                 <Bar options={barOptions} data={barData} />
              </div>
           </div>
           
           <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Top Spending Categories</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 {dynamicDonutData.map((d, i) => (
                    <div key={i}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
                          <span>{d.label}</span>
                          <span style={{ fontWeight: 600 }}>₹{d.value}</span>
                       </div>
                       <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${(d.value / Math.max(...dynamicDonutData.map(v => v.value), 1)) * 100}%`, height: '100%', background: d.color }} />
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;
