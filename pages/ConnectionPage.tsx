import React, { useState, useEffect } from 'react';
import { Wifi, Bluetooth, Battery, Clock, CheckCircle2 } from '../constants/icons';
import { DeviceStatus } from '../types';

const ConnectionPage: React.FC = () => {
  // Mock data
  const [device, setDevice] = useState<DeviceStatus>({
    id: "RN-X3-7842",
    name: "Ray Neo X3 Pro",
    battery: 82,
    bluetooth: true,
    wifi: false,
    connectedDuration: 4520, // seconds
  });

  const [connectingWifi, setConnectingWifi] = useState(false);

  // Format seconds to HH:MM:SS
  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setDevice(prev => ({ ...prev, connectedDuration: prev.connectedDuration + 1 }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleWifi = () => {
    if (!device.wifi) {
      setConnectingWifi(true);
      setTimeout(() => {
        setDevice(prev => ({ ...prev, wifi: true }));
        setConnectingWifi(false);
      }, 2000);
    } else {
      setDevice(prev => ({ ...prev, wifi: false }));
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-full overflow-y-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">设备连接状态</h1>
        <p className="text-slate-500 mt-2">管理 AR 眼镜的连接与状态监控</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Device Card */}
        <div className="col-span-1 md:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-50 pointer-events-none"></div>
          
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                设备在线
              </div>
              <h2 className="text-4xl font-bold text-slate-800 mb-2">{device.name}</h2>
              <p className="text-slate-400 font-mono">设备ID: {device.id}</p>
            </div>
            
            <div className="flex items-center gap-4">
               <div className="text-center p-4 bg-slate-50 rounded-2xl min-w-[120px]">
                  <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider">连接时长</p>
                  <p className="text-2xl font-mono font-semibold text-slate-700">{formatDuration(device.connectedDuration)}</p>
               </div>
            </div>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between h-48">
          <div className="flex justify-between items-start">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <Bluetooth size={32} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">信号强度</span>
              <div className="flex gap-1">
                <div className="w-1 h-3 bg-brand-500 rounded-sm"></div>
                <div className="w-1 h-3 bg-brand-500 rounded-sm"></div>
                <div className="w-1 h-3 bg-brand-500 rounded-sm"></div>
                <div className="w-1 h-3 bg-slate-200 rounded-sm"></div>
              </div>
            </div>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">蓝牙连接</p>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-bold text-slate-800">已连接</h3>
              <CheckCircle2 size={20} className="text-green-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between h-48">
          <div className="flex justify-between items-start">
            <div className={`p-3 rounded-2xl transition-colors ${device.wifi ? 'bg-purple-50 text-purple-600' : 'bg-slate-100 text-slate-400'}`}>
              <Wifi size={32} />
            </div>
            <button 
              onClick={toggleWifi}
              className="text-xs font-semibold px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors"
            >
              {device.wifi ? '断开' : '连接'}
            </button>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">Wi-Fi 网络</p>
            <div className="flex items-center gap-2">
              {connectingWifi ? (
                 <h3 className="text-2xl font-bold text-slate-400 animate-pulse">连接中...</h3>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-slate-800">{device.wifi ? 'HospNet_5G' : '未连接'}</h3>
                  {device.wifi && <CheckCircle2 size={20} className="text-green-500" />}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between h-48">
          <div className="flex justify-between items-start">
            <div className={`p-3 rounded-2xl ${device.battery > 20 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              <Battery size={32} />
            </div>
            <span className="text-xs font-mono text-slate-400">Last charge: 2h ago</span>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">设备电量</p>
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold text-slate-800">{device.battery}%</h3>
              <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden max-w-[100px]">
                <div 
                  className={`h-full rounded-full ${device.battery > 20 ? 'bg-green-500' : 'bg-red-500'}`} 
                  style={{width: `${device.battery}%`}}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between h-48 opacity-60 pointer-events-none grayscale">
             {/* Placeholder for future expansion */}
            <div className="flex justify-between items-start">
                <div className="p-3 bg-slate-100 text-slate-400 rounded-2xl">
                    <Clock size={32} />
                </div>
            </div>
            <div>
                <p className="text-slate-400 text-sm mb-1">系统运行时间</p>
                <h3 className="text-2xl font-bold text-slate-800">48h 12m</h3>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ConnectionPage;