import React, { useEffect, useState } from 'react';
import { Wallet, ArrowDownCircle, ArrowUpCircle, Shield } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const SummaryCards = () => {
  const { user, summaryData, formatCurrency } = useAppContext();
  const [greeting, setGreeting] = useState('');
  
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else if (hour < 21) setGreeting('Good evening');
    else setGreeting('Good night');
  }, []);

  const cards = [
    { label: 'TOTAL BALANCE', value: summaryData.balance, trend: summaryData.balanceTrend, icon: <Wallet size={20} color="#fff" />, gradient: 'linear-gradient(135deg, #8B5CF6, #3B82F6)' },
    { label: 'INCOME', value: summaryData.income, trend: summaryData.incomeTrend, icon: <ArrowDownCircle size={20} color="#fff" />, gradient: 'linear-gradient(135deg, #10B981, #059669)' },
    { label: 'EXPENSES', value: summaryData.expenses, trend: summaryData.expensesTrend, icon: <ArrowUpCircle size={20} color="#fff" />, gradient: 'linear-gradient(135deg, #EF4444, #DC2626)' },
    { label: 'SAVINGS', value: summaryData.savings, trend: summaryData.savingsTrend, icon: <Shield size={20} color="#fff" />, gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)' }
  ];

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 className="text-gradient" style={{ fontSize: '28px', fontWeight: 700, marginBottom: '4px' }}>
          {greeting}, {user?.name} {greeting.includes('morning') ? '🌅' : greeting.includes('afternoon') ? '☀️' : greeting.includes('evening') ? '🌆' : '🌙'}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{today}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
        {cards.map((card, i) => (
          <div key={i} className="glass-panel" style={{ 
            padding: '24px', 
            position: 'relative', 
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: card.gradient }} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: card.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {card.icon}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '0.8px' }}>
                {card.label}
              </div>
            </div>

            <div style={{ fontSize: '28px', fontWeight: 700, marginBottom: '8px', fontVariantNumeric: 'tabular-nums' }}>
              {formatCurrency(card.value)}
            </div>

            <div style={{ fontSize: '12px', color: card.trend > 0 ? 'var(--success)' : 'var(--danger)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 500 }}>
              {card.trend > 0 ? '↑' : '↓'} {Math.abs(card.trend)}% {card.label === 'TOTAL BALANCE' ? 'this month' : 'vs last month'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryCards;
