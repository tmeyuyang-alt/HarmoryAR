import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ConnectionPage from './pages/ConnectionPage';
import ControlPage from './pages/ControlPage';
import DataPage from './pages/DataPage';
import { NavigationItem } from './types';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<NavigationItem>('connect');

  const renderContent = () => {
    switch (currentTab) {
      case 'connect':
        return <ConnectionPage />;
      case 'control':
        return <ControlPage />;
      case 'data':
        return <DataPage />;
      case 'logs':
        return <div className="p-10 text-center text-slate-400">日志功能开发中...</div>;
      case 'settings':
        return <div className="p-10 text-center text-slate-400">系统设置开发中...</div>;
      default:
        return <ConnectionPage />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-grid-pattern">
      <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
      
      <main className="flex-1 h-full overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-slate-50 to-transparent pointer-events-none z-10"></div>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;