// src/lib/types.ts

// Define the agent status types
export type AgentStatus = 'online' | 'thinking' | 'responding' | 'idle' | 'offline';

// Define the agent store interface
export interface AgentState {
  status: AgentStatus;
  name: string;
  avatarUrl: string;
  isTyping: boolean;
  setStatus: (status: AgentStatus) => void;
  setIsTyping: (isTyping: boolean) => void;
  setName: (name: string) => void;
  setAvatarUrl: (url: string) => void;
}

// Message type for conversation
export interface Message {
  id: string;
  text: string;
  sender: 'agent' | 'customer' | 'system';
  timestamp: string;
}

// Knowledge item type
export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  type: string;
  score?: number;
}

// Action type
export interface Action {
  id: string;
  name: string;
  description: string;
  confidence: number;
}

// WebSocket message type
export interface WebSocketMessage {
  type: string;
  [key: string]: any;
}
