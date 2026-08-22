import React from 'react';
import { useHRMS, ActiveTab } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { AttendanceSystray } from './AttendanceSystray';
import { ProfileDropdown } from './ProfileDropdown';
import { Users, Clock, Calendar, Building2, Bell } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, leaveRequests, notifications } = useHRMS();
  const { isAdmin } = useAuth();

  const pendingLeavesCount = leaveRequests.filter(l => l.status === 'pending').length;
  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  const navItems: { key: ActiveTab; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { key: 'employees', label: 'Employees', icon: Users },
    { key: 'attendance', label: 'Attendance', icon: Clock },
    { key: 'timeoff', label: 'Time Off', icon: Calendar, badge: isAdmin && pendingLeavesCount > 0 ? pendingLeavesCount : undefined },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#17171C]/95 backdrop-blur-md border-b border-[#282834] px-4 lg:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Branding & Core Navigation Tabs */}
        <div className="flex items-center gap-6 md:gap-8">
          {/* Logo */}
          <button
            onClick={() => setActiveTab('employees')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#714B67] to-[#875A7B] flex items-center justify-center shadow-md shadow-[#714B67]/20 group-hover:scale-105 transition-transform">
              <span className="font-black text-white text-base tracking-tighter">D</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
                Dayflow
                <span className="text-[9px] font-semibold uppercase px-1.5 py-0.2 bg-[#714B67]/30 text-[#D8B4D1] border border-[#714B67]/40 rounded">
                  HRMS
                </span>
              </span>
            </div>
          </button>

          {/* Navigation Items (Wireframe Exact Layout) */}
          <nav className="flex items-center space-x-1" aria-label="Main Navigation">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#242430] text-white shadow-sm border border-[#3A3A4C]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#1E1E26]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D8B4D1]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-rose-500 text-white animate-pulse">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#714B67] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Systray Check In/Out + Profile Avatar Dropdown */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Attendance Systray */}
          <AttendanceSystray />

          {/* User Profile Avatar Dropdown */}
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
};
