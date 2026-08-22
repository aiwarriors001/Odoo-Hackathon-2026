import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import toast from 'react-hot-toast';
import { FileX } from 'lucide-react';

export default function CorrectionQueue() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectComment, setRejectComment] = useState('');

  const fetchQueue = async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    try {
      const res = await fetch(`http://localhost:3000/api/corrections?status=Pending`, {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      const json = await res.json();
      if (json.success) setData(json.data);
      else toast.error("Failed to load correction queue");
    } catch (e) {
      toast.error('Network error loading queue');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleReview = async (id, decision, comment = '') => {
    const { data: { session } } = await supabase.auth.getSession();
    try {
      const res = await fetch(`http://localhost:3000/api/corrections/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({ decision, comment })
      });
      
      const json = await res.json();
      if (res.ok) {
        toast.success(`Request ${decision.toLowerCase()}`);
        setRejectingId(null);
        fetchQueue();
      } else {
        toast.error(json.error?.message || `Failed to ${decision.toLowerCase()}`);
      }
    } catch (e) {
      toast.error('Network error');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-6">Pending Correction Requests</h2>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        {loading ? (
          <div className="p-8 flex flex-col space-y-4">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-full"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-full"></div>
          </div>
        ) : data?.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center text-gray-500">
            <FileX className="h-12 w-12 text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-900">All caught up!</p>
            <p>No pending correction requests require review.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requested Times</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.map((req) => (
                  <tr key={req.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {req.employees?.full_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {req.attendance?.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      In: {req.requested_check_in ? new Date(req.requested_check_in).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '(keep)'} <br/>
                      Out: {req.requested_check_out ? new Date(req.requested_check_out).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '(keep)'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs break-words">
                      {req.reason}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {rejectingId === req.id ? (
                        <div className="flex flex-col items-end space-y-2">
                          <input 
                            type="text" 
                            placeholder="Rejection comment..." 
                            value={rejectComment}
                            onChange={e => setRejectComment(e.target.value)}
                            className="text-sm border-gray-300 rounded-md shadow-sm px-2 py-1 w-48"
                          />
                          <div className="space-x-2">
                            <button onClick={() => setRejectingId(null)} className="text-gray-500 hover:text-gray-700">Cancel</button>
                            <button onClick={() => handleReview(req.id, 'Rejected', rejectComment)} className="text-red-600 hover:text-red-900 font-bold">Confirm Reject</button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-x-4">
                          <button onClick={() => { setRejectingId(req.id); setRejectComment(''); }} className="text-red-600 hover:text-red-900">Reject</button>
                          <button onClick={() => handleReview(req.id, 'Approved')} className="text-green-600 hover:text-green-900">Approve</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
