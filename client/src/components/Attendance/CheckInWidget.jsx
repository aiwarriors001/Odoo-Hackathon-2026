import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { Clock } from 'lucide-react';

export default function CheckInWidget({ onUpdate }) {
  const [status, setStatus] = useState(null); // 'idle', 'checked_in', 'checked_out'
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    fetchTodayStatus();
    return () => clearInterval(timer);
  }, []);

  const fetchTodayStatus = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    try {
      const res = await fetch('http://localhost:3000/api/attendance/me/today', {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      const json = await res.json();
      if (json.success && json.data) {
        if (json.data.check_out_time) setStatus('checked_out');
        else if (json.data.check_in_time) setStatus('checked_in');
        else setStatus('idle');
      } else {
        setStatus('idle');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action) => {
    const { data: { session } } = await supabase.auth.getSession();
    const idempotencyKey = uuidv4();
    const endpoint = action === 'check-in' ? '/api/attendance/check-in' : '/api/attendance/check-out';
    
    try {
      const res = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${session.access_token}`,
          'Idempotency-Key': idempotencyKey
        }
      });
      
      const json = await res.json();
      
      if (!res.ok) {
        if (res.status === 409) toast.error(`Already ${action.replace('-', ' ')}ed for today`);
        else if (res.status === 423) toast.error("Pay period is locked");
        else toast.error(json.error?.message || `Failed to ${action}`);
        return;
      }
      
      toast.success(`Successfully ${action.replace('-', ' ')}ed!`);
      setStatus(action === 'check-in' ? 'checked_in' : 'checked_out');
      if (onUpdate) onUpdate();
    } catch (e) {
      toast.error('Network error');
    }
  };

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-32 rounded-lg w-full max-w-sm mb-8"></div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border flex flex-col items-center justify-center mb-8 max-w-sm">
      <Clock className="h-8 w-8 text-blue-500 mb-2" />
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</h2>
      
      {status === 'idle' && (
        <button onClick={() => handleAction('check-in')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
          Check In
        </button>
      )}
      {status === 'checked_in' && (
        <button onClick={() => handleAction('check-out')} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
          Check Out
        </button>
      )}
      {status === 'checked_out' && (
        <button disabled className="w-full bg-gray-300 text-gray-500 font-semibold py-3 px-4 rounded-lg cursor-not-allowed">
          Completed for Today
        </button>
      )}
    </div>
  );
}
