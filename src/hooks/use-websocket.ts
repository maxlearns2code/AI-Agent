import { WebSocketMessage } from "@/lib/types";
import { createMockWebSocket } from "@/services/mock-service";
import { useActionStore } from "@/store/action-store";
import { useAnalysisStore } from "@/store/analysis-store";
import { useConversationStore } from "@/store/conversation-store";
import { useKnowledgeStore } from "@/store/knowledge-store";
import { useCallback, useEffect, useRef, useState } from "react";

export function useWebSocket() {
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<WebSocket | null>(null);

  const { addSystemMessage } = useConversationStore();
  const { updateKnowledge } = useKnowledgeStore();
  const { updateActions } = useActionStore();
  const { updateAnalysis } = useAnalysisStore();

  const handleWebSocketMessage = useCallback(
    (data: WebSocketMessage) => {
      switch (data.type) {
        case "analysis_result":
          if (data.analysis) {
            updateAnalysis(data.analysis);
          } else {
            console.warn("Received empty analysis result");
            // Optional: Update store with default values
            updateAnalysis({
              id: "default-analysis",
              intent: "unknown",
              sentiment: "neutral",
              urgency: 0,
              insights: [],
              confidence: 0,
              timestamp: Date.now(),
            });
          }
          break;

        case "knowledge_update":
          updateKnowledge(
            data.knowledge?.results ?? {
              primary: {
                items: [], // Match Knowledge type structure
                category: undefined,
              },
              secondary: {
                items: [], // Match Knowledge type structure
                category: undefined,
              },
              timestamp: Date.now(),
            }
          );
          break;

        case "action_recommendations":
          updateActions(data.actions ?? []);
          break;

        case "action_result":
          addSystemMessage(
            `Action completed: ${
              data.result?.result.message || "No result details available"
            }`
          );
          break;

        default:
          console.log("Unknown message type:", data.type);
      }
    },
    [updateAnalysis, updateKnowledge, updateActions, addSystemMessage]
  );

  const connect = useCallback(() => {
  if (socketRef.current) {
    socketRef.current.close();
  }

  try {
    const ws = createMockWebSocket() as unknown as WebSocket;

    ws.onopen = () => {
      console.log("WebSocket connected");
      setConnected(true);
      setError(null);
      addSystemMessage("Connected to support system");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        handleWebSocketMessage(data);
      } catch (err) {
        console.error("Error parsing WebSocket message:", err);
      }
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
      setConnected(false);
      addSystemMessage("Disconnected from support system");
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
      setError("Connection error");
      setConnected(false);
      addSystemMessage("Error connecting to support system");
    };

    socketRef.current = ws;
  } catch (err) {
    console.error("Error creating WebSocket:", err);
    setError("Failed to create connection");
    setConnected(false);
  }
}, [addSystemMessage, handleWebSocketMessage]);


  const sendMessage = useCallback(
    (message: WebSocketMessage) => {
      if (socketRef.current && connected) {
        socketRef.current.send(JSON.stringify(message));
        return true;
      }
      return false;
    },
    [connected]
  );

  const sendCustomerMessage = useCallback(
    (content: string, id: string) => {
      return sendMessage({
        type: "customer_message",
        content,
        id,
      });
    },
    [sendMessage]
  );

  const sendAgentMessage = useCallback(
    (content: string, id: string) => {
      return sendMessage({
        type: "agent_message",
        content,
        id,
      });
    },
    [sendMessage]
  );

  const executeAction = useCallback(
    (actionId: string, parameters: Record<string, unknown>) => {
      return sendMessage({
        type: "action_request",
        action_id: actionId,
        parameters,
      });
    },
    [sendMessage]
  );

  useEffect(() => {
    connect();

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [connect]);

  return {
    connected,
    error,
    connect,
    sendCustomerMessage,
    sendAgentMessage,
    executeAction,
  };
}
