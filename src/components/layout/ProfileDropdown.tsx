import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useHRMS } from '../../context/HRMSContext';
import { useTheme } from '../../context/ThemeContext';
import { User, LogOut, ShieldCheck, UserCheck, ChevronDown, Sun, Moon } from 'lucide-react';

export const ProfileDropdown: React.FC = () => {
  const { currentUser, isAdmin, switchRole, logout } = useAuth();
  const { setActiveTab, setSelectedEmployee, employees } = useHRMS();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpenProfile = () => {
    const currentEmp = employees.find(e => e.employeeId === currentUser.employeeId);
    if (currentEmp) {
      setSelectedEmployee(currentEmp);
    }
    setActiveTab('profile');
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Avatar Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 pl-1.5 pr-1 py-1 rounded-full bg-slate-100 dark:bg-[#181920] hover:bg-slate-200 dark:hover:bg-[#252632] border border-slate-200 dark:border-[#2C2E3C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#714B67]"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="relative">
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.name}
            className="w-7 h-7 rounded-full object-cover border border-slate-300 dark:border-[#3E4050]"
          />
          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#181920]" />
        </div>
        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 hidden md:inline max-w-[100px] truncate">
          {currentUser.name}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu (Wireframe Style) */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#181920] border border-slate-200 dark:border-[#2C2E3C] rounded-2xl shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100 divide-y divide-slate-100 dark:divide-[#252632]">
          {/* User Info Header */}
          <div className="px-4 py-2.5">
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{currentUser.email}</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                isAdmin
                  ? 'bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/50'
                  : 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50'
              }`}>
                {isAdmin ? '👑 HR Admin' : '👤 Employee'}
              </span>
              <span className="text-[10px] text-slate-400 font-mono font-medium">{currentUser.employeeId}</span>
            </div>
          </div>

          {/* Core Wireframe Actions */}
          <div className="py-1">
            <button
              onClick={handleOpenProfile}
              className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#22232C] hover:text-slate-900 dark:hover:text-white flex items-center gap-2.5 transition-colors"
            >
              <User className="w-4 h-4 text-[#714B67] dark:text-[#D8B4D1]" />
              <span>My Profile</span>
            </button>
          </div>

          {/* Quick Role Switcher for Hackathon Reviewers */}
          <div className="py-2 px-3">
            <div className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-1.5 px-1">
              Switch Role View
            </div>
            <div className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-[#121318] p-1 rounded-xl border border-slate-200 dark:border-[#22232C]">
              <button
                onClick={() => {
                  switchRole('admin');
                  setIsOpen(false);
                }}
                className={`text-[11px] font-bold py-1 px-1.5 rounded-lg flex items-center justify-center gap-1 transition-all ${
                  isAdmin
                    ? 'bg-[#714B67] dark:bg-[#875A7B] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-3 h-3" />
                Admin
              </button>
              <button
                onClick={() => {
                  switchRole('employee');
                  setIsOpen(false);
                }}
                className={`text-[11px] font-bold py-1 px-1.5 rounded-lg flex items-center justify-center gap-1 transition-all ${
                  !isAdmin
                    ? 'bg-[#714B67] dark:bg-[#875A7B] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <UserCheck className="w-3 h-3" />
                Employee
              </button>
            </div>
          </div>

          {/* Logout Action */}
          <div className="py-1">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 flex items-center gap-2.5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
