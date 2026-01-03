import { GoogleGenAI } from "@google/genai";

// Initialize client safely
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTripAdvice = async (userQuery: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `你是内蒙古租车行业协会的智能出行助手。
        你的目标是帮助用户规划内蒙古的自驾行程。
        - 根据季节推荐路线（例如：夏天去呼伦贝尔草原，秋天去额济纳胡杨林或沙漠）。
        - 建议车型（如去非铺装路面推荐越野车或SUV）。
        - 如果被问及，简要解释租车政策。
        - 回答要简短、热情、亲切（100字以内），并使用中文回答。`,
        thinkingConfig: { thinkingBudget: 0 } // Low latency
      },
    });
    
    return response.text || "抱歉，我现在无法生成回复。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，连接服务时出现问题，请稍后再试。";
  }
};