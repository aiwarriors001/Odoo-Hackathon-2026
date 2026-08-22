import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { Check, X, Calendar, CheckCircle2, XCircle, MessageSquare } from 'lucide-react';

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
    <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-4 sm:p-5 shadow-xs">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-[#242632]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/30">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Leave Approvals Inbox</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Review, approve, or decline employee time off requests</p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#111216] p-1 rounded-xl border border-slate-200 dark:border-[#22242E] self-start sm:self-auto">
          {(['all', 'pending', 'approved', 'rejected'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg capitalize transition-all ${
                activeFilter === tab
                  ? 'bg-[#714B67] dark:bg-[#875A7B] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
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
          <div className="py-8 text-center text-xs text-slate-400 font-medium">
            No {activeFilter !== 'all' ? activeFilter : ''} leave requests found.
          </div>
        ) : (
          filteredRequests.map(req => (
            <div
              key={req.id}
              className="bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#242632] rounded-xl p-3.5 sm:p-4 hover:border-slate-300 dark:hover:border-[#383A4A] transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Employee info */}
                <div className="flex items-center gap-3">
                  <img
                    src={req.avatarUrl}
                    alt={req.employeeName}
                    className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-[#333544]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{req.employeeName}</h4>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono font-medium">({req.employeeId})</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          req.leaveType === 'Paid'
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40'
                            : req.leaveType === 'Sick'
                            ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-800/40'
                            : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40'
                        }`}
                      >
                        {req.leaveType} Leave
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{req.daysCount} Day(s)</span> ({req.startDate} to {req.endDate}) • Applied on {req.appliedDate}
                    </p>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex items-center gap-2 self-end md:self-auto">
                  {req.status === 'pending' ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCommentingLeaveId(commentingLeaveId === req.id ? null : req.id)}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#1E1F28] hover:bg-slate-100 dark:hover:bg-[#282934] border border-slate-200 dark:border-[#2D2F3E] text-xs flex items-center gap-1 font-semibold"
                        title="Add remarks before deciding"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="text-[11px] hidden sm:inline">Remarks</span>
                      </button>
                      <button
                        onClick={() => handleApprove(req.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors active:scale-95"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(req.id)}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs transition-colors active:scale-95"
                      >
                        <X className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      {req.status === 'approved' ? (
                        <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/40">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approved
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-800/40">
                          <XCircle className="w-3.5 h-3.5" />
                          Rejected
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Remarks detail */}
              <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-[#1E202A] text-xs text-slate-600 dark:text-slate-400 flex flex-col sm:flex-row sm:justify-between gap-1">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-300">Reason:</span> "{req.remarks}"
                </div>
                {req.adminComment && (
                  <div className="text-[#714B67] dark:text-[#D8B4D1] text-[11px] font-medium">
                    <span className="font-bold text-slate-700 dark:text-slate-400">Admin Note:</span> {req.adminComment}
                  </div>
                )}
              </div>

              {/* Comment Input Box when toggled */}
              {commentingLeaveId === req.id && (
                <div className="mt-3 p-3 bg-white dark:bg-[#181922] rounded-xl border border-slate-200 dark:border-[#323544] space-y-2 animate-in fade-in duration-100">
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    Decision Remarks (Optional)
                  </label>
                  <input
                    type="text"
                    value={adminComment}
                    onChange={e => setAdminComment(e.target.value)}
                    placeholder="Enter approval note or rejection reason..."
                    className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#714B67]"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={() => setCommentingLeaveId(null)}
                      className="px-2.5 py-1 text-[11px] text-slate-500 hover:text-slate-800 dark:hover:text-white font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleApprove(req.id)}
                      className="px-3 py-1 text-[11px] bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold"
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
