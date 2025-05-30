"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TypingIndicator,
  VirtualAgent,
  VirtualAgentCard,
} from "@/components/virtual-agent/virtual-agent";
import { VoiceRecorder } from "@/components/virtual-agent/voice-recorder";
import { AgentStatus } from "@/lib/types";
import { useAgentStore } from "@/store/agent-store";
import { useEffect, useState } from "react";

// Example message type
interface Message {
  id: string;
  text: string;
  sender: "agent" | "customer" | "system";
  timestamp: string;
}

// Example knowledge item type
interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  type: string;
  score?: number;
}

// Example action type
interface Action {
  id: string;
  name: string;
  description: string;
  confidence: number;
}

export function Dashboard() {
  // Agent state from store
  const {
    status,
    setStatus,
    name,
    setName,
    isTyping,
    setIsTyping,
    avatarUrl,
    setAvatarUrl,
  } = useAgentStore();

  // Local state for demo
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "1",
      text: "Hello! How can I assist you today?",
      sender: "agent",
      timestamp: "", // Empty for SSR
    },
    {
      id: "2",
      text: "I need help with my recent order #ORD12345.",
      sender: "customer",
      timestamp: "",
    },
    {
      id: "3",
      text: "I'd be happy to help with that. Let me check the status of your order #ORD12345.",
      sender: "agent",
      timestamp: "",
    },
    {
      id: "4",
      text: "System: Order information retrieved",
      sender: "system",
      timestamp: "",
    },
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
      },
      {
        id: "2",
        text: "I need help with my recent order #ORD12345.",
        sender: "customer",
        timestamp: new Date(now - 90000).toISOString(),
      },
      {
        id: "3",
        text: "I'd be happy to help with that. Let me check the status of your order #ORD12345.",
        sender: "agent",
        timestamp: new Date(now - 60000).toISOString(),
      },
      {
        id: "4",
        text: "System: Order information retrieved",
        sender: "system",
        timestamp: new Date(now - 45000).toISOString(),
      },
    ]);
  }, []);

  // Example knowledge items
  const [knowledgeItems, setKnowledgeItems] = useState<KnowledgeItem[]>([
    {
      id: "k1",
      title: "Order #ORD12345",
      content:
        "Status: Shipped, Expected delivery: May 30, 2025, Carrier: FedEx, Tracking: FX123456789",
      type: "order",
      score: 0.95,
    },
    {
      id: "k2",
      title: "Return Policy",
      content:
        "Items can be returned within 30 days of delivery for a full refund.",
      type: "policy",
      score: 0.82,
    },
  ]);

  // Example actions
  const [actions, setActions] = useState<Action[]>([
    {
      id: "a1",
      name: "Track Order",
      description: "Check the current status and location of the order",
      confidence: 0.9,
    },
    {
      id: "a2",
      name: "Initiate Return",
      description: "Start the return process for this order",
      confidence: 0.7,
    },
  ]);

  // Add this useEffect to silence the error temporarily
  useEffect(() => {
    // Empty dependency array = runs once on mount
    setKnowledgeItems([]);
    setActions([]);
  }, []); // Add dependencies if needed

  // Function to cycle through statuses (for demo)
  const cycleStatus = () => {
    const statuses: AgentStatus[] = [
      "online",
      "thinking",
      "responding",
      "idle",
      "offline",
    ];
    const currentIndex = statuses.indexOf(status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    setStatus(statuses[nextIndex]);
  };

  // Toggle typing indicator (for demo)
  const toggleTyping = () => {
    setIsTyping(!isTyping);
  };

  // Send message function (for demo)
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
        text: "I can see that your order #ORD12345 has been shipped and is expected to be delivered on May 30, 2025. The carrier is FedEx and the tracking number is FX123456789. Would you like me to help you track this package?",
        sender: "agent",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, newAgentMessage]);
    }, 3000);
  };

  // Execute action function (for demo)
  const executeAction = (actionId: string) => {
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

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">AI Agent Assistant Dashboard</h1>
          <VirtualAgent
            size="md"
            showStatus={true}
            showName={true}
            onClick={cycleStatus}
          />
        </div>
      </header>

      {/* Main dashboard */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <h2 className="text-lg font-semibold mb-4">Agent Information</h2>
              <VirtualAgentCard
                size="lg"
                description="I'm your AI assistant, ready to help with customer inquiries, provide relevant information, and suggest actions."
                className="w-full mb-6"
              />

              <Separator className="my-4" />

              <div className="space-y-4">
                <h3 className="font-medium">Agent Controls</h3>

                <div className="space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Status
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        "online",
                        "thinking",
                        "responding",
                        "idle",
                        "offline",
                      ] as AgentStatus[]
                    ).map((statusType) => (
                      <Badge
                        key={statusType}
                        variant={status === statusType ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => setStatus(statusType)}
                      >
                        {statusType}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Typing
                  </p>
                  <Button
                    variant={isTyping ? "default" : "outline"}
                    size="sm"
                    onClick={toggleTyping}
                    className="w-full"
                  >
                    {isTyping ? "Stop Typing" : "Start Typing"}
                  </Button>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Agent Name
                  </p>
                  <div className="flex space-x-2">
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Agent Name"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Avatar URL
                  </p>
                  <div className="flex space-x-2">
                    <Input
                      value={avatarUrl}
                      onChange={(e) => setAvatarUrl(e.target.value)}
                      placeholder="https://example.com/avatar.png"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Main content area */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Conversation panel */}
            <div className="md:col-span-2">
              <Card className="flex flex-col h-[600px]">
                {/* Panel header with agent */}
                <div className="flex items-center p-4 border-b">
                  <VirtualAgent size="sm" showName={true} />
                  <h2 className="ml-4 font-semibold">Conversation</h2>
                </div>

                {/* Messages area */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender !== "agent" &&
                          message.sender !== "system"
                            ? "justify-end"
                            : ""
                        }`}
                      >
                        {message.sender === "agent" && (
                          <VirtualAgent
                            size="sm"
                            showName={false}
                            showStatus={false}
                            className="mr-2 mt-1"
                          />
                        )}

                        <div
                          className={`p-3 rounded-lg max-w-[80%] ${
                            message.sender === "agent"
                              ? "bg-slate-100 dark:bg-slate-800"
                              : message.sender === "system"
                              ? "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm"
                              : "bg-blue-100 dark:bg-blue-900"
                          }`}
                        >
                          <p>{message.text}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {new Date(message.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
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
                    <VoiceRecorder
                      onTranscription={(text) => setInputText(text)}
                      className="flex-shrink-0"
                    />
                    <Input
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type your message..."
                      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    />
                    <Button onClick={sendMessage}>Send</Button>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right panels */}
            <div className="md:col-span-1">
              <Tabs defaultValue="knowledge" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="knowledge">Knowledge</TabsTrigger>
                  <TabsTrigger value="actions">Actions</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                </TabsList>

                {/* Knowledge panel */}
                <TabsContent value="knowledge" className="mt-4 space-y-4">
                  {knowledgeItems.map((item) => (
                    <Card key={item.id} className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium">{item.title}</h3>
                        <Badge variant="outline">{item.type}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {item.content}
                      </p>
                      {item.score && (
                        <div className="mt-2 flex items-center">
                          <div className="h-1 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500"
                              style={{ width: `${item.score * 100}%` }}
                            />
                          </div>
                          <span className="ml-2 text-xs text-slate-500">
                            {Math.round(item.score * 100)}%
                          </span>
                        </div>
                      )}
                    </Card>
                  ))}
                </TabsContent>

                {/* Actions panel */}
                <TabsContent value="actions" className="mt-4 space-y-4">
                  {actions.map((action) => (
                    <Card key={action.id} className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium">{action.name}</h3>
                        <Badge variant="outline">
                          {Math.round(action.confidence * 100)}%
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
                        {action.description}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => executeAction(action.id)}
                      >
                        Execute
                      </Button>
                    </Card>
                  ))}
                </TabsContent>

                {/* Analysis panel */}
                <TabsContent value="analysis" className="mt-4">
                  <Card className="p-4">
                    <h3 className="font-medium mb-3">Conversation Analysis</h3>

                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Intent
                        </p>
                        <p className="font-medium">Order Status Inquiry</p>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Entities
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <Badge variant="outline">Order #ORD12345</Badge>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Sentiment
                        </p>
                        <div className="flex items-center mt-1">
                          <div className="h-2 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500"
                              style={{ width: "60%" }}
                            />
                          </div>
                          <span className="ml-2 text-xs">Neutral</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Topics
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <Badge variant="outline">Order Status</Badge>
                          <Badge variant="outline">Shipping</Badge>
                          <Badge variant="outline">Tracking</Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
