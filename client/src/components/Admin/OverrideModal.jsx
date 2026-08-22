import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function OverrideModal({ record, onClose, onSuccess }) {
  const [status, setStatus] = useState(record.status || 'Present');
  const [checkIn, setCheckIn] = useState(record.check_in_time ? new Date(record.check_in_time).toISOString().substring(11, 16) : '');
  const [checkOut, setCheckOut] = useState(record.check_out_time ? new Date(record.check_out_time).toISOString().substring(11, 16) : '');
  const [reason, setReason] = useState('');
  const [confirmOverride, setConfirmOverride] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      toast.error('Reason is required');
      return;
    }

    setSubmitting(true);
    const { data: { session } } = await supabase.auth.getSession();
    
    let requestedCheckIn = null, requestedCheckOut = null;
    if (checkIn) requestedCheckIn = new Date(`${record.date}T${checkIn}:00Z`).toISOString();
    if (checkOut) requestedCheckOut = new Date(`${record.date}T${checkOut}:00Z`).toISOString();

    try {
      const res = await fetch('http://localhost:3000/api/attendance/override', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          employeeId: record.employee_id,
          date: record.date,
          checkIn: requestedCheckIn,
          checkOut: requestedCheckOut,
          status,
          reason,
          confirm_override: confirmOverride
        })
      });

      const json = await res.json();
      if (res.ok) {
        toast.success('Attendance overridden successfully');
        onSuccess();
      } else {
        toast.error(json.error?.message || 'Failed to override attendance');
      }
    } catch (e) {
      toast.error('Network error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-bold text-gray-900">Admin Override</h3>
          <p className="text-sm text-gray-500">Editing {record.employees?.full_name} for {record.date}</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500">
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Half-day">Half-day</option>
              <option value="Late">Late</option>
              <option value="Leave">Leave</option>
              <option value="Incomplete">Incomplete</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check In Time</label>
              <input type="time" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check Out Time</label>
              <input type="time" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason <span className="text-red-500">*</span></label>
            <textarea required rows="2" value={reason} onChange={e => setReason(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500" placeholder="Required for audit log..."></textarea>
          </div>
          
          {record.source === 'Leave-Sync' && (
            <div className="flex items-center mt-2">
              <input type="checkbox" id="confirmOverride" checked={confirmOverride} onChange={e => setConfirmOverride(e.target.checked)} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
              <label htmlFor="confirmOverride" className="ml-2 block text-sm text-gray-900">
                Confirm override of approved leave
              </label>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} disabled={submitting} className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={submitting} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
