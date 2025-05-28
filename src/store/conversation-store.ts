import { Message } from "@/lib/types";
import { create } from "zustand";

interface ConversationState {
  messages: Message[];
  inputText: string;
  setInputText: (text: string) => void;
  addCustomerMessage: (text: string) => Message;
  addAgentMessage: (text: string) => Message;
  addSystemMessage: (text: string) => Message;
}

export const useConversationStore = create<ConversationState>((set, get) => ({
  messages: [],
  inputText: "",

  setInputText: (text) => set({ inputText: text }),

  addCustomerMessage: (text) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      text,
      sender: "customer",
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, newMessage],
    }));

    return newMessage;
  },

  addAgentMessage: (text) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      text,
      sender: "agent",
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, newMessage],
    }));

    return newMessage;
  },

  addSystemMessage: (text) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      text,
      sender: "system",
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, newMessage],
    }));

    return newMessage;
  },
}));
