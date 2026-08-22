import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { QuickStatCard } from './QuickStatCard';
import { RecentActivityFeed } from './RecentActivityFeed';
import { LeaveRequestModal } from '../leave/LeaveRequestModal';
import { formatElapsedSeconds, formatDateWireframe } from '../../utils/dateUtils';
import { formatCurrency } from '../../utils/salaryCalculator';
import {
  Clock,
  Calendar,
  User,
  DollarSign,
  LogIn,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Building,
  Plane,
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
      <div className="bg-gradient-to-r from-[#1E1E28] via-[#22222E] to-[#1E1E28] border border-[#2E2E3C] rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#4A4A5E] shadow-md"
              />
              <span
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#1E1E28] ${
                  todayAttendance.isCheckedIn ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-amber-500'
                }`}
                title={todayAttendance.isCheckedIn ? 'Checked In / Active' : 'Off Duty'}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-tight">
                  Welcome back, {currentUser.name}!
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#714B67]/30 text-[#D8B4D1] border border-[#714B67]/40">
                  {currentUser.jobPosition}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                <span>{formatDateWireframe()}</span>
                <span>•</span>
                <span>{currentUser.department}</span>
                <span>•</span>
                <span className="font-mono text-purple-300">{currentUser.employeeId}</span>
              </p>
            </div>
          </div>

          {/* Direct Attendance Action Pill */}
          <div className="bg-[#141418] border border-[#2A2A38] rounded-xl p-3 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block tracking-wider">
                Workday Status
              </span>
              <p className="text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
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
                className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                Check Out
              </button>
            ) : (
              <button
                onClick={checkIn}
                className="px-4 py-1.5 bg-[#714B67] hover:bg-[#875A7B] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-[#714B67]/20 transition-all"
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
          className="group bg-[#1A1A20] hover:bg-[#22222C] border border-[#2B2B38] hover:border-[#3E3E50] rounded-xl p-4 cursor-pointer transition-all duration-150 shadow-sm text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Attendance
              </span>
              <div className="p-2 rounded-lg bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-lg font-bold text-white">
              {todayAttendance.isCheckedIn ? formatElapsedSeconds(todayAttendance.elapsedSeconds) : '00:00:00'}
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              {todayAttendance.isCheckedIn
                ? `Punched in at ${todayAttendance.checkInTime}`
                : 'Ready for today\'s shift'}
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#262632] flex items-center justify-between text-xs text-[#D8B4D1] font-semibold">
            <span>View Attendance Log</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Time Off / Leave Requests Card */}
        <div
          onClick={() => setIsLeaveModalOpen(true)}
          className="group bg-[#1A1A20] hover:bg-[#22222C] border border-[#2B2B38] hover:border-[#3E3E50] rounded-xl p-4 cursor-pointer transition-all duration-150 shadow-sm text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Time Off
              </span>
              <div className="p-2 rounded-lg bg-sky-950/40 text-sky-400 border border-sky-800/40">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-lg font-bold text-white">
              {quota.paidTotal - quota.paidUsed} Days
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              Paid Leave Available ({quota.sickTotal - quota.sickUsed} Sick days left)
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#262632] flex items-center justify-between text-xs text-sky-400 font-semibold">
            <span>+ Apply Time Off</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Profile Card */}
        <div
          onClick={handleOpenMyProfile}
          className="group bg-[#1A1A20] hover:bg-[#22222C] border border-[#2B2B38] hover:border-[#3E3E50] rounded-xl p-4 cursor-pointer transition-all duration-150 shadow-sm text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                My Profile
              </span>
              <div className="p-2 rounded-lg bg-[#714B67]/20 text-[#D8B4D1] border border-[#714B67]/30">
                <User className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-lg font-bold text-white truncate">
              {currentEmp.name}
            </h4>
            <p className="text-[11px] text-slate-400 mt-1 truncate">
              Manager: {currentEmp.manager}
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#262632] flex items-center justify-between text-xs text-[#D8B4D1] font-semibold">
            <span>Inspect Dossier</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Salary Overview Card */}
        <div
          onClick={handleOpenMyProfile}
          className="group bg-[#1A1A20] hover:bg-[#22222C] border border-[#2B2B38] hover:border-[#3E3E50] rounded-xl p-4 cursor-pointer transition-all duration-150 shadow-sm text-left flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Salary Structure
              </span>
              <div className="p-2 rounded-lg bg-emerald-950/40 text-emerald-400 border border-emerald-800/40">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <h4 className="text-lg font-bold text-white">
              {formatCurrency(currentEmp.salary.monthlyWage)}
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              CTC: {formatCurrency(currentEmp.salary.yearlyWage)} / Year
            </p>
          </div>
          <div className="pt-3 mt-3 border-t border-[#262632] flex items-center justify-between text-xs text-emerald-400 font-semibold">
            <span>View Salary Breakdown</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Main Content Row: Recent Activity & Attendance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Shortcuts & Guidance */}
          <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
            <h3 className="text-sm font-bold text-white mb-3">Workday Summary & Policies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#141418] rounded-lg border border-[#282834]">
                <span className="text-slate-400 font-semibold block">Office Hours Schedule</span>
                <p className="text-slate-200 mt-1 font-medium">09:00 AM — 06:00 PM (Mon - Fri)</p>
                <span className="text-[10px] text-slate-400">1 Hour mandatory lunch break included</span>
              </div>
              <div className="p-3 bg-[#141418] rounded-lg border border-[#282834]">
                <span className="text-slate-400 font-semibold block">Next Public Holiday</span>
                <p className="text-slate-200 mt-1 font-medium">Labor Day — Sep 01, 2026</p>
                <span className="text-[10px] text-emerald-400">Company-wide paid day off</span>
              </div>
            </div>
          </div>

          {/* Quick Leave Quota Card */}
          <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white">Annual Leave Quota Status</h3>
              <button
                onClick={() => setIsLeaveModalOpen(true)}
                className="text-xs text-[#D8B4D1] hover:text-white font-semibold flex items-center gap-1"
              >
                <span>+ Request Time Off</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-[#141418] border border-[#282834]">
                <span className="text-[11px] text-slate-400">Paid Leave</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-bold text-emerald-400">
                    {quota.paidTotal - quota.paidUsed} Days
                  </span>
                  <span className="text-[10px] text-slate-400">Used: {quota.paidUsed}/{quota.paidTotal}</span>
                </div>
                <div className="w-full bg-[#242430] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full"
                    style={{ width: `${(quota.paidUsed / quota.paidTotal) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141418] border border-[#282834]">
                <span className="text-[11px] text-slate-400">Sick Leave</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-bold text-sky-400">
                    {quota.sickTotal - quota.sickUsed} Days
                  </span>
                  <span className="text-[10px] text-slate-400">Used: {quota.sickUsed}/{quota.sickTotal}</span>
                </div>
                <div className="w-full bg-[#242430] h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-sky-500 h-full rounded-full"
                    style={{ width: `${(quota.sickUsed / quota.sickTotal) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141418] border border-[#282834]">
                <span className="text-[11px] text-slate-400">Unpaid Leave</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-base font-bold text-amber-400">
                    {quota.unpaidUsed} Days
                  </span>
                  <span className="text-[10px] text-slate-400">Total logged</span>
                </div>
                <div className="w-full bg-[#242430] h-1.5 rounded-full mt-2 overflow-hidden">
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
