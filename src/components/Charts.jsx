import React from 'react';
import { chartData } from '../data/mockData';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  ArcElement,
  Legend
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  ArcElement,
  Legend
);

import { useAppContext } from '../context/AppContext';

const Charts = () => {
  const { summaryData, transactions, formatCurrency } = useAppContext();
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#F1F5F9',
        bodyColor: '#94A3B8',
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context) => formatCurrency(context.raw)
        }
      }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94A3B8' } },
      y: { 
        grid: { color: 'rgba(255,255,255,0.05)' }, 
        ticks: { 
          color: '#94A3B8',
          callback: (value) => formatCurrency(value)
        } 
      }
    },
    animation: {
      x: { type: 'number', easing: 'linear', duration: 1200, from: NaN, delay(ctx) { if (ctx.type !== 'data' || ctx.xStarted) { return 0; } ctx.xStarted = true; return ctx.index * 150; } },
    }
  };

  const lineData = {
    labels: chartData.lineLabels,
    datasets: [
      {
        label: 'Balance',
        data: [...chartData.lineData.slice(0, -1), summaryData.balance],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139,92,246,0.2)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#8B5CF6',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      }
    ]
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#94A3B8', usePointStyle: true, padding: 20 }
      }
    },
    animation: { animateScale: true, animateRotate: true, duration: 2000 }
  };

  const categoryMap = {};
  transactions.filter(t => t.type === 'Expense').forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + Number(t.amount);
  });
  const colors = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];
  const dynamicDonutData = Object.entries(categoryMap)
    .sort((a,b) => b[1] - a[1])
    .slice(0, 4)
    .map(([label, value], i) => ({ label, value, color: colors[i % colors.length] }));

  const donutData = {
    labels: dynamicDonutData.map(d => d.label),
    datasets: [
      {
        data: dynamicDonutData.map(d => d.value),
        backgroundColor: dynamicDonutData.map(d => d.color),
        borderColor: 'transparent',
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
      <div className="glass-panel" style={{ padding: '24px', height: '400px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Balance Trend</h3>
        <div style={{ flex: 1, position: 'relative' }}>
          <Line options={lineOptions} data={lineData} />
        </div>
      </div>
      
      <div className="glass-panel" style={{ padding: '24px', height: '400px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Spending Breakdown</h3>
        <div style={{ flex: 1, position: 'relative' }}>
          <Doughnut options={donutOptions} data={donutData} />
          <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
            <div style={{ fontSize: '24px', fontWeight: 700 }}>{formatCurrency(summaryData.expenses)}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Total Expenses</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Charts;
