import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HRMSProvider, useHRMS } from './context/HRMSContext';
import { Navbar } from './components/layout/Navbar';
import { EmployeeDashboard } from './components/dashboard/EmployeeDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { AttendanceView } from './components/attendance/AttendanceView';
import { TimeOffView } from './components/leave/TimeOffView';
import { EmployeeProfileView } from './components/profile/EmployeeProfileView';
import { ShieldCheck, UserCheck } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { activeTab, setActiveTab, selectedEmployee, setSelectedEmployee, employees } = useHRMS();
  const { isAdmin, currentUser, switchRole } = useAuth();

  // Selected profile to display
  const profileToDisplay =
    selectedEmployee ||
    employees.find(e => e.employeeId === currentUser.employeeId) ||
    employees[0];

  return (
    <div className="min-h-screen bg-[#121214] text-slate-100 flex flex-col selection:bg-[#714B67] selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 px-4 lg:px-6 py-6 max-w-7xl w-full mx-auto">
        {activeTab === 'employees' && (
          <>
            {isAdmin ? <AdminDashboard /> : <EmployeeDashboard />}
          </>
        )}

        {activeTab === 'attendance' && <AttendanceView />}

        {activeTab === 'timeoff' && <TimeOffView />}

        {activeTab === 'profile' && (
          <EmployeeProfileView
            employee={profileToDisplay}
            onBack={() => {
              setSelectedEmployee(null);
              setActiveTab('employees');
            }}
          />
        )}
      </main>

      {/* Floating Demo Persona Switcher for Hackathon Reviewers */}
      <aside aria-label="Demo role selector" className="fixed bottom-4 right-4 z-30 bg-[#1A1A22]/95 backdrop-blur-md border border-[#2E2E3C] rounded-full p-1.5 shadow-2xl flex items-center gap-1 text-xs">
        <span className="text-[10px] uppercase font-bold text-slate-400 px-2 hidden sm:inline">
          Demo Persona:
        </span>
        <button
          onClick={() => switchRole('admin')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-all ${
            isAdmin
              ? 'bg-[#714B67] text-white shadow-md shadow-[#714B67]/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#252532]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>HR Admin (Alex)</span>
        </button>
        <button
          onClick={() => switchRole('employee')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-all ${
            !isAdmin
              ? 'bg-[#714B67] text-white shadow-md shadow-[#714B67]/30'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#252532]'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Employee (Sarah)</span>
        </button>
      </aside>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <HRMSProvider>
        <MainAppContent />
      </HRMSProvider>
    </AuthProvider>
  );
};

export default App;
