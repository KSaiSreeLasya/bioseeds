
import { GoogleGenAI, Type } from "@google/genai";
import { HealthConsultationResponse } from "../types";

export const getHealthConsultation = async (query: string): Promise<HealthConsultationResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user has the following health concern or question: "${query}". 
    Provide a professional, science-backed response focusing on gut health and microbiome science. 
    Do not give medical diagnosis. Frame the answer around the concept of "BioSeed", a premium synbiotic.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "A concise summary of the health concept discussed.",
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of actionable lifestyle or nutritional recommendations.",
          },
          scientificContext: {
            type: Type.STRING,
            description: "A brief scientific explanation of the microbiome's role in this specific concern.",
          }
        },
        required: ["summary", "recommendations", "scientificContext"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text.trim());
};
