"use client";

import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VirtualAgent, TypingIndicator } from "@/components/virtual-agent/virtual-agent";
import { VoiceRecorder } from "@/components/virtual-agent/voice-recorder";
import { MessageBubble, Message } from "@/components/common/message-bubble";
import { useAgentStore } from "@/store/agent-store";
import { useEffect, useState } from "react";

export function CustomerChat() {
  // Agent state from store
  const {
    status,
    setStatus,
    name,
    isTyping,
    setIsTyping,
  } = useAgentStore();

  // Local state for chat
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "1",
      text: "Hello! How can I assist you today?",
      sender: "agent",
      timestamp: "", // Empty for SSR
    }
  ]);

  useEffect(() => {
    // Client-side only: set actual timestamps
    const now = Date.now();
    setMessages([
      {
        id: "1",
        text: "Hello! How can I assist you today?",
        sender: "agent",
        timestamp: new Date(now - 120000).toISOString(),
      }
    ]);
  }, []);

  // Send message function
  const sendMessage = () => {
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
        text: "I'm here to help! What can I assist you with today?",
        sender: "agent",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, newAgentMessage]);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center">
          <VirtualAgent size="sm" showStatus={true} showName={true} />
          <h1 className="ml-3 text-lg font-medium">Chat with {name || "AI Assistant"}</h1>
        </div>
      </header>

      {/* Chat container */}
      <main className="container mx-auto px-4 py-6 max-w-3xl">
        <Card className="flex flex-col h-[calc(100vh-12rem)]">
          {/* Messages area */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageBubble 
                  key={message.id} 
                  message={message} 
                  showAvatar={message.sender === "agent"}
                />
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex">
                  <VirtualAgent
                    size="sm"
                    showName={false}
                    showStatus={false}
                    className="mr-2 mt-1"
                  />
                  <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <TypingIndicator />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input area */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1"
              />
              <VoiceRecorder
                onTranscription={(text) => setInputText(text)}
                className="flex-shrink-0"
              />
              <Button onClick={sendMessage}>Send</Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
