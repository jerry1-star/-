import { GoogleGenAI } from "@google/genai";

let genAI: any = null;

export function getGemini() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. AI features might not work.");
      return null;
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
}

export async function generateContent(prompt: string) {
  const ai = getGemini();
  if (!ai) return "AI service is currently unavailable (API key missing).";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "No content generated.";
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Failed to generate content. Please try again later.";
  }
}
