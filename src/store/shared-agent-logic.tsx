"use client";

import { useAgentStore } from "@/store/agent-store";
import { AgentStatus } from "@/lib/types";
import { Message } from "@/components/common/message-bubble";

// Shared state and logic for both interfaces
export function useSharedAgentLogic() {
  const {
    status,
    setStatus,
    name,
    isTyping,
    setIsTyping,
  } = useAgentStore();

  // Send message function that can be used by both interfaces
  const sendSharedMessage = (
    inputText: string, 
    messages: Message[], 
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>,
    setInputText: React.Dispatch<React.SetStateAction<string>>
  ) => {
    if (!inputText.trim()) return;

    // Add customer message
    const newCustomerMessage: Message = {
      id: `msg-${Date.now()}`,
      text: inputText,
      sender: "customer",
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, newCustomerMessage]);
    setInputText("");

    // Simulate agent typing
    setIsTyping(true);
    setStatus("thinking");

    // Simulate agent response after delay
    setTimeout(() => {
      setIsTyping(false);
      setStatus("online");

      const newAgentMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        text: "I can see that your order #ORD12345 has been shipped and is expected to be delivered on May 30, 2025. The carrier is FedEx and the tracking number is FX123456789. Would you like me to help you track this package?",
        sender: "agent",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, newAgentMessage]);
    }, 3000);
  };

  // Execute action function that can be used by both interfaces
  const executeSharedAction = (
    actionId: string,
    messages: Message[],
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>
  ) => {
    setStatus("responding");

    setTimeout(() => {
      if (actionId === "a1") {
        // Track order action
        const systemMessage: Message = {
          id: `msg-${Date.now()}`,
          text: "System: Tracking information retrieved",
          sender: "system",
          timestamp: new Date().toISOString(),
        };

        const agentMessage: Message = {
          id: `msg-${Date.now() + 1}`,
          text: "I've checked the tracking information. Your package is currently in transit and was last scanned in Chicago, IL. It's on schedule for delivery on May 30.",
          sender: "agent",
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, systemMessage, agentMessage]);
      } else if (actionId === "a2") {
        // Initiate return action
        const systemMessage: Message = {
          id: `msg-${Date.now()}`,
          text: "System: Return process initiated",
          sender: "system",
          timestamp: new Date().toISOString(),
        };

        const agentMessage: Message = {
          id: `msg-${Date.now() + 1}`,
          text: "I've initiated the return process for your order. You'll receive a return label via email shortly. Please package the items and drop them off at any FedEx location within 7 days.",
          sender: "agent",
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, systemMessage, agentMessage]);
      }

      setStatus("online");
    }, 2000);
  };

  return {
    status,
    setStatus,
    name,
    isTyping,
    setIsTyping,
    sendSharedMessage,
    executeSharedAction
  };
}
