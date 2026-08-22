import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { Clock, ChevronLeft, ChevronRight, Search, CheckCircle2 } from 'lucide-react';

export const AttendanceView: React.FC = () => {
  const { attendanceRecords, todayAttendance, employees } = useHRMS();
  const { isAdmin, currentUser } = useAuth();
  const [selectedDate, setSelectedDate] = useState('2026-08-22');
  const [searchQuery, setSearchQuery] = useState('');

  // Role-based data isolation
  const records = isAdmin
    ? attendanceRecords
    : attendanceRecords.filter(r => r.employeeId === currentUser.employeeId);

  const filteredRecords = records.filter(r => {
    const q = searchQuery.toLowerCase();
    return (
      !q ||
      r.employeeName.toLowerCase().includes(q) ||
      r.employeeId.toLowerCase().includes(q) ||
      r.date.includes(q)
    );
  });

  const presentCount = filteredRecords.filter(r => r.status === 'present').length;
  const leaveCount = filteredRecords.filter(r => r.status === 'leave').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Header & Date Selector (Excalidraw Wireframe Style) */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Attendance Management</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {isAdmin ? 'Organizational workforce presence logs & shift durations' : 'Your personal workday attendance and time tracking logs'}
              </p>
            </div>
          </div>

          {/* Search */}
          {isAdmin && (
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, ID or date..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] focus:border-[#714B67] rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Date Navigator Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-[#222430]">
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-100 dark:bg-[#111216] border border-slate-200 dark:border-[#242632] rounded-xl p-0.5">
              <button
                onClick={() => setSelectedDate('2026-08-21')}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#252632]"
                title="Previous Day"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setSelectedDate('2026-08-22')}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#252632]"
                title="Next Day"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 dark:bg-[#111216] border border-slate-200 dark:border-[#242632] px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>📅 {selectedDate === '2026-08-22' ? '22, August 2026' : '21, August 2026'}</span>
            </div>

            <span className="px-2.5 py-1 rounded-lg bg-[#714B67]/10 dark:bg-[#875A7B]/20 text-[#714B67] dark:text-[#D8B4D1] text-xs font-bold border border-[#714B67]/20 dark:border-[#875A7B]/30">
              Day View
            </span>
          </div>

          {/* Quick Attendance Counters */}
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="px-2.5 py-1 bg-slate-100 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#242632] text-slate-600 dark:text-slate-300">
              Present: <strong className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">{presentCount}</strong>
            </span>
            <span className="px-2.5 py-1 bg-slate-100 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#242632] text-slate-600 dark:text-slate-300">
              Leaves: <strong className="text-sky-700 dark:text-sky-400 font-mono font-bold">{leaveCount}</strong>
            </span>
            <span className="px-2.5 py-1 bg-slate-100 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#242632] text-slate-600 dark:text-slate-300">
              Working Days: <strong className="text-slate-900 dark:text-white font-mono font-bold">22</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-[#121318] text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-[#242632]">
              <tr>
                <th className="py-3 px-4 font-bold">Employee</th>
                <th className="py-3 px-4 font-bold">Date</th>
                <th className="py-3 px-4 font-bold">Check In</th>
                <th className="py-3 px-4 font-bold">Check Out</th>
                <th className="py-3 px-4 font-bold">Work Hours</th>
                <th className="py-3 px-4 font-bold">Extra Hours</th>
                <th className="py-3 px-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#20222C]">
              {filteredRecords.map(record => (
                <tr key={record.id} className="hover:bg-slate-50 dark:hover:bg-[#191A23] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{record.employeeName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{record.employeeId}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">{record.date}</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {record.checkIn || '—'}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-400">
                    {record.checkOut || '—'}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-slate-200">
                    {record.workHours}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-500">
                    {record.extraHours}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border capitalize ${
                        record.status === 'present'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40'
                          : record.status === 'leave'
                          ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-800/40'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
