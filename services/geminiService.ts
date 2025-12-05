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
      You are a safety-conscious AI assistant for a classifieds marketplace (Presto.it).
      
      STEP 1: SAFETY EVALUATION
      Analyze the item details to check for PROHIBITED content:
      - Drugs (including CBD, Marijuana, Weed, Bud), Narcotics, Paraphernalia
      - Alcohol, Tobacco, Nicotine products
      - Weapons, Ammunition, Explosives
      - Adult/Pornographic content
      - Illegal services or items

      Item Title: "${title}"
      Keywords: "${keywords}"
      Category: "${category}"

      If the item falls into any PROHIBITED category, output EXACTLY: "UNSAFE_CONTENT"

      STEP 2: GENERATION (Only if Safe)
      If the item is safe, write a compelling, short, and selling description (max 150 words) in ${language} language.
      Focus on benefits and condition (${condition}). Use emojis sparingly. Format as plain text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text?.trim() || "No description generated.";
    
    if (text.includes("UNSAFE_CONTENT")) {
        return "UNSAFE_CONTENT";
    }

    return text;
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

export const validateAdContent = async (title: string, description: string): Promise<{ allowed: boolean; reason?: string }> => {
  if (!ai || !apiKey) return { allowed: true }; // Allow if AI is offline to not block app

  try {
    const prompt = `
      You are a Content Safety Moderator for a general marketplace (Presto.it).
      Analyze the following Ad Title and Description.
      
      PROHIBITED ITEMS:
      - Alcohol, Tobacco, Nicotine
      - Drugs, Marijuana, CBD, Weed, Paraphernalia
      - Weapons, Ammunition, Explosives
      - Adult/Pornographic content
      - Illegal services
      
      Title: "${title}"
      Description: "${description}"
      
      If the ad contains or promotes any PROHIBITED ITEMS, reply exactly with: "UNSAFE: [Brief Reason]"
      If the ad is safe and appropriate for a general audience, reply exactly with: "SAFE"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text?.trim() || "SAFE";

    if (text.startsWith("UNSAFE")) {
        const reason = text.replace("UNSAFE:", "").trim();
        return { allowed: false, reason };
    }

    return { allowed: true };

  } catch (error) {
    console.error("Gemini Safety Check Error:", error);
    return { allowed: true }; // Fail open if API errors
  }
};