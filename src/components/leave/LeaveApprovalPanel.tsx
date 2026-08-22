import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { LeaveRequest } from '../../types/leave';
import { Check, X, Clock, Calendar, CheckCircle2, XCircle, MessageSquare } from 'lucide-react';

export const LeaveApprovalPanel: React.FC = () => {
  const { leaveRequests, approveLeave, rejectLeave } = useHRMS();
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [commentingLeaveId, setCommentingLeaveId] = useState<string | null>(null);
  const [adminComment, setAdminComment] = useState('');

  const filteredRequests = leaveRequests.filter(req => {
    if (activeFilter === 'all') return true;
    return req.status === activeFilter;
  });

  const handleApprove = (id: string) => {
    approveLeave(id, adminComment || 'Approved by HR Administrator');
    setCommentingLeaveId(null);
    setAdminComment('');
  };

  const handleReject = (id: string) => {
    rejectLeave(id, adminComment || 'Rejected by HR Administrator');
    setCommentingLeaveId(null);
    setAdminComment('');
  };

  return (
    <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-4 sm:p-5">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#282834]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-purple-900/30 text-purple-300 border border-purple-800/30">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Leave Approvals Inbox</h3>
            <p className="text-[11px] text-slate-400">Review, approve, or decline employee time off requests</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-[#141418] p-1 rounded-lg border border-[#282834] self-start sm:self-auto">
          {(['all', 'pending', 'approved', 'rejected'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded capitalize transition-all ${
                activeFilter === tab
                  ? 'bg-[#714B67] text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Requests Table / Cards */}
      <div className="space-y-3">
        {filteredRequests.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">
            No {activeFilter !== 'all' ? activeFilter : ''} leave requests found.
          </div>
        ) : (
          filteredRequests.map(req => (
            <div
              key={req.id}
              className="bg-[#141418] border border-[#282834] rounded-xl p-3.5 sm:p-4 hover:border-[#383848] transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Employee info */}
                <div className="flex items-center gap-3">
                  <img
                    src={req.avatarUrl}
                    alt={req.employeeName}
                    className="w-10 h-10 rounded-lg object-cover border border-[#3A3A4C]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-white">{req.employeeName}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">({req.employeeId})</span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          req.leaveType === 'Paid'
                            ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40'
                            : req.leaveType === 'Sick'
                            ? 'bg-sky-950/60 text-sky-400 border-sky-800/40'
                            : 'bg-amber-950/60 text-amber-400 border-amber-800/40'
                        }`}
                      >
                        {req.leaveType} Leave
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      <span className="font-medium text-slate-300">{req.daysCount} Day(s)</span> ({req.startDate} to {req.endDate}) • Applied on {req.appliedDate}
                    </p>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex items-center gap-2 self-end md:self-auto">
                  {req.status === 'pending' ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCommentingLeaveId(commentingLeaveId === req.id ? null : req.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-[#22222A] hover:bg-[#2C2C38] border border-[#303040] text-xs flex items-center gap-1"
                        title="Add remarks before deciding"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="text-[11px] hidden sm:inline">Remarks</span>
                      </button>
                      <button
                        onClick={() => handleApprove(req.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(req.id)}
                        className="px-3 py-1.5 bg-rose-600/80 hover:bg-rose-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      {req.status === 'approved' ? (
                        <span className="flex items-center gap-1 text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded-lg border border-emerald-800/40">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approved
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-400 bg-rose-950/50 px-2.5 py-1 rounded-lg border border-rose-800/40">
                          <XCircle className="w-3.5 h-3.5" />
                          Rejected
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Remarks detail */}
              <div className="mt-2.5 pt-2 border-t border-[#22222C] text-xs text-slate-400 flex flex-col sm:flex-row sm:justify-between gap-1">
                <div>
                  <span className="text-slate-400 font-semibold">Reason:</span> "{req.remarks}"
                </div>
                {req.adminComment && (
                  <div className="text-[#D8B4D1] text-[11px]">
                    <span className="font-semibold text-slate-400">Admin Note:</span> {req.adminComment}
                  </div>
                )}
              </div>

              {/* Comment Input Box when toggled */}
              {commentingLeaveId === req.id && (
                <div className="mt-3 p-3 bg-[#1C1C24] rounded-lg border border-[#3A3A4C] space-y-2 animate-in fade-in duration-100">
                  <label className="block text-[11px] font-semibold text-slate-300">
                    Decision Remarks (Optional)
                  </label>
                  <input
                    type="text"
                    value={adminComment}
                    onChange={e => setAdminComment(e.target.value)}
                    placeholder="Enter approval note or rejection reason..."
                    className="w-full bg-[#121216] border border-[#2E2E38] rounded-md px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#714B67]"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={() => setCommentingLeaveId(null)}
                      className="px-2.5 py-1 text-[11px] text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleApprove(req.id)}
                      className="px-3 py-1 text-[11px] bg-emerald-600 hover:bg-emerald-500 text-white rounded font-medium"
                    >
                      Approve with Note
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
