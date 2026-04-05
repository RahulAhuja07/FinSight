import React, { createContext, useContext, useState, useEffect } from 'react';
import { recentTransactions as initialTransactions } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [role, setRole] = useState(localStorage.getItem('role') || 'Viewer');
  const [user, setUser] = useState(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null);
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'INR');
  
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) return JSON.parse(saved);
    return initialTransactions;
  });
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  // Currency Handling
  const exchangeRates = { INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0094 };
  const currencyLocales = { INR: 'en-IN', USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB' };

  const toLocalCurrency = (amount) => amount * (exchangeRates[currency] || 1);
  const toBaseCurrency = (amount) => amount / (exchangeRates[currency] || 1);

  const formatCurrency = (amount) => {
     return new Intl.NumberFormat(currencyLocales[currency] || 'en-IN', { style: 'currency', currency }).format(amount * (exchangeRates[currency] || 1));
  };

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const login = (email, password) => {
    if (email === 'admin@finsight.app' || email === 'rahul@finsight.app') {
      setRole('Admin');
      setUser({ name: 'Rahul Ahuja', initials: 'RA', email });
      localStorage.setItem('user', JSON.stringify({ name: 'Rahul Ahuja', initials: 'RA', email }));
      return true;
    } else if (email === 'viewer@finsight.app') {
      setRole('Viewer');
      setUser({ name: 'Viewer', initials: 'V', email });
      localStorage.setItem('user', JSON.stringify({ name: 'Viewer', initials: 'V', email }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setRole('Viewer');
    localStorage.removeItem('user');
  };

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [{ id, message, type, time: new Date().toLocaleTimeString() }, ...prev]);
    // Auto remove after 5s
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const clearNotifications = () => setNotifications([]);

  const addTransaction = (t) => {
    const newT = { ...t, id: Date.now() };
    setTransactions(prev => [newT, ...prev]);
    addNotification(`Added transaction: ${t.description}`, 'success');
  };

  const editTransaction = (updatedT) => {
    setTransactions(prev => prev.map(t => t.id === updatedT.id ? updatedT : t));
    addNotification(`Modified transaction: ${updatedT.description}`, 'info');
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    addNotification('Transaction deleted.', 'danger');
  };

  const derivedSummary = () => {
    const income = transactions.filter(t => t.type === 'Income').reduce((acc, t) => acc + Number(t.amount), 0);
    const expenses = transactions.filter(t => t.type === 'Expense').reduce((acc, t) => acc + Number(t.amount), 0);
    const balance = income - expenses + 203100; // base line modifier
    const savings = income - expenses;
    
    // Baselines for dynamic percentages
    const baseIncome = 68000;
    const baseExpenses = 39100;
    const baseBalance = 196800;
    const baseSavings = baseIncome - baseExpenses;
    
    return {
      balance,
      balanceTrend: ((balance - baseBalance) / baseBalance * 100).toFixed(1),
      income,
      incomeTrend: ((income - baseIncome) / baseIncome * 100).toFixed(1),
      expenses,
      expensesTrend: ((expenses - baseExpenses) / baseExpenses * 100).toFixed(1),
      savings,
      savingsTrend: ((savings - baseSavings) / (baseSavings || 1) * 100).toFixed(1)
    };
  };

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      role, setRole,
      user, login, logout,
      currency, setCurrency, formatCurrency, toLocalCurrency, toBaseCurrency,
      transactions, setTransactions, addTransaction, editTransaction, deleteTransaction,
      notifications, addNotification, clearNotifications,
      searchQuery, setSearchQuery,
      summaryData: derivedSummary()
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
