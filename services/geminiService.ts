
import { GoogleGenAI, Type } from "@google/genai";
import { SlideContent } from "../types";

export const generateCarouselContent = async (topic: string): Promise<Partial<SlideContent>[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `أنشئ محتوى لكاروسيل مكون من 3 شرائح حول موضوع: "${topic}". 
    يجب أن يكون الأسلوب مهنيًا وموجهًا للمجتمع السعودي.
    كل شريحة يجب أن تحتوي على: عنوان فرعي، عنوان رئيسي، قائمة مزايا، وقائمة تخصصات/متطلبات.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            badgeText: { type: Type.STRING },
            headerTitle: { type: Type.STRING },
            mainTitle: { type: Type.STRING },
            subTitle: { type: Type.STRING },
            benefitsHeader: { type: Type.STRING },
            benefits: { type: Type.ARRAY, items: { type: Type.STRING } },
            requirementsHeader: { type: Type.STRING },
            requirements: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["mainTitle", "benefits", "requirements"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    return [];
  }
};
