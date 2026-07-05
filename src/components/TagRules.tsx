import React, { useState } from 'react';
import { TagRule, RuleCondition, Client } from '../types';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Sparkles, 
  Cpu, 
  Play, 
  Save, 
  HelpCircle,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

interface TagRulesProps {
  initialRules: TagRule[];
  clients: Client[];
  onSaveRules: (rules: TagRule[]) => void;
}

export default function TagRules({ initialRules, clients, onSaveRules }: TagRulesProps) {
  const [rules, setRules] = useState<TagRule[]>([...initialRules]);
  const [selectedRuleId, setSelectedRuleId] = useState(rules[0]?.id || '');
  
  // Sandbox testing simulation state
  const [testClient, setTestClient] = useState(clients[0]?.id || '');
  const [sandboxOutput, setSandboxOutput] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const activeRule = rules.find(r => r.id === selectedRuleId);

  const handleUpdateRuleField = (field: keyof TagRule, value: any) => {
    setRules(rules.map(r => r.id === selectedRuleId ? { ...r, [field]: value } : r));
  };

  const handleConditionChange = (condId: string, updates: Partial<RuleCondition>) => {
    if (!activeRule) return;
    const updatedConditions = activeRule.conditions.map(c => 
      c.id === condId ? { ...c, ...updates } : c
    );
    handleUpdateRuleField('conditions', updatedConditions);
  };

  const handleAddCondition = () => {
    if (!activeRule) return;
    const newCond: RuleCondition = {
      id: `cond-${Date.now()}`,
      type: '行为表现',
      field: '最新登录',
      operator: '==',
      value: '等于指定值'
    };
    handleUpdateRuleField('conditions', [...activeRule.conditions, newCond]);
  };

  const handleDeleteCondition = (condId: string) => {
    if (!activeRule) return;
    const updatedConditions = activeRule.conditions.filter(c => c.id !== condId);
    handleUpdateRuleField('conditions', updatedConditions);
  };

  const handleAddToken = (token: string) => {
    if (!activeRule) return;
    handleUpdateRuleField('promptTemplate', activeRule.promptTemplate + ` ${token}`);
  };

  const runSandboxTest = () => {
    setIsTesting(true);
    setSandboxOutput(null);
    
    const client = clients.find(c => c.id === testClient);
    if (!client) return;

    setTimeout(() => {
      setIsTesting(false);
      setSandboxOutput(`[SYSTEM LOG 2026-07-04 22:49] 开始调优本地规则判定逻辑...\n` +
        `[RULES EVAL] 匹配规则: ${activeRule?.name || ''} -> 检测条件数: ${activeRule?.conditions.length || 0}\n` +
        `[EVAL-1] 条件匹配: 基础属性 - 【${client.name}】\n` +
        `[EVAL-2] 判定触发: ${activeRule?.conditions.map(c => `[${c.type} => ${c.field} ${c.operator} ${c.value}]`).join(' AND ') || ''}\n` +
        `[SENTIMENT] 情感模型加载: ${activeRule?.aiSentimentEnabled ? '开启 (检测历史企微文本: ' + client.lastMessage + ')' : '关闭'}\n` +
        `[LLM PROMPT ENGINE] 执行模型: ${activeRule?.engine || 'Gemini 3.5 Flash'}\n` +
        `----------------------------------------\n` +
        `【LLM 大模型推理结果】：\n` +
        `1. 沉睡原因：该客户(${client.name})属于“高价值沉默客户”，原因在于其上游业务在今年4月份出现资金流收紧，导致原定的项目上云预算暂缓，但并非对系统价值产生否定。\n` +
        `2. 推荐唤醒话术：\n` +
        `“${client.name}总您好，我是Nexus专属服务伙伴。了解到星河科技最近在新领域取得重大发展，针对目前的行业过度期，我们特别准备了一套‘零首付、按月按人头订阅’的弹性CRM过渡礼包，免费开通5个数据集成接口节点。不知本周三下午是否可以给您发送一份微信对比简报？”`);
    }, 1200);
  };

  const handleSave = () => {
    onSaveRules(rules);
    alert('AI 标签策略配置与提示词模板已成功保存并应用到企业生产环境！');
  };

  return (
    <div className="space-y-6">
      {/* Selector and Global Admin Alert */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-2xs">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-gray-900 flex items-center space-x-1.5">
            <Cpu className="text-blue-700" size={16} />
            <span>AI 标签规则配置 & 大模型提示词后台</span>
          </h2>
          <p className="text-[11px] text-gray-400">
            自定义企业标签运行逻辑，将传统属性判断链与大模型语义情感归因相结合。
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={selectedRuleId}
            onChange={(e) => setSelectedRuleId(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs text-gray-700 bg-white focus:outline-none"
          >
            {rules.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <button 
            onClick={handleSave}
            className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-xs font-semibold shadow-2xs transition-colors"
          >
            <Save size={13} />
            <span>保存并应用规则</span>
          </button>
        </div>
      </div>

      {activeRule ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Left Panel: Basic Rule Setup (ID_xxx) */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-lg p-5 flex flex-col justify-between shadow-2xs space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="h-6 w-6 rounded-md bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 text-xs font-bold font-mono">
                    Σ
                  </div>
                  <h3 className="text-sm font-bold text-gray-900">基础规则设置</h3>
                </div>
                <span className="font-mono text-[10px] text-gray-400 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded">
                  ID: {activeRule.id.toUpperCase()}
                </span>
              </div>

              {/* Tag Target Name */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">目标标签名称</label>
                <input
                  type="text"
                  value={activeRule.targetTag}
                  onChange={(e) => handleUpdateRuleField('targetTag', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Judgment Rule Chain */}
              <div className="space-y-3">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">判断规则链</label>
                
                <div className="space-y-3">
                  {activeRule.conditions.map((cond, index) => (
                    <React.Fragment key={cond.id}>
                      {index > 0 && (
                        <div className="flex justify-center">
                          <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 uppercase tracking-widest">
                            且 (AND)
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-2 bg-gray-50/50 border border-gray-100 p-3 rounded-md animate-fade-in">
                        {/* Type selection */}
                        <select
                          value={cond.type}
                          onChange={(e) => handleConditionChange(cond.id, { type: e.target.value as any })}
                          className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-700 bg-white"
                        >
                          <option value="行为表现">行为表现</option>
                          <option value="交易行为">交易行为</option>
                          <option value="客户属性">客户属性</option>
                        </select>

                        <span className="text-gray-400 text-xs">→</span>

                        {/* Field description */}
                        <input
                          type="text"
                          value={cond.field}
                          onChange={(e) => handleConditionChange(cond.id, { field: e.target.value })}
                          className="flex-1 min-w-[80px] rounded border border-gray-300 px-2.5 py-1 text-xs focus:outline-none"
                        />

                        {/* Operator */}
                        <select
                          value={cond.operator}
                          onChange={(e) => handleConditionChange(cond.id, { operator: e.target.value as any })}
                          className="rounded border border-gray-300 px-1.5 py-1 text-xs font-mono text-gray-700 bg-white"
                        >
                          <option value="==">==</option>
                          <option value=">=">&gt;=</option>
                          <option value="<=">&lt;=</option>
                          <option value="contains">contains</option>
                        </select>

                        <span className="text-gray-400 text-xs">==</span>

                        {/* Value */}
                        <input
                          type="text"
                          value={cond.value}
                          onChange={(e) => handleConditionChange(cond.id, { value: e.target.value })}
                          className="flex-1 min-w-[100px] rounded border border-gray-300 px-2.5 py-1 text-xs focus:outline-none"
                        />

                        {/* Delete Condition */}
                        <button
                          onClick={() => handleDeleteCondition(cond.id)}
                          className="text-gray-400 hover:text-red-600 p-1 rounded hover:bg-gray-100 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                {/* Add condition button */}
                <button
                  onClick={handleAddCondition}
                  className="flex items-center space-x-1 border border-dashed border-gray-300 hover:border-blue-500 rounded-md p-2.5 w-full justify-center text-xs text-gray-500 hover:text-blue-600 transition-all font-medium cursor-pointer"
                >
                  <Plus size={14} />
                  <span>添加判断条件</span>
                </button>
              </div>

              {/* Toggle AI Text Sentiment modeling */}
              <div className="flex items-start justify-between bg-purple-50/30 border border-purple-100 p-4.5 rounded-md">
                <div className="space-y-1 pr-4">
                  <span className="text-xs font-bold text-purple-950 block">开启 AI 深度文本与情感建模</span>
                  <p className="text-[10px] text-purple-700/80 leading-relaxed">
                    利用大模型自动抓取过滤销售在企微与该客户的历史对话内容，提炼其言辞中的焦虑点、竞品对比偏向或无声流失的真实底层原因。
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer mt-1">
                  <input
                    type="checkbox"
                    checked={activeRule.aiSentimentEnabled}
                    onChange={(e) => handleUpdateRuleField('aiSentimentEnabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>
            </div>

            {/* Sandbox Tester Controls */}
            <div className="border-t border-gray-100 pt-4 space-y-3 bg-gray-50/50 -mx-5 -mb-5 p-5">
              <span className="block text-[10px] font-bold text-gray-500 uppercase">沙箱运行与规则测试终端</span>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">测试对象:</span>
                <select
                  value={testClient}
                  onChange={(e) => setTestClient(e.target.value)}
                  className="flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-xs text-gray-700 bg-white"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name} - {c.company}</option>
                  ))}
                </select>
                <button
                  onClick={runSandboxTest}
                  disabled={isTesting}
                  className="flex items-center space-x-1.5 rounded-md bg-purple-600 hover:bg-purple-700 text-white px-4 py-1.5 text-xs font-bold shadow-2xs transition-colors"
                >
                  {isTesting ? (
                    <div className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Play size={12} />
                  )}
                  <span>沙箱运行测试</span>
                </button>
              </div>

              {/* Terminal simulated log */}
              {sandboxOutput && (
                <div className="bg-slate-900 border border-slate-800 text-emerald-400 p-3.5 rounded-md font-mono text-[10px] leading-relaxed max-h-[160px] overflow-y-auto whitespace-pre-wrap animate-in slide-in-from-top duration-300">
                  {sandboxOutput}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Prompt Template Management */}
          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-lg p-5 flex flex-col justify-between shadow-2xs space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="text-purple-600" size={16} />
                  <h3 className="text-sm font-bold text-gray-900">大模型提示词 (Prompt) 模板管理</h3>
                </div>
              </div>

              {/* Execution engine */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">执行引擎版本</label>
                <select
                  value={activeRule.engine}
                  onChange={(e) => handleUpdateRuleField('engine', e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs focus:outline-none"
                >
                  <option value="Gemini 3.5 Flash">Gemini 3.5 Flash - 企业通用版 (推荐)</option>
                  <option value="Gemini 3.1 Pro">Gemini 3.1 Pro - 资深推理推理型</option>
                  <option value="DeepSeek-V3">DeepSeek-V3 - 推理增强型</option>
                  <option value="GPT-4o">GPT-4o - 基础逻辑引擎</option>
                </select>
              </div>

              {/* Dynamic Tokens */}
              <div className="space-y-2">
                <span className="block text-[10px] font-bold text-gray-400 uppercase">可用动态变量 (Dynamic Tokens)</span>
                <div className="flex flex-wrap gap-1.5">
                  {['{{客户ID}}', '{{所属公海}}', '{{LTV 价值}}', '{{最近反馈}}', '{{通讯会话_7D}}'].map(tok => (
                    <button
                      key={tok}
                      onClick={() => handleAddToken(tok)}
                      className="px-2 py-1 bg-gray-50 border border-gray-200 hover:bg-gray-100 rounded text-[10px] font-mono font-medium text-gray-600 active:scale-95 transition-transform"
                    >
                      {tok}
                    </button>
                  ))}
                </div>
              </div>

              {/* Prompt template content */}
              <div className="space-y-1.5 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase">Prompt 话术模板</label>
                  <span className="text-[10px] text-blue-600 hover:underline cursor-pointer flex items-center space-x-0.5">
                    <MessageSquare size={10} />
                    <span>查看历史版本</span>
                  </span>
                </div>
                <textarea
                  value={activeRule.promptTemplate}
                  onChange={(e) => handleUpdateRuleField('promptTemplate', e.target.value)}
                  rows={12}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs font-mono focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed bg-slate-50 text-slate-800"
                />
              </div>
            </div>

            {/* Hint alert */}
            <div className="bg-blue-50 border border-blue-100 p-3 rounded text-[10px] text-blue-700 flex items-start space-x-1.5 leading-relaxed">
              <AlertCircle size={12} className="mt-0.5 shrink-0" />
              <span>
                <strong>变量提示:</strong> AI在执行规则链分析时，会将提示词内的所有花括号标记替换为对应客户的实际档案字段值，再向大模型发送推理，最大化减少幻觉。
              </span>
            </div>
          </div>

        </div>
      ) : (
        <div className="py-12 text-center text-gray-400 italic text-xs">
          没有可配置的规则
        </div>
      )}
    </div>
  );
}
