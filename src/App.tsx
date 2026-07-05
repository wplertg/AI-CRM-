import React, { useState, useEffect } from 'react';
import { Client, TimelineEvent, TagRule } from './types';
import { INITIAL_CLIENTS, INITIAL_TIMELINE, INITIAL_RULES } from './data';
import ClientList from './components/ClientList';
import ClientDetail from './components/ClientDetail';
import TagAnalysis from './components/TagAnalysis';
import Dashboard from './components/Dashboard';
import TagRules from './components/TagRules';
import ModifyTagsModal from './components/ModifyTagsModal';
import { 
  Users, 
  Sparkles, 
  LayoutDashboard, 
  Wrench, 
  Settings, 
  HelpCircle, 
  Bell, 
  Menu,
  X,
  Play,
  ArrowRight,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // State from localStorage or fallback to defaults
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('nexus_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(() => {
    const saved = localStorage.getItem('nexus_timeline');
    return saved ? JSON.parse(saved) : INITIAL_TIMELINE;
  });

  const [rules, setRules] = useState<TagRule[]>(() => {
    const saved = localStorage.getItem('nexus_rules');
    return saved ? JSON.parse(saved) : INITIAL_RULES;
  });

  const [activeTab, setActiveTab] = useState<'list' | 'analyze' | 'dashboard' | 'rules'>('list');
  const [activeClientId, setActiveClientId] = useState<string | null>(null);
  const [initialTagFilter, setInitialTagFilter] = useState<string | null>(null);
  
  // Tag modification state
  const [isModifyModalOpen, setIsModifyModalOpen] = useState(false);
  const [clientToModify, setClientToModify] = useState<Client | null>(null);

  // Save to localStorage on state changes
  useEffect(() => {
    localStorage.setItem('nexus_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('nexus_timeline', JSON.stringify(timelineEvents));
  }, [timelineEvents]);

  useEffect(() => {
    localStorage.setItem('nexus_rules', JSON.stringify(rules));
  }, [rules]);

  // Handler: Confirm AI tags and apply to profile
  const handleConfirmTags = (clientId: string) => {
    setClients(prevClients => 
      prevClients.map(c => {
        if (c.id === clientId) {
          const updatedTags = c.aiTags.map(t => ({ ...t, confirmed: true }));
          return { ...c, aiTags: updatedTags };
        }
        return c;
      })
    );

    // Append event to timeline
    const client = clients.find(c => c.id === clientId);
    if (client) {
      const newEvent: TimelineEvent = {
        id: `ev-${Date.now()}`,
        clientId,
        type: '日志',
        title: 'AI 标签确认采纳',
        content: `销售采纳确认了 AI 生成的智能特征标签 [${client.aiTags.map(t => t.name).join('、')}]，归档入库成功。`,
        time: new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      setTimelineEvents(prev => [newEvent, ...prev]);
    }
    alert('AI 标签已确认并成功应用至客户的核心档案！');
  };

  // Handler: Delete/Clear inaccurate AI tags
  const handleDeleteTags = (clientId: string) => {
    setClients(prevClients => 
      prevClients.map(c => {
        if (c.id === clientId) {
          return { ...c, aiTags: [] };
        }
        return c;
      })
    );
    alert('已成功清除不准确的 AI 预测标签。');
  };

  // Handler: Modify and update tags
  const handleModifyTagsSave = (
    clientId: string, 
    updatedAiTags: Client['aiTags'], 
    updatedManualTags: string[], 
    feedback: string
  ) => {
    setClients(prevClients => 
      prevClients.map(c => {
        if (c.id === clientId) {
          return { ...c, aiTags: updatedAiTags, manualTags: updatedManualTags };
        }
        return c;
      })
    );

    // Add timeline log with feedback
    const newEvent: TimelineEvent = {
      id: `ev-${Date.now()}`,
      clientId,
      type: '日志',
      title: '标签人工修正反馈',
      content: `销售调整了客户标签。修改反馈：${feedback || '无特殊备注。'}`,
      time: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setTimelineEvents(prev => [newEvent, ...prev]);
    alert('修改已成功保存，规则反馈学习中！');
  };

  const handleTriggerAIAnalyze = (clientId: string) => {
    setActiveClientId(null); // Close detail view to view analyzer
    setActiveTab('analyze');
  };

  const handleTriggerAddFromSidebar = () => {
    setActiveClientId(null);
    setActiveTab('list');
    // Prompting is handled within the list component
    alert('正在载入列表，请点击列表右上角 "+ 新增客户" 自定义注册！');
  };

  // Selected client for detail view
  const activeClient = clients.find(c => c.id === activeClientId);

  return (
    <div id="nexus-app-root" className="min-h-screen bg-[#f8f9fb] text-[#191c1e] font-sans flex flex-col antialiased">
      
      {/* Top Header Navigation Bar */}
      <header className="h-14 border-b border-gray-200 bg-white sticky top-0 z-40 flex items-center justify-between px-6 shadow-3xs">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-blue-700 flex items-center justify-center text-white shadow-xs">
            <span className="font-extrabold text-sm tracking-tighter">N</span>
          </div>
          <div>
            <span className="font-bold text-base text-gray-900 tracking-tight">Nexus CRM</span>
            <span className="text-[10px] text-purple-600 bg-purple-50 font-bold px-1.5 py-0.5 rounded ml-2 border border-purple-100">
              企业智能版
            </span>
          </div>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center space-x-4">

          <button 
            onClick={() => {
              alert('正在融合本周核心触点，已为您生成最新的“AI 策略诊断与月度转化白皮书.pdf”！');
            }}
            className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-all active:scale-95 cursor-pointer"
          >
            <Sparkles size={12} className="animate-pulse" />
            <span>生成报告</span>
          </button>

          <button className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 relative transition-colors">
            <Bell size={16} />
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
          </button>

          {/* User Profile avatar info */}
          <div className="flex items-center space-x-2 border-l border-gray-200 pl-4">
            <div className="h-7 w-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold font-mono">
              AD
            </div>
            <span className="text-xs font-semibold text-gray-700 hidden md:inline">Administrator</span>
          </div>
        </div>
      </header>

      {/* Main Container Layout */}
      <div className="flex-1 flex flex-row">
        
        {/* Left Side Navigation bar */}
        <aside className="w-56 border-r border-gray-200 bg-white flex flex-col justify-between p-4 sticky top-14 h-[calc(100vh-3.5rem)] shrink-0">
          <div className="space-y-6">
            {/* Enterprise Intelligent header info */}
            <div className="px-3 py-2 bg-gray-50 rounded-lg border border-gray-100">
              <span className="block text-xs font-bold text-blue-900">Nexus CRM</span>
              <span className="text-[10px] text-gray-400 mt-0.5 block">企业智能管理系统</span>
            </div>

            {/* Quick Action Add Lead */}
            <button 
              onClick={handleTriggerAddFromSidebar}
              className="w-full flex items-center justify-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md py-2 text-xs shadow-xs transition-transform active:scale-95 cursor-pointer"
            >
              <Sparkles size={12} />
              <span>+ 新增线索</span>
            </button>

            {/* Tab switch navigation list */}
            <nav className="space-y-1">
              {[
                { id: 'list', label: '客户列表', icon: Users },
                { id: 'analyze', label: 'AI 智能分析', icon: Sparkles },
                { id: 'dashboard', label: 'AI 标签配置看板', icon: LayoutDashboard },
                { id: 'rules', label: '标签配置', icon: Wrench },
              ].map(tab => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id && activeClientId === null;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveClientId(null);
                      setActiveTab(tab.id as any);
                    }}
                    className={`w-full flex items-center space-x-2.5 rounded-md px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 text-blue-700 shadow-3xs'
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon size={14} className={isSelected ? 'text-blue-700' : 'text-gray-400'} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Settings Link Panel */}
          <div className="space-y-1 border-t border-gray-100 pt-4">
            <button 
              onClick={() => alert('版本：Nexus CRM v3.1.2\n企业租户ID: RG_7781_SH\nAI大脑：Gemini 3.5 Flash Model')}
              className="w-full flex items-center space-x-2.5 rounded-md px-3 py-2 text-xs text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
            >
              <Settings size={14} className="text-gray-400" />
              <span>设置</span>
            </button>
            <button 
              onClick={() => alert('请致电专属客服专线 400-888-9999 或在工作群内召唤 Nexus AI 机器人。')}
              className="w-full flex items-center space-x-2.5 rounded-md px-3 py-2 text-xs text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
            >
              <HelpCircle size={14} className="text-gray-400" />
              <span>支持</span>
            </button>
          </div>
        </aside>

        {/* Content canvas container */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-[1280px] mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeClientId ? `detail-${activeClientId}` : activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              {activeClientId && activeClient ? (
                // Customer Detail view loaded on click
                <ClientDetail
                  client={activeClient}
                  timelineEvents={timelineEvents}
                  onBackToList={() => setActiveClientId(null)}
                  onModifyTags={(client) => {
                    setClientToModify(client);
                    setIsModifyModalOpen(true);
                  }}
                  onConfirmTags={handleConfirmTags}
                  onTriggerAIAnalyze={handleTriggerAIAnalyze}
                />
              ) : (
                // View switched according to active sidebar tab
                {
                  'list': (
                    <ClientList
                      clients={clients}
                      onSelectClient={setActiveClientId}
                      onAddClient={(newClient) => setClients(prev => [newClient, ...prev])}
                      onDeleteClient={(id) => setClients(prev => prev.filter(c => c.id !== id))}
                      initialTagFilter={initialTagFilter}
                      clearInitialTagFilter={() => setInitialTagFilter(null)}
                    />
                  ),
                  'analyze': (
                    <TagAnalysis
                      clients={clients}
                      activeClientId={activeClientId || undefined}
                      onViewDashboard={() => setActiveTab('dashboard')}
                      onModifyTags={(client) => {
                        setClientToModify(client);
                        setIsModifyModalOpen(true);
                      }}
                      onConfirmTags={handleConfirmTags}
                      onDeleteTags={handleDeleteTags}
                    />
                  ),
                  'dashboard': (
                    <Dashboard
                      clients={clients}
                      onSelectClient={setActiveClientId}
                      onModifyTags={(client) => {
                        setClientToModify(client);
                        setIsModifyModalOpen(true);
                      }}
                      onConfirmTags={handleConfirmTags}
                      onConfigureRules={() => setActiveTab('rules')}
                      onSelectTag={(tagName) => {
                        setInitialTagFilter(tagName);
                        setActiveClientId(null);
                        setActiveTab('list');
                      }}
                    />
                  ),
                  'rules': (
                    <TagRules
                      initialRules={rules}
                      clients={clients}
                      onSaveRules={setRules}
                    />
                  )
                }[activeTab]
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>

      {/* Global Modification dialog portal */}
      {isModifyModalOpen && clientToModify && (
        <ModifyTagsModal
          isOpen={isModifyModalOpen}
          onClose={() => {
            setIsModifyModalOpen(false);
            setClientToModify(null);
          }}
          client={clientToModify}
          onSave={handleModifyTagsSave}
        />
      )}
    </div>
  );
}
