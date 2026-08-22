import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, UserCheck, Mail, Phone, Hash } from 'lucide-react';
import { supabase } from '../../supabaseClient';

const ROLE_STYLE = {
  hr_admin: { bg: '#EDE9FE', color: '#5B21B6', label: 'HR Admin' },
  employee:  { bg: '#DBEAFE', color: '#1E40AF', label: 'Employee' },
};

export default function EmployeesList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [error, setError]         = useState('');

  const fetchEmployees = async () => {
    setLoading(true);
    setError('');
    const { data, error } = await supabase
      .from('employees')
      .select('id, login_id, employee_name, email, phone, company_name, role, created_at')
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setEmployees(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const filtered = employees.filter(emp =>
    !search ||
    emp.employee_name?.toLowerCase().includes(search.toLowerCase()) ||
    emp.email?.toLowerCase().includes(search.toLowerCase()) ||
    emp.login_id?.toLowerCase().includes(search.toLowerCase())
  );

  const total    = employees.length;
  const hrCount  = employees.filter(e => e.role === 'hr_admin').length;
  const empCount = employees.filter(e => e.role === 'employee').length;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1A1A1A' }}>Employees</h2>
          <p style={{ fontSize: '0.825rem', color: '#6B7280', marginTop: '2px' }}>All registered employees</p>
        </div>
        <button onClick={fetchEmployees} style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '0.55rem 0.9rem', border: '1px solid #E5E7EB', borderRadius: '8px',
          background: '#fff', cursor: 'pointer', fontSize: '0.8rem', color: '#6B7280', fontFamily: 'inherit',
        }}>
          <RefreshCw size={13} /> Refresh
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
        {[
          { label: 'Total',     val: total,    bg: '#F9FAFB', color: '#1A1A1A', icon: '👥' },
          { label: 'Employees', val: empCount,  bg: '#DBEAFE', color: '#1E40AF', icon: '👤' },
          { label: 'HR Admins', val: hrCount,   bg: '#EDE9FE', color: '#5B21B6', icon: '🛡️' },
        ].map(({ label, val, bg, color, icon }) => (
          <div key={label} style={{ background: bg, borderRadius: '10px', padding: '0.9rem 1.1rem', border: '1px solid #E5E7EB' }}>
            <p style={{ fontSize: '0.72rem', color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {icon} {label}
            </p>
            <p style={{ fontSize: '1.6rem', fontWeight: 700, color, marginTop: '2px' }}>{val}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '1rem', maxWidth: '320px' }}>
        <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, email or login ID..."
          style={{
            width: '100%', padding: '0.5rem 0.875rem 0.5rem 2.1rem',
            border: '1px solid #E5E7EB', borderRadius: '8px',
            fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none', background: '#fff',
          }} />
      </div>

      {/* Table */}
      <div className="panel">
        {error && (
          <div style={{ padding: '1rem', color: '#991B1B', fontSize: '0.85rem', background: '#FEF2F2' }}>
            ⚠️ {error} — Make sure the Supabase SQL setup script has been run.
          </div>
        )}
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#9CA3AF' }}>Loading employees...</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center' }}>
            <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👤</p>
            <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>No employees found.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th><Hash size={11} style={{ marginRight: 4 }} />Login ID</th>
                  <th><UserCheck size={11} style={{ marginRight: 4 }} />Name</th>
                  <th><Mail size={11} style={{ marginRight: 4 }} />Email</th>
                  <th><Phone size={11} style={{ marginRight: 4 }} />Phone</th>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(emp => {
                  const rs = ROLE_STYLE[emp.role] || { bg: '#F3F4F6', color: '#374151', label: emp.role };
                  return (
                    <tr key={emp.id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#374151', fontWeight: 600 }}>
                        {emp.login_id || '—'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: 30, height: 30, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #F05A28, #FF8C42)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontWeight: 700, fontSize: '0.75rem', flexShrink: 0,
                          }}>
                            {(emp.employee_name || '?').charAt(0).toUpperCase()}
                          </div>
                          <span style={{ fontWeight: 600, color: '#1A1A1A' }}>{emp.employee_name}</span>
                        </div>
                      </td>
                      <td style={{ color: '#6B7280' }}>{emp.email}</td>
                      <td style={{ color: '#6B7280' }}>{emp.phone || '—'}</td>
                      <td style={{ color: '#374151' }}>{emp.company_name || '—'}</td>
                      <td>
                        <span style={{
                          display: 'inline-block', padding: '0.2rem 0.6rem',
                          borderRadius: '999px', fontSize: '0.72rem', fontWeight: 600,
                          background: rs.bg, color: rs.color,
                        }}>
                          {rs.label}
                        </span>
                      </td>
                      <td style={{ color: '#9CA3AF', fontSize: '0.8rem' }}>
                        {emp.created_at ? new Date(emp.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
