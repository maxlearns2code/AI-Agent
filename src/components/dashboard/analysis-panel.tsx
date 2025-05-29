"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useAnalysisStore } from "@/store/analysis-store";

export function AnalysisPanel() {
  const { analysis } = useAnalysisStore();

  // Get sentiment color (updated parameter type)
  const getSentimentColor = (sentiment: string) => {
    if (sentiment === "positive") return "bg-green-100 text-green-800";
    if (sentiment === "negative") return "bg-red-100 text-red-800";
    return "bg-gray-100 text-gray-800";
  };

  // Updated urgency handling (number input)
  const getUrgencyColor = (urgency: number) => {
    if (urgency >= 4) return "bg-red-100 text-red-800";
    if (urgency >= 2) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  return (
    <ScrollArea className="h-full pr-4">
      {analysis ? (
        <div className="py-4">
          <Card className="mb-4">
            <CardContent className="p-4">
              <h3 className="text-sm font-medium mb-2">Customer Intent</h3>
              <Badge className="bg-primary/20 text-primary mb-4">
                {analysis.intent || "No intent detected"}
              </Badge>

              <h3 className="text-sm font-medium mb-2">Sentiment & Urgency</h3>
              <div className="flex space-x-2 mb-4">
                <Badge className={getSentimentColor(analysis.sentiment)}>
                  {analysis.sentiment}
                </Badge>
                <Badge className={getUrgencyColor(analysis.urgency)}>
                  {analysis.urgency}/5 urgency
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="text-sm font-medium mb-2">Entities Detected</h3>
              {analysis.entities && Object.keys(analysis.entities).length > 0 ? (
                <div className="space-y-2">
                  {Object.entries(analysis.entities || {}).map(([key, value]) => (
                    <div key={key} className="flex flex-col">
                      <span className="text-xs font-medium">{key}</span>
                      <span className="text-sm">
                        {typeof value === "object"
                          ? JSON.stringify(value)
                          : String(value)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No entities detected.
                </p>
              )}

              <Separator className="my-4" />

              <h3 className="text-sm font-medium mb-2">Topics</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.topics?.length ? (
                  analysis.topics.map((topic, index) => (
                    <Badge key={index} variant="outline">
                      {topic}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No topics detected.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="h-full flex items-center justify-center">
          <p className="text-muted-foreground">No analysis available yet.</p>
        </div>
      )}
    </ScrollArea>
  );
}
