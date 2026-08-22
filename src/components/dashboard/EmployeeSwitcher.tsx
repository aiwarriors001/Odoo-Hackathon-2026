import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Employee } from '../../types/employee';
import { X, Check, Users, ArrowRight } from 'lucide-react';

interface EmployeeSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEmployee: (emp: Employee) => void;
}

export const EmployeeSwitcher: React.FC<EmployeeSwitcherProps> = ({
  isOpen,
  onClose,
  onSelectEmployee,
}) => {
  const { employees, selectedEmployee } = useHRMS();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#1C1C22] border border-[#2E2E38] rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-4 border-b border-[#282834]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#714B67]/20 text-[#D8B4D1] border border-[#714B67]/30">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Switch Employee View</h3>
              <p className="text-xs text-slate-400">Select an employee to inspect their records & dossier</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#282834] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto space-y-2 mt-4 pr-1">
          {employees.map(emp => {
            const isSelected = selectedEmployee?.id === emp.id;
            return (
              <div
                key={emp.id}
                onClick={() => {
                  onSelectEmployee(emp);
                  onClose();
                }}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#282834] border-[#875A7B] ring-1 ring-[#875A7B]'
                    : 'bg-[#141418] border-[#282834] hover:border-[#383848] hover:bg-[#1E1E26]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={emp.avatarUrl}
                    alt={emp.name}
                    className="w-10 h-10 rounded-lg object-cover border border-[#3A3A4C]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-white">{emp.name}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">({emp.employeeId})</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{emp.jobPosition} • {emp.department}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      emp.status === 'present'
                        ? 'bg-emerald-500'
                        : emp.status === 'leave'
                        ? 'bg-sky-400'
                        : 'bg-amber-400'
                    }`}
                  />
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
