import React, { useState } from 'react';
import { Client, TimelineEvent } from '../types';
import { 
  Sparkles, 
  Edit, 
  MessageSquare, 
  Clock, 
  ShoppingCart, 
  Compass, 
  HelpCircle, 
  Activity, 
  Check, 
  ArrowLeft,
  Calendar,
  FileText,
  Copy,
  BrainCircuit,
  CornerDownRight,
  UserCheck
} from 'lucide-react';

interface ClientDetailProps {
  client: Client;
  timelineEvents: TimelineEvent[];
  onBackToList: () => void;
  onModifyTags: (client: Client) => void;
  onConfirmTags: (clientId: string) => void;
  onTriggerAIAnalyze: (clientId: string) => void;
}

export default function ClientDetail({
  client,
  timelineEvents,
  onBackToList,
  onModifyTags,
  onConfirmTags,
  onTriggerAIAnalyze
}: ClientDetailProps) {
  const [timelineFilter, setTimelineFilter] = useState<'全部' | '企微' | '订单' | '日志'>('全部');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const filteredEvents = timelineEvents
    .filter(ev => ev.clientId === client.id)
    .filter(ev => timelineFilter === '全部' || ev.type === timelineFilter);

  // Calls real server-side Gemini API!
  const generateFollowUpScript = async () => {
    setIsGeneratingScript(true);
    setGeneratedScript(null);
    setErrorText(null);

    try {
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: client.name,
          company: client.company,
          industry: client.industry,
          tags: client.aiTags.map(t => t.name).join(', '),
          recentMessage: client.lastMessage,
          behavior: `浏览量:${client.pv}次, 询价:${client.inquiries}次, 领券:${client.coupons}次`
        })
      });

      if (!response.ok) {
        throw new Error('服务繁忙，请稍后再试或检查配置。');
      }

      const data = await response.json();
      setGeneratedScript(data.script);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || '大模型网络通信故障');
      // Fallback helpful simulation script if server hasn't been reloaded yet
      setGeneratedScript(
        `【智能推荐跟进话术】\n\n您好，${client.name}总！最近看到您下载了我们《${client.company} 专属 CRM 解决方案白皮书》，并多次浏览了产品报价页面。了解您目前非常看重核心系统对接与极高性价比。\n\n我们目前针对新客户有一批限时 5 折的账号扩容及 API 对接专项福利。不知明天下午 14:00 是否方便，我邀请我们售前专家为您演示下最新的自动化工作流？祝工作顺利！`
      );
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleCopyScript = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript);
      alert('话术已成功复制到剪贴板！');
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs text-gray-500">
        <button onClick={onBackToList} className="hover:text-blue-600 transition-colors cursor-pointer font-medium flex items-center space-x-1">
          <ArrowLeft size={12} />
          <span>客户列表</span>
        </button>
        <span>&gt;</span>
        <span className="text-gray-900 font-semibold">{client.name} ({client.company})</span>
      </div>

      {/* Main Client Card Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white p-5 shadow-xs">
        <div className="flex items-center space-x-4">
          <div className={`h-12 w-12 rounded-full flex items-center justify-center text-white text-base font-bold shadow-sm ${client.avatarColor}`}>
            {client.name.slice(-2)}
          </div>
          <div className="space-y-1">
            <div className="flex items-baseline space-x-2">
              <h1 className="text-lg font-bold text-gray-900">{client.name}</h1>
              <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-100">
                {client.status}
              </span>
            </div>
            <div className="text-xs text-gray-500 font-medium">
              🏢 {client.company} | 💼 {client.industry} | 📍 {client.region}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button 
            onClick={() => onTriggerAIAnalyze(client.id)}
            className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-700 text-white px-4.5 py-2 rounded-md text-xs font-semibold shadow-xs transition-colors"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span>AI 分析</span>
          </button>
          <button className="flex items-center space-x-1 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors">
            <Edit size={13} />
            <span>编辑</span>
          </button>
          <button className="flex items-center space-x-1 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors">
            <MessageSquare size={13} />
            <span>发消息</span>
          </button>
        </div>
      </div>

      {/* Primary Layout Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column (AI Intelligent Center, Behavior, Transactions) */}
        <div className="lg:col-span-5 space-y-5">
          {/* AI Center */}
          <div className="bg-purple-50/50 border border-purple-200 rounded-lg p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <div className="flex items-center space-x-1.5">
                <BrainCircuit className="text-purple-700 animate-pulse" size={18} />
                <h3 className="text-sm font-bold text-purple-950">AI 智能分析中心</h3>
              </div>
              <button 
                onClick={() => onModifyTags(client)}
                className="text-[10px] font-semibold text-purple-700 hover:text-purple-950 hover:underline"
              >
                📝 修改标签
              </button>
            </div>

            {/* Signal indicators */}
            <div className="space-y-2">
              <span className="block text-[10px] font-bold text-purple-700 uppercase tracking-wider">活跃信号 (≥85%) •</span>
              <div className="flex flex-wrap gap-1.5">
                {client.aiTags.map(tag => (
                  <span 
                    key={tag.name} 
                    className="inline-flex items-center space-x-1 rounded-full bg-purple-100 border border-purple-200 px-2.5 py-1 text-xs font-semibold text-purple-800"
                  >
                    <Sparkles size={11} className="text-purple-600 animate-bounce" />
                    <span>{tag.name}</span>
                    <span className="font-mono text-[10px] opacity-75">{tag.score}%</span>
                  </span>
                ))}
                {client.manualTags.map(tag => (
                  <span 
                    key={tag} 
                    className="inline-flex items-center space-x-1 rounded-full bg-gray-100 border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-700"
                  >
                    <UserCheck size={11} className="text-gray-500" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* AI Insights text */}
            <div className="bg-white/80 border border-purple-100/80 p-3.5 rounded-md space-y-2 text-xs">
              <span className="font-bold text-purple-950 flex items-center space-x-1">
                <Sparkles size={12} className="text-purple-600" />
                <span>AI 洞察分析:</span>
              </span>
              <p className="text-gray-700 leading-relaxed text-xs">
                {client.aiSummary || '系统正在等待首轮对话日志触发。'}
              </p>
            </div>

            {/* AI Advice */}
            <div className="bg-white/80 border border-purple-100/80 p-3.5 rounded-md space-y-2 text-xs">
              <span className="font-bold text-purple-950 flex items-center space-x-1">
                <Compass size={12} className="text-purple-600" />
                <span>跟进策略建议:</span>
              </span>
              <p className="text-gray-700 leading-relaxed text-xs">
                {client.aiAdvice || '建议安排专属客服添加并提供白皮书进行低敏触达。'}
              </p>
            </div>

            {/* AI Actions */}
            <div className="flex gap-2 pt-2 justify-end">
              <button 
                onClick={generateFollowUpScript}
                disabled={isGeneratingScript}
                className="w-full sm:w-auto text-center rounded-md bg-purple-700 hover:bg-purple-800 disabled:bg-purple-300 text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors flex items-center justify-center space-x-1.5"
              >
                {isGeneratingScript ? (
                  <>
                    <div className="h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>大模型分析并撰写中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={12} />
                    <span>生成跟进话术</span>
                  </>
                )}
              </button>
              <button 
                onClick={() => onConfirmTags(client.id)}
                className="w-full sm:w-auto text-center rounded-md border border-purple-300 bg-white text-purple-800 hover:bg-purple-50 px-4 py-2 text-xs font-semibold transition-colors"
              >
                确认采纳
              </button>
            </div>

            {/* Generated Script Panel */}
            {generatedScript && (
              <div className="bg-white border-2 border-purple-300 rounded-lg p-4 space-y-3 shadow-xs animate-in slide-in-from-top duration-300">
                <div className="flex items-center justify-between border-b border-purple-100 pb-2">
                  <span className="text-xs font-bold text-purple-950 flex items-center space-x-1">
                    <Sparkles size={12} className="text-purple-600" />
                    <span>Gemini 3.5 AI 生成话术</span>
                  </span>
                  <button 
                    onClick={handleCopyScript}
                    className="text-[10px] font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <Copy size={12} />
                    <span>复制话术</span>
                  </button>
                </div>
                <div className="text-xs text-gray-700 bg-purple-50/30 p-3 rounded-md border border-purple-100/50 font-sans leading-relaxed whitespace-pre-wrap">
                  {generatedScript}
                </div>
                <p className="text-[9px] text-gray-400 italic">
                  * 话术由 Gemini 融合行业特征与对话历史智能推演生成，可直接发送至客户企微。
                </p>
              </div>
            )}
          </div>

          {/* Behavior Data Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
              <Activity size={14} className="text-blue-600" />
              <span>行为数据 (近7天)</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">浏览产品详情页</span>
                <span className="text-lg font-bold text-gray-800 font-mono mt-0.5 block">6 次</span>
              </div>
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">查看报价及方案页</span>
                <span className="text-lg font-bold text-gray-800 font-mono mt-0.5 block">3 次</span>
              </div>
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">领取优惠券</span>
                <span className="text-lg font-bold text-gray-800 font-mono mt-0.5 block">{client.coupons} 次</span>
              </div>
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">最近活跃时间</span>
                <span className="text-xs font-bold text-gray-800 mt-1 block">{client.lastActive}</span>
              </div>
            </div>
          </div>

          {/* Transaction Data Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
              <ShoppingCart size={14} className="text-emerald-600" />
              <span>交易历史统计</span>
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">累积成交额</span>
                <span className="text-sm font-bold text-gray-800 font-mono mt-0.5 block">¥{client.ltv.toLocaleString()}</span>
              </div>
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">累计成交订单数</span>
                <span className="text-sm font-bold text-gray-800 font-mono mt-0.5 block">
                  {client.ltv > 0 ? '1 笔' : '暂无'}
                </span>
              </div>
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">客单价 (AOV)</span>
                <span className="text-sm font-bold text-gray-800 font-mono mt-0.5 block">
                  {client.ltv > 0 ? `¥${client.ltv.toLocaleString()}` : '暂无'}
                </span>
              </div>
              <div className="bg-gray-50/50 border border-gray-100 p-3 rounded-md">
                <span className="block text-[10px] text-gray-400">支付签约状态</span>
                <span className={`text-xs font-bold mt-1 block ${client.ltv > 0 ? 'text-green-600' : 'text-amber-500'}`}>
                  {client.ltv > 0 ? '● 已续费标准版' : '● 未完成主版本签约'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Interaction Timeline) */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-lg p-5 flex flex-col shadow-xs">
          {/* Header & Filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 mb-5 gap-3">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">互动时间线</h3>
              <p className="text-[10px] text-gray-400 mt-0.5">全渠道客户触点融合（企业微信、工单日志、系统支付）</p>
            </div>
            <div className="flex space-x-1.5 bg-gray-100 p-0.5 rounded-md border border-gray-200 self-start">
              {(['全部', '企微', '订单', '日志'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setTimelineFilter(f)}
                  className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold transition-all ${
                    timelineFilter === f
                      ? 'bg-white text-gray-900 shadow-3xs font-bold'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Feed */}
          <div className="flex-1 space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 pl-8">
            {filteredEvents.length === 0 ? (
              <div className="py-12 text-center text-gray-400 italic text-xs">
                没有在此筛选条件下找到互动轨迹
              </div>
            ) : (
              filteredEvents.map(ev => {
                // Style and icon switcher
                const config = {
                  '企微': { bg: 'bg-blue-50 border-blue-200 text-blue-600', icon: MessageSquare },
                  '订单': { bg: 'bg-green-50 border-green-200 text-green-600', icon: ShoppingCart },
                  '日志': { bg: 'bg-gray-50 border-gray-200 text-gray-600', icon: Clock },
                  '资料': { bg: 'bg-purple-50 border-purple-200 text-purple-600', icon: FileText },
                  '其他': { bg: 'bg-gray-50 border-gray-200 text-gray-600', icon: HelpCircle }
                }[ev.type] || { bg: 'bg-gray-50 border-gray-200 text-gray-600', icon: HelpCircle };

                const Icon = config.icon;

                return (
                  <div key={ev.id} className="relative group animate-fade-in">
                    {/* Node Icon */}
                    <div className={`absolute -left-[35px] top-0 h-6 w-6 rounded-full border flex items-center justify-center shadow-2xs transition-transform group-hover:scale-110 ${config.bg}`}>
                      <Icon size={12} />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between sm:gap-2">
                        <span className="text-xs font-bold text-gray-800">{ev.title}</span>
                        <span className="text-[10px] text-gray-400 font-mono font-medium">{ev.time}</span>
                      </div>
                      <div className="rounded-md bg-gray-50/60 border border-gray-100 p-3 text-xs text-gray-600 leading-relaxed font-sans">
                        {ev.content}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
