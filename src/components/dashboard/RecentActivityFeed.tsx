import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { LogIn, LogOut, Calendar, CheckCircle, AlertCircle, Bell, Info } from 'lucide-react';

export const RecentActivityFeed: React.FC = () => {
  const { notifications, markNotificationRead } = useHRMS();

  const getIcon = (type: string) => {
    switch (type) {
      case 'check_in':
        return <LogIn className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'check_out':
        return <LogOut className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
      case 'leave_submitted':
        return <Calendar className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />;
      case 'leave_approved':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
      case 'leave_rejected':
        return <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />;
      case 'system':
      default:
        return <Info className="w-3.5 h-3.5 text-[#714B67] dark:text-[#D8B4D1]" />;
    }
  };

  return (
    <div className="bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-4 sm:p-5 shadow-xs">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-[#242632]">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#714B67] dark:text-[#D8B4D1]" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Activity & Alerts</h3>
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Live feed</span>
      </div>

      <div className="space-y-2.5">
        {notifications.length === 0 ? (
          <p className="text-xs text-slate-400 py-4 text-center">No recent activity logged.</p>
        ) : (
          notifications.slice(0, 5).map(item => (
            <div
              key={item.id}
              onClick={() => markNotificationRead(item.id)}
              className={`flex items-start gap-3 p-3 rounded-xl transition-colors cursor-pointer ${
                item.read
                  ? 'bg-slate-50/60 dark:bg-[#111216]/60 opacity-80'
                  : 'bg-slate-50 dark:bg-[#1C1D26] border border-slate-200 dark:border-[#2D2F3E]'
              }`}
            >
              <div className="p-1.5 rounded-lg bg-white dark:bg-[#111216] border border-slate-200 dark:border-[#272834] flex-shrink-0 mt-0.5">
                {getIcon(item.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.title}</h4>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 flex-shrink-0 font-mono font-medium">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
