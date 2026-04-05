import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, LineChart, Receipt, Lightbulb, Settings } from 'lucide-react';
import logoImg from '../assets/logo.png';

const Sidebar = () => {
  const [isHovered, setIsHovered] = useState(false);
  const links = [
    { to: '/dashboard', icon: <LayoutDashboard size={24} />, label: 'Dashboard' },
    { to: '/analytics', icon: <LineChart size={24} />, label: 'Analytics' },
    { to: '/transactions', icon: <Receipt size={24} />, label: 'Transactions' },
    { to: '/insights', icon: <Lightbulb size={24} />, label: 'Insights' },
  ];

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
      width: isHovered ? '240px' : '72px',
      height: '100vh',
      background: 'var(--bg-secondary)',
      borderRight: 'var(--border-glass)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '24px 0',
      position: 'fixed',
      left: 0,
      top: 0,
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      zIndex: 100
    }}>
      <Link to="/dashboard" style={{ marginBottom: '40px', display: 'flex', justifyContent: 'center' }}>
        <img src={logoImg} alt="FinSight Logo" style={{ width: '64px', height: '64px', objectFit: 'contain', transform: 'scale(1.2)' }} />
      </Link>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
        {links.map(link => (
          <NavLink 
            key={link.to}
            to={link.to} 
            className={({ isActive }) => isActive ? 'active-nav' : ''}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              justifyContent: isHovered ? 'flex-start' : 'center',
              paddingLeft: isHovered ? '24px' : '0',
              width: '100%',
              height: '44px',
              color: isActive ? 'var(--accent-purple)' : 'var(--text-muted)',
              borderLeft: isActive ? '3px solid var(--accent-purple)' : '3px solid transparent',
              background: isActive ? 'rgba(139,92,246,0.1)' : 'transparent',
              transition: 'all 0.2s',
              cursor: 'pointer'
            })}
            title={link.label}
          >
            {link.icon}
            {isHovered && <span style={{ marginLeft: '16px', fontWeight: 500, whiteSpace: 'nowrap' }}>{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', width: '100%' }}>
        <div style={{ width: '40px', height: '1px', background: 'var(--border-glass)', margin: '0 auto 16px auto' }} />
        <NavLink 
          to="/settings"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: isHovered ? 'flex-start' : 'center',
            paddingLeft: isHovered ? '24px' : '0',
            width: '100%',
            height: '44px',
            color: isActive ? 'var(--accent-purple)' : 'var(--text-muted)',
            borderLeft: isActive ? '3px solid var(--accent-purple)' : '3px solid transparent',
            background: isActive ? 'rgba(139,92,246,0.1)' : 'transparent',
            transition: 'all 0.2s',
            cursor: 'pointer'
          })}
          title="Settings"
        >
          <Settings size={24} />
          {isHovered && <span style={{ marginLeft: '16px', fontWeight: 500, whiteSpace: 'nowrap' }}>Settings</span>}
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
