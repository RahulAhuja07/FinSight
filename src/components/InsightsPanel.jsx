import React from 'react';
import { useAppContext } from '../context/AppContext';

const InsightsPanel = () => {
  const { transactions, summaryData, formatCurrency } = useAppContext();
  
  const categoryMap = {};
  transactions.filter(t => t.type === 'Expense').forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + Number(t.amount);
  });
  const topCategory = Object.entries(categoryMap).sort((a,b) => b[1] - a[1])[0] || ['None', 0];
  
  const expenseRatio = summaryData.income > 0 ? (summaryData.expenses / summaryData.income) : (summaryData.expenses > 0 ? 1 : 0);
  const percent = Math.min(Math.round(expenseRatio * 100), 100);
  let barColor = 'var(--success)';
  if (percent >= 90) barColor = 'var(--danger)';
  else if (percent >= 70) barColor = '#F59E0B';
  
  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px', marginBottom: '40px' }}>
      <div className="insights-grid" style={{ display: 'contents' }}>
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            💡 Smart Insights
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--danger)', marginTop: '6px', flexShrink: 0 }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5' }}>
                <strong style={{ color: 'var(--text-primary)' }}>{topCategory[0]}</strong> is your highest spending category at {formatCurrency(topCategory[1])} this month.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-blue)', marginTop: '6px', flexShrink: 0 }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5' }}>
                Your expenses <strong style={{ color: 'var(--text-primary)' }}>{summaryData.expensesTrend >= 0 ? "increased" : "decreased"} by {Math.abs(summaryData.expensesTrend)}%</strong> compared to last month.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', marginTop: '6px', flexShrink: 0 }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5' }}>
                You saved <strong style={{ color: 'var(--success)' }}>{formatCurrency(summaryData.savings)}</strong> this month — that's {((summaryData.savings / (summaryData.income || 1)) * 100).toFixed(1)}% of your income. Great job!
              </p>
            </div>
          </div>
        </div>

        <div className="insight-card-divider">
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '20px' }}>Monthly Comparison</h4>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '120px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>{formatCurrency(39100)}</div>
              <div style={{ width: '32px', height: '80px', background: 'var(--accent-blue)', borderRadius: '4px 4px 0 0', opacity: 0.8 }} />
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Mar</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{formatCurrency(summaryData.expenses)}</div>
              <div style={{ width: '32px', height: '100px', background: 'var(--accent-purple)', borderRadius: '4px 4px 0 0' }} />
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Cur</div>
            </div>
          </div>
        </div>
        
        <div className="insight-card-divider" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '16px' }}>Income vs Expense Velocity</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Budget Safety Margin</span>
              <span style={{ fontWeight: 600, color: barColor }}>{percent}% Utilization</span>
            </div>
            <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', marginBottom: '16px' }}>
              <div style={{ height: '100%', width: `${percent}%`, background: barColor, borderRadius: '4px', transition: 'width 1s ease-in-out, background 0.3s' }} />
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              {percent >= 90 ? <span style={{color: 'var(--danger)'}}>Critical! You are exceeding safe budget boundaries. Slow down spending immediately.</span> : percent >= 70 ? <span style={{color: '#F59E0B'}}>Warning: Expenses are heavily approaching total income. Limit discretionary categories.</span> : 'Looking great! Your spending velocity is safely within healthy limits compared to income.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
