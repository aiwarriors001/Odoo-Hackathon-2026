import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Employee, WorkStatus } from '../../types/employee';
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
  Filter,
  ArrowRightLeft,
  X,
  Building,
  Mail,
  Phone,
  Briefcase,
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
    // Search query matching
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      !query ||
      emp.name.toLowerCase().includes(query) ||
      emp.employeeId.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query) ||
      emp.jobPosition.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query);

    // Department filter
    const matchesDept =
      departmentFilter === 'All' || emp.department === departmentFilter;

    // Status filter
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

      {/* Main Employee Directory Bar (Wireframe Exact: [NEW] button on left, Search bar on right) */}
      <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Left: [NEW] Button (Pink/Purple accent from Excalidraw) & Switcher */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsNewEmployeeModalOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-[#D946EF] to-[#A855F7] hover:from-[#C026D3] hover:to-[#9333EA] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md shadow-[#D946EF]/20 flex items-center gap-1.5 transition-transform active:scale-95"
            >
              <Plus className="w-4 h-4 font-extrabold" />
              <span>NEW</span>
            </button>

            <button
              onClick={() => setIsSwitcherOpen(true)}
              className="px-3.5 py-2 bg-[#242430] hover:bg-[#2E2E3E] border border-[#3A3A4C] text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-[#D8B4D1]" />
              <span>Switch Employee</span>
            </button>

            {selectedEmployee && (
              <span className="text-xs text-slate-400 hidden sm:inline">
                Viewing: <span className="text-[#D8B4D1] font-semibold">{selectedEmployee.name}</span>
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
              className="w-full bg-[#121216] border border-[#2E2E38] focus:border-[#714B67] text-xs text-white placeholder-slate-500 rounded-xl pl-10 pr-9 py-2.5 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills (Department & Status) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#262632] text-xs">
          {/* Department Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 text-[11px] font-semibold mr-1">Dept:</span>
            {['All', 'Engineering', 'Design', 'Human Resources', 'Sales'].map(dept => (
              <button
                key={dept}
                onClick={() => setDepartmentFilter(dept)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  departmentFilter === dept
                    ? 'bg-[#714B67] text-white shadow-sm'
                    : 'bg-[#141418] text-slate-400 hover:text-slate-200 border border-[#262632]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 text-[11px] font-semibold mr-1">Status:</span>
            {[
              { key: 'All', label: 'All' },
              { key: 'present', label: '🟢 Present' },
              { key: 'leave', label: '✈️ Leave' },
              { key: 'absent', label: '🟡 Absent' },
            ].map(s => (
              <button
                key={s.key}
                onClick={() => setStatusFilter(s.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  statusFilter === s.key
                    ? 'bg-[#353545] text-white border border-[#4E4E64]'
                    : 'bg-[#141418] text-slate-400 hover:text-slate-200 border border-[#262632]'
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
              <Users className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="font-semibold text-slate-300">No employees match the active filters.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setDepartmentFilter('All');
                  setStatusFilter('All');
                }}
                className="text-[#D8B4D1] hover:underline text-xs"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#1C1C22] border border-[#2E2E38] rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#282834]">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#D946EF]/20 text-[#D946EF] border border-[#D946EF]/30">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Add New Employee</h3>
                  <p className="text-xs text-slate-400">Onboard a team member to Dayflow</p>
                </div>
              </div>
              <button
                onClick={() => setIsNewEmployeeModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#282834]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEmployee} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Lin"
                  value={newEmpName}
                  onChange={e => setNewEmpName(e.target.value)}
                  className="w-full bg-[#121216] border border-[#2E2E38] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#714B67]"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Job Position</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Full Stack Engineer"
                  value={newEmpTitle}
                  onChange={e => setNewEmpTitle(e.target.value)}
                  className="w-full bg-[#121216] border border-[#2E2E38] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#714B67]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Department</label>
                  <select
                    value={newEmpDept}
                    onChange={e => setNewEmpDept(e.target.value as any)}
                    className="w-full bg-[#121216] border border-[#2E2E38] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#714B67]"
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
                  <label className="block text-slate-300 font-semibold mb-1">Monthly Wage (INR)</label>
                  <input
                    type="number"
                    value={newEmpWage}
                    onChange={e => setNewEmpWage(Number(e.target.value))}
                    className="w-full bg-[#121216] border border-[#2E2E38] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#714B67]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Work Email</label>
                <input
                  type="email"
                  placeholder="e.g. maya.l@dayflow.io"
                  value={newEmpEmail}
                  onChange={e => setNewEmpEmail(e.target.value)}
                  className="w-full bg-[#121216] border border-[#2E2E38] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#714B67]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewEmployeeModalOpen(false)}
                  className="px-3.5 py-2 text-slate-300 hover:text-white bg-[#282834] rounded-lg font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#714B67] hover:bg-[#875A7B] text-white rounded-lg font-bold shadow-md shadow-[#714B67]/30"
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
