"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { KnowledgeItem } from "@/lib/types";
import { Share } from "lucide-react";

interface KnowledgeCardProps {
  item: KnowledgeItem;
  className?: string;
  onClick?: () => void;
  onShare?: () => void;
}

export const KnowledgeCard: React.FC<KnowledgeCardProps> = ({
  item,
  className = "",
  onClick,
  onShare,
}) => {
  return (
    <Card className={`p-4 ${className}`} onClick={onClick}>
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold">
          {item.type === "policy" ? item.title : item.name}
        </h3>
        <Badge variant="outline">{item.type}</Badge>
        {onShare && (
          <Button
            variant="ghost"
            size="sm"
            className="p-0 h-6 w-6"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card onClick from firing
              onShare();
            }}
            title="Share with customer"
          >
            <Share className="h-4 w-4" />
          </Button>
        )}
      </div>

      <p className="text-sm text-muted-foreground mt-1">
        {item.type}
        {/* Add score to your KnowledgeItem type if missing */}
        {typeof item.score === "number" &&
          ` • Score: ${Math.round(item.score * 100)}%`}
      </p>

      <p className="mt-2 text-sm">{item.type === "policy" ? item.content : item.description}</p>
    </Card>
  );
};
