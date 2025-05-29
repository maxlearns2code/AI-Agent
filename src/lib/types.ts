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
export type KnowledgeItem = (
  | {
      type: "product";
      name: string;
      description: string;
      brand?: string;
      price?: number;
      score?: number; // Optional score for relevance
    }
  | {
      type: "policy";
      title: string;
      content: string;
      category?: string;
      score?: number; // Optional score for relevance
    }
) & {
  id: string;
  // Add other common properties here if needed
};

export interface Knowledge {
  primary: {
    items: KnowledgeItem[];
    category?: string;  // Optional category
  };
  secondary: {
    items: KnowledgeItem[];
    category?: string;  // Optional category
  };
  timestamp: number;
}


// Updated Action type
export interface Action {
  id: string;
  name: string;
  description: string;
  confidence: number;
  extracted_parameters?: Record<string, unknown>; // Changed any -> unknown
}

export interface Analysis {
  id: string;
  intent: string;
  sentiment: string;
  urgency: number;
  insights: string[];
  confidence: number;
  timestamp: number;
  entities?: Record<string, unknown>; // Changed from string[]
  topics?: string[];
}



// Improved WebSocket message type
export interface WebSocketMessage {
  type: string;
  
  // Common message properties
  id?: string;
  content?: string;
  message_id?: string;
  action_id?: string;

  // Specialized payloads
  analysis?: Analysis;
  actions?: Action[];
  knowledge?: {
    query: string;
    enhanced_query: string;
    results: Knowledge; // Now properly typed
    timestamp: number;
  };
  result?: {
    status: 'success' | 'error';
    timestamp: number;
    result: {
      message: string;
      details: Record<string, unknown>; // Changed from any -> unknown
    };
  };

  // Type-safe index signature
  [key: string]: unknown; // Changed from any -> unknown
}


