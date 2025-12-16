import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  Pause, 
  Play, 
  Download, 
  FileText
} from '../constants/icons';
import { LogEntry } from '../types';
import { TABS, TabId } from '../constants/dataTabs';

const DataPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('conversation');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // --- Mock Data Generators ---
  
  // Real-time conversation simulation
  useEffect(() => {
    if (isPaused || activeTab !== 'conversation') return;

    const interval = setInterval(() => {
      const speakers = ['Doctor', 'Patient'] as const;
      const speaker = speakers[Math.floor(Math.random() * speakers.length)];
      const content = speaker === 'Doctor' 
        ? ["头痛持续多久了？", "有伴随恶心吗？", "请深呼吸。", "我们需要做个CT。"][Math.floor(Math.random() * 4)]
        : ["大概三天了。", "有一点点。", "好的，医生。", "明白。"][Math.floor(Math.random() * 4)];

      const newLog: LogEntry = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString(),
        speaker,
        content
      };

      setLogs(prev => {
        const updated = [...prev, newLog];
        if (updated.length > 50) return updated.slice(updated.length - 50); // Keep last 50
        return updated;
      });
      
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused, activeTab]);

  // Auto-scroll for logs
  useEffect(() => {
    if (activeTab === 'conversation' && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, activeTab]);

  // --- Render Helpers ---

  const renderConversation = () => (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="flex items-center gap-2 text-sm text-slate-500">
           <span className={`relative flex h-2 w-2`}>
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 ${isPaused ? 'hidden' : ''}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isPaused ? 'bg-slate-400' : 'bg-green-500'}`}></span>
            </span>
            {isPaused ? '已暂停记录' : '正在录音...'}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className="p-1.5 bg-white border border-slate-200 rounded-md hover:bg-slate-50 text-slate-600 transition-colors"
            title={isPaused ? "继续" : "暂停"}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button className="p-1.5 bg-white border border-slate-200 rounded-md hover:bg-slate-50 text-slate-600 transition-colors" title="导出日志">
            <Download size={16} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-2 space-y-2">
        {logs.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-300">
            <Mic size={48} className="mb-4 opacity-50" />
            <p>等待语音输入...</p>
          </div>
        ) : (
          logs.map((log) => (
            <div 
              key={log.id} 
              className={`flex flex-col p-3 rounded-xl border ${
                log.speaker === 'Doctor' 
                  ? 'bg-blue-50/50 border-blue-100 ml-8' 
                  : 'bg-white border-slate-100 mr-8'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-bold ${log.speaker === 'Doctor' ? 'text-blue-700' : 'text-slate-600'}`}>
                  {log.speaker === 'Doctor' ? '医生' : '患者'}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{log.timestamp}</span>
              </div>
              <p className="text-slate-800 text-sm">{log.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderGenericList = (title: string, items: { label: string, value?: string, status?: 'normal' | 'warning' | 'critical' }[]) => (
    <div className="h-full overflow-y-auto pr-2">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2 sticky top-0 bg-white z-10 py-2">
        {title}
        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-xs font-normal">{items.length} 项</span>
      </h3>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all flex justify-between items-start group">
            <div className="flex items-start gap-3">
              <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                item.status === 'critical' ? 'bg-red-500' : 
                item.status === 'warning' ? 'bg-amber-500' : 'bg-blue-400'
              }`}></div>
              <div>
                <p className="text-slate-800 font-medium">{item.label}</p>
                {item.value && <p className="text-slate-500 text-sm mt-1">{item.value}</p>}
              </div>
            </div>
            <button className="opacity-0 group-hover:opacity-100 text-brand-600 text-xs font-semibold px-2 py-1 rounded hover:bg-brand-50 transition-all">
              详情
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const getMockDataForTab = (tab: TabId) => {
    switch (tab) {
      case 'consultation_advice':
        return renderGenericList('AI 问诊建议', [
          { label: '询问家族高血压病史', status: 'critical', value: '基于患者提到偶发性头晕' },
          { label: '确认疼痛具体位置', status: 'normal', value: '区分偏头痛与紧张性头痛' },
          { label: '询问近期睡眠质量', status: 'warning', value: '排除疲劳引起的症状' },
        ]);
      case 'preliminary_diagnosis':
        return renderGenericList('初步诊断建议', [
          { label: '紧张性头痛', status: 'warning', value: '置信度: 85%' },
          { label: '颈椎病', status: 'normal', value: '置信度: 45%' },
          { label: '高血压', status: 'critical', value: '需立即测量血压确认' },
        ]);
      case 'physical_exam':
        return renderGenericList('体格检查记录', [
          { label: '血压 (BP)', value: '135/88 mmHg', status: 'warning' },
          { label: '心率 (HR)', value: '78 bpm', status: 'normal' },
          { label: '体温 (T)', value: '36.8 °C', status: 'normal' },
          { label: '瞳孔对光反射', value: '灵敏', status: 'normal' },
        ]);
      default:
        return (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <div className="bg-slate-50 p-6 rounded-full mb-4">
              <FileText size={48} className="opacity-20" />
            </div>
            <p className="font-medium">暂无 "{TABS.find(t => t.id === tab)?.label}" 相关数据</p>
            <p className="text-sm mt-2 opacity-60">请在问诊过程中等待数据生成</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col max-w-[1600px] mx-auto bg-white/50">
      {/* Header Area */}
      <div className="p-6 pb-2 shrink-0">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">实时数据中心</h1>
        
        {/* Navigation Grid - Responsive */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 border
                  ${isActive 
                    ? 'bg-brand-50 border-brand-200 text-brand-700 shadow-sm ring-1 ring-brand-100' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-slate-300 hover:bg-slate-50'}
                `}
              >
                <div className="flex items-center gap-2 mb-1">
                   <Icon size={18} className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} />
                </div>
                <span className={`text-sm font-medium ${isActive ? 'font-bold' : ''}`}>{tab.label}</span>
                
                {isActive && (
                  <div className="absolute -bottom-1 w-12 h-1 bg-brand-500 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 pt-4 min-h-0 overflow-hidden">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm h-full p-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-slate-50 rounded-full -mr-20 -mt-20 blur-3xl opacity-60 pointer-events-none"></div>

            {activeTab === 'conversation' 
              ? renderConversation() 
              : getMockDataForTab(activeTab)
            }
        </div>
      </div>
    </div>
  );
};

export default DataPage;