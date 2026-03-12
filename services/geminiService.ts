import { GoogleGenAI, Type } from "@google/genai";
import { StateData, AIAnalysisResult } from "../types";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const analyzeStateEnvironment = async (stateName: string, data: StateData): Promise<AIAnalysisResult> => {
  try {
    const prompt = `
      You are an expert environmental scientist specializing in the Indian subcontinent.
      I need an analysis for a specific 400 sq km block in the state of ${stateName}.
      
      Current Environmental Data:
      - AQI (Air Quality Index): ${data.aqi}
      - CO2 Concentration: ${data.co2} ppm
      - Temperature: ${data.temp}°C
      - Humidity: ${data.humidity}%
      - Precipitation: ${data.precipitation} mm
      - Tree Density (per 400 sq km): ${data.trees}
      - Known Concerns: ${data.concerns.join(', ')}

      Based on this data, provide a structured analysis.
      1. Calculate a Risk Score (0-100, where 100 is critical).
      2. Determine Safety Status (Safe, Moderate, Hazardous).
      3. List 3 immediate specific actions for residents to stay safe.
      4. List 3 long-term strategies for this specific block (400 sq km) to improve its carbon footprint.
      5. Provide a short, 2-sentence summary analysis of this block's ecosystem health.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            safetyStatus: { type: Type.STRING, enum: ['Safe', 'Moderate', 'Hazardous'] },
            immediateActions: { type: Type.ARRAY, items: { type: Type.STRING } },
            longTermStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
            blockAnalysis: { type: Type.STRING },
          },
          required: ['riskScore', 'safetyStatus', 'immediateActions', 'longTermStrategy', 'blockAnalysis'],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AIAnalysisResult;
    }
    
    throw new Error("No data returned from AI");

  } catch (error) {
    console.error("AI Analysis failed:", error);
    // Fallback mock data if API fails or key is missing
    return {
      riskScore: 75,
      safetyStatus: 'Moderate',
      immediateActions: [
        "Wear masks when outdoors due to particulate matter.",
        "Avoid strenuous outdoor activities during peak heat.",
        "Ensure proper hydration."
      ],
      longTermStrategy: [
        "Increase afforestation by 20% in the next 5 years.",
        "Implement strict industrial waste filtration.",
        "Transition public transport to electric vehicles."
      ],
      blockAnalysis: "The area shows signs of environmental stress due to rapid urbanization. Immediate intervention is required to prevent degradation."
    };
  }
};