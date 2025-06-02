"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

// Knowledge item type definition
export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  type: string;
  score?: number;
}

interface KnowledgeCardProps {
  item: KnowledgeItem;
}

export function KnowledgeCard({ item }: KnowledgeCardProps) {
  return (
    <Card className="p-4">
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
  );
}
