import React, { useState, useEffect } from 'react';
import { Plus, Search, RefreshCw, CheckCircle, XCircle, MessageSquare, X } from 'lucide-react';
import { supabase } from '../../../supabaseClient';

const TYPE_STYLE = {
  'Paid Time Off': { bg: '#EDE9FE', color: '#5B21B6' },
  'Sick Leave':    { bg: '#FEE2E2', color: '#991B1B' },
  'Unpaid Leave':  { bg: '#F3F4F6', color: '#374151' },
};
const STATUS_STYLE = {
  Pending:  { bg: '#FEF3C7', color: '#92400E' },
  Approved: { bg: '#D1FAE5', color: '#065F46' },
  Rejected: { bg: '#FEE2E2', color: '#991B1B' },
};

/* ── Reject Comment Dialog ─────────────────────────────── */
function RejectDialog({ request, onConfirm, onClose }) {
  const [comment, setComment] = useState('');
  if (!request) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1100,
      background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{ background: '#fff', borderRadius: '14px', width: '100%', maxWidth: '400px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.1rem 1.25rem', borderBottom: '1px solid #E5E7EB' }}>
          <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1A1A1A' }}>Reject Request</h4>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF' }}><X size={18} /></button>
        </div>
        <div style={{ padding: '1.25rem' }}>
          <p style={{ fontSize: '0.85rem', color: '#374151', marginBottom: '0.75rem' }}>
            Rejecting <strong>{request.employee_name}</strong>'s <strong>{request.leave_type}</strong> ({request.days_count} day{request.days_count > 1 ? 's' : ''})
          </p>
          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '0.4rem' }}>
            <MessageSquare size={12} style={{ marginRight: 4 }} />Reason <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(optional)</span>
          </label>
          <textarea value={comment} onChange={e => setComment(e.target.value)}
            placeholder="Add a reason for rejection..."
            rows={3} style={{ width: '100%', padding: '0.6rem', border: '1px solid #E5E7EB', borderRadius: '8px', fontFamily: 'inherit', fontSize: '0.85rem', resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
            <button onClick={onClose} style={{ flex: 1, padding: '0.65rem', border: '1px solid #E5E7EB', borderRadius: '8px', background: '#fff', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500, color: '#374151' }}>Cancel</button>
            <button onClick={() => onConfirm(request.id, comment)} style={{ flex: 1, padding: '0.65rem', border: 'none', borderRadius: '8px', background: '#EF4444', color: '#fff', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}>Confirm Reject</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main HR Time Off Component ─────────────────────────── */
export default function HRTimeOff() {
  const [requests, setRequests]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [filter, setFilter]         = useState('All');
  const [rejectTarget, setRejectTarget] = useState(null);
  const [error, setError]           = useState('');
  const [activeTab, setActiveTab]   = useState('requests'); // 'requests' | 'allocation'

  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('leave_requests')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setRequests(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleApprove = async (id) => {
    const { error } = await supabase
      .from('leave_requests')
      .update({ status: 'Approved', updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) alert('Error: ' + error.message);
    else await fetchRequests();
  };

  const handleReject = async (id, comment) => {
    const { error } = await supabase
      .from('leave_requests')
      .update({ status: 'Rejected', hr_comment: comment, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) alert('Error: ' + error.message);
    else { setRejectTarget(null); await fetchRequests(); }
  };

  // Filtered requests
  const filtered = requests.filter(r => {
    const matchFilter = filter === 'All' || r.status === filter;
    const matchSearch = !search || r.employee_name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  // Summary stats
  const stats = {
    total:    requests.length,
    pending:  requests.filter(r => r.status === 'Pending').length,
    approved: requests.filter(r => r.status === 'Approved').length,
    rejected: requests.filter(r => r.status === 'Rejected').length,
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1A1A1A' }}>Time Off</h2>
          <p style={{ fontSize: '0.825rem', color: '#6B7280', marginTop: '2px' }}>Manage all employee leave requests</p>
        </div>
        <button onClick={fetchRequests} style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '0.55rem 0.9rem', border: '1px solid #E5E7EB', borderRadius: '8px',
          background: '#fff', cursor: 'pointer', fontSize: '0.8rem', color: '#6B7280', fontFamily: 'inherit',
        }}>
          <RefreshCw size={13} /> Refresh
        </button>
      </div>

      {/* Sub-tabs */}
      <div style={{ display: 'flex', gap: '0', marginBottom: '1.5rem', borderBottom: '2px solid #E5E7EB' }}>
        {['requests', 'allocation'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '0.6rem 1.25rem', border: 'none', background: 'none', cursor: 'pointer',
            fontFamily: 'inherit', fontSize: '0.875rem', fontWeight: activeTab === tab ? 700 : 500,
            color: activeTab === tab ? '#F05A28' : '#6B7280',
            borderBottom: activeTab === tab ? '2px solid #F05A28' : '2px solid transparent',
            marginBottom: '-2px', transition: 'all 0.2s', textTransform: 'capitalize',
          }}>
            {tab === 'requests' ? 'Time Off' : 'Allocation'}
          </button>
        ))}
      </div>

      {activeTab === 'allocation' ? (
        /* ── Allocation Tab ─── */
        <div className="panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊</p>
          <p style={{ fontWeight: 600, color: '#1A1A1A', marginBottom: '0.25rem' }}>Default Leave Allocation</p>
          <p style={{ color: '#6B7280', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Applied to all employees</p>
          <div style={{ display: 'inline-grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', textAlign: 'left' }}>
            {[['🏖️','Paid Time Off','24 days / year','#EDE9FE','#5B21B6'],
              ['🏥','Sick Leave','7 days / year','#FEE2E2','#991B1B'],
              ['📋','Unpaid Leave','Unlimited','#F3F4F6','#374151']].map(([icon, type, val, bg, color]) => (
              <div key={type} style={{ background: bg, borderRadius: '10px', padding: '1rem 1.25rem', minWidth: '160px' }}>
                <p style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{icon}</p>
                <p style={{ fontSize: '0.8rem', fontWeight: 700, color }}>{type}</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1A1A1A', marginTop: '0.25rem' }}>{val}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ── Requests Tab ─── */
        <>
          {/* Stats Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
            {[
              { label: 'Total', val: stats.total,    bg: '#F9FAFB', color: '#1A1A1A' },
              { label: 'Pending',  val: stats.pending,  bg: '#FEF3C7', color: '#92400E' },
              { label: 'Approved', val: stats.approved, bg: '#D1FAE5', color: '#065F46' },
              { label: 'Rejected', val: stats.rejected, bg: '#FEE2E2', color: '#991B1B' },
            ].map(({ label, val, bg, color }) => (
              <div key={label} style={{ background: bg, borderRadius: '10px', padding: '0.9rem 1.1rem', border: '1px solid #E5E7EB' }}>
                <p style={{ fontSize: '0.72rem', color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
                <p style={{ fontSize: '1.6rem', fontWeight: 700, color, marginTop: '2px' }}>{val}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '4px' }}>
              {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: '0.4rem 0.9rem', border: '1px solid', borderRadius: '999px',
                  cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.78rem', fontWeight: 600,
                  transition: 'all 0.15s',
                  background: filter === f ? '#F05A28' : '#fff',
                  borderColor: filter === f ? '#F05A28' : '#E5E7EB',
                  color: filter === f ? '#fff' : '#6B7280',
                }}>
                  {f}
                </button>
              ))}
            </div>
            <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
              <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search employee..." style={{
                  width: '100%', padding: '0.5rem 0.875rem 0.5rem 2.1rem',
                  border: '1px solid #E5E7EB', borderRadius: '8px',
                  fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none',
                }} />
            </div>
          </div>

          {/* Table */}
          <div className="panel">
            {error && (
              <div style={{ padding: '1rem', color: '#991B1B', fontSize: '0.85rem', background: '#FEF2F2' }}>
                ⚠️ {error} — Please run the Supabase SQL setup script first.
              </div>
            )}
            {loading ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: '#9CA3AF' }}>Loading...</div>
            ) : filtered.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center' }}>
                <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📭</p>
                <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>No leave requests found.</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Leave Type</th>
                      <th>Start</th>
                      <th>End</th>
                      <th>Days</th>
                      <th>Status</th>
                      <th>Remarks</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(req => {
                      const ts = TYPE_STYLE[req.leave_type]  || {};
                      const ss = STATUS_STYLE[req.status]    || {};
                      return (
                        <tr key={req.id}>
                          <td style={{ fontWeight: 600, color: '#1A1A1A' }}>{req.employee_name}</td>
                          <td><span style={{ ...badge, background: ts.bg, color: ts.color }}>{req.leave_type}</span></td>
                          <td>{fmtDate(req.start_date)}</td>
                          <td>{fmtDate(req.end_date)}</td>
                          <td style={{ fontWeight: 600, textAlign: 'center' }}>{req.days_count}</td>
                          <td><span style={{ ...badge, background: ss.bg, color: ss.color }}>{req.status}</span></td>
                          <td style={{ color: '#6B7280', maxWidth: '130px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {req.hr_comment
                              ? <span title={req.hr_comment} style={{ color: '#EF4444', fontStyle: 'italic' }}>↩ {req.hr_comment}</span>
                              : req.remarks || <span style={{ color: '#D1D5DB' }}>—</span>}
                          </td>
                          <td>
                            {req.status === 'Pending' ? (
                              <div style={{ display: 'flex', gap: '0.4rem' }}>
                                <button className="btn-approve" onClick={() => handleApprove(req.id)}
                                  title="Approve">
                                  <CheckCircle size={13} style={{ marginRight: 3 }} />Approve
                                </button>
                                <button className="btn-reject" onClick={() => setRejectTarget(req)}
                                  title="Reject">
                                  <XCircle size={13} style={{ marginRight: 3 }} />Reject
                                </button>
                              </div>
                            ) : (
                              <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>
                                {req.status === 'Approved' ? '✅ Done' : '❌ Done'}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      <RejectDialog
        request={rejectTarget}
        onConfirm={handleReject}
        onClose={() => setRejectTarget(null)}
      />
    </div>
  );
}

const badge  = { display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 600 };
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
