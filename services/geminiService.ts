
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getStudyAdvice(topic: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بصفتك مستشاراً تعليمياً خبيراً، قدم نصيحة تعليمية موجزة للطلاب حول موضوع: ${topic}. اجعل النصيحة محفزة وباللغة العربية الفصحى.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "واصل الاجتهاد، فالعلم هو مفتاح النجاح المستقبلي.";
  }
}

export async function generateProjectIdea(subject: string) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `اقترح فكرة مشروع تعليمي مبتكر لطلاب المدارس في مادة ${subject}. قدم العنوان ووصفاً مختصراً جداً.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["title", "description"]
          }
        }
      });
      return JSON.parse(response.text.trim());
    } catch (error) {
      console.error("Gemini API Error:", error);
      return { title: "مشروع بحثي", description: "ابحث في المصادر المتوفرة حول موضوع الدرس." };
    }
}
