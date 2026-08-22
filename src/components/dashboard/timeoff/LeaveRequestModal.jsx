import React, { useState, useMemo } from 'react';
import { X, Paperclip } from 'lucide-react';

const LEAVE_TYPES = [
  { value: 'Paid Time Off',  color: '#5B21B6', bg: '#EDE9FE' },
  { value: 'Sick Leave',     color: '#991B1B', bg: '#FEE2E2' },
  { value: 'Unpaid Leave',   color: '#374151', bg: '#F3F4F6' },
];

export default function LeaveRequestModal({ isOpen, onClose, onSubmit, employee }) {
  const [leaveType, setLeaveType]       = useState('Paid Time Off');
  const [startDate, setStartDate]       = useState('');
  const [endDate, setEndDate]           = useState('');
  const [remarks, setRemarks]           = useState('');
  const [hasAttachment, setHasAttachment] = useState(false);
  const [submitting, setSubmitting]     = useState(false);

  const daysCount = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const diff = new Date(endDate) - new Date(startDate);
    return diff < 0 ? 0 : Math.round(diff / 86400000) + 1;
  }, [startDate, endDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (daysCount <= 0) return;
    setSubmitting(true);
    await onSubmit({ leaveType, startDate, endDate, daysCount, remarks, hasAttachment });
    setSubmitting(false);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setLeaveType('Paid Time Off');
    setStartDate('');
    setEndDate('');
    setRemarks('');
    setHasAttachment(false);
  };

  const handleClose = () => { resetForm(); onClose(); };

  if (!isOpen) return null;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{
        background: '#fff', borderRadius: '16px', width: '100%', maxWidth: '460px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.2s ease-out',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.25rem 1.5rem', borderBottom: '1px solid #E5E7EB',
        }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1A1A1A' }}>
              Time Off Request
            </h3>
            <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>
              Submit a new leave request
            </p>
          </div>
          <button onClick={handleClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', padding: '4px' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem' }}>
          {/* Employee (read-only) */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={lbl}>Employee</label>
            <input value={employee?.employee_name || 'You'} disabled
              style={{ ...inp, background: '#F9FAFB', color: '#6B7280' }} />
          </div>

          {/* Leave Type */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={lbl}>Time off Type</label>
            <select value={leaveType} onChange={e => setLeaveType(e.target.value)} required style={inp}>
              {LEAVE_TYPES.map(t => (
                <option key={t.value} value={t.value}>{t.value}</option>
              ))}
            </select>
          </div>

          {/* Date Range */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={lbl}>Start Date</label>
              <input type="date" value={startDate} min={today}
                onChange={e => { setStartDate(e.target.value); if (endDate < e.target.value) setEndDate(''); }}
                required style={inp} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={lbl}>End Date</label>
              <input type="date" value={endDate} min={startDate || today}
                onChange={e => setEndDate(e.target.value)} required style={inp} />
            </div>
          </div>

          {/* Allocation Preview */}
          {daysCount > 0 && (
            <div style={{
              background: '#F0F9FF', border: '1px solid #BAE6FD', borderRadius: '8px',
              padding: '0.6rem 1rem', marginBottom: '1rem',
              fontSize: '0.85rem', color: '#0369A1', fontWeight: 500,
            }}>
              📅 Allocation: <strong>{daysCount} day{daysCount > 1 ? 's' : ''}</strong>
            </div>
          )}

          {/* Remarks */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={lbl}>Remarks <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(optional)</span></label>
            <textarea value={remarks} onChange={e => setRemarks(e.target.value)}
              placeholder="Reason for leave..." rows={2}
              style={{ ...inp, resize: 'vertical', minHeight: '60px' }} />
          </div>

          {/* Attachment */}
          <label style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            marginBottom: '1.5rem', cursor: 'pointer', fontSize: '0.85rem', color: '#374151',
            padding: '0.6rem 0.875rem', border: '1px dashed #E5E7EB', borderRadius: '8px',
            background: hasAttachment ? '#F0FDF4' : '#FAFAFA',
            transition: 'all 0.2s',
          }}>
            <input type="checkbox" checked={hasAttachment}
              onChange={e => setHasAttachment(e.target.checked)}
              style={{ width: '15px', height: '15px', accentColor: '#F05A28' }} />
            <Paperclip size={14} color="#6B7280" />
            <span>Attach document <span style={{ color: '#9CA3AF', fontSize: '0.78rem' }}>(required for sick leave certificate)</span></span>
          </label>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" onClick={handleClose} style={{
              flex: 1, padding: '0.75rem', border: '1px solid #E5E7EB', borderRadius: '8px',
              background: '#fff', cursor: 'pointer', fontWeight: 500, color: '#374151',
              fontSize: '0.875rem', fontFamily: 'inherit', transition: 'background 0.2s',
            }}>
              Discard
            </button>
            <button type="submit" disabled={submitting || daysCount <= 0} style={{
              flex: 2, padding: '0.75rem', border: 'none', borderRadius: '8px',
              background: submitting || daysCount <= 0 ? '#D1D5DB' : '#F05A28',
              color: '#fff', cursor: submitting || daysCount <= 0 ? 'not-allowed' : 'pointer',
              fontWeight: 600, fontSize: '0.875rem', fontFamily: 'inherit', transition: 'background 0.2s',
            }}>
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const lbl = {
  display: 'block', fontSize: '0.8rem', fontWeight: 600,
  color: '#374151', marginBottom: '0.35rem',
};
const inp = {
  width: '100%', padding: '0.6rem 0.875rem', border: '1px solid #E5E7EB',
  borderRadius: '8px', fontSize: '0.875rem', fontFamily: 'inherit',
  color: '#1A1A1A', background: '#fff', outline: 'none',
};
