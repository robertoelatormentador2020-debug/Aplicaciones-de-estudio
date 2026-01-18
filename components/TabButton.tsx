
import React from 'react';

interface TabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({ label, active, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-300 border-b-2 ${
      active 
        ? 'border-yellow-500 text-yellow-500 bg-yellow-500/5' 
        : 'border-transparent text-slate-400 hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="font-cinzel tracking-widest">{label}</span>
  </button>
);

export default TabButton;
