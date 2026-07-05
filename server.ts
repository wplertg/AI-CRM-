import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Initialize Express app
const app = express();
const PORT = 3000;

app.use(express.json());

// Helper function to lazily initialize GoogleGenAI safely
let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// API endpoint: Generate high-fidelity customer follow-up scripts using Gemini
app.post('/api/generate-script', async (req, res) => {
  const { clientName, company, industry, tags, recentMessage, behavior } = req.body;

  try {
    const ai = getAI();
    if (!ai) {
      // Graceful fallback if no actual API key is active
      console.warn('GEMINI_API_KEY not configured or placeholder detected. Returning high-quality simulated response.');
      const fallbackScript = `【智能推荐跟进话术】

您好，${clientName}总！我是 Nexus CRM 团队的小助手。

我们注意到贵司（${company}）近期对 ${industry} 领域的数字化转型方案非常关注，且有多次产品详情及报价方案浏览。了解到您目前具有 [${tags}] 的考量。

结合您最近提到的疑问：“${recentMessage}”，我们专门为您申请了新客户专享的 API 联合集成包。不知周三或周四下午 14:00 左右，是否可以跟您约一个 10 分钟的简短连线，为您分享下同类型客户的落地演练？

祝您生活愉快，工作顺遂！`;
      return res.json({ script: fallbackScript });
    }

    // Call actual Gemini API with structured corporate strategy rules
    const systemPrompt = `你是一个资深的 CRM 企业客户经营与销售转化策略专家。你的任务是根据给出的客户基础资料、最新沟通文本、动态行为特征以及 AI 智能标签属性，量身定制出一份极具说服力、专业且充满温度的企业微信(企微)客户沟通/跟进话术。
话术风格：
1. 绝对严谨、专业、极简，避免过多的冗余修饰。
2. 重点突出对客户痛点的共鸣（如高意向度、价格敏感、对比竞品、售后风险等特点）。
3. 包含明确且低压力的销售下一步行动倡议(Call to Action)，比如推荐下载案例、白皮书或预约10分钟专家演示。
4. 使用中文输出，排版优美，分段合理。`;

    const userPrompt = `客户资料：
- 姓名：${clientName}
- 目标企业：${company}
- 行业领域：${industry}
- AI智能特征：${tags}
- 动态行为：${behavior}
- 最近咨询文本：${recentMessage}

请根据这些指标，为我量身撰写一段最实用的企微销售跟进话术。`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    const scriptText = response.text;
    if (scriptText) {
      res.json({ script: scriptText.trim() });
    } else {
      throw new Error('Empty response from model');
    }
  } catch (error: any) {
    console.error('Gemini API execution failed:', error);
    res.status(500).json({ error: 'Failed to generate script via LLM', details: error.message });
  }
});

// Configure Vite middleware for development or Serve static build for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
