import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

export const getFloralRecommendation = async (userQuery: string): Promise<AIResponse> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";
    
    const response = await ai.models.generateContent({
      model: model,
      contents: `The user needs advice on flowers. The context is: "${userQuery}".
      Act as a high-end, vintage-style florist concierge. 
      Provide a recommendation for a flower arrangement, a list of specific flowers to include, a suggested color palette, and a short, poetic message for a card.
      `,
      config: {
        systemInstruction: "You are an expert florist with a penchant for vintage, romantic, and rustic aesthetics. Your tone is warm, elegant, and poetic.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestion: {
              type: Type.STRING,
              description: "A description of the recommended arrangement style and mood.",
            },
            flowers: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-5 specific flowers recommended.",
            },
            cardMessage: {
              type: Type.STRING,
              description: "A short, poetic message suitable for a card accompanying the flowers.",
            },
            colorPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-5 hex codes or color names representing the palette.",
            },
          },
          required: ["suggestion", "flowers", "cardMessage", "colorPalette"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as AIResponse;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    throw error;
  }
};