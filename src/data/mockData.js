export const summaryData = {
  balance: 245800.00,
  balanceTrend: 3.2,
  income: 85000.00,
  incomeTrend: 12.5,
  expenses: 42300.00,
  expensesTrend: 8.1,
  savings: 42700.00,
  savingsTrend: -2.3
};

export const chartData = {
  lineLabels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
  lineData: [180000, 195000, 210000, 198000, 225000, 238000, 245800],
  donutData: [
    { label: 'Food & Dining', value: 12400, color: '#8B5CF6' },
    { label: 'Transport', value: 7200, color: '#3B82F6' },
    { label: 'Shopping', value: 9800, color: '#EC4899' },
    { label: 'Utilities', value: 5100, color: '#10B981' },
    { label: 'Entertainment', value: 4600, color: '#F59E0B' },
    { label: 'Others', value: 3200, color: '#64748B' }
  ]
};

export const recentTransactions = [
  { id: 1, date: 'Apr 2, 2026', description: 'Swiggy Order', category: 'Food & Dining', type: 'Expense', amount: 850 },
  { id: 2, date: 'Apr 1, 2026', description: 'Salary Credit', category: 'Income', type: 'Income', amount: 85000 },
  { id: 3, date: 'Mar 31, 2026', description: 'Uber Ride', category: 'Transport', type: 'Expense', amount: 340 },
  { id: 4, date: 'Mar 30, 2026', description: 'Amazon Shopping', category: 'Shopping', type: 'Expense', amount: 4200 },
  { id: 5, date: 'Mar 29, 2026', description: 'Netflix', category: 'Entertainment', type: 'Expense', amount: 649 },
  { id: 6, date: 'Mar 28, 2026', description: 'Electricity Bill', category: 'Utilities', type: 'Expense', amount: 1850 },
  { id: 7, date: 'Mar 27, 2026', description: 'Freelance Payment', category: 'Income', type: 'Income', amount: 12000 },
  { id: 8, date: 'Mar 26, 2026', description: 'Zomato Order', category: 'Food & Dining', type: 'Expense', amount: 620 }
];

export const formatCurrency = (amt) => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amt);
};
