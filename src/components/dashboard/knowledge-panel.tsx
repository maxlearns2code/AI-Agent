"use client";

import { KnowledgeCard } from "@/components/common/knowledge-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useConversationStore } from "@/store/conversation-store";
import { useKnowledgeStore } from "@/store/knowledge-store";
import { KnowledgeItem } from '../../lib/types';

export function KnowledgePanel() {
  const { knowledge } = useKnowledgeStore();
  const { addAgentMessage } = useConversationStore();

  // Share knowledge with customer
  const shareWithCustomer = (item: KnowledgeItem) => {
    const text =
      item.type === "product"
        ? `Here are the details for ${item.name}: ${item.description}`
        : `Here's our ${item.title}: ${item.content}`;

    addAgentMessage(text);
  };

  const hasKnowledge =
    knowledge.primary.items.length > 0 || knowledge.secondary.items.length > 0;

  return (
    <ScrollArea className="h-full pr-4">
      {hasKnowledge ? (
        <div className="py-4">
          {/* Primary Knowledge */}
          {knowledge.primary.items.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3">
                {knowledge.primary.category === "products"
                  ? "Product Information"
                  : "Policy Information"}
              </h3>

              {knowledge.primary.items.map((item: KnowledgeItem) => (
                <KnowledgeCard
                  key={item.id}
                  item={item}
                  onShare={() => shareWithCustomer(item)}
                />
              ))}
            </div>
          )}

          {/* Secondary Knowledge */}
          {knowledge.secondary.items.length > 0 && (
            <div>
              <h3 className="text-sm font-medium mb-3">
                {knowledge.secondary.category === "products"
                  ? "Related Products"
                  : "Related Policies"}
              </h3>

              {knowledge.secondary.items.map((item: KnowledgeItem) => (
                <KnowledgeCard
                  key={item.id}
                  item={item}
                  onShare={() => shareWithCustomer(item)}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="h-full flex items-center justify-center">
          <p className="text-muted-foreground">
            No relevant information available yet.
          </p>
        </div>
      )}
    </ScrollArea>
  );
}
