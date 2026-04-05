import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Edit2, Trash2, X, Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

const TransactionModal = ({ isOpen, onClose, transaction }) => {
  const { addTransaction, editTransaction, toLocalCurrency, toBaseCurrency } = useAppContext();
  const isEditing = !!transaction;

  const [formData, setFormData] = useState({ date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), description: '', category: 'Others', type: 'Expense', amount: '' });

  useEffect(() => {
    if (transaction) {
      setFormData({...transaction, amount: toLocalCurrency(transaction.amount).toFixed(2)});
    } else {
      setFormData({ date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), description: '', category: 'Others', type: 'Expense', amount: '' });
    }
  }, [transaction, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const baseAmount = toBaseCurrency(Number(formData.amount));
    if (isEditing) {
      editTransaction({ ...formData, amount: baseAmount });
    } else {
      addTransaction({ ...formData, amount: baseAmount });
    }
    onClose();
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div className="glass-panel" style={{ padding: '32px', width: '100%', maxWidth: '400px', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <X size={20} />
        </button>
        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '24px' }}>
          {isEditing ? 'Edit Transaction' : 'Add Transaction'}
        </h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>Description</label>
            <input required type="text" className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>Amount</label>
              <input 
                 required 
                 type="text"
                 inputMode="decimal"
                 placeholder="0.00"
                 className="input-field" 
                 value={formData.amount} 
                 onChange={e => {
                   const val = e.target.value;
                   if (val === '' || /^\d*\.?\d*$/.test(val)) {
                     setFormData({...formData, amount: val});
                   }
                 }} 
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>Type</label>
              <select className="input-field" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="Expense" style={{ color: '#000' }}>Expense</option>
                <option value="Income" style={{ color: '#000' }}>Income</option>
              </select>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>Category</label>
            <select required className="input-field" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
              <option value="Food & Dining" style={{ color: '#000' }}>Food & Dining</option>
              <option value="Income" style={{ color: '#000' }}>Income</option>
              <option value="Entertainment" style={{ color: '#000' }}>Entertainment</option>
              <option value="Utilities" style={{ color: '#000' }}>Utilities</option>
              <option value="Shopping" style={{ color: '#000' }}>Shopping</option>
              <option value="EMIs" style={{ color: '#000' }}>EMIs</option>
              <option value="Others" style={{ color: '#000' }}>Others</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '16px' }}>
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
};

const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div className="glass-panel" style={{ padding: '32px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Delete Transaction</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '14px' }}>Are you sure you want to delete this transaction? This action cannot be undone.</p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button type="button" className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          <button type="button" className="btn-primary" onClick={onConfirm} style={{ flex: 1, background: 'var(--danger)', boxShadow: '0 4px 20px rgba(239,68,68,0.4)' }}>Delete</button>
        </div>
      </div>
    </div>
  );
};

const Transactions = ({ dataSlice, paginated }) => {
  const { role, transactions, searchQuery, setSearchQuery, deleteTransaction, formatCurrency } = useAppContext();
  const [filter, setFilter] = useState('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  
  const [deleteTxId, setDeleteTxId] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const confirmDelete = (id) => setDeleteTxId(id);
  const executeDelete = () => {
    if (deleteTxId) deleteTransaction(deleteTxId);
    setDeleteTxId(null);
  };

  const baseData = dataSlice || transactions;

  const filteredData = baseData.filter(t => {
    const matchesFilter = filter === 'All' || t.type === filter;
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    if (sortConfig.key === 'description') {
      const comparison = a.description.localeCompare(b.description);
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    } else if (sortConfig.key === 'amount') {
      const comparison = Number(a.amount) - Number(b.amount);
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    }
    return 0;
  });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const handleEdit = (tx) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTx(null);
    setIsModalOpen(true);
  };
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (isModalOpen || deleteTxId) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (role === 'Admin') handleAdd();
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, sortedData.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
         if (selectedIndex >= 0 && selectedIndex < sortedData.length && role === 'Admin') {
            e.preventDefault();
            handleEdit(sortedData[selectedIndex]);
         }
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
         if (selectedIndex >= 0 && selectedIndex < sortedData.length && role === 'Admin') {
            e.preventDefault();
            confirmDelete(sortedData[selectedIndex].id);
         }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [role, sortedData, selectedIndex, isModalOpen, deleteTxId]);

  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: paginated ? '0' : '40px' }}>
      <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} transaction={editingTx} />
      <ConfirmDeleteModal isOpen={!!deleteTxId} onClose={() => setDeleteTxId(null)} onConfirm={executeDelete} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600 }}>Recent Transactions</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '300px', flex: '1 1 auto' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              className="input-field" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '36px', height: '36px' }}
            />
          </div>
          {role === 'Admin' && (
            <button className="btn-primary" onClick={handleAdd}>+ Add Transaction</button>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {['All', 'Income', 'Expense'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '6px 16px',
              borderRadius: '20px',
              border: 'none',
              background: filter === f ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.05)',
              color: filter === f ? '#fff' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '14px'
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
          <thead>
            <tr style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              <th style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>Date</th>
              <th 
                style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('description')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Description
                  {sortConfig.key === 'description' ? (sortConfig.direction === 'asc' ? <ArrowUp size={14} color="var(--accent-purple)"/> : <ArrowDown size={14} color="var(--accent-purple)"/>) : <ArrowUpDown size={14}/>}
                </div>
              </th>
              <th style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>Category</th>
              <th style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>Type</th>
              <th 
                style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', userSelect: 'none' }}
                onClick={() => handleSort('amount')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Amount
                  {sortConfig.key === 'amount' ? (sortConfig.direction === 'asc' ? <ArrowUp size={14} color="var(--accent-purple)"/> : <ArrowDown size={14} color="var(--accent-purple)"/>) : <ArrowUpDown size={14}/>}
                </div>
              </th>
              {role === 'Admin' && <th style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.04)', textAlign: 'right' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((t, index) => (
              <tr 
                key={t.id} 
                style={{ 
                  borderBottom: '1px solid rgba(255,255,255,0.04)', 
                  transition: 'all 0.2s', 
                  background: selectedIndex === index ? 'rgba(139,92,246,0.15)' : 'transparent',
                  cursor: 'pointer'
                }}
                onClick={() => setSelectedIndex(index)}
              >
                <td style={{ padding: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>{t.date}</td>
                <td style={{ padding: '16px', fontSize: '14px', fontWeight: 500 }}>{t.description}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>
                    {t.category}
                  </span>
                </td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '6px', 
                    fontSize: '12px', 
                    fontWeight: 500,
                    background: t.type === 'Income' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', 
                    color: t.type === 'Income' ? 'var(--success)' : 'var(--danger)' 
                  }}>
                    {t.type === 'Income' ? '↑ Income' : '↓ Expense'}
                  </span>
                </td>
                <td style={{ padding: '16px', fontWeight: 600, color: t.type === 'Income' ? 'var(--success)' : 'var(--text-primary)' }}>
                  {t.type === 'Income' ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                {role === 'Admin' && (
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button onClick={() => handleEdit(t)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginRight: '12px' }}><Edit2 size={16} /></button>
                    <button onClick={() => confirmDelete(t.id)} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}><Trash2 size={16} /></button>
                  </td>
                )}
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={role === 'Admin' ? "6" : "5"} style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No transactions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
