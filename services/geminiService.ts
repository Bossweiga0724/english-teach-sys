import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types.ts";

// Access API_KEY safely. The window.process shim in index.html ensures this doesn't crash.
const API_KEY = process.env.API_KEY || '';

let aiInstance: GoogleGenAI | null = null;

const getAI = (): GoogleGenAI => {
  if (!aiInstance) {
    // If no key is provided, the SDK might throw on instantiation or usage.
    // We handle this gracefully.
    aiInstance = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiInstance;
};

export const createChatSession = (): Chat | null => {
  try {
    const ai = getAI();
    return ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are LinguaFlow, a friendly, encouraging, and highly knowledgeable English language tutor. 
        Your goal is to help the user improve their English skills. 
        Keep answers concise, clear, and helpful. 
        If the user asks for translations, provide them with context.
        If the user makes a grammar mistake, politely correct them and explain why.
        You are witty and sometimes use emojis to keep the mood light.`,
      },
    });
  } catch (error) {
    console.error("Failed to create chat session:", error);
    return null;
  }
};

export const sendMessageToAI = async (chat: Chat | null, message: string): Promise<string> => {
  if (!chat) {
    return "I'm currently offline. Please check your connection or API key configuration.";
  }
  try {
    const response: GenerateContentResponse = await chat.sendMessage({
      message: message
    });
    return response.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I seem to be having trouble connecting to my language center. Please try again in a moment.";
  }
};