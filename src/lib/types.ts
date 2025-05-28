export type MessageSender = "agent" | "customer" | "system";

export interface Message {
  id: string;
  text: string;
  sender: MessageSender;
  timestamp: string;
}

export interface KnowledgeItem {
  id: string;
  type: "product" | "policy" | "order" | "other";
  score?: number;
  [key: string]: any;
}

export interface Knowledge {
  primary: {
    category: string;
    items: KnowledgeItem[];
  };
  secondary: {
    category: string;
    items: KnowledgeItem[];
  };
  other: KnowledgeItem[];
}

export interface ActionParameter {
  type: string;
  description: string;
  required: boolean;
  default?: any;
}

export interface Action {
  id: string;
  name: string;
  description: string;
  parameters: Record<string, ActionParameter>;
  extracted_parameters: Record<string, any>;
  confidence: number;
  completeness: number;
}

export interface Analysis {
  intent: string;
  entities: Record<string, any>;
  sentiment: "positive" | "negative" | "neutral";
  urgency: "low" | "medium" | "high";
  topics: string[];
  timestamp: number;
}

export interface WebSocketMessage {
  type: string;
  [key: string]: any;
}
