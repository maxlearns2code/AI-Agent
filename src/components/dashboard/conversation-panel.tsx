"use client";

import { MessageBubble } from "@/components/common/message-bubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useWebSocket } from "@/hooks/use-websocket";
import { useConversationStore } from "@/store/conversation-store";
import { Send } from "lucide-react";
import { useEffect, useRef } from "react";

export function ConversationPanel() {
  const { messages, inputText, setInputText, addAgentMessage } =
    useConversationStore();
  const { connected, sendAgentMessage } = useWebSocket();

  // Ref for auto-scrolling
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputText.trim()) {
      // Add message to state
      const message = addAgentMessage(inputText);

      // Send to WebSocket
      if (connected) {
        sendAgentMessage(inputText, message.id);
      }

      // Clear input
      setInputText("");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
        <div className="py-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>
      </ScrollArea>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="flex space-x-2">
          <Input
            placeholder="Type your response..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={!connected || !inputText.trim()}>
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}
