import { AgentState, AgentStatus } from "@/lib/types";
import { create } from "zustand";

// Create the agent store with Zustand
export const useAgentStore = create<AgentState>((set) => ({
  status: "online" as AgentStatus,
  name: "AI Assistant",
  avatarUrl: "",
  isTyping: false,
  setStatus: (status: AgentStatus) => set({ status }),
  setIsTyping: (isTyping: boolean) => set({ isTyping }),
  setName: (name: string) => set({ name }),
  setAvatarUrl: (url: string) => set({ avatarUrl: url }),
}));
