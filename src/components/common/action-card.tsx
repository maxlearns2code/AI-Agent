"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Action type definition
export interface Action {
  id: string;
  name: string;
  description: string;
  confidence: number;
}

interface ActionCardProps {
  action: Action;
  onExecute: (actionId: string) => void;
}

export function ActionCard({ action, onExecute }: ActionCardProps) {
  return (
    <Card className="p-4">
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
        onClick={() => onExecute(action.id)}
      >
        Execute
      </Button>
    </Card>
  );
}
