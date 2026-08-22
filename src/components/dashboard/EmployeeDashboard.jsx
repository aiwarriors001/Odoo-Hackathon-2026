import React, { useState } from 'react';
import { LogOut, Clock, User } from 'lucide-react';
import EmployeeTimeOff from './timeoff/EmployeeTimeOff';

export default function EmployeeDashboard({ employee, onLogout }) {
  const [activeTab, setActiveTab] = useState('timeoff');

  const tabs = [
    { key: 'timeoff', label: 'Time Off', icon: <Clock size={15} /> },
  ];

  return (
    <div className="dashboard-layout">
      {/* Top Nav */}
      <nav className="dashboard-nav">
        {/* Logo */}
        <div style={{
          width: 36, height: 36, background: '#1A1A1A', borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginRight: '1.25rem', flexShrink: 0, position: 'relative', overflow: 'hidden',
        }}>
          <span style={{
            position: 'absolute', width: 14, height: 14, background: '#F05A28',
            transform: 'rotate(45deg)',
          }} />
        </div>

        {/* Company name */}
        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1A1A1A', marginRight: '2rem', whiteSpace: 'nowrap' }}>
          {employee?.company_name || 'HRMS'}
        </span>

        {/* Tabs */}
        {tabs.map(tab => (
          <button key={tab.key} className={`nav-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {tab.icon} {tab.label}
          </button>
        ))}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* User Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 0.75rem', background: '#F9FAFB', borderRadius: '999px',
            border: '1px solid #E5E7EB',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #F05A28, #FF8C42)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.75rem',
            }}>
              {(employee?.employee_name || 'E').charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A', lineHeight: 1 }}>{employee?.employee_name}</p>
              <p style={{ fontSize: '0.65rem', color: '#6B7280', lineHeight: 1, marginTop: '2px' }}>{employee?.login_id}</p>
            </div>
          </div>

          <button onClick={onLogout} title="Logout" style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            padding: '0.45rem 0.75rem', border: '1px solid #E5E7EB', borderRadius: '8px',
            background: '#fff', cursor: 'pointer', fontSize: '0.78rem', color: '#6B7280',
            fontFamily: 'inherit', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background='#FEF2F2'; e.currentTarget.style.color='#991B1B'; e.currentTarget.style.borderColor='#FCA5A5'; }}
            onMouseLeave={e => { e.currentTarget.style.background='#fff'; e.currentTarget.style.color='#6B7280'; e.currentTarget.style.borderColor='#E5E7EB'; }}
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </nav>

      {/* Content */}
      <main className="dashboard-content">
        {activeTab === 'timeoff' && <EmployeeTimeOff employee={employee} />}
      </main>
    </div>
  );
}
