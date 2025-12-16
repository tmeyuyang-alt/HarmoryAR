import React from 'react';
import { 
  Link, 
  Settings, 
  Smartphone, 
  Activity, 
  FileText 
} from '../constants/icons';
import { NavigationItem } from '../types';

interface SidebarProps {
  currentTab: NavigationItem;
  onTabChange: (tab: NavigationItem) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTab, onTabChange }) => {
  const navItems = [
    { id: 'connect', icon: Link, label: '连接' },
    { id: 'control', icon: Smartphone, label: '控制' },
    { id: 'data', icon: Activity, label: '数据' },
    { id: 'logs', icon: FileText, label: '日志' },
  ] as const;

  return (
    <div className="w-24 lg:w-64 h-full bg-white border-r border-slate-200 flex flex-col justify-between shadow-lg z-20">
      <div>
        <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100">
          <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-brand-500/30 shadow-lg">
            AR
          </div>
          <span className="hidden lg:block ml-3 font-bold text-slate-800 text-lg tracking-tight">
            Vision Ctrl
          </span>
        </div>

        <nav className="mt-8 flex flex-col gap-2 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`
                  flex items-center justify-center lg:justify-start px-3 py-4 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-brand-50 text-brand-600 font-semibold shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
                `}
              >
                <Icon size={24} className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} />
                <span className="hidden lg:block ml-4 text-sm">{item.label}</span>
                {isActive && (
                  <div className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-brand-600"></div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 mb-4">
        <button
          onClick={() => onTabChange('settings')}
          className={`
            w-full flex items-center justify-center lg:justify-start px-3 py-4 rounded-xl transition-all duration-200
            ${currentTab === 'settings' 
              ? 'bg-slate-100 text-slate-800 font-semibold' 
              : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}
          `}
        >
          <Settings size={24} />
          <span className="hidden lg:block ml-4 text-sm">设置</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;