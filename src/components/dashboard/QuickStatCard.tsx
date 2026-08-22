import React from 'react';

interface QuickStatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: React.FC<{ className?: string }>;
  accentColor?: 'purple' | 'emerald' | 'amber' | 'sky' | 'slate';
  onClick?: () => void;
}

export const QuickStatCard: React.FC<QuickStatCardProps> = ({
  label,
  value,
  subtext,
  icon: Icon,
  accentColor = 'purple',
  onClick,
}) => {
  const colorStyles = {
    purple: 'bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/30',
    emerald: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30',
    amber: 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/30',
    sky: 'bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-400 border-sky-200 dark:border-sky-800/30',
    slate: 'bg-slate-100 dark:bg-slate-800/30 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/30',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-[#16171E] border border-slate-200 dark:border-[#272834] rounded-2xl p-4 transition-all duration-150 shadow-xs ${
        onClick ? 'cursor-pointer hover:border-slate-300 dark:hover:border-[#383A4A] hover:bg-slate-50 dark:hover:bg-[#1C1D26]' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tracking-tight font-mono">{value}</h3>
          {subtext && <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{subtext}</p>}
        </div>
        <div className={`p-2.5 rounded-xl border ${colorStyles[accentColor]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
