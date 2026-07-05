import { Client, TimelineEvent, TagRule } from './types';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'lead-001',
    name: '张明远',
    company: '北京星河科技有限公司',
    industry: '企业服务 / SaaS',
    region: '北京朝阳区',
    source: '线上表单',
    salesRep: '李娜',
    avatarColor: 'bg-blue-600',
    email: 'zhangmy@galaxy-tech.com',
    phone: '13812345678',
    status: 'A级客户',
    aiConfidence: 92,
    aiTags: [
      {
        name: '高意向客户',
        score: 92,
        reason: '近7天多次浏览产品和报价页',
        advice: '24小时内联系，重点介绍企业版的核心价值与特惠方案。',
        confirmed: false
      },
      {
        name: '价格敏感客户',
        score: 81,
        reason: '多次询问价格并领取了限时续费优惠券',
        advice: '销售跟进时突出系统的高性价比，可提供批量账号授权优惠折扣。',
        confirmed: false
      },
      {
        name: '重点跟进客户',
        score: 88,
        reason: '符合高意向标准且近期与企微互动极其频繁',
        advice: '销售经理加入重点联合跟进名单，缩短项目决策链路。',
        confirmed: false
      }
    ],
    manualTags: ['老客户', '行业专家', '技术决策者'],
    pv: 142,
    inquiries: 8,
    coupons: 1,
    ltv: 128400,
    lastActive: '今天 10:30',
    lastMessage: '“企业版现在有没有优惠？”',
    aiSummary: '该客户近 7 天浏览产品详情页 6 次，查看报价页 3 次，领取优惠券 1 次，并在沟通中多次询问企业版价格，但尚未下单，因此判断为高意向客户和价格敏感客户。',
    aiAdvice: '建议销售在 24 小时内联系客户，重点介绍企业版的核心价值和当前优惠政策，降低客户决策成本。'
  },
  {
    id: 'lead-002',
    name: '王佳琳',
    company: '北京云鼎教育咨询有限公司',
    industry: '教育培训',
    region: '北京海淀区',
    source: '企微裂变',
    salesRep: '张强',
    avatarColor: 'bg-purple-600',
    email: 'wangjl@yunding-edu.cn',
    phone: '18688889999',
    status: 'VIP客户',
    aiConfidence: 88,
    aiTags: [
      {
        name: '复购潜力',
        score: 88,
        reason: '已购买标准版满1年，且子账号活跃度持续处于90%以上高位',
        advice: '推荐企业扩容版本及增值插件包，可提供老客户专属续约方案。',
        confirmed: true
      }
    ],
    manualTags: ['老客户'],
    pv: 45,
    inquiries: 2,
    coupons: 0,
    ltv: 45000,
    lastActive: '3天前',
    lastMessage: '“高级版的自动化流支持跨系统触发吗？”',
    aiSummary: '客户主账号活跃，且频繁浏览系统的高级自动化控制插件，表明目前标准版功能已触及业务瓶颈。',
    aiAdvice: '推荐其升配企业版，并发放15天高级自动化流免费体验包，促成跨版本加购。'
  },
  {
    id: 'lead-003',
    name: '赵建国',
    company: '北京拓地集团有限公司',
    industry: '房产建筑',
    region: '北京东城区',
    source: '新浪线索',
    salesRep: '王刚',
    avatarColor: 'bg-gray-600',
    email: 'zhaojg@tuodi-group.com',
    phone: '13911223344',
    status: 'B级客户',
    aiConfidence: 95,
    aiTags: [
      {
        name: '沉睡客户',
        score: 95,
        reason: '已连续94天无任何登录行为，且PV、询价等所有动态行为均归零',
        advice: '通过企微或短信发送最新房产行业CRM解决方案白皮书进行低敏触达。',
        confirmed: false
      }
    ],
    manualTags: ['新浪线索'],
    pv: 0,
    inquiries: 0,
    coupons: 0,
    ltv: 0,
    lastActive: '94天未交互',
    lastMessage: '“目前没有上系统计划。”',
    aiSummary: '自2026年4月完成销售初轮对接后，该客户已连续3个月未作响应，系统日志记录活跃度归零，具有极高流失倾向。',
    aiAdvice: '建议销售切换为轻量级关怀跟进，发送季度更新报告或行业标杆研究资料。'
  },
  {
    id: 'lead-004',
    name: '刘思雨',
    company: '北京新能源科技有限公司',
    industry: '新能源',
    region: '北京昌平区',
    source: '百度推广',
    salesRep: '李娜',
    avatarColor: 'bg-red-600',
    email: 'liusy@ev-tech.org',
    phone: '15512349988',
    status: 'A级客户',
    aiConfidence: 97,
    aiTags: [
      {
        name: '售后风险',
        score: 97,
        reason: '1小时前反馈“系统卡顿无法正常运营”，且本周提交了3个高等级工单',
        advice: '建议技术支持和专属客服在1小时内极速联系，安排专家进行专项系统排查。',
        confirmed: false
      }
    ],
    manualTags: [],
    pv: 210,
    inquiries: 12,
    coupons: 2,
    ltv: 32000,
    lastActive: '1小时前',
    lastMessage: '“系统卡顿严重，怎么排查影响正常运营！”',
    aiSummary: '近期由于云端节点维护造成部分地区访问延迟，刘思雨在群聊中表达了极度焦虑情绪，工单处于待处理高危状态。',
    aiAdvice: '极速介入！先行电话安抚，告知排查进度，并申请补偿代金券缓和客情关系。'
  }
];

export const INITIAL_TIMELINE: TimelineEvent[] = [
  {
    id: 'ev-1',
    clientId: 'lead-001',
    type: '企微',
    title: '企微咨询',
    content: '"企业版现在有没有优惠？"',
    time: '2026-06-28 10:30'
  },
  {
    id: 'ev-2',
    clientId: 'lead-001',
    type: '企微',
    title: '企微咨询',
    content: '"如果买 5 个账号价格怎么算？"',
    time: '2026-06-27 15:12'
  },
  {
    id: 'ev-3',
    clientId: 'lead-001',
    type: '日志',
    title: '销售备注 (李娜)',
    content: '客户预算有限，但对系统核心功能（特别是智能公海与自动化标签）比较感兴趣，希望有进一步折扣。',
    time: '2026-06-26 11:20'
  },
  {
    id: 'ev-4',
    clientId: 'lead-001',
    type: '订单',
    title: '订单支付',
    content: '成功续费标准版 1 年，金额 ¥2,999。',
    time: '2026-06-25 09:45'
  },
  {
    id: 'ev-5',
    clientId: 'lead-001',
    type: '日志',
    title: '日志记录',
    content: '系统自动触发：由于企微近期沟通频率提高且浏览量增加，AI 标签引擎正在启动实时分析。',
    time: '2026-06-24 16:30'
  },
  {
    id: 'ev-6',
    clientId: 'lead-001',
    type: '企微',
    title: '企微咨询',
    content: '"请问有详细的 API 文档吗？我们需要与自有的内部数据中心对接。"',
    time: '2026-06-22 14:00'
  },
  {
    id: 'ev-7',
    clientId: 'lead-001',
    type: '资料',
    title: '资料下载',
    content: '通过落地页自主下载了《Nexus CRM 行业解决方案白皮书 v2.0.pdf》。',
    time: '2026-06-20 11:15'
  },
  
  //王佳琳 Timeline
  {
    id: 'ev-8',
    clientId: 'lead-002',
    type: '企微',
    title: '企微咨询',
    content: '"高级版的自动化流支持跨系统触发吗？比如钉钉和飞书。"',
    time: '2026-07-02 11:45'
  },
  {
    id: 'ev-9',
    clientId: 'lead-002',
    type: '日志',
    title: '销售备注 (张强)',
    content: '续约意向积极，但需要说服其管理层增设数据集成节点。',
    time: '2026-07-01 16:30'
  },
  {
    id: 'ev-10',
    clientId: 'lead-002',
    type: '资料',
    title: '资料下载',
    content: '下载了《Nexus CRM 开放平台开发接口调用指南 v1.1》。',
    time: '2026-06-29 09:12'
  },

  // 赵建国 Timeline
  {
    id: 'ev-11',
    clientId: 'lead-003',
    type: '企微',
    title: '企微咨询',
    content: '"目前没有上系统计划，预算全砍了，以后有需要再联系。"',
    time: '2026-04-01 10:20'
  },
  {
    id: 'ev-12',
    clientId: 'lead-003',
    type: '日志',
    title: '系统触发',
    content: '检测到客户连续90天未登录，自动归类为沉睡阶段，分配给流失预警流程。',
    time: '2026-06-30 00:00'
  }
];

export const INITIAL_RULES: TagRule[] = [
  {
    id: 'rule-001',
    name: '沉睡客户逻辑',
    targetTag: '沉睡客户',
    aiSentimentEnabled: true,
    engine: 'Gemini 3.5 Flash',
    promptTemplate: `# 角色：资深 CRM 策略专家\n\n# 任务：基于以下数据分析该客户是否属于真正的“沉睡客户”并预测唤醒概率。\n\n[基础上下文]:\n客户基础资料\n\n[近期活跃度]:\n行为数据_7d\n\n[历史沟通文本]:\n通讯文本流\n\n请输出：1. 沉睡原因分类；2. 推荐唤醒话术模板。`,
    conditions: [
      {
        id: 'cond-1',
        type: '行为表现',
        field: '最近登录',
        operator: '==',
        value: '超过 90 天无登录'
      },
      {
        id: 'cond-2',
        type: '交易行为',
        field: '订单量',
        operator: '==',
        value: '等于 0 笔'
      }
    ]
  }
];
