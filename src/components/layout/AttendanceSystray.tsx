import React, { useState } from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { formatElapsedSeconds } from '../../utils/dateUtils';
import { Clock, LogIn, LogOut, ChevronRight } from 'lucide-react';

export const AttendanceSystray: React.FC = () => {
  const { todayAttendance, checkIn, checkOut } = useHRMS();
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
      <div className="flex items-center gap-2 bg-slate-50 dark:bg-[#181920] border border-slate-200 dark:border-[#2A2B36] hover:border-slate-300 dark:hover:border-[#3C3E4E] transition-all rounded-full px-3 py-1.5 shadow-xs text-sm">
        {/* Status Indicator Dot */}
        <div className="relative flex items-center justify-center">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              todayAttendance.isCheckedIn
                ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]'
                : 'bg-amber-500'
            }`}
            title={todayAttendance.isCheckedIn ? 'Present / Active' : 'Not Checked In'}
          />
        </div>

        {todayAttendance.isCheckedIn ? (
          <div className="flex items-center gap-2.5">
            <div className="flex flex-col leading-none">
              <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                Since {todayAttendance.checkInTime}
              </span>
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 inline" />
                {formatElapsedSeconds(todayAttendance.elapsedSeconds)}
              </span>
            </div>

            <button
              onClick={handlePunch}
              className="flex items-center gap-1 bg-[#714B67]/10 dark:bg-[#875A7B]/20 hover:bg-[#714B67] dark:hover:bg-[#875A7B] text-[#714B67] dark:text-[#D8B4D1] hover:text-white border border-[#714B67]/30 dark:border-[#875A7B]/40 hover:border-transparent text-xs font-semibold px-2.5 py-1 rounded-full transition-all duration-150 active:scale-95"
              title="Click to Check Out"
            >
              <span>Check Out</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline font-medium">Off Duty</span>
            <button
              onClick={handlePunch}
              className="flex items-center gap-1.5 bg-[#714B67] dark:bg-[#875A7B] hover:bg-[#5B3B53] dark:hover:bg-[#714B67] text-white text-xs font-semibold px-3 py-1 rounded-full transition-all duration-150 shadow-xs active:scale-95"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#181920] border border-slate-200 dark:border-[#2C2E3C] rounded-2xl p-5 max-w-sm w-full shadow-xl text-left animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
                <LogOut className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Confirm Checkout</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">End your active work session for today?</p>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-[#121318] border border-slate-200 dark:border-[#22232C] rounded-xl p-3 my-3 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Check-in Time:</span>
                <span className="text-slate-900 dark:text-slate-200 font-semibold">{todayAttendance.checkInTime}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Session Duration:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">
                  {formatElapsedSeconds(todayAttendance.elapsedSeconds)}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-[#252632] hover:bg-slate-200 dark:hover:bg-[#303240] rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmCheckOut}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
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
