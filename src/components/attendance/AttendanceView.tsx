import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { formatDateWireframe } from '../../utils/dateUtils';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Search,
  CheckCircle2,
  Plane,
  XCircle,
  Clock3,
} from 'lucide-react';

export const AttendanceView: React.FC = () => {
  const { attendanceRecords, employees } = useHRMS();
  const { currentUser, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Role-based filtering: Employee sees only their own; Admin sees all
  const accessibleRecords = isAdmin
    ? attendanceRecords
    : attendanceRecords.filter(r => r.employeeId === currentUser.employeeId);

  const filteredRecords = accessibleRecords.filter(r => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.employeeName.toLowerCase().includes(q) ||
      r.employeeId.toLowerCase().includes(q) ||
      r.date.includes(q)
    );
  });

  // Calculate employee metrics
  const totalDays = 22;
  const presentDays = accessibleRecords.filter(r => r.status === 'present').length;
  const leaveDays = accessibleRecords.filter(r => r.status === 'leave').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Attendance Header & Date Navigation (Wireframe Row 4 Style) */}
      <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Attendance Management</h2>
              <p className="text-xs text-slate-400">
                {isAdmin
                  ? 'Organizational workforce presence logs & shift durations'
                  : 'Your personal attendance records & working hours'}
              </p>
            </div>
          </div>

          {/* Admin Search Bar if in Admin mode */}
          {isAdmin && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by name, ID or date..."
                className="w-full bg-[#121216] border border-[#2E2E38] text-xs text-white placeholder-slate-500 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-[#714B67]"
              />
            </div>
          )}
        </div>

        {/* Date Navigator Bar & Summary Metrics (Wireframe Exact Layout) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3 border-t border-[#262632]">
          {/* Controls: [<-] [->] [Date v] [Day] */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#141418] border border-[#282834] rounded-lg p-0.5">
              <button
                onClick={() => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() - 1);
                  setSelectedDate(d.toISOString().split('T')[0]);
                }}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-[#22222C] rounded transition-colors"
                title="Previous Day"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() + 1);
                  setSelectedDate(d.toISOString().split('T')[0]);
                }}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-[#22222C] rounded transition-colors"
                title="Next Day"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 bg-[#141418] border border-[#282834] px-3 py-1.5 rounded-lg text-xs font-semibold text-white">
              <Calendar className="w-3.5 h-3.5 text-[#D8B4D1]" />
              <span>{formatDateWireframe(new Date(selectedDate))}</span>
            </div>

            <span className="px-2.5 py-1 rounded-lg bg-[#242430] border border-[#3A3A4C] text-[11px] font-bold text-slate-300">
              Day View
            </span>
          </div>

          {/* Metric Summary Counters (Wireframe Pills) */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-[#141418] border border-[#282834] px-3 py-1.5 rounded-lg text-xs flex items-center gap-2">
              <span className="text-slate-400">Present:</span>
              <span className="font-bold text-emerald-400">{presentDays}</span>
            </div>
            <div className="bg-[#141418] border border-[#282834] px-3 py-1.5 rounded-lg text-xs flex items-center gap-2">
              <span className="text-slate-400">Leaves:</span>
              <span className="font-bold text-sky-400">{leaveDays}</span>
            </div>
            <div className="bg-[#141418] border border-[#282834] px-3 py-1.5 rounded-lg text-xs flex items-center gap-2">
              <span className="text-slate-400">Working Days:</span>
              <span className="font-bold text-slate-200">{totalDays}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Records Table (Wireframe Layout) */}
      <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#141418] border-b border-[#282834] text-slate-400 uppercase font-semibold text-[11px] tracking-wider">
              <tr>
                {isAdmin && <th className="py-3.5 px-4">Employee</th>}
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Check In</th>
                <th className="py-3.5 px-4">Check Out</th>
                <th className="py-3.5 px-4">Work Hours</th>
                <th className="py-3.5 px-4">Extra Hours</th>
                <th className="py-3.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#242430] text-slate-300">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="py-8 text-center text-slate-400">
                    No attendance records logged for this period.
                  </td>
                </tr>
              ) : (
                filteredRecords.map(rec => (
                  <tr key={rec.id} className="hover:bg-[#1E1E26] transition-colors">
                    {isAdmin && (
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{rec.employeeName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{rec.employeeId}</div>
                      </td>
                    )}
                    <td className="py-3 px-4 font-medium text-slate-200">{rec.date}</td>
                    <td className="py-3 px-4 font-mono font-medium text-emerald-400">
                      {rec.checkIn}
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-slate-300">
                      {rec.checkOut || '—'}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-200">
                      {rec.workHours || '00:00'}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-400">
                      {rec.extraHours || '00:00'}
                    </td>
                    <td className="py-3 px-4">
                      {rec.status === 'present' && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 text-[11px] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Present
                        </span>
                      )}
                      {rec.status === 'leave' && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-950/60 text-sky-400 border border-sky-800/40 text-[11px] font-medium">
                          <Plane className="w-3 h-3" />
                          Leave
                        </span>
                      )}
                      {rec.status === 'absent' && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-950/60 text-amber-400 border border-amber-800/40 text-[11px] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          Absent
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
