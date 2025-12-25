
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiResponse } from "../types";

export const getAIContentAnalysis = async (title: string, description: string): Promise<GeminiResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following video content and provide a summary, keywords, and tone assessment.
      Title: ${title}
      Description: ${description}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A concise 1-sentence summary." },
            tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-5 relevant keywords." },
            sentiment: { type: Type.STRING, description: "One word sentiment (e.g., Exciting, Educational, Calm)." }
          },
          required: ["summary", "tags", "sentiment"],
          propertyOrdering: ["summary", "tags", "sentiment"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as GeminiResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "High-quality video content featuring professional production values.",
      tags: ["Video", "Creative", "Pulse"],
      sentiment: "Professional"
    };
  }
};
