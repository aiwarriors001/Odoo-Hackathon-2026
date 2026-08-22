import React from 'react';
import { useHRMS, ActiveTab } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { AttendanceSystray } from './AttendanceSystray';
import { ProfileDropdown } from './ProfileDropdown';
import { Users, Clock, Calendar, Sun, Moon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, leaveRequests } = useHRMS();
  const { isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const pendingLeavesCount = leaveRequests.filter(l => l.status === 'pending').length;

  const navItems: { key: ActiveTab; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { key: 'employees', label: 'Employees', icon: Users },
    { key: 'attendance', label: 'Attendance', icon: Clock },
    { key: 'timeoff', label: 'Time Off', icon: Calendar, badge: isAdmin && pendingLeavesCount > 0 ? pendingLeavesCount : undefined },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#13141A]/90 backdrop-blur-md border-b border-[#E2E6EE] dark:border-[#242630] px-4 lg:px-6 py-2.5 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Branding & Core Navigation Tabs */}
        <div className="flex items-center gap-6 md:gap-8">
          {/* Logo */}
          <button
            onClick={() => setActiveTab('employees')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-[#714B67] dark:bg-[#875A7B] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-white text-base tracking-tighter">D</span>
            </div>
            <div className="flex items-center gap-1.5 text-left">
              <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
                Dayflow
              </span>
              <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 bg-[#714B67]/10 dark:bg-[#875A7B]/20 text-[#714B67] dark:text-[#D8B4D1] border border-[#714B67]/20 dark:border-[#875A7B]/30 rounded">
                HRMS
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
                  className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-slate-100 dark:bg-[#20212B] text-slate-900 dark:text-white shadow-xs border border-slate-200 dark:border-[#323444]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#1A1B22]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#714B67] dark:text-[#D8B4D1]' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#714B67] dark:bg-[#875A7B] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Systray Check In/Out + Theme Toggle + Profile Avatar Dropdown */}
        <div className="flex items-center gap-2.5 md:gap-3">
          {/* Attendance Systray */}
          <AttendanceSystray />

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-100 dark:bg-[#1A1B22] border border-slate-200 dark:border-[#2B2D3A] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* User Profile Avatar Dropdown */}
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
};
