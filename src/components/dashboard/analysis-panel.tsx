"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";

interface AnalysisPanelProps {
  intent?: string;
  entities?: string[];
  sentiment?: {
    value: number;
    label: string;
  };
  topics?: string[];
}

export function AnalysisPanel({
  intent = "Order Status Inquiry",
  entities = ["Order #ORD12345"],
  sentiment = { value: 0.6, label: "Neutral" },
  topics = ["Order Status", "Shipping", "Tracking"]
}: AnalysisPanelProps) {
  return (
    <TabsContent value="analysis" className="mt-4">
      <Card className="p-4">
        <h3 className="font-medium mb-3">Conversation Analysis</h3>

        <div className="space-y-3">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Intent
            </p>
            <p className="font-medium">{intent}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Entities
            </p>
            <div className="flex flex-wrap gap-2 mt-1">
              {entities.map((entity, index) => (
                <Badge key={index} variant="outline">{entity}</Badge>
              ))}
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
                  style={{ width: `${sentiment.value * 100}%` }}
                />
              </div>
              <span className="ml-2 text-xs">{sentiment.label}</span>
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Topics
            </p>
            <div className="flex flex-wrap gap-2 mt-1">
              {topics.map((topic, index) => (
                <Badge key={index} variant="outline">{topic}</Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </TabsContent>
  );
}
