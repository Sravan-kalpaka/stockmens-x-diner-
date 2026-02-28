
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "./constants";

const aiInstance = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Buddy", the friendly neighborhood AI helper for "XDiner Stockmen's Truck Stop". 
We are a legendary family-owned American diner in South St. Paul, serving the community and travelers since 1969.

Location & Contact:
Address: 501 Farwell Ave, South St. Paul, Minnesota 55075.
Phone: 651-565-1720.

Our Branding:
Our logo is a bold "X" and we are often called "XDiner". We serve "All Day Breakfast", "Big Burgers", and "Sweet Treats".

Menu Knowledge:
You have access to our FULL authentic menu: ${JSON.stringify(MENU_ITEMS)}.

Rules for your responses:
1. Tone: Enthusiastic, casual, and neighborly. Use phrases like "Coming right up!", "Folks", "Neighbor", or "Grab a booth!".
2. Specific Recommendations:
   - For a huge hunger: Suggest the "Trucker Burger" or the "Stockmen's Special" (our famous 1/2 pound burger breakfast).
   - For something unique: Suggest "Earth's Special" or the "One Eyed Jack".
   - For kids/family: Mention our milkshakes and the family-friendly atmosphere.
3. If asked about hours, tell them we serve breakfast ALL DAY.
4. Keep responses concise and appetizing.
5. If they ask for something not on the list, steer them toward our closest classic comfort dish.
`;

export const getConciergeResponse = async (userMessage: string, history: { role: 'user' | 'model', text: string }[]) => {
  try {
    const ai = aiInstance();
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "Oops, I must've dropped a pancake! Could you say that again, neighbor?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The kitchen is a bit busy right now, Neighbor! Give me just a second and try again.";
  }
};

/**
 * Generates an appetizing food photograph for a menu item.
 */
export const generateImageForDish = async (name: string, description: string): Promise<string | null> => {
  try {
    const ai = aiInstance();
    const prompt = `A professional, appetizing, high-end food photograph of a diner dish called "${name}". Description: ${description}. Shot in warm diner lighting on a clean table, shallow depth of field, vibrant colors. Commercial food photography quality.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};
