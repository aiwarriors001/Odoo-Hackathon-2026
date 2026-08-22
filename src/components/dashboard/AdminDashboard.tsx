import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Employee } from '../../types/employee';
import { EmployeeCard } from './EmployeeCard';
import { QuickStatCard } from './QuickStatCard';
import { EmployeeSwitcher } from './EmployeeSwitcher';
import { LeaveApprovalPanel } from '../leave/LeaveApprovalPanel';
import { RecentActivityFeed } from './RecentActivityFeed';
import {
  Users,
  UserCheck,
  Plane,
  UserX,
  Search,
  Plus,
  ArrowRightLeft,
  X,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    employees,
    searchQuery,
    setSearchQuery,
    departmentFilter,
    setDepartmentFilter,
    statusFilter,
    setStatusFilter,
    selectedEmployee,
    setSelectedEmployee,
    setActiveTab,
    addNewEmployee,
  } = useHRMS();

  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isNewEmployeeModalOpen, setIsNewEmployeeModalOpen] = useState(false);

  // New Employee Form State
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpTitle, setNewEmpTitle] = useState('');
  const [newEmpEmail, setNewEmpEmail] = useState('');
  const [newEmpDept, setNewEmpDept] = useState<'Engineering' | 'Design' | 'Human Resources' | 'Sales' | 'Marketing' | 'Product'>('Engineering');
  const [newEmpWage, setNewEmpWage] = useState<number>(65000);

  // Status Counts
  const totalEmployees = employees.length;
  const presentCount = employees.filter(e => e.status === 'present').length;
  const leaveCount = employees.filter(e => e.status === 'leave').length;
  const absentCount = employees.filter(e => e.status === 'absent').length;

  // Filter Employees
  const filteredEmployees = employees.filter(emp => {
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      !query ||
      emp.name.toLowerCase().includes(query) ||
      emp.employeeId.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query) ||
      emp.jobPosition.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query);

    const matchesDept =
      departmentFilter === 'All' || emp.department === departmentFilter;

    const matchesStatus =
      statusFilter === 'All' || emp.status === statusFilter;

    return matchesQuery && matchesDept && matchesStatus;
  });

  const handleCardClick = (emp: Employee) => {
    setSelectedEmployee(emp);
    setActiveTab('profile');
  };

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName.trim()) return;

    addNewEmployee({
      name: newEmpName,
      jobPosition: newEmpTitle || 'Software Engineer',
      email: newEmpEmail || `${newEmpName.toLowerCase().replace(/\s+/g, '.')}@dayflow.io`,
      department: newEmpDept,
      salary: { monthlyWage: newEmpWage } as any,
    });

    setIsNewEmployeeModalOpen(false);
    setNewEmpName('');
    setNewEmpTitle('');
    setNewEmpEmail('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* High-Level Operational Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStatCard
          label="Total Workforce"
          value={totalEmployees}
          subtext="Active full-time staff"
          icon={Users}
          accentColor="purple"
        />
        <QuickStatCard
          label="Present Today"
          value={presentCount}
          subtext={`${Math.round((presentCount / totalEmployees) * 100)}% attendance rate`}
          icon={UserCheck}
          accentColor="emerald"
          onClick={() => setStatusFilter(statusFilter === 'present' ? 'All' : 'present')}
        />
        <QuickStatCard
          label="On Approved Leave"
          value={leaveCount}
          subtext="Scheduled time-off"
          icon={Plane}
          accentColor="sky"
          onClick={() => setStatusFilter(statusFilter === 'leave' ? 'All' : 'leave')}
        />
        <QuickStatCard
          label="Absent / Unscheduled"
          value={absentCount}
          subtext="Requires HR follow-up"
          icon={UserX}
          accentColor="amber"
          onClick={() => setStatusFilter(statusFilter === 'absent' ? 'All' : 'absent')}
        />
      </div>

      {/* Main Employee Directory Bar (Wireframe: [NEW] button on left, Search bar on right) */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Left: [NEW] Button (Odoo Plum accent) & Switcher */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsNewEmployeeModalOpen(true)}
              className="px-4 py-2 bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs flex items-center gap-1.5 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 font-extrabold" />
              <span>NEW</span>
            </button>

            <button
              onClick={() => setIsSwitcherOpen(true)}
              className="px-3.5 py-2 bg-slate-100 dark:bg-[#20212B] hover:bg-slate-200 dark:hover:bg-[#2B2D3A] border border-slate-200 dark:border-[#323444] text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-[#714B67] dark:text-[#D8B4D1]" />
              <span>Switch Employee</span>
            </button>

            {selectedEmployee && (
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline font-medium">
                Viewing: <span className="text-[#714B67] dark:text-[#D8B4D1] font-bold">{selectedEmployee.name}</span>
              </span>
            )}
          </div>

          {/* Right: Search Input Bar (Excalidraw wireframe style) */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search employee by name, ID, title, or department..."
              className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] focus:border-[#714B67] dark:focus:border-[#875A7B] text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl pl-10 pr-9 py-2.5 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills (Department & Status) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-[#222430] text-xs">
          {/* Department Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 dark:text-slate-500 text-[11px] font-bold mr-1">Dept:</span>
            {['All', 'Engineering', 'Design', 'Human Resources', 'Sales'].map(dept => (
              <button
                key={dept}
                onClick={() => setDepartmentFilter(dept)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  departmentFilter === dept
                    ? 'bg-[#714B67] dark:bg-[#875A7B] text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-[#121318] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-[#222430]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 dark:text-slate-500 text-[11px] font-bold mr-1">Status:</span>
            {[
              { key: 'All', label: 'All' },
              { key: 'present', label: '🟢 Present' },
              { key: 'leave', label: '✈️ Leave' },
              { key: 'absent', label: '🟡 Absent' },
            ].map(s => (
              <button
                key={s.key}
                onClick={() => setStatusFilter(s.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  statusFilter === s.key
                    ? 'bg-slate-200 dark:bg-[#2B2D3A] text-slate-900 dark:text-white border border-slate-300 dark:border-[#3E4152]'
                    : 'bg-slate-100 dark:bg-[#121318] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-[#222430]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Employee Cards Grid (3-Column Dense Grid Matching Excalidraw Wireframe) */}
        <div className="pt-2">
          {filteredEmployees.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400 space-y-2">
              <Users className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="font-bold text-slate-700 dark:text-slate-300">No employees match the active filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setDepartmentFilter('All');
                  setStatusFilter('All');
                }}
                className="text-[#714B67] dark:text-[#D8B4D1] hover:underline text-xs font-semibold"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEmployees.map(emp => (
                <EmployeeCard
                  key={emp.id}
                  employee={emp}
                  onClick={handleCardClick}
                  isSelected={selectedEmployee?.id === emp.id}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lower Row: Leave Approvals Queue & Live Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LeaveApprovalPanel />
        </div>
        <div>
          <RecentActivityFeed />
        </div>
      </div>

      {/* Employee Switcher Modal */}
      <EmployeeSwitcher
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
        onSelectEmployee={emp => {
          setSelectedEmployee(emp);
          setActiveTab('profile');
        }}
      />

      {/* New Employee Modal */}
      {isNewEmployeeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#181920] border border-slate-200 dark:border-[#2C2E3C] rounded-2xl max-w-md w-full p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#242632]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#714B67]/10 dark:bg-[#875A7B]/20 text-[#714B67] dark:text-[#D8B4D1] border border-[#714B67]/20 dark:border-[#875A7B]/30">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Add New Employee</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Onboard a team member to Dayflow</p>
                </div>
              </div>
              <button
                onClick={() => setIsNewEmployeeModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEmployee} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Lin"
                  value={newEmpName}
                  onChange={e => setNewEmpName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Job Position</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Full Stack Engineer"
                  value={newEmpTitle}
                  onChange={e => setNewEmpTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Department</label>
                  <select
                    value={newEmpDept}
                    onChange={e => setNewEmpDept(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Product">Product</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Monthly Wage (INR)</label>
                  <input
                    type="number"
                    value={newEmpWage}
                    onChange={e => setNewEmpWage(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Work Email</label>
                <input
                  type="email"
                  placeholder="e.g. maya.l@dayflow.io"
                  value={newEmpEmail}
                  onChange={e => setNewEmpEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewEmployeeModalOpen(false)}
                  className="px-3.5 py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-[#252632] rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] text-white rounded-xl font-bold shadow-xs active:scale-95"
                >
                  Create Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
