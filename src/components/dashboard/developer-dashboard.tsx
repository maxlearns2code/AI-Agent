"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  VirtualAgent,
  VirtualAgentCard,
} from "@/components/virtual-agent/virtual-agent";
import { AgentStatus } from "@/lib/types";
import { useAgentStore } from "@/store/agent-store";
import { useEffect, useState } from "react";

// Import component types
import { Message } from "@/components/common/message-bubble";
import { KnowledgeItem } from "@/components/common/knowledge-card";
import { Action } from "@/components/common/action-card";
import { StatusIndicator } from "@/components/common/status-indicator";

// Import dashboard panels
import { ActionPanel } from "@/components/dashboard/action-panel";
import { AnalysisPanel } from "@/components/dashboard/analysis-panel";
import { ConversationPanel } from "@/components/dashboard/conversation-panel";
import { KnowledgePanel } from "@/components/dashboard/knowledge-panel";

export function DeveloperDashboard() {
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
    setKnowledgeItems([{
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
    }]);
    setActions([{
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
    }]);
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
          <h1 className="text-xl font-bold">AI Agent Assistant Developer Dashboard</h1>
          <div className="flex items-center space-x-4">
            <Badge variant={status === "online" ? "default" : "outline"}>
              Developer Mode
            </Badge>
            <VirtualAgent
              size="md"
              showStatus={true}
              showName={true}
              onClick={cycleStatus}
            />
          </div>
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
                      <StatusIndicator
                        key={statusType}
                        status={statusType}
                        onClick={() => setStatus(statusType)}
                      />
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
                
                <div className="mt-4">
                  <Button variant="outline" size="sm" className="w-full">
                    View Customer Chat Interface
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Main content area */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Conversation panel */}
            <div className="md:col-span-2">
              <ConversationPanel
                messages={messages}
                isTyping={isTyping}
                inputText={inputText}
                setInputText={setInputText}
                sendMessage={sendMessage}
              />
            </div>

            {/* Right panels */}
            <div className="md:col-span-1">
              <Tabs defaultValue="knowledge" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="knowledge">Knowledge</TabsTrigger>
                  <TabsTrigger value="actions">Actions</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                </TabsList>

                <KnowledgePanel knowledgeItems={knowledgeItems} />
                <ActionPanel actions={actions} onExecuteAction={executeAction} />
                <AnalysisPanel />
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
