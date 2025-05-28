"use client";

import { StatusIndicator } from "@/components/common/status-indicator";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWebSocket } from "@/hooks/use-websocket";
import { useState } from "react";
import { ActionPanel } from "./action-panel";
import { AnalysisPanel } from "./analysis-panel";
import { ConversationPanel } from "./conversation-panel";
import { KnowledgePanel } from "./knowledge-panel";

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("knowledge");
  const { connected, connect } = useWebSocket();

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">AI Agent Assistant</h1>
        <StatusIndicator connected={connected} onConnect={connect} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Conversation Panel */}
        <div className="bg-card rounded-lg border shadow-sm p-6 h-[calc(100vh-180px)]">
          <h2 className="text-xl font-semibold mb-2">Conversation</h2>
          <Separator className="mb-4" />
          <ConversationPanel />
        </div>

        {/* Right Panel (Knowledge, Actions, Analysis) */}
        <div className="bg-card rounded-lg border shadow-sm p-6 h-[calc(100vh-180px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-3 mb-4">
              <TabsTrigger value="knowledge">Knowledge</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
              <TabsTrigger value="analysis">Analysis</TabsTrigger>
            </TabsList>

            <TabsContent value="knowledge" className="h-[calc(100vh-280px)]">
              <KnowledgePanel />
            </TabsContent>

            <TabsContent value="actions" className="h-[calc(100vh-280px)]">
              <ActionPanel />
            </TabsContent>

            <TabsContent value="analysis" className="h-[calc(100vh-280px)]">
              <AnalysisPanel />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
