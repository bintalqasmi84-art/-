
import React from 'react';

interface StrategyIconProps {
  name: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
}

const StrategyIcon: React.FC<StrategyIconProps> = ({ name, icon, color, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center space-y-2 group transition-all"
    >
      <div className={`${color} p-4 rounded-2xl shadow-sm group-hover:shadow-md group-active:scale-95 transition-all`}>
        {icon}
      </div>
      <span className="text-[10px] md:text-xs font-medium text-gray-700 text-center leading-tight w-20">
        {name}
      </span>
    </button>
  );
};

export default StrategyIcon;
