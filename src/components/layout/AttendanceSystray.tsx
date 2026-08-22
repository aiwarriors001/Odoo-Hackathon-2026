import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { useAuth } from '../../context/AuthContext';
import { formatElapsedSeconds } from '../../utils/dateUtils';
import { Clock, LogIn, LogOut, CheckCircle2, ChevronRight } from 'lucide-react';

export const AttendanceSystray: React.FC = () => {
  const { todayAttendance, checkIn, checkOut } = useHRMS();
  const { currentUser } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);

  const handlePunch = () => {
    if (todayAttendance.isCheckedIn) {
      setShowConfirm(true);
    } else {
      checkIn();
    }
  };

  const confirmCheckOut = () => {
    checkOut();
    setShowConfirm(false);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2 bg-[#1A1A22] border border-[#2E2E3C] hover:border-[#424254] transition-all rounded-full px-3 py-1.5 shadow-sm text-sm">
        {/* Status Indicator Dot */}
        <div className="relative flex items-center justify-center">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              todayAttendance.isCheckedIn
                ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse'
                : 'bg-amber-500'
            }`}
            title={todayAttendance.isCheckedIn ? 'Present / Active' : 'Not Checked In'}
          />
        </div>

        {todayAttendance.isCheckedIn ? (
          <div className="flex items-center gap-2.5">
            <div className="flex flex-col leading-none">
              <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
                Since {todayAttendance.checkInTime}
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 inline" />
                {formatElapsedSeconds(todayAttendance.elapsedSeconds)}
              </span>
            </div>

            <button
              onClick={handlePunch}
              className="flex items-center gap-1 bg-[#875A7B]/20 hover:bg-[#875A7B] text-[#D8B4D1] hover:text-white border border-[#875A7B]/40 hover:border-[#875A7B] text-xs font-medium px-2.5 py-1 rounded-full transition-all duration-150"
              title="Click to Check Out"
            >
              <span>Check Out</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">Off Duty</span>
            <button
              onClick={handlePunch}
              className="flex items-center gap-1.5 bg-[#714B67] hover:bg-[#875A7B] text-white text-xs font-medium px-3 py-1 rounded-full transition-all duration-150 shadow-sm"
              title="Mark Attendance"
            >
              <LogIn className="w-3 h-3" />
              <span>Check IN &rarr;</span>
            </button>
          </div>
        )}
      </div>

      {/* Checkout Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#1E1E24] border border-[#2E2E38] rounded-xl p-5 max-w-sm w-full shadow-2xl text-left animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                <LogOut className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Confirm Checkout</h3>
                <p className="text-xs text-slate-400">End your active work session for today?</p>
              </div>
            </div>

            <div className="bg-[#141418] border border-[#282834] rounded-lg p-3 my-3 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-400">
                <span>Check-in Time:</span>
                <span className="text-slate-200 font-medium">{todayAttendance.checkInTime}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Session Duration:</span>
                <span className="text-emerald-400 font-mono font-medium">
                  {formatElapsedSeconds(todayAttendance.elapsedSeconds)}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-[#282834] hover:bg-[#323242] rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmCheckOut}
                className="px-3.5 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <LogOut className="w-3.5 h-3.5" />
                Check Out Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
