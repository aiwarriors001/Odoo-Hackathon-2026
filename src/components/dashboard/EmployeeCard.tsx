import React from 'react';
import { Employee, WorkStatus } from '../../types/employee';
import { Plane, Mail, Building, ChevronRight } from 'lucide-react';

interface EmployeeCardProps {
  employee: Employee;
  onClick: (employee: Employee) => void;
  isSelected?: boolean;
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, onClick, isSelected }) => {
  const renderStatusBadge = (status: WorkStatus) => {
    switch (status) {
      case 'present':
        return (
          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700/50 text-emerald-700 dark:text-emerald-400 text-[11px] font-semibold"
            title="Present in Office"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.6)]" />
            <span className="hidden sm:inline">Present</span>
          </div>
        );
      case 'leave':
        return (
          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-700/50 text-sky-700 dark:text-sky-300 text-[11px] font-semibold"
            title="On Approved Leave"
          >
            <Plane className="w-3 h-3 text-sky-600 dark:text-sky-400" />
            <span className="hidden sm:inline">On Leave</span>
          </div>
        );
      case 'absent':
      default:
        return (
          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-700/50 text-amber-700 dark:text-amber-400 text-[11px] font-semibold"
            title="Absent / Unscheduled"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="hidden sm:inline">Absent</span>
          </div>
        );
    }
  };

  return (
    <div
      onClick={() => onClick(employee)}
      className={`group relative bg-white dark:bg-[#16171E] hover:bg-slate-50 dark:hover:bg-[#1D1E27] border transition-all duration-150 rounded-2xl p-4 cursor-pointer text-left shadow-xs hover:shadow-md ${
        isSelected
          ? 'border-[#714B67] dark:border-[#875A7B] ring-2 ring-[#714B67]/20 dark:ring-[#875A7B]/30'
          : 'border-slate-200 dark:border-[#272834] hover:border-slate-300 dark:hover:border-[#383A4A]'
      }`}
    >
      {/* Top Bar: Status indicator top-right corner */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={employee.avatarUrl}
              alt={employee.name}
              className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-[#333544] group-hover:scale-102 transition-transform"
            />
            {employee.status === 'present' && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-[#16171E]" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#714B67] dark:group-hover:text-[#D8B4D1] transition-colors leading-tight">
              {employee.name}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{employee.jobPosition}</p>
            <span className="text-[10px] text-slate-400 font-mono font-medium">{employee.employeeId}</span>
          </div>
        </div>

        {/* Status Indicator */}
        <div>{renderStatusBadge(employee.status)}</div>
      </div>

      {/* Info details */}
      <div className="space-y-1.5 pt-2.5 border-t border-slate-100 dark:border-[#222430] text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2 truncate">
          <Mail className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
          <span className="truncate">{employee.email}</span>
        </div>
        <div className="flex items-center justify-between text-[11px] pt-0.5">
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-medium">
            <Building className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
            <span>{employee.department}</span>
          </div>
          <span className="text-[#714B67] dark:text-[#D8B4D1] font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
            <span>View</span>
            <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
};
