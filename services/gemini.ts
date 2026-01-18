
import { GoogleGenAI, Type } from "@google/genai";
import { BirthData, EsotericReport } from "../types";

export const generateEsotericReport = async (data: BirthData) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const isMasterData = 
    data.date === '1994-01-21' && 
    data.location.toLowerCase().includes('caracas') && 
    (data.time === '10:12' || data.time === '10:14');

  const focusMode = data.isHeliocentric ? 'HELIOCENTRIC' : 'GEOCENTRIC';
  
  const prompt = `
    Acts as an advanced Astrological Engine and Esoteric Scholar. 
    Analyze the birth chart for ${data.name} born on ${data.date} at ${data.time} in ${data.location} (${focusMode}).
    
    ${isMasterData ? `
    SPECIAL EXCEPTION: This is the MASTER CHART (Jan 21, 1994, Caracas).
    - Archetype: "Guerrero Espiritual".
    - Ray Architecture: Soul 7, Personality 5, Mental 5, Astral 2, Physical 7.
    - DNA Strands: Include "Orden Ceremonial" and "Síntesis Psíquica".
    ` : ''}

    Return a JSON object exactly matching the schema. Keep all text concise and professional. 
    Total text length must be manageable (max 100-150 words per long field).
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          monadicRayNumber: { type: Type.INTEGER, description: "1 to 7" },
          soulRayNumber: { type: Type.INTEGER, description: "1 to 7" },
          personalityRayNumber: { type: Type.INTEGER, description: "1 to 7" },
          starseedOrigin: { type: Type.STRING },
          ashram: { type: Type.STRING },
          karmicLessons: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Max 3 strings" },
          akashicOverview: { type: Type.STRING, description: "Max 100 words" },
          fixedStars: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Max 4 stars" },
          ascendant: { type: Type.STRING },
          midheaven: { type: Type.STRING },
          isMasterChart: { type: Type.BOOLEAN },
          rectificationDiff: { type: Type.STRING },
          initiaticSynthesis: { type: Type.STRING, description: "Max 120 words" },
          initialWorkAnalysis: { type: Type.STRING, description: "Max 120 words" },
          archetype: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              weapon: { type: Type.STRING },
              ability: { type: Type.STRING },
              description: { type: Type.STRING, description: "Max 60 words" }
            }
          },
          soulArchitecture: {
            type: Type.OBJECT,
            properties: {
              mentalRay: { type: Type.INTEGER },
              astralRay: { type: Type.INTEGER },
              physicalRay: { type: Type.INTEGER }
            }
          },
          logiaBlanca: {
            type: Type.OBJECT,
            properties: {
              level: { type: Type.STRING },
              role: { type: Type.STRING },
              description: { type: Type.STRING, description: "Max 80 words" }
            }
          },
          primordialOrigins: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                activation: { type: Type.STRING },
                description: { type: Type.STRING, description: "Max 40 words" },
                karma: { type: Type.STRING, description: "Max 40 words" },
                traits: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Max 3 traits" }
              }
            }
          },
          starseedDNA: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING, description: "Max 80 words" },
              strands: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    origin: { type: Type.STRING },
                    function: { type: Type.STRING },
                    consciousness: { type: Type.STRING },
                    ray: { type: Type.INTEGER }
                  }
                }
              }
            }
          },
          planets: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                symbol: { type: Type.STRING },
                degree: { type: Type.NUMBER },
                sign: { type: Type.STRING },
                signDegree: { type: Type.INTEGER },
                minutes: { type: Type.INTEGER },
                house: { type: Type.INTEGER },
                isRetrograde: { type: Type.BOOLEAN },
                esotericMeaning: { type: Type.STRING, description: "Max 40 words" },
                rayAssignment: { type: Type.INTEGER }
              },
              required: ["name", "symbol", "degree", "sign", "signDegree", "minutes", "house"]
            }
          }
        },
        required: ["monadicRayNumber", "soulRayNumber", "personalityRayNumber", "starseedOrigin", "ashram", "karmicLessons", "akashicOverview", "fixedStars", "planets", "ascendant", "midheaven", "initiaticSynthesis", "logiaBlanca", "primordialOrigins", "starseedDNA"]
      }
    }
  });

  const text = response.text.trim();
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("JSON Parse Error. Raw response:", text);
    throw new Error("Failed to parse celestial records. The stream might have been interrupted.");
  }
};

export const analyzeWorkService = async (workText: string, report: EsotericReport) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze this professional context: "${workText}"
    Through the lens of this Esoteric Report:
    - Soul Ray: ${report.soulRay.number} (${report.soulRay.name})
    - Ashram: ${report.ashram}
    - Is Master Chart: ${report.isMasterChart}

    Provide a concise, deep paragraph in Spanish (max 100 words) using initiatic terminology.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt
  });

  return response.text;
};

export const chatWithAkashicRecords = async (history: { role: string, parts: { text: string }[] }[], message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are an Akashic Records guide. Be concise, wise, and compassionate. Focus on soul evolution and the Seven Rays. Max 100 words per response."
    }
  });
  
  const response = await chat.sendMessage({ message });
  return response.text;
};
