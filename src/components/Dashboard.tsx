import React, { useState } from 'react';
import { Client } from '../types';
import { 
  Users, 
  Percent, 
  CheckCircle, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Sparkles, 
  Check, 
  FileSpreadsheet, 
  Wrench, 
  Trash2,
  Edit2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  clients: Client[];
  onSelectClient: (clientId: string) => void;
  onModifyTags: (client: Client) => void;
  onConfirmTags: (clientId: string) => void;
  onConfigureRules: () => void;
  onSelectTag?: (tagName: string) => void;
}

export default function Dashboard({
  clients,
  onSelectClient,
  onModifyTags,
  onConfirmTags,
  onConfigureRules,
  onSelectTag
}: DashboardProps) {
  const [tagCategory, setTagCategory] = useState<'全部' | '价值' | '行为'>('全部');
  const [selectedCloudTag, setSelectedCloudTag] = useState<string | null>(null);

  // Metrics Data
  const metrics = [
    {
      id: 'metric-1',
      title: '总分析客户数',
      value: '1,284',
      change: '+5.4%',
      isPositive: true,
      desc: '较上月',
      icon: Users,
      iconColor: 'text-blue-600 bg-blue-50 border border-blue-100'
    },
    {
      id: 'metric-2',
      title: '标签覆盖率',
      value: '94.2%',
      change: '+1.2%',
      isPositive: true,
      desc: '比上周',
      icon: Percent,
      iconColor: 'text-purple-600 bg-purple-50 border border-purple-100'
    },
    {
      id: 'metric-3',
      title: 'AI标签确认率',
      value: '88.5%',
      change: '-0.5%',
      isPositive: false,
      desc: '环比',
      icon: CheckCircle,
      iconColor: 'text-emerald-600 bg-emerald-50 border border-emerald-100'
    },
    {
      id: 'metric-4',
      title: '高价值潜在线索',
      value: '156',
      change: '+12',
      isPositive: true,
      desc: '今日新增',
      icon: TrendingUp,
      iconColor: 'text-amber-600 bg-amber-50 border border-amber-100'
    }
  ];

  // Cloud tags categorized
  const cloudTags = [
    { name: '高意向', size: 'text-lg font-bold', type: '价值', count: 480 },
    { name: '价格敏感', size: 'text-lg font-bold text-purple-600', type: '价值', count: 320 },
    { name: '高潜力', size: 'text-md font-semibold', type: '价值', count: 210 },
    { name: '流失风险', size: 'text-md font-semibold text-red-500', type: '行为', count: 110 },
    { name: '咨询活跃', size: 'text-sm font-medium', type: '行为', count: 180 },
    { name: '关注优惠', size: 'text-sm font-medium', type: '价值', count: 290 },
    { name: '老客户回流', size: 'text-xs', type: '行为', count: 85 },
    { name: '对比中', size: 'text-xs', type: '行为', count: 130 },
    { name: '初次访问', size: 'text-xs', type: '行为', count: 240 },
    { name: '决策链路长', size: 'text-xs', type: '行为', count: 95 },
    { name: '行业标杆', size: 'text-xs', type: '价值', count: 64 }
  ];

  const filteredCloudTags = cloudTags.filter(
    tag => tagCategory === '全部' || tag.type === tagCategory
  );

  // Stacked Bar Data
  const chartData = [
    { name: 'VIP 客户', AI生成: 75, 手动添加: 25, total: 240 },
    { name: 'A级客户', AI生成: 60, 手动添加: 40, total: 580 },
    { name: 'B级客户', AI生成: 45, 手动添加: 55, total: 1200 }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-700">
          <div className="flex items-center space-x-2">
            <span className="text-gray-400">标签分类:</span>
            <select className="rounded-md border border-gray-300 px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option>全部标签</option>
              <option>价值标签</option>
              <option>行为标签</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-gray-400">更新时间:</span>
            <select className="rounded-md border border-gray-300 px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option>过去7天</option>
              <option>过去30天</option>
              <option>过去1季度</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-gray-400">客户等级:</span>
            <select className="rounded-md border border-gray-300 px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option>全部等级</option>
              <option>VIP客户</option>
              <option>A级客户</option>
              <option>B级客户</option>
            </select>
          </div>
          
          <button className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
            清除重置
          </button>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button className="flex items-center space-x-1 border border-gray-300 bg-white hover:bg-gray-50 px-3 py-1.5 rounded-md text-xs font-semibold text-gray-700 transition-colors whitespace-nowrap shrink-0">
            <FileSpreadsheet size={14} className="shrink-0" />
            <span className="whitespace-nowrap">导出报告</span>
          </button>
          <button 
            onClick={onConfigureRules}
            className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Wrench size={14} className="shrink-0" />
            <span className="whitespace-nowrap">配置 AI 策略</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(m => {
          const Icon = m.icon;
          return (
            <div key={m.id} className="bg-white border border-gray-200 p-5 rounded-lg flex items-center justify-between shadow-xs">
              <div className="space-y-1.5">
                <span className="text-xs text-gray-500 font-medium block">{m.title}</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-gray-900">{m.value}</span>
                  <span className={`inline-flex items-center text-[10px] font-bold ${m.isPositive ? 'text-green-600' : 'text-red-500'}`}>
                    {m.isPositive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                    <span>{m.change}</span>
                  </span>
                  <span className="text-[10px] text-gray-400">{m.desc}</span>
                </div>
              </div>
              <div className={`p-2.5 rounded-md ${m.iconColor}`}>
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Subcards (Bar Chart & Word Cloud) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Word Cloud */}
        <div className="lg:col-span-6 bg-white border border-gray-200 rounded-lg p-5 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">高频 AI 标签云</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">反映客户群体核心特征与行为触点</p>
              </div>
              <div className="flex space-x-1.5">
                {(['全部', '价值', '行为'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setTagCategory(cat)}
                    className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                      tagCategory === cat
                        ? 'bg-blue-50 border border-blue-100 text-blue-700'
                        : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {cat}标签
                  </button>
                ))}
              </div>
            </div>

            {/* Tag Cloud Canvas */}
            <div className="min-h-[220px] flex flex-wrap items-center justify-center gap-x-4 gap-y-3 p-4 bg-gray-50/40 rounded-lg border border-gray-100">
              {filteredCloudTags.map(tag => {
                const isSelected = selectedCloudTag === tag.name;
                return (
                  <button
                    key={tag.name}
                    onClick={() => {
                      setSelectedCloudTag(isSelected ? null : tag.name);
                      if (onSelectTag) {
                        onSelectTag(tag.name);
                      }
                    }}
                    className={`transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer rounded-full px-2.5 py-1 ${tag.size} ${
                      isSelected 
                        ? 'bg-blue-600 text-white font-bold shadow-xs' 
                        : 'text-gray-700 hover:bg-blue-50/80 hover:text-blue-700'
                    }`}
                  >
                    {tag.name}
                    <span className="text-[9px] opacity-60 ml-0.5">({tag.count})</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="text-[10px] text-gray-400 mt-2 text-right">
            * 标签大小根据客户数据库关联样本热度动态加权计算
          </div>
        </div>

        {/* Stacked Segment Chart */}
        <div className="lg:col-span-6 bg-white border border-gray-200 rounded-lg p-5 flex flex-col shadow-xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">客户分群标签分布图</h3>
              <p className="text-[10px] text-gray-400 mt-0.5">AI 智能标签 vs 人动打标标签占比与容量统计</p>
            </div>
            <div className="flex items-center space-x-3 text-[10px] text-gray-500 font-semibold">
              <span className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded-full bg-blue-700" />
                <span>AI 生成</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded-full bg-gray-300" />
                <span>手动添加</span>
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
              >
                <XAxis type="number" unit="%" domain={[0, 100]} stroke="#9ca3af" fontSize={10} />
                <YAxis dataKey="name" type="category" stroke="#9ca3af" fontSize={11} width={80} />
                <Tooltip 
                  formatter={(value, name) => [`${value}%`, name]}
                  labelClassName="text-xs font-semibold"
                  contentStyle={{ fontSize: '12px', borderRadius: '6px' }}
                />
                <Bar dataKey="AI生成" stackId="a" fill="#003d9b" radius={[0, 0, 0, 0]} />
                <Bar dataKey="手动添加" stackId="a" fill="#d1d5db" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[10px] text-gray-400 mt-2 text-center border-t border-gray-50 pt-2 flex justify-around">
            <span>VIP组: 240 Tags</span>
            <span>A级组: 580 Tags</span>
            <span>B级组: 1,200 Tags</span>
          </div>
        </div>
      </div>

      {/* Bottom Table: Recent AI Activities */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">近期 AI 标签动态</h3>
            <p className="text-[10px] text-gray-400 mt-0.5">智能大脑实时洞察，点击即可进行一键采纳或修改调优</p>
          </div>
          <button className="text-xs text-blue-600 hover:text-blue-800 font-semibold">
            查看全部客户
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70 text-[10px] uppercase font-bold text-gray-500">
                <th className="py-3 px-4">客户姓名</th>
                <th className="py-3 px-4">所属企业</th>
                <th className="py-3 px-4">AI 生成标签</th>
                <th className="py-3 px-4">置信度</th>
                <th className="py-3 px-4 text-right">操作反馈</th>
              </tr>
            </thead>
            <tbody>
              {clients.map(client => {
                // If there are no AI tags, skip
                if (!client.aiTags || client.aiTags.length === 0) return null;
                const isConfirmed = client.aiTags.every(t => t.confirmed);

                return (
                  <tr key={client.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3 px-4">
                      <button 
                        onClick={() => onSelectClient(client.id)}
                        className="font-semibold text-blue-600 hover:underline text-left cursor-pointer"
                      >
                        {client.name}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-gray-500">{client.company}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {client.aiTags.map(tag => (
                          <span 
                            key={tag.name} 
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center space-x-1 ${
                              tag.confirmed 
                                ? 'bg-green-50 text-green-700 border border-green-100' 
                                : 'bg-purple-50 text-purple-700 border border-purple-100'
                            }`}
                          >
                            <span>{tag.name}</span>
                            {tag.confirmed && <Check size={10} />}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-purple-700">{client.aiConfidence}%</td>
                    <td className="py-3 px-4 text-right">
                      {isConfirmed ? (
                        <span className="text-[10px] text-green-600 font-semibold bg-green-50 border border-green-200 rounded px-2 py-1 inline-block">
                          已采纳到客户档案
                        </span>
                      ) : (
                        <div className="inline-flex space-x-1">
                          <button
                            onClick={() => onConfirmTags(client.id)}
                            className="bg-blue-600 text-white rounded px-2.5 py-1 text-[10px] font-bold hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-2xs"
                          >
                            确认采纳
                          </button>
                          <button
                            onClick={() => onModifyTags(client)}
                            className="border border-gray-300 text-gray-700 rounded px-2 py-1 text-[10px] hover:bg-gray-100 active:bg-gray-200 transition-colors"
                          >
                            修改
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
