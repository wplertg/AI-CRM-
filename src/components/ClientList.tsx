import React, { useState } from 'react';
import { Client } from '../types';
import { 
  Search, 
  Plus, 
  Upload, 
  Download, 
  Trash2, 
  ChevronRight, 
  FilterX,
  Sparkles,
  UserCheck,
  ChevronLeft
} from 'lucide-react';

interface ClientListProps {
  clients: Client[];
  onSelectClient: (clientId: string) => void;
  onAddClient: (newClient: Client) => void;
  onDeleteClient: (clientId: string) => void;
  initialTagFilter?: string | null;
  clearInitialTagFilter?: () => void;
}

export default function ClientList({
  clients,
  onSelectClient,
  onAddClient,
  onDeleteClient,
  initialTagFilter,
  clearInitialTagFilter
}: ClientListProps) {
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [sourceFilter, setSourceFilter] = useState('全部');
  const [salesRepFilter, setSalesRepFilter] = useState('全部');
  const [regionFilter, setRegionFilter] = useState('全部');
  
  // Tag Filter state
  const [tagTypeFilter, setTagTypeFilter] = useState<'全部' | 'AI生成' | '人工锁定'>('全部');
  const [activeTagChip, setActiveTagChip] = useState<string | null>(null);

  // Sync initialTagFilter from prop
  React.useEffect(() => {
    if (initialTagFilter) {
      const mapTagToChip = (tagName: string): string => {
        if (tagName === '高意向') return '高意向客户';
        if (tagName === '价格敏感') return '价格敏感客户';
        if (tagName === '流失风险') return '售后风险';
        return tagName;
      };
      setActiveTagChip(mapTagToChip(initialTagFilter));
      if (clearInitialTagFilter) {
        clearInitialTagFilter();
      }
    }
  }, [initialTagFilter, clearInitialTagFilter]);

  // New Client Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newIndustry, setNewIndustry] = useState('企业服务 / SaaS');
  const [newRegion, setNewRegion] = useState('北京朝阳区');
  const [newSource, setNewSource] = useState('线上表单');
  const [newSalesRep, setNewSalesRep] = useState('李娜');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newStatus, setNewStatus] = useState('B级客户');

  // Multi-select state
  const [selectedClientIds, setSelectedClientIds] = useState<string[]>([]);

  // Unique options for filters
  const sources = ['全部', ...Array.from(new Set(clients.map(c => c.source)))];
  const salesReps = ['全部', ...Array.from(new Set(clients.map(c => c.salesRep)))];
  const regions = ['全部', ...Array.from(new Set(clients.map(c => c.region)))];
  const statuses = ['全部', 'VIP客户', 'A级客户', 'B级客户', '普通客户'];

  // Handle clear
  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('全部');
    setSourceFilter('全部');
    setSalesRepFilter('全部');
    setRegionFilter('全部');
    setTagTypeFilter('全部');
    setActiveTagChip(null);
  };

  // Filter logic
  const filteredClients = clients.filter(c => {
    // 1. Search Query
    const matchQuery = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.aiTags.some(t => t.name.includes(searchQuery)) ||
      c.manualTags.some(t => t.includes(searchQuery));

    // 2. Dropdown Filters
    const matchStatus = statusFilter === '全部' || c.status === statusFilter;
    const matchSource = sourceFilter === '全部' || c.source === sourceFilter;
    const matchSalesRep = salesRepFilter === '全部' || c.salesRep === salesRepFilter;
    const matchRegion = regionFilter === '全部' || c.region === regionFilter;

    // 3. Tag Type Filter
    let matchTagType = true;
    if (tagTypeFilter === 'AI生成') {
      matchTagType = c.aiTags.length > 0;
    } else if (tagTypeFilter === '人工锁定') {
      matchTagType = c.manualTags.length > 0;
    }

    // 4. Quick Tag Chip Filter
    let matchTagChip = true;
    if (activeTagChip) {
      matchTagChip = 
        c.aiTags.some(t => t.name === activeTagChip) || 
        c.manualTags.some(t => t === activeTagChip);
    }

    return matchQuery && matchStatus && matchSource && matchSalesRep && matchRegion && matchTagType && matchTagChip;
  });

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedClientIds(filteredClients.map(c => c.id));
    } else {
      setSelectedClientIds([]);
    }
  };

  const handleSelectOne = (clientId: string, checked: boolean) => {
    if (checked) {
      setSelectedClientIds([...selectedClientIds, clientId]);
    } else {
      setSelectedClientIds(selectedClientIds.filter(id => id !== clientId));
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newCompany) return;

    const colors = ['bg-blue-600', 'bg-purple-600', 'bg-emerald-600', 'bg-red-600', 'bg-amber-600', 'bg-indigo-600'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newClient: Client = {
      id: `lead-${Date.now()}`,
      name: newName,
      company: newCompany,
      industry: newIndustry,
      region: newRegion,
      source: newSource,
      salesRep: newSalesRep,
      avatarColor: randomColor,
      email: newEmail || `${newName}@example.com`,
      phone: newPhone || '13900000000',
      status: newStatus,
      aiConfidence: 85,
      aiTags: [
        {
          name: '高潜力',
          score: 85,
          reason: '新注册线索，基础属性完整，待AI实时交互触发。',
          advice: '建议专属客服在4小时内极速跟进。'
        }
      ],
      manualTags: [],
      pv: 1,
      inquiries: 1,
      coupons: 0,
      ltv: 0,
      lastActive: '刚刚',
      lastMessage: '新导入线索档案',
      aiSummary: '该客户刚刚添加，尚在初筛建档阶段。',
      aiAdvice: '安排第一轮企微添加并提供白皮书下载。'
    };

    onAddClient(newClient);
    setIsModalOpen(false);
    
    // Clear form
    setNewName('');
    setNewCompany('');
    setNewEmail('');
    setNewPhone('');
  };

  const handleBulkDelete = () => {
    if (confirm(`确定要删除选中的 ${selectedClientIds.length} 个客户吗？`)) {
      selectedClientIds.forEach(id => onDeleteClient(id));
      setSelectedClientIds([]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Bulk actions bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-2xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索姓名/公司/手机号/标签..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border border-gray-300 pl-9 pr-4 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-gray-400"
          />
        </div>

        {/* Custom Actions */}
        <div className="flex items-center space-x-2">
          {selectedClientIds.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="flex items-center space-x-1 border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded-md text-xs font-semibold transition-colors"
            >
              <Trash2 size={13} />
              <span>删除选中 ({selectedClientIds.length})</span>
            </button>
          )}

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-xs font-semibold shadow-2xs transition-colors"
          >
            <Plus size={14} />
            <span>新增客户</span>
          </button>
          <button className="flex items-center space-x-1 border border-gray-300 bg-white hover:bg-gray-50 px-3 py-2 rounded-md text-xs font-semibold text-gray-700 transition-colors">
            <Upload size={13} />
            <span>批量导入</span>
          </button>
          <button className="flex items-center space-x-1 border border-gray-300 bg-white hover:bg-gray-50 px-3 py-2 rounded-md text-xs font-semibold text-gray-700 transition-colors">
            <Download size={13} />
            <span>数据导出</span>
          </button>
        </div>
      </div>

      {/* Dropdown filters bar */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-2xs">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {/* Status */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">客户等级</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {statuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Source */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">来源渠道</label>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {sources.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Sales Rep */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">所属销售</label>
            <select
              value={salesRepFilter}
              onChange={(e) => setSalesRepFilter(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {salesReps.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Region */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">地域</label>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {regions.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {/* Clear button */}
          <div className="flex items-end justify-end">
            <button
              onClick={handleClearFilters}
              className="w-full md:w-auto inline-flex items-center justify-center space-x-1.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50 active:bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700 transition-colors"
            >
              <FilterX size={14} />
              <span>清除筛选</span>
            </button>
          </div>
        </div>
      </div>

      {/* Segment Type & Quick tags */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white px-4 py-3 rounded-lg border border-gray-200 shadow-2xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-bold text-gray-400">标签类型:</span>
          <div className="flex rounded-md bg-gray-100 p-0.5 border border-gray-200">
            {(['全部', 'AI生成', '人工锁定'] as const).map(type => (
              <button
                key={type}
                onClick={() => setTagTypeFilter(type)}
                className={`rounded-sm px-3 py-1 text-xs font-medium transition-all ${
                  tagTypeFilter === type
                    ? 'bg-white text-gray-900 shadow-3xs font-bold'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Tag Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(() => {
            const defaultTags = ['高意向客户', '价格敏感客户', '复购潜力', '沉睡客户', '售后风险'];
            const tagsToRender = [...defaultTags];
            if (activeTagChip && !defaultTags.includes(activeTagChip)) {
              tagsToRender.push(activeTagChip);
            }
            return tagsToRender.map(tag => {
              const isSelected = activeTagChip === tag;
              const colors = {
                '高意向客户': 'text-purple-700 bg-purple-50 hover:bg-purple-100 border-purple-200',
                '价格敏感客户': 'text-blue-700 bg-blue-50 hover:bg-blue-100 border-blue-200',
                '复购潜力': 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-200',
                '沉睡客户': 'text-amber-700 bg-amber-50 hover:bg-amber-100 border-amber-200',
                '售后风险': 'text-red-700 bg-red-50 hover:bg-red-100 border-red-200',
              }[tag] || 'text-purple-700 bg-purple-50 hover:bg-purple-100 border-purple-200';

              return (
                <button
                  key={tag}
                  onClick={() => setActiveTagChip(isSelected ? null : tag)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-3xs font-bold' 
                      : colors
                  }`}
                >
                  <span>{tag}</span>
                </button>
              );
            });
          })()}
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs table-auto">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/70 text-[10px] uppercase font-bold text-gray-500">
                <th className="py-3 px-4 w-12 min-w-[48px]">
                  <input
                    type="checkbox"
                    checked={filteredClients.length > 0 && selectedClientIds.length === filteredClients.length}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-3.5 w-3.5 cursor-pointer"
                  />
                </th>
                <th className="py-3 px-4 min-w-[180px] w-[220px]">客户基本信息</th>
                <th className="py-3 px-4 min-w-[160px] w-[200px]">AI 智能标签</th>
                <th className="py-3 px-4 min-w-[110px] w-[130px]">动态行为指标 (7D)</th>
                <th className="py-3 px-4 min-w-[100px] w-[120px]">交易状态</th>
                <th className="py-3 px-4 min-w-[200px] w-[280px]">最近交互</th>
                <th className="py-3 px-4 min-w-[80px] w-[90px] text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 italic">
                    没有找到符合筛选条件的客户
                  </td>
                </tr>
              ) : (
                filteredClients.map(c => {
                  const isSelected = selectedClientIds.includes(c.id);
                  return (
                    <tr 
                      key={c.id} 
                      className={`border-b border-gray-100 transition-colors hover:bg-gray-50/50 ${
                        isSelected ? 'bg-blue-50/20' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => handleSelectOne(c.id, e.target.checked)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-3.5 w-3.5"
                        />
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className={`h-9 w-9 rounded-full flex items-center justify-center text-white text-[11px] font-bold shrink-0 whitespace-nowrap tracking-tighter ${c.avatarColor}`}>
                            {c.name.slice(-2)}
                          </div>
                          <div className="min-w-0">
                            <button
                              onClick={() => onSelectClient(c.id)}
                              className="font-bold text-blue-600 hover:underline cursor-pointer text-left whitespace-nowrap block"
                            >
                              {c.name}
                            </button>
                            <div className="text-[10px] text-gray-400 mt-0.5 truncate max-w-[170px]" title={c.company}>
                              {c.company}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1.5 max-w-[190px]">
                          {c.aiTags.map(tag => (
                            <span 
                              key={tag.name} 
                              className="inline-flex items-center space-x-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 border border-purple-100 text-purple-700 whitespace-nowrap shrink-0"
                            >
                              <Sparkles size={8} className="text-purple-500 animate-pulse shrink-0" />
                              <span>{tag.name} {tag.score}%</span>
                            </span>
                          ))}
                          {c.manualTags.map(tag => (
                            <span 
                              key={tag} 
                              className="inline-flex items-center space-x-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 border border-gray-200 text-gray-700 whitespace-nowrap shrink-0"
                            >
                              <UserCheck size={8} className="text-gray-500 shrink-0" />
                              <span>{tag}</span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col space-y-1 text-[11px] font-mono text-gray-700">
                          <div className="whitespace-nowrap">
                            <span className="text-gray-400">PV：</span>
                            <span className="font-bold">{c.pv}</span>
                          </div>
                          <div className="whitespace-nowrap">
                            <span className="text-gray-400">询价：</span>
                            <span className="font-bold">{c.inquiries}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="whitespace-nowrap">
                          <div className="font-semibold text-gray-800">¥{c.ltv.toLocaleString()}</div>
                          <div className="text-[9px] text-gray-400 mt-0.5">累积成交额</div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="max-w-[260px] min-w-[160px]">
                          <div className="truncate text-gray-700 font-medium" title={c.lastMessage}>
                            {c.lastMessage}
                          </div>
                          <div className="text-[9px] text-gray-400 mt-0.5">{c.lastActive}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => onSelectClient(c.id)}
                          className="text-gray-400 hover:text-blue-600 p-1 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center space-x-0.5 whitespace-nowrap"
                        >
                          <span className="text-xs font-semibold">详情</span>
                          <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-gray-100 bg-gray-50/50 px-6 py-4 gap-4">
          <span className="text-xs text-gray-500 font-medium">
            展示 1-{filteredClients.length} 条，共 {filteredClients.length} 条
          </span>
          <div className="flex items-center space-x-1.5">
            <button className="p-1.5 rounded-md border border-gray-300 bg-white text-gray-400 cursor-not-allowed">
              <ChevronLeft size={14} />
            </button>
            <button className="bg-blue-600 text-white font-bold rounded-md px-3 py-1.5 text-xs">
              1
            </button>
            <button className="rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 active:bg-gray-100 font-medium px-3 py-1.5 text-xs">
              2
            </button>
            <button className="rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 active:bg-gray-100 font-medium px-3 py-1.5 text-xs">
              3
            </button>
            <button className="p-1.5 rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 active:bg-gray-100">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Client Dialog Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl animate-in fade-in zoom-in duration-200">
            <div className="border-b border-gray-100 px-6 py-4">
              <h3 className="text-sm font-bold text-gray-900">✨ 新增销售客户/线索</h3>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">姓名 *</label>
                  <input
                    type="text"
                    required
                    placeholder="例如: 张先生"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">所属销售 *</label>
                  <input
                    type="text"
                    required
                    value={newSalesRep}
                    onChange={(e) => setNewSalesRep(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">企业公司全称 *</label>
                <input
                  type="text"
                  required
                  placeholder="例如: 北京智慧蓝图科技有限公司"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">行业门类</label>
                  <input
                    type="text"
                    value={newIndustry}
                    onChange={(e) => setNewIndustry(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">地域</label>
                  <input
                    type="text"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">手机号码</label>
                  <input
                    type="tel"
                    placeholder="139..."
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">来源渠道</label>
                  <input
                    type="text"
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">客户分群等级</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-2.5 py-1.5 text-xs focus:outline-none"
                >
                  <option value="VIP客户">VIP 客户</option>
                  <option value="A级客户">A级 客户</option>
                  <option value="B级客户">B级 客户</option>
                  <option value="普通客户">普通 客户</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-semibold shadow-xs"
                >
                  创建档案
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
