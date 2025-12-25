import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ParsedPingData } from '../types';

export const parseNaturalLanguagePing = async (input: string): Promise<ParsedPingData | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "The core task name, concise." },
        category: { 
          type: Type.STRING, 
          enum: ['Health', 'Home', 'Work', 'Finance', 'Relationships', 'Other'],
          description: "The most fitting category." 
        },
        frequency: { 
          type: Type.STRING, 
          enum: ['daily', 'weekly', 'monthly', 'custom'],
          description: "How often the task repeats." 
        },
        time: { 
          type: Type.STRING, 
          description: "Time in HH:mm 24-hour format. Default to '09:00' if not specified." 
        },
      },
      required: ["title", "category", "frequency", "time"],
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Extract structure from this reminder request: "${input}". 
      Infer the category carefully. 
      If the user says "Call Mom", category is Relationships. 
      If "Pay Rent", Finance. 
      If "Drink Water", Health.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const text = response.text;
    if (!text) return null;

    const data = JSON.parse(text) as ParsedPingData;
    return data;

  } catch (error) {
    console.error("Error parsing ping with Gemini:", error);
    return null;
  }
};