import React from 'react';
import { Employee, WorkStatus } from '../../types/employee';
import { Plane, Mail, Phone, Building, ChevronRight } from 'lucide-react';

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
            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-700/50 text-emerald-400 text-[11px] font-medium"
            title="Present in Office"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
            <span className="hidden sm:inline">Present</span>
          </div>
        );
      case 'leave':
        return (
          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-950/60 border border-sky-700/50 text-sky-300 text-[11px] font-medium"
            title="On Approved Leave"
          >
            <Plane className="w-3 h-3 text-sky-400" />
            <span className="hidden sm:inline">On Leave</span>
          </div>
        );
      case 'absent':
      default:
        return (
          <div
            className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-700/50 text-amber-400 text-[11px] font-medium"
            title="Absent / Unscheduled"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="hidden sm:inline">Absent</span>
          </div>
        );
    }
  };

  return (
    <div
      onClick={() => onClick(employee)}
      className={`group relative bg-[#1A1A20] hover:bg-[#22222B] border transition-all duration-150 rounded-xl p-4 cursor-pointer text-left shadow-sm ${
        isSelected
          ? 'border-[#875A7B] ring-1 ring-[#875A7B] bg-[#22222B]'
          : 'border-[#2B2B38] hover:border-[#3E3E50]'
      }`}
    >
      {/* Top Bar: Status indicator top-right corner */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={employee.avatarUrl}
              alt={employee.name}
              className="w-12 h-12 rounded-lg object-cover border border-[#383848] group-hover:scale-105 transition-transform"
            />
            {employee.status === 'present' && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#1A1A20]" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white group-hover:text-[#D8B4D1] transition-colors leading-tight">
              {employee.name}
            </h4>
            <p className="text-xs text-slate-400 font-medium mt-0.5">{employee.jobPosition}</p>
            <span className="text-[10px] text-slate-400 font-mono">{employee.employeeId}</span>
          </div>
        </div>

        {/* Status Indicator */}
        <div>{renderStatusBadge(employee.status)}</div>
      </div>

      {/* Info details */}
      <div className="space-y-1.5 pt-2 border-t border-[#262632] text-xs text-slate-400">
        <div className="flex items-center gap-2 truncate">
          <Mail className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
          <span className="truncate">{employee.email}</span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Building className="w-3.5 h-3.5 text-slate-500" />
            <span>{employee.department}</span>
          </div>
          <span className="text-[#875A7B] font-medium flex items-center group-hover:translate-x-0.5 transition-transform">
            View &rarr;
          </span>
        </div>
      </div>
    </div>
  );
};
