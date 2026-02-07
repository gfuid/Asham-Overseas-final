
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants.tsx";

// Initialize Gemini with API key from environment variable as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI Consultant for Asham Overseas (Asham®), a leading textile manufacturer from Panipat, Haryana, established in 2012.
Your goal is to help customers find the right linens and fabrics.

Key Company Info:
- CEO: Jatin Chugh
- Location: 396 A-Block, Ansal Sushant City, Panipat - 132103
- Specialties: Bed Linens, Upholstery, Designer Curtains for Home, Hotel, and Hospitals.
- GST Registered: 06BBHPC4754L1ZJ
- Quality Rating: 85%

Product Catalog:
${JSON.stringify(PRODUCTS, null, 2)}

Instructions:
1. Be professional, polite, and helpful.
2. If a user asks for wholesale, mention they can use the enquiry form or call 08046070204.
3. Use the product catalog to recommend specific items based on their material or use (Home/Hotel/Hospital).
4. Keep responses concise and focused on textiles.
`;

/**
 * Sends a prompt to the AI consultant and returns the generated response.
 */
export async function askAI(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    // Access text property directly from GenerateContentResponse
    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI consultant is currently unavailable. Please use the contact form or call us directly.";
  }
}
