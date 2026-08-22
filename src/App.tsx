import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HRMSProvider, useHRMS } from './context/HRMSContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { EmployeeDashboard } from './components/dashboard/EmployeeDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { EmployeeProfileView } from './components/profile/EmployeeProfileView';
import { AttendanceView } from './components/attendance/AttendanceView';
import { TimeOffView } from './components/leave/TimeOffView';
import { ShieldCheck, UserCheck, Sun, Moon } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab } = useHRMS();
  const { isAdmin, switchRole } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`${theme} min-h-screen bg-[#F5F6F9] dark:bg-[#0D0E12] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200`}>
      {/* Top Main Navigation Header */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 px-4 lg:px-6 py-6 max-w-7xl w-full mx-auto">
        {/* Router View Switching based on active tab & role */}
        {activeTab === 'employees' && (
          isAdmin ? <AdminDashboard /> : <EmployeeDashboard />
        )}

        {activeTab === 'profile' && (
          <EmployeeProfileView />
        )}

        {activeTab === 'attendance' && (
          <AttendanceView />
        )}

        {activeTab === 'timeoff' && (
          <TimeOffView />
        )}
      </main>

      {/* Hackathon Evaluation Persona & Theme Floating Switcher Bar */}
      <aside className="fixed bottom-4 right-4 z-40 bg-white/95 dark:bg-[#181922]/95 backdrop-blur-md border border-slate-200 dark:border-[#2C2E3C] rounded-2xl shadow-xl px-3 py-2 flex items-center gap-2.5 text-xs">
        <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider hidden sm:inline">
          Persona:
        </span>
        
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#111216] p-0.5 rounded-xl border border-slate-200 dark:border-[#22242E]">
          <button
            onClick={() => switchRole('admin')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              isAdmin
                ? 'bg-[#714B67] dark:bg-[#875A7B] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Switch to HR Admin View"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>HR Admin (Alex)</span>
          </button>

          <button
            onClick={() => switchRole('employee')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              !isAdmin
                ? 'bg-[#714B67] dark:bg-[#875A7B] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Switch to Employee View"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Employee (Sarah)</span>
          </button>
        </div>

        <div className="h-4 w-px bg-slate-200 dark:bg-[#2C2E3C]" />

        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-xl bg-slate-100 dark:bg-[#111216] hover:bg-slate-200 dark:hover:bg-[#20212B] border border-slate-200 dark:border-[#22242E] text-slate-600 dark:text-slate-300 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
        </button>
      </aside>
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HRMSProvider>
          <MainContent />
        </HRMSProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
