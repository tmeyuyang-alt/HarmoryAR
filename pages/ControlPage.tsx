import React, { useState, useEffect } from 'react';
import { Play, Square, GripVertical, Type, ArrowUp, ArrowDown } from '../constants/icons';
import { LayoutModule } from '../types';

const ControlPage: React.FC = () => {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [patientId] = useState("P-784521");
  const [fontSize, setFontSize] = useState(18);

  const [modules, setModules] = useState<LayoutModule[]>([
    { id: '1', title: '医患对话', description: '医患交流记录与实时转录', isActive: true },
    { id: '2', title: '初步诊断', description: 'AI辅助初步诊断建议', isActive: true },
    { id: '3', title: '诊断依据', description: '历史病历与症状匹配', isActive: true },
    { id: '4', title: '鉴别诊断', description: '排除其他可能性的参考', isActive: true },
    { id: '5', title: '问诊建议', description: '下一步提问方向引导', isActive: true },
    { id: '6', title: '查体建议', description: '重点查体部位提醒', isActive: true },
  ]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSessionActive) {
      interval = setInterval(() => {
        setSessionTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive]);

  const toggleSession = () => {
    setIsSessionActive(!isSessionActive);
  };

  const moveModule = (index: number, direction: 'up' | 'down') => {
    const newModules = [...modules];
    if (direction === 'up' && index > 0) {
      [newModules[index], newModules[index - 1]] = [newModules[index - 1], newModules[index]];
    } else if (direction === 'down' && index < newModules.length - 1) {
      [newModules[index], newModules[index + 1]] = [newModules[index + 1], newModules[index]];
    }
    setModules(newModules);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col p-6 gap-6 max-w-[1600px] mx-auto">
      
      {/* Header / Control Card */}
      <div className="bg-brand-600 rounded-3xl p-8 text-white shadow-brand-500/20 shadow-xl flex flex-col md:flex-row justify-between items-center relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
        
        <div className="z-10 w-full md:w-auto mb-6 md:mb-0">
          <div className="flex items-center gap-3 mb-2 opacity-90">
             <span className="uppercase tracking-widest text-xs font-semibold">当前问诊</span>
             <div className="h-px bg-white/30 w-12"></div>
          </div>
          <h1 className="text-3xl font-bold mb-1">患者ID: {patientId}</h1>
          <div className="flex items-baseline gap-2">
            <span className="text-sm opacity-80">问诊时长</span>
            <span className="text-5xl font-mono font-bold tracking-tight">{formatTime(sessionTime)}</span>
          </div>
        </div>

        <div className="z-10 w-full md:w-auto flex gap-4">
          {!isSessionActive ? (
            <button 
              onClick={toggleSession}
              className="flex-1 md:flex-none py-4 px-12 bg-white text-brand-600 rounded-xl font-bold text-lg hover:bg-brand-50 hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
            >
              <Play size={24} className="fill-current" />
              开始问诊
            </button>
          ) : (
             <button 
              onClick={toggleSession}
              className="flex-1 md:flex-none py-4 px-12 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-bold text-lg hover:bg-red-500 hover:border-red-500 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Square size={24} className="fill-current" />
              结束问诊
            </button>
          )}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        
        {/* Left: Layout Manager */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col h-full min-h-[500px]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800">UI 布局排序</h2>
              <p className="text-slate-400 text-sm">拖拽调整眼镜显示布局顺序</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded">DRAG & DROP</span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-3">
            {modules.map((mod, index) => (
              <div 
                key={mod.id}
                draggable="true" // Placeholder for visual cue, logic handled by buttons for robustness
                className="group flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-brand-200 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <div className="text-slate-300 font-bold text-xl w-8 text-center">{index + 1}</div>
                
                <div className="p-2 cursor-grab active:cursor-grabbing text-slate-400 hover:text-brand-500">
                  <GripVertical size={20} />
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-slate-800">{mod.title}</h3>
                  <p className="text-sm text-slate-500">{mod.description}</p>
                </div>

                <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button 
                    onClick={() => moveModule(index, 'up')}
                    disabled={index === 0}
                    className="p-1 hover:bg-slate-100 rounded text-slate-500 disabled:opacity-30"
                   >
                     <ArrowUp size={16} />
                   </button>
                   <button 
                    onClick={() => moveModule(index, 'down')}
                    disabled={index === modules.length - 1}
                    className="p-1 hover:bg-slate-100 rounded text-slate-500 disabled:opacity-30"
                   >
                     <ArrowDown size={16} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Settings */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 h-full flex flex-col">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-2">眼镜端 UI 设置</h2>
            <p className="text-slate-400 text-sm">自定义显示参数</p>
          </div>

          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <Type size={20} />
                <span>字体大小</span>
              </div>
              <span className="text-brand-600 font-mono font-bold">{fontSize}px</span>
            </div>
            
            <input 
              type="range" 
              min="12" 
              max="32" 
              step="2"
              value={fontSize} 
              onChange={(e) => setFontSize(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
            />
            <div className="flex justify-between mt-2 text-xs text-slate-400 font-mono">
              <span>12px</span>
              <span>32px</span>
            </div>
          </div>

          <div className="p-6 bg-slate-900 rounded-2xl text-slate-400 text-sm flex-1 flex flex-col items-center justify-center border border-slate-800 relative overflow-hidden">
             {/* Preview Mockup */}
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-slate-950"></div>
             <p className="mb-4 text-xs uppercase tracking-wider text-slate-500">Preview</p>
             <div className="text-center space-y-2 z-10" style={{ fontSize: `${Math.max(12, fontSize * 0.8)}px` }}>
               <p className="text-white font-bold">医患对话</p>
               <p className="text-slate-300">患者主诉头痛...</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ControlPage;