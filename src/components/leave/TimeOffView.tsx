import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { LeaveApprovalPanel } from './LeaveApprovalPanel';
import { LeaveRequestModal } from './LeaveRequestModal';
import {
  Calendar,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plane,
} from 'lucide-react';

export const TimeOffView: React.FC = () => {
  const { leaveRequests, leaveQuotas } = useHRMS();
  const { currentUser, isAdmin } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const myRequests = leaveRequests.filter(r => r.employeeId === currentUser.employeeId);
  const quota = leaveQuotas[currentUser.employeeId] || {
    paidTotal: 20,
    paidUsed: 0,
    sickTotal: 10,
    sickUsed: 0,
    unpaidUsed: 0,
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-950/40 text-sky-400 border border-sky-800/40">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Time Off & Leave Management</h2>
            <p className="text-xs text-slate-400">
              {isAdmin
                ? 'Manage company-wide time off requests and allocations'
                : 'Check remaining leave quotas and submit new time off applications'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-[#714B67] hover:bg-[#875A7B] text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md shadow-[#714B67]/30 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Apply Time Off</span>
        </button>
      </div>

      {/* If Admin: Show Leave Approvals Queue at top */}
      {isAdmin && <LeaveApprovalPanel />}

      {/* Quotas & Personal Leave History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leave Quota Card */}
        <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white">Your Leave Balances</h3>
          
          <div className="space-y-3 text-xs">
            <div className="p-3 bg-[#141418] rounded-xl border border-[#282834]">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-semibold text-slate-300">Paid Annual Leave</span>
                <span className="font-bold text-emerald-400">{quota.paidTotal - quota.paidUsed} Days Left</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {quota.paidUsed} of {quota.paidTotal} days consumed this fiscal year
              </p>
              <div className="w-full bg-[#262634] h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{ width: `${(quota.paidUsed / quota.paidTotal) * 100}%` }}
                />
              </div>
            </div>

            <div className="p-3 bg-[#141418] rounded-xl border border-[#282834]">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-semibold text-slate-300">Sick / Medical Leave</span>
                <span className="font-bold text-sky-400">{quota.sickTotal - quota.sickUsed} Days Left</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {quota.sickUsed} of {quota.sickTotal} days consumed
              </p>
              <div className="w-full bg-[#262634] h-1.5 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-sky-500 h-full rounded-full"
                  style={{ width: `${(quota.sickUsed / quota.sickTotal) * 100}%` }}
                />
              </div>
            </div>

            <div className="p-3 bg-[#141418] rounded-xl border border-[#282834]">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-semibold text-slate-300">Unpaid / Extended Leave</span>
                <span className="font-bold text-amber-400">{quota.unpaidUsed} Days Taken</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Subject to management pre-approval
              </p>
            </div>
          </div>
        </div>

        {/* Personal Leave History Table */}
        <div className="lg:col-span-2 bg-[#1A1A20] border border-[#2B2B38] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-3">Your Time Off Applications</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#141418] border-b border-[#282834] text-slate-400 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Date Range</th>
                  <th className="py-2.5 px-3">Days</th>
                  <th className="py-2.5 px-3">Reason</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242430] text-slate-300">
                {myRequests.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-400">
                      No personal leave requests submitted yet.
                    </td>
                  </tr>
                ) : (
                  myRequests.map(req => (
                    <tr key={req.id} className="hover:bg-[#1E1E26]">
                      <td className="py-2.5 px-3 font-semibold text-white">{req.leaveType}</td>
                      <td className="py-2.5 px-3 text-slate-300">
                        {req.startDate} &rarr; {req.endDate}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-medium">{req.daysCount}</td>
                      <td className="py-2.5 px-3 text-slate-400 max-w-xs truncate">{req.remarks}</td>
                      <td className="py-2.5 px-3">
                        {req.status === 'approved' && (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approved
                          </span>
                        )}
                        {req.status === 'pending' && (
                          <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            Pending
                          </span>
                        )}
                        {req.status === 'rejected' && (
                          <span className="inline-flex items-center gap-1 text-rose-400 font-medium">
                            <XCircle className="w-3.5 h-3.5" />
                            Rejected
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Apply Leave Modal */}
      <LeaveRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
