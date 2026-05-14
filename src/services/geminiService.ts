import { GoogleGenAI, Type } from "@google/genai";

export interface BrandColor {
  hex: string;
  name: string;
  usage: string;
}

export interface BrandTypography {
  header: {
    font: string;
    description: string;
  };
  body: {
    font: string;
    description: string;
  };
}

export interface BrandIdentity {
  name: string;
  tagline: string;
  personality: string;
  colors: BrandColor[];
  typography: BrandTypography;
  logoPrompt: string;
  secondaryMarkPrompt: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateBrandIdentity(mission: string): Promise<BrandIdentity> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following company mission and generate a high-level strategic brand identity system. 
    Mission: "${mission}"
    
    The output should follow a "3-Layer Learning System" philosophy (Identity, Execution, Learning). 
    The brand voice must be diagnostic, authoritative, and systems-thinking (Avoid "visionary" or "salesy" energy).
    Provide:
    1. A strategic brand name and tagline that sounds like a structural inevitability.
    2. A brand personality statement that emphasizes pattern recognition, composure, and perspective. Use the tone of an internal architecture briefing.
    3. A 5-color hex palette consistent with high-end dark luxury (Obsidian, Gold, Slate, Bone, Canvas).
    4. Two Google Font suggestions (one for headers, one for body text).
    5. A highly detailed prompt for an AI image generator to create a professional, minimalist primary logo in vector style.
    6. A prompt for a secondary brand mark or geometric icon.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          tagline: { type: Type.STRING },
          personality: { type: Type.STRING },
          colors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                hex: { type: Type.STRING },
                name: { type: Type.STRING },
                usage: { type: Type.STRING },
              },
              required: ["hex", "name", "usage"],
            },
          },
          typography: {
            type: Type.OBJECT,
            properties: {
              header: {
                type: Type.OBJECT,
                properties: {
                  font: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["font", "description"],
              },
              body: {
                type: Type.OBJECT,
                properties: {
                  font: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ["font", "description"],
              },
            },
            required: ["header", "body"],
          },
          logoPrompt: { type: Type.STRING },
          secondaryMarkPrompt: { type: Type.STRING },
        },
        required: ["name", "tagline", "personality", "colors", "typography", "logoPrompt", "secondaryMarkPrompt"],
      },
    },
  });

  return JSON.parse(response.text);
}

export async function generateBrandImage(prompt: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      },
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
}
