import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Sun, Moon, Bell, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Header = ({ title }) => {
  const { theme, toggleTheme, role, setRole, user, notifications, clearNotifications, addNotification } = useAppContext();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [authError, setAuthError] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    };
    if (isNotifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isNotifOpen]);

  const handleRoleChange = (e) => {
    if (e.target.value === 'Admin') {
      setShowAdminAuth(true);
    } else {
      setRole('Viewer');
      addNotification('Switched to Viewer mode', 'info');
    }
  };

  return (
    <div style={{
      height: '64px',
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(255,255,255,0.02)',
      backdropFilter: 'blur(20px)',
      borderBottom: 'var(--border-glass)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <h2 style={{ fontSize: '20px', fontWeight: 600 }}>{title}</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button className="btn-ghost" onClick={toggleTheme} style={{ padding: '6px', borderRadius: '50%', display: 'flex' }}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div ref={notifRef} style={{ position: 'relative', cursor: 'pointer' }}>
          <div onClick={() => setIsNotifOpen(!isNotifOpen)}>
            <Bell size={20} color="var(--text-secondary)" />
            {notifications.length > 0 && (
              <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%' }} />
            )}
          </div>
          
          {isNotifOpen && (
            <div style={{ 
              position: 'absolute', top: '40px', right: 0, width: '320px', maxWidth: '85vw', padding: '16px', zIndex: 9999, 
              display: 'flex', flexDirection: 'column', gap: '12px', 
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-glass)',
              borderRadius: '16px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                <span style={{ fontWeight: 600, fontSize: '14px' }}>Notifications ({notifications.length})</span>
                {notifications.length > 0 && (
                  <button onClick={clearNotifications} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '12px' }}>Clear All</button>
                )}
              </div>
              <div style={{ maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {notifications.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', fontSize: '14px', textAlign: 'center', padding: '16px 0' }}>No new notifications</div>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} style={{ 
                      padding: '12px', borderRadius: '8px', fontSize: '13px',
                      background: n.type === 'success' ? 'rgba(16,185,129,0.1)' : n.type === 'danger' ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)',
                      borderLeft: `2px solid ${n.type === 'success' ? 'var(--success)' : n.type === 'danger' ? 'var(--danger)' : 'var(--accent-blue)'}`
                    }}>
                      <div style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: '4px' }}>{n.message}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{n.time}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <select 
          value={role} 
          onChange={handleRoleChange}
          style={{ 
            background: 'transparent', 
            color: 'var(--text-primary)', 
            border: 'none', 
            outline: 'none',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          }}
        >
          <option value="Admin" style={{ color: '#000' }}> Admin</option>
          <option value="Viewer" style={{ color: '#000' }}> Viewer</option>
        </select>

        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: 'var(--accent-gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 600,
          fontSize: '14px',
          color: '#ffffff'
        }} title={user?.name}>
          {user?.initials || 'RA'}
        </div>
      </div>
      
      {showAdminAuth && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999999 }}>
          <div className="glass-panel" style={{ padding: '32px', width: '100%', maxWidth: '320px', textAlign: 'center', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)' }}>
             <button onClick={() => { setShowAdminAuth(false); setAuthError(false); setAdminPassword(''); }} style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
               <X size={20} />
             </button>
             <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '20px' }}>Admin Authentication</h3>
             <input 
               type="password" 
               placeholder="Enter Admin Password" 
               value={adminPassword} 
               onChange={(e) => setAdminPassword(e.target.value)} 
               className="input-field" 
               style={{ marginBottom: '16px' }}
               onKeyDown={(e) => {
                 if (e.key === 'Enter') {
                   if (adminPassword === 'admin123') {
                     setRole('Admin');
                     setShowAdminAuth(false);
                     setAdminPassword('');
                     setAuthError(false);
                     addNotification('Authentication successful. Admin access granted.', 'success');
                   } else {
                     setAuthError(true);
                   }
                 }
               }}
             />
             {authError && <div style={{ color: 'var(--danger)', fontSize: '13px', marginBottom: '16px', fontWeight: 500 }}>Incorrect password. Use 'admin123'</div>}
             <button onClick={() => {
               if (adminPassword === 'admin123') {
                 setRole('Admin');
                 setShowAdminAuth(false);
                 setAdminPassword('');
                 setAuthError(false);
                 addNotification('Authentication successful. Admin access granted.', 'success');
               } else {
                 setAuthError(true);
               }
             }} className="btn-primary" style={{ width: '100%' }}>Authenticate</button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Header;
