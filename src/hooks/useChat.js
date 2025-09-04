// src/hooks/useChat.js
import { useState, useEffect, useCallback } from "react";
import { chatWithPersona, getConversationHistory } from "../services/geminiService.js";
import { getPersonaById } from "../services/personaModel.js";

export const useChat = (personaId) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [persona, setPersona] = useState(null);

  // Initialize chat when personaId changes
  useEffect(() => {
    if (personaId) {
      const personaData = getPersonaById(personaId);
      setPersona(personaData);

      // Load existing conversation history
      const history = getConversationHistory(personaId);

      if (history.length === 0) {
        // Initial welcome message
        const welcomeMessage = {
          id: Date.now(),
          type: "persona",
          content: `Hello! I'm ${personaData.name}. I'm excited to help you with coding and development. What would you like to learn or discuss today?`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          persona: {
            name: personaData.name,
            avatar: personaData.avatar,
            color: personaData.gradient,
          },
        };
        setMessages([welcomeMessage]);
      } else {
        setMessages(history);
      }
    }
  }, [personaId]);

  // Send message function
  const sendMessage = useCallback(
    async (messageContent) => {
      if (!messageContent.trim() || isLoading || !persona) return;

      setError(null);
      setIsLoading(true);
      setIsTyping(true);

      // Add user message immediately
      const userMessage = {
        id: Date.now(),
        type: "user",
        content: messageContent,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, userMessage]);

      try {
        const result = await chatWithPersona(messageContent, personaId);

        if (result.success) {
          setMessages((prev) => [...prev, result.message]);
        } else {
          setError(result.error);
          const errorMessage = {
            id: Date.now() + 1,
            type: "persona",
            content: result.error,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isError: true,
            persona: {
              name: persona.name,
              avatar: persona.avatar,
              color: persona.gradient,
            },
          };
          setMessages((prev) => [...prev, errorMessage]);
        }
      } catch (err) {
        console.error("Chat error:", err);
        setError("Failed to send message. Please try again.");

        const errorMessage = {
          id: Date.now() + 1,
          type: "persona",
          content: "I apologize, but I encountered a technical issue. Please try sending your message again.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          isError: true,
          persona: {
            name: persona.name,
            avatar: persona.avatar,
            color: persona.gradient,
          },
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
        setIsTyping(false);
      }
    },
    [personaId, persona, isLoading]
  );

  // Clear chat function
  const clearChat = useCallback(() => {
    if (persona) {
      const welcomeMessage = {
        id: Date.now(),
        type: "persona",
        content: `Hello! I'm ${persona.name}. I'm excited to help you with coding and development. What would you like to learn or discuss today?`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        persona: {
          name: persona.name,
          avatar: persona.avatar,
          color: persona.gradient,
        },
      };
      setMessages([welcomeMessage]);
      setError(null);
    }
  }, [persona]);

  // Retry last message
  const retryLastMessage = useCallback(() => {
    if (messages.length >= 2) {
      const lastUserMessage = messages
        .slice()
        .reverse()
        .find((msg) => msg.type === "user");

      if (lastUserMessage) {
        setMessages((prev) =>
          prev.filter((msg) => !(msg.type === "persona" && msg.id > lastUserMessage.id))
        );
        sendMessage(lastUserMessage.content);
      }
    }
  }, [messages, sendMessage]);

  return {
    messages,
    isLoading,
    isTyping,
    error,
    persona,
    sendMessage,
    clearChat,
    retryLastMessage,
    hasMessages: messages.length > 1,
  };
};
