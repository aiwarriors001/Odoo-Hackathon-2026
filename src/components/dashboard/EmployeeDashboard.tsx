import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { LeaveRequestModal } from '../leave/LeaveRequestModal';
import { formatElapsedSeconds, formatDateWireframe } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/salaryCalculator';
import { RecentActivityFeed } from './RecentActivityFeed';
import {
  Clock,
  Calendar,
  User,
  DollarSign,
  LogIn,
  LogOut,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const EmployeeDashboard: React.FC = () => {
  const { todayAttendance, checkIn, checkOut, leaveQuotas, employees, setSelectedEmployee, setActiveTab } = useHRMS();
  const { currentUser } = useAuth();
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);

  const currentEmp = employees.find(e => e.employeeId === currentUser.employeeId) || employees[0];
  const quota = leaveQuotas[currentUser.employeeId] || {
    paidTotal: 20,
    paidUsed: 0,
    sickTotal: 10,
    sickUsed: 0,
    unpaidUsed: 0,
  };

  const handleOpenMyProfile = () => {
    setSelectedEmployee(currentEmp);
    setActiveTab('profile');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Employee Greeting & Status Banner */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-[#383A4A] shadow-xs"
              />
              <span
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-[#16171E] ${
                  todayAttendance.isCheckedIn ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]' : 'bg-amber-500'
                }`}
                title={todayAttendance.isCheckedIn ? 'Checked In / Active' : 'Off Duty'}
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Welcome back, {currentUser.name}!
                </h1>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#714B67]/10 dark:bg-[#875A7B]/20 text-[#714B67] dark:text-[#D8B4D1] border border-[#714B67]/20 dark:border-[#875A7B]/30">
                  {currentUser.jobPosition}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2 font-medium">
                <span>{formatDateWireframe()}</span>
                <span>•</span>
                <span>{currentUser.department}</span>
                <span>•</span>
                <span className="font-mono text-[#714B67] dark:text-purple-300 font-semibold">{currentUser.employeeId}</span>
              </p>
            </div>
          </div>

          {/* Direct Attendance Action Pill */}
          <div className="bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#22242E] rounded-xl p-3 flex items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block tracking-wider">
                Workday Status
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    todayAttendance.isCheckedIn ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                {todayAttendance.isCheckedIn ? 'Active On Duty' : 'Not Checked In'}
              </p>
            </div>

            {todayAttendance.isCheckedIn ? (
              <button
                onClick={checkOut}
                className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
              >
                <LogOut className="w-3.5 h-3.5" />
                Check Out
              </button>
            ) : (
              <button
                onClick={checkIn}
                className="px-4 py-1.5 bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
              >
                <LogIn className="w-3.5 h-3.5" />
                Check IN &rarr;
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick-Access Functional Cards (Section 3.2.1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Attendance Card */}
        <div
          onClick={() => setActiveTab('attendance')}
          className="group bg-white dark:bg-[#16171E] hover:bg-slate-50 dark:hover:bg-[#1D1E27] border border-slate-200 dark:border-[#272834] hover:border-slate-300 dark:hover:border-[#383A4A] rounded-2xl p-4.5 cursor-pointer transition-all duration-150 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Attendance
              </span>
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
              {todayAttendance.isCheckedIn ? formatElapsedSeconds(todayAttendance.elapsedSeconds) : '00:00:00'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              {todayAttendance.isCheckedIn
                ? `Punched in at ${todayAttendance.checkInTime}`
                : 'Ready for today\'s shift'}
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-100 dark:border-[#222430] flex items-center justify-between text-xs text-[#714B67] dark:text-[#D8B4D1] font-bold">
            <span>View Attendance Log</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Time Off / Leave Requests Card */}
        <div
          onClick={() => setIsLeaveModalOpen(true)}
          className="group bg-white dark:bg-[#16171E] hover:bg-slate-50 dark:hover:bg-[#1D1E27] border border-slate-200 dark:border-[#272834] hover:border-slate-300 dark:hover:border-[#383A4A] rounded-2xl p-4.5 cursor-pointer transition-all duration-150 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Time Off
              </span>
              <div className="p-2 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-400 border border-sky-200 dark:border-sky-800/40">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
              {quota.paidTotal - quota.paidUsed} Days
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Paid Leave Available ({quota.sickTotal - quota.sickUsed} Sick days left)
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-100 dark:border-[#222430] flex items-center justify-between text-xs text-sky-700 dark:text-sky-400 font-bold">
            <span>+ Apply Time Off</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Profile Card */}
        <div
          onClick={handleOpenMyProfile}
          className="group bg-white dark:bg-[#16171E] hover:bg-slate-50 dark:hover:bg-[#1D1E27] border border-slate-200 dark:border-[#272834] hover:border-slate-300 dark:hover:border-[#383A4A] rounded-2xl p-4.5 cursor-pointer transition-all duration-150 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                My Profile
              </span>
              <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/30">
                <User className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              {currentEmp.name}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate font-medium">
              Manager: {currentEmp.manager}
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-100 dark:border-[#222430] flex items-center justify-between text-xs text-[#714B67] dark:text-[#D8B4D1] font-bold">
            <span>Inspect Dossier</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Salary Overview Card */}
        <div
          onClick={handleOpenMyProfile}
          className="group bg-white dark:bg-[#16171E] hover:bg-slate-50 dark:hover:bg-[#1D1E27] border border-slate-200 dark:border-[#272834] hover:border-slate-300 dark:hover:border-[#383A4A] rounded-2xl p-4.5 cursor-pointer transition-all duration-150 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Salary Structure
              </span>
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/40">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
              {formatCurrency(currentEmp.salary.monthlyWage)}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium font-mono">
              CTC: {formatCurrency(currentEmp.salary.yearlyWage)} / Year
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-slate-100 dark:border-[#222430] flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 font-bold">
            <span>View Salary Breakdown</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Main Content Row: Summary & Quotas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Workday Summary */}
          <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Workday Summary & Policies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E]">
                <span className="text-slate-500 dark:text-slate-400 font-bold block">Office Hours Schedule</span>
                <p className="text-slate-900 dark:text-slate-200 mt-1 font-semibold">09:00 AM — 06:00 PM (Mon - Fri)</p>
                <span className="text-[11px] text-slate-400">1 Hour mandatory lunch break included</span>
              </div>
              <div className="p-3.5 bg-slate-50 dark:bg-[#111216] rounded-xl border border-slate-200 dark:border-[#22242E]">
                <span className="text-slate-500 dark:text-slate-400 font-bold block">Next Public Holiday</span>
                <p className="text-slate-900 dark:text-slate-200 mt-1 font-semibold">Labor Day — Sep 01, 2026</p>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Company-wide paid day off</span>
              </div>
            </div>
          </div>

          {/* Annual Leave Quotas */}
          <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Annual Leave Quota Status</h3>
              <button
                onClick={() => setIsLeaveModalOpen(true)}
                className="text-xs text-[#714B67] dark:text-[#D8B4D1] hover:underline font-bold flex items-center gap-1"
              >
                <span>+ Request Time Off</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#22242E]">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Paid Leave</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                    {quota.paidTotal - quota.paidUsed} Days
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">Used: {quota.paidUsed}/{quota.paidTotal}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-[#262834] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full"
                    style={{ width: `${(quota.paidUsed / quota.paidTotal) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#22242E]">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Sick Leave</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-extrabold text-sky-700 dark:text-sky-400 font-mono">
                    {quota.sickTotal - quota.sickUsed} Days
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">Used: {quota.sickUsed}/{quota.sickTotal}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-[#262834] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-sky-500 h-full rounded-full"
                    style={{ width: `${(quota.sickUsed / quota.sickTotal) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#22242E]">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Unpaid Leave</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-extrabold text-amber-700 dark:text-amber-400 font-mono">
                    {quota.unpaidUsed} Days
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">Total logged</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-[#262834] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: '15%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Live Activity Stream */}
        <div className="space-y-6">
          <RecentActivityFeed />
        </div>
      </div>

      {/* Apply Leave Modal */}
      <LeaveRequestModal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
      />
    </div>
  );
};
