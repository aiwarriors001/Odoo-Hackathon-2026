import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import { ChevronLeft, ChevronRight, FileX, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import OverrideModal from './OverrideModal';
import ReportModal from './ReportModal';

export default function AttendanceRoster() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [overrideTarget, setOverrideTarget] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(handler);
  }, [search]);

  const fetchRoster = useCallback(async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    const dateStr = currentDate.toISOString().split('T')[0];
    try {
      let url = `http://localhost:3000/api/attendance/roster?date=${dateStr}`;
      if (debouncedSearch) url += `&search=${encodeURIComponent(debouncedSearch)}`;
      
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      const json = await res.json();
      if (json.success) setData(json.data.records);
      else toast.error("Failed to load roster");
    } catch (e) {
      toast.error('Network error loading roster');
    } finally {
      setLoading(false);
    }
  }, [currentDate, debouncedSearch]);

  useEffect(() => {
    fetchRoster();
  }, [fetchRoster]);

  const handlePrevDay = () => setCurrentDate(new Date(currentDate.getTime() - 86400000));
  const handleNextDay = () => setCurrentDate(new Date(currentDate.getTime() + 86400000));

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
      <div className="mt-8 border border-gray-700 rounded-lg overflow-hidden bg-[#1a1a1a]">
        <div className="p-4 border-b border-gray-700">
          <div className="flex flex-col mb-4">
            <h2 className="text-lg font-medium mb-4">Attendance</h2>
            
            <div className="flex justify-center w-full mb-6">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Searchbar"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 pr-3 py-1.5 w-full bg-transparent border border-gray-600 rounded-md focus:ring-1 focus:ring-gray-400 focus:border-gray-400 sm:text-sm text-gray-200"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button onClick={handlePrevDay} className="px-3 py-1 border border-gray-600 rounded bg-[#2a2a2a] hover:bg-gray-700">&lt;-</button>
              <button onClick={handleNextDay} className="px-3 py-1 border border-gray-600 rounded bg-[#2a2a2a] hover:bg-gray-700">-&gt;</button>
              <div className="px-4 py-1 border border-gray-600 rounded bg-[#2a2a2a]">
                Date v
              </div>
              <div className="px-4 py-1 border border-gray-600 rounded bg-[#2a2a2a]">
                Day
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-sm font-medium border-t border-gray-700 pt-4">
            {currentDate.toLocaleString('default', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 flex flex-col space-y-4">
              <div className="h-4 bg-gray-700 rounded animate-pulse w-full"></div>
              <div className="h-4 bg-gray-700 rounded animate-pulse w-full"></div>
            </div>
          ) : !data || data?.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center text-gray-500">
              <FileX className="h-12 w-12 text-gray-600 mb-4" />
              <p>No records found</p>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-[#222222]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Emp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Check In</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Check Out</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider border-r border-gray-700">Work Hours</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 tracking-wider">Extra hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {data.map((row) => (
                  <tr key={row.employee_id} className="hover:bg-gray-800/50 cursor-pointer" onClick={() => { if(row.id) setOverrideTarget(row) }}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium border-r border-gray-700">
                      [{row.employees?.full_name || row.employee_id}]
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

      {overrideTarget && (
        <OverrideModal 
          record={overrideTarget}
          onClose={() => setOverrideTarget(null)}
          onSuccess={() => { setOverrideTarget(null); fetchRoster(); }}
        />
      )}
      
      {showReportModal && (
        <ReportModal onClose={() => setShowReportModal(false)} />
      )}
    </div>
  );
}
