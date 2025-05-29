import {
  Action,
  Knowledge,
  KnowledgeItem,
  WebSocketMessage,
} from "@/lib/types";

interface MockWebSocket {
  onopen: (() => void) | null;
  onmessage: ((event: { data: string }) => void) | null;
  onclose: (() => void) | null;
  onerror: ((error: Event) => void) | null;
  send: (data: string) => void;
  close: () => void;
}

export function createMockWebSocket(): MockWebSocket {
  const mockSocket: MockWebSocket = {
    onopen: null,
    onmessage: null,
    onclose: null,
    onerror: null,

    send: (data: string) => {
      try {
        const message = JSON.parse(data) as WebSocketMessage;
        handleMockMessage(message, mockSocket);
      } catch (err) {
        console.error("Error parsing mock message:", err);
      }
    },

    close: () => {
      if (mockSocket.onclose) {
        mockSocket.onclose();
      }
    },
  };

  setTimeout(() => {
    if (mockSocket.onopen) {
      mockSocket.onopen();
    }
  }, 500);

  return mockSocket;
}

function handleMockMessage(message: WebSocketMessage, socket: MockWebSocket) {
  switch (message.type) {
    case "customer_message":
      setTimeout(() => {
        sendMockAnalysis(message.content ?? "", socket);
      }, 800);

      setTimeout(() => {
        sendMockKnowledge(message.content ?? "", socket);
      }, 1200);

      setTimeout(() => {
        sendMockActions(message.content ?? "", socket);
      }, 1500);
      break;

    case "agent_message":
      setTimeout(() => {
        sendMockResponse(
          {
            type: "message_received",
            message_id: message.id ?? "",
          },
          socket
        );
      }, 300);
      break;

    case "action_request":
      setTimeout(() => {
        sendMockActionResult(message.action_id ?? "", socket);
      }, 1000);
      break;

    default:
      console.log("Unknown mock message type:", message.type);
  }
}

function sendMockResponse(data: WebSocketMessage, socket: MockWebSocket) {
  if (socket.onmessage) {
    socket.onmessage({ data: JSON.stringify(data) });
  }
}

function sendMockAnalysis(content: string, socket: MockWebSocket) {
  const intent = "unknown";
  const entities: Record<string, string | string[]> = {};
  const sentiment: "positive" | "negative" | "neutral" = "neutral";
  const urgency: 1 | 2 | 3 | 4 | 5 = 3;
  const topics: string[] = [];

  // Analysis logic remains the same...

  sendMockResponse(
    {
      type: "analysis_result",
      analysis: {
        id: `analysis-${Date.now()}`,
        intent,
        entities,
        sentiment,
        urgency,
        topics,
        insights: [], // Add this
        confidence: 1, // Add this, or a number between 0 and 1
        timestamp: Date.now(),
      },
    },
    socket
  );
}

function sendMockKnowledge(content: string, socket: MockWebSocket) {
  const results: Knowledge = {
    primary: {
      category: "",
      items: [],
    },
    secondary: {
      category: "",
      items: [],
    },
    timestamp: Date.now(),
  };

  const lowerContent = content.toLowerCase();

  if (lowerContent.includes("running")) {
    results.primary.category = "products";
    results.primary.items = [
      {
        id: "p1001",
        type: "product",
        name: "Nike Air Zoom Pegasus 38",
        brand: "Nike",
        description: "...",
        price: 120.0,
        score: 4.5,
      } as KnowledgeItem,
    ];
  }

  sendMockResponse(
    {
      type: "knowledge_update",
      knowledge: {
        query: content,
        enhanced_query: content,
        results,
        timestamp: Date.now(),
      },
    },
    socket
  );
}

function sendMockActions(content: string, socket: MockWebSocket) {
  const actions: Action[] = [];
  const lowerContent = content.toLowerCase();

  if (lowerContent.includes("return")) {
    actions.push({
      id: `action-${Date.now()}`,
      name: "Process Return",
      description: "Handle product return",
      confidence: 85,
      extracted_parameters: {
        orderId: "123",
      },
    });
  }

  sendMockResponse(
    {
      type: "action_recommendations",
      actions,
    },
    socket
  );
}

function sendMockActionResult(actionId: string, socket: MockWebSocket) {
  sendMockResponse(
    {
      type: "action_result",
      action_id: actionId,
      result: {
        status: "success",
        timestamp: Date.now(),
        result: {
          message: "Action completed",
          details: {},
        },
      },
    },
    socket
  );
}
