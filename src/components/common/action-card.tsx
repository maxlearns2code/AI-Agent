"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Action } from "@/lib/types";

interface ActionCardProps {
  action: Action;
  onExecute: () => void;
  onSuggest: () => void;
  disabled?: boolean;
}

export function ActionCard({
  action,
  onExecute,
  onSuggest,
  disabled = false,
}: ActionCardProps) {
  // Get confidence color
  const getConfidenceColor = (confidence: number) => {
    if (confidence > 80) return "bg-green-100 text-green-800";
    if (confidence > 50) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex items-center mb-2">
          <h3 className="text-lg font-semibold mr-2">{action.name}</h3>
          <Badge className={getConfidenceColor(action.confidence)}>
            {Math.round(action.confidence)}% confidence
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground mb-3">
          {action.description}
        </p>

        <Separator className="my-3" />

        <div className="mt-3">
          <h4 className="text-sm font-medium mb-2">Parameters:</h4>
          <div className="space-y-2">
            {Object.entries(action.extracted_parameters || {}).map(
              ([key, value]) => (
                <div key={key} className="flex flex-col">
                  <span className="text-xs font-medium">{key}</span>
                  <span className="text-sm">
                    {typeof value === "object"
                      ? JSON.stringify(value)
                      : String(value)}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="px-4 py-3 flex justify-between">
        <Button variant="default" onClick={onExecute} disabled={disabled}>
          Execute Action
        </Button>
        <Button variant="outline" onClick={onSuggest}>
          Suggest to Customer
        </Button>
      </CardFooter>
    </Card>
  );
}
