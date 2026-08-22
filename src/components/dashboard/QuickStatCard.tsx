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
    purple: 'bg-[#714B67]/10 text-[#D8B4D1] border-[#714B67]/30',
    emerald: 'bg-emerald-950/30 text-emerald-400 border-emerald-800/30',
    amber: 'bg-amber-950/30 text-amber-400 border-amber-800/30',
    sky: 'bg-sky-950/30 text-sky-400 border-sky-800/30',
    slate: 'bg-slate-800/30 text-slate-300 border-slate-700/30',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-[#1A1A20] border border-[#2B2B38] rounded-xl p-4 transition-all duration-150 ${
        onClick ? 'cursor-pointer hover:border-[#3E3E50] hover:bg-[#202028]' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
          {subtext && <p className="text-[11px] text-slate-400 mt-0.5">{subtext}</p>}
        </div>
        <div className={`p-2.5 rounded-xl border ${colorStyles[accentColor]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
