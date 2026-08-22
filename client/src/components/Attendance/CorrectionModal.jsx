import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';

export default function CorrectionModal({ record, onClose, onSuccess }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      toast.error('Reason is required');
      return;
    }

    setSubmitting(true);
    const { data: { session } } = await supabase.auth.getSession();
    
    // Construct UTC timestamps for the requested times on that date
    let requestedCheckIn = null, requestedCheckOut = null;
    if (checkIn) requestedCheckIn = new Date(`${record.date}T${checkIn}:00Z`).toISOString();
    if (checkOut) requestedCheckOut = new Date(`${record.date}T${checkOut}:00Z`).toISOString();

    try {
      const res = await fetch('http://localhost:3000/api/corrections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          attendanceId: record.id,
          date: record.date, // for lock check
          requestedCheckIn,
          requestedCheckOut,
          reason
        })
      });

      const json = await res.json();
      if (res.ok) {
        toast.success('Correction request submitted');
        onSuccess();
      } else {
        toast.error(json.error?.message || 'Failed to submit request');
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
          <h3 className="text-lg font-bold text-gray-900">Request Correction</h3>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="text" value={record.date} disabled className="w-full bg-gray-100 border-gray-300 rounded-md shadow-sm px-3 py-2 text-gray-500 cursor-not-allowed" />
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
            <textarea required rows="3" value={reason} onChange={e => setReason(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm px-3 py-2 border focus:ring-blue-500 focus:border-blue-500" placeholder="Explain why you are requesting this correction..."></textarea>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} disabled={submitting} className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
            <button type="submit" disabled={submitting} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
