import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Header from '../components/Header';
import { useAppContext } from '../context/AppContext';

const ImportResultModal = ({ result, onClose }) => {
  if (!result) return null;
  const isDanger = result.type === 'danger';
  const isWarning = result.type === 'warning';
  
  return createPortal(
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999999 }}>
      <div className="glass-panel" style={{ padding: '32px', width: '360px', textAlign: 'center', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)' }}>
         <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px', color: isDanger ? 'var(--danger)' : isWarning ? '#F59E0B' : 'var(--success)' }}>
           {isDanger ? 'Import Failed' : isWarning ? 'Import Incomplete' : result.type === 'info' ? 'Import Check' : 'Import Successful'}
         </h3>
         <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '14px', lineHeight: '1.5' }}>
           {result.message}
         </p>
         <button onClick={onClose} className="btn-primary" style={{ width: '100%', background: isDanger ? 'var(--danger)' : isWarning ? '#F59E0B' : 'var(--accent-purple)' }}>Acknowledge</button>
      </div>
    </div>,
    document.body
  );
};

const Settings = () => {
  const { theme, toggleTheme, user, transactions, setTransactions, addNotification, currency, setCurrency } = useAppContext();
  const fileInputRef = useRef(null);
  const [importResult, setImportResult] = useState(null);

  const handleExportCSV = () => {
    const headers = ['ID', 'Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [t.id, `"${t.date}"`, `"${t.description}"`, `"${t.category}"`, `"${t.type}"`, t.amount].join(','));
    const csvContent = [headers.join(','), ...rows].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'finsight_transactions.csv';
    link.click();
  };

  const handleExportJSON = () => {
    const jsonContent = JSON.stringify(transactions, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'finsight_transactions.json';
    link.click();
  };

  const processCSVContent = (csvStr) => {
    const lines = csvStr.trim().split('\n');
    if (lines.length <= 1) return;
    
    const newTransactions = [];
    let failedCount = 0;
    
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      if (parts.length >= 6) {
        const typeStr = parts[4].replace(/^"|"$/g, '').trim();
        const amtStr = parts[5].replace(/^"|"$/g, '').trim();
        const amtNum = Number(amtStr);
        
        // Strict format validation
        if ((typeStr === 'Income' || typeStr === 'Expense') && !isNaN(amtNum) && amtStr !== '') {
          newTransactions.push({
            id: Date.now() + i,
            date: parts[1].replace(/^"|"$/g, '').trim(),
            description: parts[2].replace(/^"|"$/g, '').trim(),
            category: parts[3].replace(/^"|"$/g, '').trim(),
            type: typeStr,
            amount: amtNum
          });
        } else {
          failedCount++;
        }
      } else if (lines[i].trim() !== '') {
        failedCount++;
      }
    }
    
    if (newTransactions.length > 0) {
      setTransactions((prev) => [...newTransactions, ...prev]);
      if (failedCount > 0) {
        addNotification(`Imported ${newTransactions.length} transactions. ${failedCount} rows skipped due to invalid formatting.`, 'warning');
        setImportResult({ message: `Imported ${newTransactions.length} transactions. ${failedCount} rows skipped due to invalid formatting.`, type: 'warning' });
      } else {
        addNotification(`Successfully imported ${newTransactions.length} transactions.`, 'success');
        setImportResult({ message: `Successfully imported ${newTransactions.length} transactions.`, type: 'success' });
      }
    } else if (failedCount > 0) {
      addNotification(`Import failed. ${failedCount} rows had invalid formatting. No transactions added.`, 'danger');
      setImportResult({ message: `Import failed. ${failedCount} rows had invalid formatting. No transactions added.`, type: 'danger' });
    } else {
      addNotification(`No transaction data found to import.`, 'info');
      setImportResult({ message: `No transaction data found to import.`, type: 'info' });
    }
  };

  const handleImportCSV = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
      const XLSX = await import('xlsx');
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const csvStr = XLSX.utils.sheet_to_csv(worksheet);
      processCSVContent(csvStr);
      e.target.value = '';
    } else {
      const reader = new FileReader();
      reader.onload = (event) => {
        processCSVContent(event.target.result);
        e.target.value = '';
      };
      reader.readAsText(file);
    }
  };

  return (
    <>
      <Header title="Settings" />
      <ImportResultModal result={importResult} onClose={() => setImportResult(null)} />
      <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
        
        <div className="glass-panel" style={{ padding: '24px', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '32px',
            color: '#ffffff'
          }}>
            {user?.initials || 'RA'}
          </div>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '4px' }}>{user?.name || 'Rahul Ahuja'}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{user?.email || 'rahul@finsight.app'}</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Preferences</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Dark Mode</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Toggle the appearance of the app</div>
            </div>
            <button className="btn-ghost" onClick={toggleTheme}>
              {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Global Currency</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Dynamically recalculates dashboard values</div>
            </div>
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)} 
              style={{ padding: '8px 16px', background: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', cursor: 'pointer', outline: 'none' }}
            >
              <option value="INR" style={{ color: '#000' }}>INR (₹)</option>
              <option value="USD" style={{ color: '#000' }}>USD ($)</option>
              <option value="EUR" style={{ color: '#000' }}>EUR (€)</option>
              <option value="GBP" style={{ color: '#000' }}>GBP (£)</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '20px' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Data Export</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Download your data footprint</div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-ghost" style={{ padding: '6px 12px' }} onClick={handleExportCSV}>CSV</button>
              <button className="btn-ghost" style={{ padding: '6px 12px' }} onClick={handleExportJSON}>JSON</button>
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Bulk Import</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Upload a CSV or Excel file to add transactions</div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="file" 
                accept=".csv, .xlsx, .xls" 
                style={{ display: 'none' }} 
                ref={fileInputRef} 
                onChange={handleImportCSV} 
              />
              <button className="btn-primary" style={{ padding: '6px 16px' }} onClick={() => fileInputRef.current?.click()}>
                Upload Data
              </button>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Settings;
