"use client";

import { TabsContent } from "@/components/ui/tabs";
import { KnowledgeCard, KnowledgeItem } from "@/components/common/knowledge-card";

interface KnowledgePanelProps {
  knowledgeItems: KnowledgeItem[];
}

export function KnowledgePanel({ knowledgeItems }: KnowledgePanelProps) {
  return (
    <TabsContent value="knowledge" className="mt-4 space-y-4">
      {knowledgeItems.map((item) => (
        <KnowledgeCard key={item.id} item={item} />
      ))}
    </TabsContent>
  );
}
