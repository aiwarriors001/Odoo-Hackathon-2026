import React, { useState, useEffect, useMemo } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { supabase } from '../../../supabaseClient';
import LeaveRequestModal from './LeaveRequestModal';

const LEAVE_TOTALS = { 'Paid Time Off': 24, 'Sick Leave': 7, 'Unpaid Leave': 999 };
const TYPE_STYLE   = {
  'Paid Time Off': { bg: '#EDE9FE', color: '#5B21B6' },
  'Sick Leave':    { bg: '#FEE2E2', color: '#991B1B' },
  'Unpaid Leave':  { bg: '#F3F4F6', color: '#374151' },
};
const STATUS_STYLE = {
  Pending:  { bg: '#FEF3C7', color: '#92400E' },
  Approved: { bg: '#D1FAE5', color: '#065F46' },
  Rejected: { bg: '#FEE2E2', color: '#991B1B' },
};

/* ── Mini Calendar ─────────────────────────────────────── */
function MiniCalendar({ requests }) {
  const today = new Date();
  const y = today.getFullYear(), m = today.getMonth();
  const firstDay    = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const monthLabel  = today.toLocaleString('default', { month: 'long', year: 'numeric' });
  const DAY_NAMES   = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // Build a map: day → status
  const leaveDays = {};
  requests.forEach(req => {
    const s = new Date(req.start_date), e = new Date(req.end_date);
    const cur = new Date(s);
    while (cur <= e) {
      if (cur.getMonth() === m && cur.getFullYear() === y) {
        leaveDays[cur.getDate()] = req.status;
      }
      cur.setDate(cur.getDate() + 1);
    }
  });

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #E5E7EB', padding: '1rem' }}>
      <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '0.82rem', color: '#1A1A1A', marginBottom: '0.75rem' }}>
        {monthLabel}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px' }}>
        {DAY_NAMES.map(d => (
          <div key={d} style={{ textAlign: 'center', fontSize: '0.65rem', fontWeight: 600, color: '#9CA3AF', padding: '3px 0' }}>{d}</div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const isToday  = day === today.getDate();
          const status   = leaveDays[day];
          const st = STATUS_STYLE[status];
          const bg    = st ? st.bg    : isToday ? '#F05A28' : 'transparent';
          const color = st ? st.color : isToday ? '#fff'    : '#374151';
          return (
            <div key={day} style={{
              textAlign: 'center', fontSize: '0.72rem', padding: '4px 0',
              borderRadius: '6px', background: bg, color, fontWeight: isToday ? 700 : 400,
            }}>
              {day}
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
        {[['#D1FAE5','#065F46','Approved'], ['#FEF3C7','#92400E','Pending'], ['#FEE2E2','#991B1B','Rejected']].map(([bg,color,label]) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.65rem', color: '#6B7280' }}>
            <span style={{ width: 10, height: 10, borderRadius: '3px', background: bg, display: 'inline-block' }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Main Component ─────────────────────────────────────── */
export default function EmployeeTimeOff({ employee }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error, setError]       = useState('');

  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('leave_requests')
      .select('*')
      .eq('employee_id', employee.id)
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setRequests(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchRequests(); }, [employee.id]);

  // Calculate used days per type (only Approved)
  const usedDays = useMemo(() => {
    const used = { 'Paid Time Off': 0, 'Sick Leave': 0, 'Unpaid Leave': 0 };
    requests.filter(r => r.status === 'Approved').forEach(r => {
      used[r.leave_type] = (used[r.leave_type] || 0) + r.days_count;
    });
    return used;
  }, [requests]);

  const handleSubmit = async (data) => {
    const { error } = await supabase.from('leave_requests').insert([{
      employee_id:   employee.id,
      employee_name: employee.employee_name,
      leave_type:    data.leaveType,
      start_date:    data.startDate,
      end_date:      data.endDate,
      days_count:    data.daysCount,
      remarks:       data.remarks,
      has_attachment: data.hasAttachment,
      status:        'Pending',
    }]);
    if (error) { alert('Error: ' + error.message); return; }
    await fetchRequests();
  };

  const balanceCards = [
    { type: 'Paid Time Off',  icon: '🏖️',  total: 24 },
    { type: 'Sick Leave',     icon: '🏥',  total: 7  },
    { type: 'Unpaid Leave',   icon: '📋',  total: null },
  ];

  return (
    <div>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1A1A1A' }}>Time Off</h2>
          <p style={{ fontSize: '0.825rem', color: '#6B7280', marginTop: '2px' }}>Manage your leave requests</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={fetchRequests} style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            padding: '0.55rem 0.9rem', border: '1px solid #E5E7EB', borderRadius: '8px',
            background: '#fff', cursor: 'pointer', fontSize: '0.8rem', color: '#6B7280',
            fontFamily: 'inherit',
          }}>
            <RefreshCw size={13} /> Refresh
          </button>
          <button className="btn-new" onClick={() => setShowModal(true)}>
            <Plus size={16} /> New Request
          </button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="leave-cards">
        {balanceCards.map(({ type, icon, total }) => {
          const used = usedDays[type] || 0;
          const avail = total !== null ? Math.max(0, total - used) : '∞';
          const pct   = total ? Math.min(100, (used / total) * 100) : 0;
          return (
            <div key={type} className="leave-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.1rem' }}>{icon}</span>
                <span className="leave-card-type">{type}</span>
              </div>
              <div className="leave-card-days">{String(avail).padStart(2, '0')}</div>
              <div className="leave-card-label">Days Available</div>
              {total && (
                <div style={{ marginTop: '0.6rem' }}>
                  <div style={{ background: '#F3F4F6', borderRadius: '4px', height: '5px', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: TYPE_STYLE[type]?.color || '#F05A28', borderRadius: '4px', transition: 'width 0.5s' }} />
                  </div>
                  <p style={{ fontSize: '0.68rem', color: '#9CA3AF', marginTop: '3px' }}>{used} of {total} days used</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Calendar + Table row */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '1rem', alignItems: 'start' }}>
        <MiniCalendar requests={requests} />

        {/* Requests Table */}
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">My Leave Requests</span>
            <span style={{ fontSize: '0.78rem', color: '#9CA3AF' }}>{requests.length} record{requests.length !== 1 ? 's' : ''}</span>
          </div>

          {error && (
            <div style={{ padding: '1rem', color: '#991B1B', fontSize: '0.85rem', background: '#FEF2F2' }}>
              ⚠️ {error} — Make sure you've run the Supabase SQL setup script.
            </div>
          )}

          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#9CA3AF', fontSize: '0.875rem' }}>Loading...</div>
          ) : requests.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌴</p>
              <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>No leave requests yet.</p>
              <p style={{ color: '#9CA3AF', fontSize: '0.8rem' }}>Click "New Request" to apply for time off.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Leave Type</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Days</th>
                    <th>Status</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(req => {
                    const ts = TYPE_STYLE[req.leave_type] || {};
                    const ss = STATUS_STYLE[req.status]   || {};
                    return (
                      <tr key={req.id}>
                        <td>
                          <span style={{ ...badgeBase, background: ts.bg, color: ts.color }}>{req.leave_type}</span>
                        </td>
                        <td>{fmtDate(req.start_date)}</td>
                        <td>{fmtDate(req.end_date)}</td>
                        <td style={{ fontWeight: 600 }}>{req.days_count}</td>
                        <td>
                          <span style={{ ...badgeBase, background: ss.bg, color: ss.color }}>{req.status}</span>
                        </td>
                        <td style={{ color: '#6B7280', maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {req.remarks || <span style={{ color: '#D1D5DB' }}>—</span>}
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

      <LeaveRequestModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmit}
        employee={employee}
      />
    </div>
  );
}

const badgeBase = { display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 600 };
const fmtDate   = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
