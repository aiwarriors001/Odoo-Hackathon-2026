import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import CheckInWidget from './CheckInWidget';
import CorrectionModal from './CorrectionModal';
import { ChevronLeft, ChevronRight, FileX } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AttendanceDashboard() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [correctionTarget, setCorrectionTarget] = useState(null);

  const fetchMonthData = async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    const monthStr = currentMonth.toISOString().substring(0, 7); // YYYY-MM
    try {
      const res = await fetch(`http://localhost:3000/api/attendance/me?month=${monthStr}`, {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      const json = await res.json();
      if (json.success) setData(json.data);
      else toast.error("Failed to load attendance history");
    } catch (e) {
      toast.error('Network error loading history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMonthData();
  }, [currentMonth]);

  const handlePrevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));

  const formatStatus = (status) => {
    switch(status) {
      case 'Present': return <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">Present</span>;
      case 'Absent': return <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs font-medium">Absent</span>;
      case 'Late': return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">Late</span>;
      case 'Half-day': return <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs font-medium">Half-day</span>;
      case 'Leave': return <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium">Leave</span>;
      case 'Incomplete': return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs font-medium">Incomplete</span>;
      default: return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs font-medium">{status}</span>;
    }
  };

  return (
    <div className="text-gray-100">
      <CheckInWidget onUpdate={fetchMonthData} />

      <div className="mt-8 border border-gray-700 rounded-lg overflow-hidden bg-[#1a1a1a]">
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-lg font-medium mb-4">Attendance</h2>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <button onClick={handlePrevMonth} className="px-3 py-1 border border-gray-600 rounded bg-[#2a2a2a] hover:bg-gray-700">&lt;-</button>
              <button onClick={handleNextMonth} className="px-3 py-1 border border-gray-600 rounded bg-[#2a2a2a] hover:bg-gray-700">-&gt;</button>
              <div className="px-4 py-1 border border-gray-600 rounded bg-[#2a2a2a]">
                {currentMonth.toLocaleString('default', { month: 'short' })} v
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-sm ml-auto">
              <div className="px-4 py-1 border border-gray-600 rounded bg-[#2a2a2a]">
                <span className="text-gray-400 mr-2">Count of days present</span>
                <span className="font-semibold">{loading ? '-' : data?.summary?.presentDays || 0}</span>
              </div>
              <div className="px-4 py-1 border border-gray-600 rounded bg-[#2a2a2a]">
                <span className="text-gray-400 mr-2">Leaves count</span>
                <span className="font-semibold">{loading ? '-' : data?.summary?.leavesCount || 0}</span>
              </div>
              <div className="px-4 py-1 border border-gray-600 rounded bg-[#2a2a2a]">
                <span className="text-gray-400 mr-2">Total working days</span>
                <span className="font-semibold">{loading ? '-' : (data?.summary?.presentDays || 0) + (data?.summary?.leavesCount || 0)}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 text-sm font-medium">
            {currentMonth.toLocaleString('default', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 flex flex-col space-y-4">
              <div className="h-4 bg-gray-700 rounded animate-pulse w-full"></div>
              <div className="h-4 bg-gray-700 rounded animate-pulse w-full"></div>
            </div>
          ) : !data || data.records?.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center text-gray-500">
              <FileX className="h-12 w-12 text-gray-600 mb-4" />
              <p>No records found</p>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-[#222222]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Check In</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Check Out</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Work Hours</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider">Extra hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {data.records.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-800/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm border-r border-gray-700">
                      {new Date(row.date).toLocaleDateString('en-GB')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm border-r border-gray-700">
                      {row.check_in_time ? new Date(row.check_in_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm border-r border-gray-700">
                      {row.check_out_time ? new Date(row.check_out_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm border-r border-gray-700">
                      {row.work_hours ? `${String(Math.floor(row.work_hours)).padStart(2, '0')}:${String(Math.round((row.work_hours % 1) * 60)).padStart(2, '0')}` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {row.extra_hours ? `${String(Math.floor(row.extra_hours)).padStart(2, '0')}:${String(Math.round((row.extra_hours % 1) * 60)).padStart(2, '0')}` : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {correctionTarget && (
        <CorrectionModal 
          record={correctionTarget} 
          onClose={() => setCorrectionTarget(null)} 
          onSuccess={() => { setCorrectionTarget(null); fetchMonthData(); }} 
        />
      )}
    </div>
  );
}
