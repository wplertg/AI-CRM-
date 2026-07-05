import React, { useState, useEffect } from 'react';
import { Client } from '../types';
import { Sparkles, CheckCircle2, AlertCircle, ArrowRight, Play, Eye } from 'lucide-react';

interface TagAnalysisProps {
  clients: Client[];
  activeClientId?: string;
  onViewDashboard: () => void;
  onModifyTags: (client: Client) => void;
  onConfirmTags: (clientId: string) => void;
  onDeleteTags: (clientId: string) => void;
}

export default function TagAnalysis({
  clients,
  activeClientId,
  onViewDashboard,
  onModifyTags,
  onConfirmTags,
  onDeleteTags
}: TagAnalysisProps) {
  const [selectedClientId, setSelectedClientId] = useState(activeClientId || clients[0]?.id || '');
  const [analysisState, setAnalysisState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [currentStep, setCurrentStep] = useState(0);

  const selectedClient = clients.find(c => c.id === selectedClientId);

  // If activeClientId changes, update our selection
  useEffect(() => {
    if (activeClientId) {
      setSelectedClientId(activeClientId);
    }
  }, [activeClientId]);

  const steps = [
    {
      title: '步骤一：正在读取客户基础资料',
      desc: `行业：${selectedClient?.industry || '未知'}、地区：${selectedClient?.region || '未知'}、来源：${selectedClient?.source || '未知'} 等基础属性`
    },
    {
      title: '步骤二：正在分析行为数据',
      desc: `近7天浏览产品页 ${selectedClient?.pv ? Math.floor(selectedClient.pv * 0.4) : 0} 次、报价页 ${selectedClient?.pv ? Math.floor(selectedClient.pv * 0.15) : 0} 次、领券 ${selectedClient?.coupons || 0} 次`
    },
    {
      title: '步骤三：正在分析交易数据',
      desc: selectedClient && selectedClient.ltv > 0 
        ? `历史订单正常，累计成交金额 ¥${selectedClient.ltv.toLocaleString()}，分析购买频率与生命周期` 
        : '暂无历史成交订单，评估新线索漏斗阶段'
    },
    {
      title: '步骤四：正在分析通讯文本',
      desc: selectedClient?.lastMessage 
        ? `智能提取最近交互文本：${selectedClient.lastMessage}，解析意向强弱及情感极性`
        : '无历史交互会话记录，采用默认配置策略'
    },
    {
      title: '步骤五：正在生成客户标签',
      desc: `大模型融合归因：生成标签 [${selectedClient?.aiTags.map(t => t.name).join('、') || ''}]`
    }
  ];

  const startAnalysis = () => {
    setAnalysisState('running');
    setCurrentStep(0);
  };

  useEffect(() => {
    if (analysisState !== 'running') return;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < 4) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setAnalysisState('completed');
          return prev;
        }
      });
    }, 800);

    return () => clearInterval(interval);
  }, [analysisState]);

  return (
    <div className="space-y-6">
      {/* Selector banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white p-5 shadow-xs">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <Sparkles className="text-purple-600 animate-pulse" size={22} />
            <span>AI 智能标签分析</span>
          </h2>
          <p className="text-xs text-gray-500">
            {analysisState === 'running' 
              ? `正在为线索 ${selectedClient?.name} (${selectedClient?.company}) 生成智能洞察...` 
              : '自主选择一个线索或客户，开启多模态大模型行为归因分析。'}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={selectedClientId}
            onChange={(e) => {
              setSelectedClientId(e.target.value);
              setAnalysisState('idle');
            }}
            disabled={analysisState === 'running'}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-gray-700 bg-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
          >
            {clients.map(c => (
              <option key={c.id} value={c.id}>{c.name} - {c.company}</option>
            ))}
          </select>

          {analysisState !== 'running' && (
            <button
              onClick={startAnalysis}
              className="flex items-center space-x-1.5 rounded-md bg-purple-600 hover:bg-purple-700 text-white px-4 py-1.5 text-xs font-semibold shadow-sm transition-colors"
            >
              <Play size={14} />
              <span>开始分析</span>
            </button>
          )}
        </div>
      </div>

      {analysisState === 'idle' && (
        <div className="flex flex-col items-center justify-center border border-dashed border-gray-300 rounded-lg bg-gray-50 p-16 text-center">
          <div className="rounded-full bg-purple-50 p-4 border border-purple-100 mb-4 animate-bounce">
            <Sparkles className="text-purple-600" size={32} />
          </div>
          <h3 className="text-sm font-semibold text-gray-900">准备就绪</h3>
          <p className="text-xs text-gray-500 max-w-sm mt-1 mb-4">
            AI 已接入，本次分析将结合用户近 7 天访问数据（PV、询价、领券）、最新企微对话文本进行多维度联合建模。
          </p>
          <button
            onClick={startAnalysis}
            className="flex items-center space-x-1.5 rounded-md bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-5 py-2 text-xs font-semibold shadow-sm transition-colors"
          >
            <span>立即开启 {selectedClient?.name} 分析</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Steps simulation */}
      {analysisState !== 'idle' && (
        <div className="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-xs">
          {/* Progress Header */}
          <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {analysisState === 'running' ? (
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-600"></span>
                </div>
              ) : (
                <CheckCircle2 className="text-green-600" size={20} />
              )}
              <div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {analysisState === 'running' ? 'AI 正在分析建模中' : 'AI 分析已完成'}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  [{analysisState === 'running' ? `${currentStep + 1}/5` : '5/5'}] 标签生成完毕
                </p>
              </div>
            </div>

            {analysisState === 'completed' && (
              <button
                onClick={onViewDashboard}
                className="flex items-center space-x-1 border border-gray-300 bg-white text-gray-700 px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                <span>📊 查看分析看板</span>
              </button>
            )}
          </div>

          {/* Steps List */}
          <div className="p-6 bg-gray-50/50 border-b border-gray-100 space-y-4">
            {steps.map((step, idx) => {
              const isPending = idx > currentStep && analysisState === 'running';
              const isActive = idx === currentStep && analysisState === 'running';
              const isDone = idx < currentStep || analysisState === 'completed';

              return (
                <div
                  key={idx}
                  className={`flex items-start space-x-3 transition-opacity duration-300 ${
                    isPending ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="mt-0.5">
                    {isDone ? (
                      <CheckCircle2 className="text-blue-600" size={16} />
                    ) : isActive ? (
                      <div className="h-4 w-4 rounded-full border-2 border-purple-600 border-t-transparent animate-spin" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-gray-300 bg-gray-100" />
                    )}
                  </div>
                  <div>
                    <span className={`text-xs font-medium ${isActive ? 'text-purple-700 font-bold' : isDone ? 'text-blue-700' : 'text-gray-600'}`}>
                      {step.title}
                    </span>
                    <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Generated Result Cards */}
          {analysisState === 'completed' && selectedClient && (
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedClient.aiTags.map((tag, idx) => {
                  const borderColors = [
                    'border-blue-200 bg-blue-50/40',
                    'border-purple-200 bg-purple-50/40',
                    'border-emerald-200 bg-emerald-50/40'
                  ];
                  const textColors = ['text-blue-800', 'text-purple-800', 'text-emerald-800'];
                  const pillColors = ['bg-blue-600 text-white', 'bg-purple-600 text-white', 'bg-emerald-600 text-white'];

                  const styleIndex = idx % 3;

                  return (
                    <div
                      key={tag.name}
                      className={`border p-4 rounded-md flex flex-col justify-between space-y-3 shadow-xs animate-in slide-in-from-bottom duration-300 delay-${idx * 100} ${borderColors[styleIndex]}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${pillColors[styleIndex]}`}>
                          {tag.name} ({tag.score}%)
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">置信度</span>
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <p className="text-xs text-gray-700">
                          <strong className="text-gray-900 font-semibold">原因：</strong>
                          {tag.reason}
                        </p>
                        <p className="text-xs text-gray-700">
                          <strong className="text-gray-900 font-semibold">建议：</strong>
                          {tag.advice}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100 justify-end">
                <button
                  onClick={() => onModifyTags(selectedClient)}
                  className="rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                  修改标签
                </button>
                <button
                  onClick={() => onDeleteTags(selectedClient.id)}
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 active:bg-red-200 transition-colors"
                >
                  删除不准确标签
                </button>
                <button
                  onClick={() => onConfirmTags(selectedClient.id)}
                  className="rounded-md bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm transition-colors"
                >
                  确认应用到客户档案
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
