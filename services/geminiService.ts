import { GoogleGenAI } from "@google/genai";
import { Category } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize AI only if key exists to prevent immediate errors
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateAdDescription = async (
  title: string,
  category: Category,
  price: number,
  condition: string,
  keywords: string,
  language: string = 'en'
): Promise<string> => {
  if (!ai || !apiKey) {
    console.warn("API Key is missing. Returning placeholder.");
    return "This is a placeholder description. Please configure your API_KEY to use smart generation.";
  }

  try {
    const prompt = `
      You are an expert copywriter for a classifieds website.
      Write a compelling, short, and selling description (max 150 words) in ${language} language for an item with these details:
      - Item: ${title}
      - Category: ${category}
      - Price: $${price}
      - Condition: ${condition}
      - Keywords/Features: ${keywords}

      Use emojis sparingly. Focus on benefits and condition.
      Format plain text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini API Error (generateAdDescription):", error);
    // Return a generic fallback based on the input to ensure the user isn't stuck
    return `${title} in ${condition} condition. Great value for the price of $${price}. ${keywords ? `Features: ${keywords}.` : ''} Contact for more details.`;
  }
};

export const suggestPrice = async (title: string, category: Category): Promise<string> => {
    if (!ai || !apiKey) return "0";

    try {
        const prompt = `
          Estimate a realistic used price range for a used "${title}" in the category "${category}".
          Return ONLY a single number representing the average estimated price in USD. Do not add currency symbols or text.
          Example output: 150
        `;
    
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });
    
        return response.text?.trim() || "0";
      } catch (error) {
        console.error("Gemini Price Est Error:", error);
        return "0";
      }
}