import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { StudentProfile } from "../types";
import { generateSystemInstruction } from "../constants";

// Retrieve API Key safely
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API_KEY is missing from environment variables.");
    return "";
  }
  return key;
};

class GeminiService {
  private ai: GoogleGenAI | null = null;
  private chatSession: Chat | null = null;

  constructor() {
    const apiKey = getApiKey();
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    }
  }

  public initializeChat(profile: StudentProfile) {
    if (!this.ai) return;

    try {
      this.chatSession = this.ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: generateSystemInstruction(profile),
          temperature: 0.7, // Balance between creativity and factual accuracy for teaching
        },
      });
    } catch (error) {
      console.error("Failed to initialize chat session:", error);
    }
  }

  public async sendMessage(message: string): Promise<string> {
    if (!this.chatSession) {
      throw new Error("Chat session not initialized. Please complete onboarding.");
    }

    try {
      const response: GenerateContentResponse = await this.chatSession.sendMessage({
        message: message,
      });

      return response.text || "Connection glitch... (No response text)";
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      return "System Alert: Connection to HQ interrupted. Please retry.";
    }
  }
}

export const geminiService = new GeminiService();
