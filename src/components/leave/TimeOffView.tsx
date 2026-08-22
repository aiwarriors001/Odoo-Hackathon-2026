import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { LeaveRequestModal } from './LeaveRequestModal';
import { LeaveApprovalPanel } from './LeaveApprovalPanel';
import { Calendar, Plus, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export const TimeOffView: React.FC = () => {
  const { leaveRequests, leaveQuotas } = useHRMS();
  const { isAdmin, currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const quota = leaveQuotas[currentUser.employeeId] || {
    paidTotal: 20,
    paidUsed: 0,
    sickTotal: 10,
    sickUsed: 0,
    unpaidUsed: 0,
  };

  const myLeaves = leaveRequests.filter(r => r.employeeId === currentUser.employeeId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-400 border border-sky-200 dark:border-sky-800/40">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Time Off & Leave Management</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Track leave entitlements, submit requests, and review approval workflows</p>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Apply Time Off</span>
        </button>
      </div>

      {/* Quotas Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-4.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Paid Time Off (PTO)
          </span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono tracking-tight">
              {quota.paidTotal - quota.paidUsed} Days
            </span>
            <span className="text-xs text-slate-500 font-medium">Quota: {quota.paidTotal} / Year</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-[#262834] h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full"
              style={{ width: `${((quota.paidTotal - quota.paidUsed) / quota.paidTotal) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-4.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Sick Leave
          </span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold text-sky-700 dark:text-sky-400 font-mono tracking-tight">
              {quota.sickTotal - quota.sickUsed} Days
            </span>
            <span className="text-xs text-slate-500 font-medium">Quota: {quota.sickTotal} / Year</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-[#262834] h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full"
              style={{ width: `${((quota.sickTotal - quota.sickUsed) / quota.sickTotal) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-4.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            Unpaid Leave Taken
          </span>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold text-amber-700 dark:text-amber-400 font-mono tracking-tight">
              {quota.unpaidUsed} Days
            </span>
            <span className="text-xs text-slate-500 font-medium">Recorded this cycle</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-[#262834] h-2 rounded-full mt-3 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '10%' }} />
          </div>
        </div>
      </div>

      {/* Admin Approvals Inbox (Visible for HR Admins) */}
      {isAdmin && (
        <div>
          <LeaveApprovalPanel />
        </div>
      )}

      {/* Personal Leave History */}
      <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Your Leave Request History</h3>

        <div className="space-y-3">
          {myLeaves.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 font-medium">
              You have not submitted any leave requests yet.
            </div>
          ) : (
            myLeaves.map(leave => (
              <div
                key={leave.id}
                className="bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#242632] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        leave.leaveType === 'Paid'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40'
                          : leave.leaveType === 'Sick'
                          ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-800/40'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40'
                      }`}
                    >
                      {leave.leaveType} Leave
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{leave.daysCount} Day(s)</span>
                    <span className="text-slate-400 font-mono">({leave.startDate} to {leave.endDate})</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mt-1 font-medium">"{leave.remarks}"</p>
                  {leave.adminComment && (
                    <p className="text-[#714B67] dark:text-[#D8B4D1] text-[11px] mt-0.5 font-medium">
                      <strong className="text-slate-600 dark:text-slate-400">Admin Note:</strong> {leave.adminComment}
                    </p>
                  )}
                </div>

                <div className="self-end sm:self-auto">
                  {leave.status === 'approved' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/40 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approved
                    </span>
                  ) : leave.status === 'rejected' ? (
                    <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-800/40 font-bold">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Rejected
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800/40 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      Pending Approval
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <LeaveRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
