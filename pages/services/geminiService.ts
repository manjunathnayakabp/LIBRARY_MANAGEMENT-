
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Strictly following @google/genai initialization guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartSearch = async (query: string, books: any[]) => {
  const prompt = `Given the following library catalog and user query, return a JSON list of the top 3 book IDs that most closely match the user's intent, even if the keywords don't match exactly. Query: "${query}"\n\nCatalog: ${JSON.stringify(books.map(b => ({id: b.id, title: b.title, author: b.author, description: b.description || ''})))}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommended_ids: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    // Fix: Access .text property directly as per guidelines
    return JSON.parse(response.text || '{}').recommended_ids || [];
  } catch (error) {
    console.error("AI Search Error:", error);
    return [];
  }
};

export const getBookSummary = async (title: string, author: string) => {
  const prompt = `Provide a very short, engaging 2-sentence summary of the book "${title}" by ${author}. Focus on the main plot and themes.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Fix: Access .text property directly as per guidelines
    return response.text || "Summary unavailable.";
  } catch (error) {
    return "Summary unavailable.";
  }
};
