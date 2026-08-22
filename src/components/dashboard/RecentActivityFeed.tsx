import React from 'react';
import { useHRMS } from '../../context/HRMSContext';
import { LogIn, LogOut, Calendar, CheckCircle, AlertCircle, Bell, Info } from 'lucide-react';

export const RecentActivityFeed: React.FC = () => {
  const { notifications, markNotificationRead } = useHRMS();

  const getIcon = (type: string) => {
    switch (type) {
      case 'check_in':
        return <LogIn className="w-3.5 h-3.5 text-emerald-400" />;
      case 'check_out':
        return <LogOut className="w-3.5 h-3.5 text-amber-400" />;
      case 'leave_submitted':
        return <Calendar className="w-3.5 h-3.5 text-sky-400" />;
      case 'leave_approved':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;
      case 'leave_rejected':
        return <AlertCircle className="w-3.5 h-3.5 text-rose-400" />;
      case 'system':
      default:
        return <Info className="w-3.5 h-3.5 text-[#D8B4D1]" />;
    }
  };

  return (
    <div className="bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#282834]">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#D8B4D1]" />
          <h3 className="text-sm font-semibold text-white">Recent Activity & Alerts</h3>
        </div>
        <span className="text-[11px] text-slate-400">Live feed</span>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <p className="text-xs text-slate-400 py-4 text-center">No recent activity logged.</p>
        ) : (
          notifications.slice(0, 5).map(item => (
            <div
              key={item.id}
              onClick={() => markNotificationRead(item.id)}
              className={`flex items-start gap-3 p-2.5 rounded-lg transition-colors cursor-pointer ${
                item.read ? 'bg-[#141418]/60 opacity-75' : 'bg-[#22222C] border border-[#303040]'
              }`}
            >
              <div className="p-1.5 rounded-lg bg-[#141418] border border-[#282834] flex-shrink-0 mt-0.5">
                {getIcon(item.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-white truncate">{item.title}</h4>
                  <span className="text-[10px] text-slate-400 flex-shrink-0 font-mono">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
