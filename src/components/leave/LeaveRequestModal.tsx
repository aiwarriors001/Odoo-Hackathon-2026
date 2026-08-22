import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { X, Calendar, CheckCircle2 } from 'lucide-react';

interface LeaveRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeaveRequestModal: React.FC<LeaveRequestModalProps> = ({ isOpen, onClose }) => {
  const { applyLeave, leaveQuotas } = useHRMS();
  const { currentUser } = useAuth();

  const [leaveType, setLeaveType] = useState<'Paid' | 'Sick' | 'Unpaid'>('Paid');
  const [startDate, setStartDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [remarks, setRemarks] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const quota = leaveQuotas[currentUser.employeeId] || {
    paidTotal: 20,
    paidUsed: 0,
    sickTotal: 10,
    sickUsed: 0,
    unpaidUsed: 0,
  };

  const calculateDays = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const daysCount = calculateDays();
    applyLeave({
      leaveType,
      startDate,
      endDate,
      daysCount,
      remarks: remarks || 'Time off application',
    });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-[#181920] border border-slate-200 dark:border-[#2C2E3C] rounded-2xl max-w-md w-full p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#242632]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#714B67]/10 dark:bg-[#875A7B]/20 text-[#714B67] dark:text-[#D8B4D1] border border-[#714B67]/20 dark:border-[#875A7B]/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Apply for Time Off</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Submit a leave request for HR approval</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Leave Application Submitted!</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Your HR manager will review the request shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-xs">
            {/* Quota Summary Pills */}
            <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-[#111216] p-2.5 rounded-xl border border-slate-200 dark:border-[#242632]">
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] font-bold">Paid Leave Balance:</span>
                <span className="font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                  {quota.paidTotal - quota.paidUsed} / {quota.paidTotal} days
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[10px] font-bold">Sick Leave Balance:</span>
                <span className="font-extrabold text-sky-700 dark:text-sky-400 font-mono">
                  {quota.sickTotal - quota.sickUsed} / {quota.sickTotal} days
                </span>
              </div>
            </div>

            {/* Leave Type Selector */}
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Leave Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Paid', 'Sick', 'Unpaid'] as const).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setLeaveType(type)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      leaveType === type
                        ? 'bg-[#714B67] dark:bg-[#875A7B] text-white border-transparent shadow-xs'
                        : 'bg-slate-50 dark:bg-[#1A1B22] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-[#2A2B36] hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {type} Leave
                  </button>
                ))}
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                  required
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-[#714B67]"
                  required
                />
              </div>
            </div>

            {/* Days calculation badge */}
            <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 px-1 font-medium">
              <span>Estimated Duration:</span>
              <span className="font-extrabold text-slate-900 dark:text-white bg-slate-100 dark:bg-[#252632] px-2 py-0.5 rounded-lg font-mono">
                {calculateDays()} Day(s)
              </span>
            </div>

            {/* Remarks */}
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Reason / Remarks</label>
              <textarea
                rows={3}
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                placeholder="Specify the reason for your time off..."
                className="w-full bg-slate-50 dark:bg-[#111216] border border-slate-200 dark:border-[#272834] rounded-xl px-3 py-2 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#714B67]"
                required
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-[#252632] rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 font-bold text-white bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] rounded-xl transition-colors shadow-xs active:scale-95"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
