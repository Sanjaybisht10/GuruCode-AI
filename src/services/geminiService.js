import { GoogleGenerativeAI } from "@google/generative-ai";
import { getPersonaById } from "./personaModel.js";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

class GeminiService {
  constructor() {
    this.conversations = new Map();
  }

  initializeConversation(personaId, userId = "default") {
    const conversationKey = `${personaId}-${userId}`;
    if (!this.conversations.has(conversationKey)) {
      this.conversations.set(conversationKey, []);
    }
    return conversationKey;
  }

  formatMessagesForGemini(messages) {
    return messages.map((msg) => msg.content);
  }

  async chatWithPersona(userMessage, personaId, userId = "default") {
    try {
      const persona = getPersonaById(personaId);
      if (!persona) throw new Error("Persona not found");

      const conversationKey = this.initializeConversation(personaId, userId);
      const conversationHistory = this.conversations.get(conversationKey);

      const messagesContent = [
        persona.systemPrompt,
        ...this.formatMessagesForGemini(conversationHistory),
        userMessage,
      ].join("\n");

      // ✅ use correct model
      const model = genAI.getGenerativeModel({ model: persona.geminiConfig.model });

      const result = await model.generateContent(messagesContent);
      const responseText = result.response.text(); // ✅ correct way

      // save history
      const newUserMessage = {
        id: Date.now(),
        type: "user",
        content: userMessage,
        timestamp: new Date().toISOString(),
      };

      const newPersonaMessage = {
        id: Date.now() + 1,
        type: "persona",
        content: responseText,
        timestamp: new Date().toISOString(),
        persona: {
          name: persona.name,
          avatar: persona.avatar,
          color: persona.gradient,
        },
      };

      conversationHistory.push(newUserMessage, newPersonaMessage);
      this.conversations.set(conversationKey, conversationHistory);

      return {
        success: true,
        response: responseText,
        message: newPersonaMessage,
        conversationLength: conversationHistory.length,
      };
    } catch (error) {
      console.error("Gemini API Error:", error);

      let errorMessage =
        "I apologize, but I encountered an error. Please try again.";
      if (error.message?.includes("API_KEY"))
        errorMessage = "API key configuration issue. Please check your setup.";
      else if (error.message?.includes("quota"))
        errorMessage = "API quota exceeded. Please try again later.";
      else if (error.message?.includes("safety"))
        errorMessage =
          "I cannot provide a response due to safety guidelines.";

      return {
        success: false,
        error: errorMessage,
        details: error.message,
      };
    }
  }

  getConversationHistory(personaId, userId = "default") {
    const conversationKey = `${personaId}-${userId}`;
    return this.conversations.get(conversationKey) || [];
  }

  clearConversationHistory(personaId, userId = "default") {
    const conversationKey = `${personaId}-${userId}`;
    this.conversations.set(conversationKey, []);
  }
}

export const geminiService = new GeminiService();
export const chatWithPersona = (msg, personaId, userId) =>
  geminiService.chatWithPersona(msg, personaId, userId);
export const getConversationHistory = (personaId, userId) =>
  geminiService.getConversationHistory(personaId, userId);
export const clearConversationHistory = (personaId, userId) =>
  geminiService.clearConversationHistory(personaId, userId);
