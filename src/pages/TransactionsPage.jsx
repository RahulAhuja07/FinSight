import React, { useState } from 'react';
import Header from '../components/Header';
import Transactions from '../components/Transactions';
import { useAppContext } from '../context/AppContext';

const TransactionsPage = () => {
  const { transactions } = useAppContext();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.max(1, Math.ceil(transactions.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSlice = transactions.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <Header title="All Transactions" />
      <div style={{ padding: 'clamp(16px, 5vw, 32px)', maxWidth: '1440px', margin: '0 auto' }}>
        <Transactions dataSlice={currentSlice} paginated />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', marginBottom: '40px' }}>
           <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
             Showing {transactions.length > 0 ? startIndex + 1 : 0}-{Math.min(startIndex + itemsPerPage, transactions.length)} of {transactions.length} transactions
           </span>
           <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="btn-ghost" 
                style={{ padding: '6px 12px', opacity: currentPage === 1 ? 0.5 : 1, pointerEvents: currentPage === 1 ? 'none' : 'auto' }}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              >
                Previous
              </button>
              <button 
                className="btn-ghost" 
                style={{ padding: '6px 12px', opacity: currentPage === totalPages ? 0.5 : 1, pointerEvents: currentPage === totalPages ? 'none' : 'auto' }}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              >
                Next
              </button>
           </div>
        </div>
      </div>
    </>
  );
};

export default TransactionsPage;
