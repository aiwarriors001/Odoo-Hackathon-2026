import React, { useState } from 'react';
import { Employee } from '../../types/employee';
import { useAuth } from '../../context/AuthContext';
import { calculateSalaryStructure, formatCurrency } from '../../utils/salaryCalculator';
import { DollarSign, ShieldAlert, Check, RefreshCw } from 'lucide-react';

interface SalaryBreakdownTabProps {
  employee: Employee;
  onUpdateWage?: (newMonthlyWage: number) => void;
}

export const SalaryBreakdownTab: React.FC<SalaryBreakdownTabProps> = ({
  employee,
  onUpdateWage,
}) => {
  const { isAdmin, currentUser } = useAuth();
  const [editableWage, setEditableWage] = useState<number>(employee.salary.monthlyWage);
  const [isSaved, setIsSaved] = useState(false);

  const canViewSalary = isAdmin || currentUser.employeeId === employee.employeeId;

  if (!canViewSalary) {
    return (
      <div className="bg-amber-50 dark:bg-[#15161C] border border-amber-200 dark:border-amber-800/30 rounded-2xl p-8 text-center space-y-3 my-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-500/20">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h4 className="text-base font-bold text-slate-900 dark:text-white">Confidential Information</h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed font-medium">
          Salary structures are protected by Dayflow Role-Based Access Control (RBAC). Only the employee or an authorized HR Administrator can view this data.
        </p>
      </div>
    );
  }

  const currentSalary = isAdmin
    ? calculateSalaryStructure(editableWage)
    : employee.salary;

  const handleSaveWage = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateWage) {
      onUpdateWage(editableWage);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      {/* Top Banner / Wage Overview */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Monthly Wage */}
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Monthly Wage
            </span>
            {isAdmin ? (
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="number"
                  value={editableWage}
                  onChange={e => setEditableWage(Number(e.target.value))}
                  className="bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#383A4A] rounded-xl px-3 py-1.5 text-lg font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67] w-36 font-mono"
                />
                <span className="text-xs text-slate-500 font-medium">/ Month</span>
              </div>
            ) : (
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 font-mono tracking-tight">
                {formatCurrency(currentSalary.monthlyWage)}
                <span className="text-xs font-normal text-slate-500 ml-1">/ Month</span>
              </h3>
            )}
          </div>

          {/* Yearly Wage */}
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Yearly Wage (CTC)
            </span>
            <h3 className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-1 font-mono tracking-tight">
              {formatCurrency(currentSalary.yearlyWage)}
              <span className="text-xs font-normal text-slate-500 ml-1">/ Yearly</span>
            </h3>
          </div>

          {/* Working Days */}
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
              Work Schedule
            </span>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 font-mono">
              {currentSalary.workingDaysPerWeek} Days / Week
            </p>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Break: {currentSalary.breakTimeHours} hr/day</span>
          </div>

          {/* Admin Save Action */}
          {isAdmin && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveWage}
                className="px-4 py-2 bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors shadow-xs active:scale-95"
              >
                {isSaved ? <Check className="w-4 h-4 text-emerald-300" /> : <RefreshCw className="w-3.5 h-3.5" />}
                {isSaved ? 'Updated!' : 'Recalculate & Save'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Salary Components Breakdown (Wireframe Table Structure) */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-[#121318] border-b border-slate-200 dark:border-[#242632] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-[#714B67] dark:text-[#D8B4D1]" />
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Salary Components Breakdown</h4>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-semibold">Formula-Calculated</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-[#20222C] text-xs">
          {/* Basic Salary */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Basic Salary</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                50% of company cost computation
              </p>
            </div>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
              {formatCurrency(currentSalary.basicSalary)}
            </span>
          </div>

          {/* House Rent Allowance (HRA) */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">House Rent Allowance (HRA)</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                HRA provided to employees: 50% of basic salary
              </p>
            </div>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
              {formatCurrency(currentSalary.hra)}
            </span>
          </div>

          {/* Standard Allowance */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Standard Allowance</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Predetermined fixed allowance component
              </p>
            </div>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
              {formatCurrency(currentSalary.standardAllowance)}
            </span>
          </div>

          {/* Performance Bonus */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Performance Bonus</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Variable amount evaluated as % of basic salary
              </p>
            </div>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
              {formatCurrency(currentSalary.performanceBonus)}
            </span>
          </div>

          {/* Leave Travel Allowance */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Leave Travel Allowance (LTA)</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                LTA paid by company to cover annual travel
              </p>
            </div>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
              {formatCurrency(currentSalary.lta)}
            </span>
          </div>

          {/* Fixed Allowance */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Fixed Allowance</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Balancing fixed allowance portion
              </p>
            </div>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-200">
              {formatCurrency(currentSalary.fixedAllowance)}
            </span>
          </div>

          {/* Deductions Header */}
          <div className="px-5 py-2.5 bg-slate-50 dark:bg-[#121318] text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Mandatory Deductions & Tax
          </div>

          {/* PF Contribution */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Provident Fund (PF) Contribution</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                12% statutory deduction from Basic Salary
              </p>
            </div>
            <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
              - {formatCurrency(currentSalary.pfContribution)}
            </span>
          </div>

          {/* Professional Tax */}
          <div className="px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#191A22] transition-colors">
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Professional Tax</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                State statutory labor tax
              </p>
            </div>
            <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
              - {formatCurrency(currentSalary.professionalTax)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
