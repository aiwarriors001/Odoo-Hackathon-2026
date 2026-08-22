import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HRMSProvider, useHRMS } from './context/HRMSContext';
import { Navbar } from './components/layout/Navbar';
import { EmployeeDashboard } from './components/dashboard/EmployeeDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { EmployeeProfileView } from './components/profile/EmployeeProfileView';
import { AttendanceView } from './components/attendance/AttendanceView';
import { TimeOffView } from './components/leave/TimeOffView';
import { ShieldCheck, UserCheck } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab } = useHRMS();
  const { isAdmin, switchRole } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F6F9] text-slate-900 flex flex-col font-sans transition-colors duration-200">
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

      {/* Hackathon Evaluation Persona Floating Switcher Bar */}
      <aside className="fixed bottom-4 right-4 z-40 bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xl px-3 py-2 flex items-center gap-2.5 text-xs">
        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider hidden sm:inline">
          Persona:
        </span>
        
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
          <button
            onClick={() => switchRole('admin')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
              isAdmin
                ? 'bg-[#714B67] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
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
                ? 'bg-[#714B67] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Switch to Employee View"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Employee (Sarah)</span>
          </button>
        </div>
      </aside>
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <HRMSProvider>
        <MainContent />
      </HRMSProvider>
    </AuthProvider>
  );
}

export default App;
