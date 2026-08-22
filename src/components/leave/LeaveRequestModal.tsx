import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { X, Calendar, FileText, CheckCircle2 } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#1C1C22] border border-[#2E2E38] rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#282834]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#714B67]/20 text-[#D8B4D1] border border-[#714B67]/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Apply for Time Off</h3>
              <p className="text-xs text-slate-400">Submit a leave request for HR approval</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#282834] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white">Leave Application Submitted!</h4>
            <p className="text-xs text-slate-400">Your HR manager will review the request shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            {/* Quota Summary Pills */}
            <div className="grid grid-cols-2 gap-2 bg-[#141418] p-2.5 rounded-xl border border-[#282834] text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Paid Leave Balance:</span>
                <span className="font-bold text-emerald-400">
                  {quota.paidTotal - quota.paidUsed} / {quota.paidTotal} days
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Sick Leave Balance:</span>
                <span className="font-bold text-sky-400">
                  {quota.sickTotal - quota.sickUsed} / {quota.sickTotal} days
                </span>
              </div>
            </div>

            {/* Leave Type Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Leave Type</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Paid', 'Sick', 'Unpaid'] as const).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setLeaveType(type)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      leaveType === type
                        ? 'bg-[#714B67] text-white border-[#875A7B] shadow-sm'
                        : 'bg-[#22222C] text-slate-400 border-[#2E2E38] hover:text-slate-200'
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
                <label className="block text-xs font-semibold text-slate-300 mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full bg-[#141418] border border-[#2E2E38] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#714B67]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="w-full bg-[#141418] border border-[#2E2E38] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#714B67]"
                  required
                />
              </div>
            </div>

            {/* Days calculation badge */}
            <div className="flex justify-between items-center text-xs text-slate-400 px-1">
              <span>Estimated Duration:</span>
              <span className="font-semibold text-white bg-[#282834] px-2 py-0.5 rounded">
                {calculateDays()} Day(s)
              </span>
            </div>

            {/* Remarks */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Reason / Remarks</label>
              <textarea
                rows={3}
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                placeholder="Specify the reason for your time off..."
                className="w-full bg-[#141418] border border-[#2E2E38] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#714B67]"
                required
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-[#282834] hover:bg-[#323242] rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-[#714B67] hover:bg-[#875A7B] rounded-lg transition-colors shadow-md shadow-[#714B67]/30"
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
