export interface Client {
  id: string;
  name: string;
  company: string;
  industry: string;
  region: string;
  source: string;
  salesRep: string;
  avatarColor: string;
  email: string;
  phone: string;
  status: string; // 'A级客户' | 'B级客户' | 'VIP客户' | '普通客户'
  
  // AI Metrics
  aiConfidence: number; // e.g. 92
  aiTags: Array<{ name: string; score: number; reason: string; advice: string; confirmed?: boolean }>;
  manualTags: string[];
  
  // Behavioral & Engagement metrics
  pv: number;
  inquiries: number;
  coupons: number;
  ltv: number;
  lastActive: string;
  lastMessage: string;
  
  // Custom AI analysis text
  aiSummary?: string;
  aiAdvice?: string;
}

export interface TimelineEvent {
  id: string;
  clientId: string;
  type: '企微' | '订单' | '日志' | '资料' | '其他';
  title: string;
  content: string;
  time: string;
}

export interface RuleCondition {
  id: string;
  type: '行为表现' | '交易行为' | '客户属性';
  field: string;
  operator: '==' | '>=' | '<=' | 'contains';
  value: string;
}

export interface TagRule {
  id: string;
  name: string;
  targetTag: string;
  conditions: RuleCondition[];
  aiSentimentEnabled: boolean;
  engine: string;
  promptTemplate: string;
}
