import React, { useState } from 'react';
import { LogOut, Users, Clock, BarChart2, Shield } from 'lucide-react';
import HRTimeOff from './timeoff/HRTimeOff';

export default function HRDashboard({ employee, onLogout }) {
  const [activeTab, setActiveTab] = useState('timeoff');

  const tabs = [
    { key: 'employees',   label: 'Employees',   icon: <Users size={15} /> },
    { key: 'attendances', label: 'Attendances',  icon: <BarChart2 size={15} /> },
    { key: 'timeoff',     label: 'Time Off',     icon: <Clock size={15} /> },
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

        {/* HR Badge + User Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            background: '#EDE9FE', color: '#5B21B6', padding: '0.3rem 0.65rem',
            borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700,
          }}>
            <Shield size={11} /> HR Admin
          </span>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.4rem 0.75rem', background: '#F9FAFB', borderRadius: '999px',
            border: '1px solid #E5E7EB',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #5B21B6, #7C3AED)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.75rem',
            }}>
              {(employee?.employee_name || 'H').charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1A1A1A', lineHeight: 1 }}>{employee?.employee_name}</p>
              <p style={{ fontSize: '0.65rem', color: '#6B7280', lineHeight: 1, marginTop: '2px' }}>{employee?.email}</p>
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
        {activeTab === 'timeoff' && <HRTimeOff />}

        {activeTab === 'employees' && (
          <div className="panel" style={{ padding: '3rem', textAlign: 'center' }}>
            <p style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>👥</p>
            <p style={{ fontWeight: 700, fontSize: '1rem', color: '#1A1A1A' }}>Employees Module</p>
            <p style={{ color: '#6B7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>Coming soon — Employee directory and onboarding.</p>
          </div>
        )}

        {activeTab === 'attendances' && (
          <div className="panel" style={{ padding: '3rem', textAlign: 'center' }}>
            <p style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📅</p>
            <p style={{ fontWeight: 700, fontSize: '1rem', color: '#1A1A1A' }}>Attendance Module</p>
            <p style={{ color: '#6B7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>Coming soon — Track and manage employee attendance.</p>
          </div>
        )}
      </main>
    </div>
  );
}
