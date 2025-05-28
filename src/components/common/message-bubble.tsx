"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Message } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  // Format timestamp
  const formattedTime = formatDistanceToNow(new Date(message.timestamp), {
    addSuffix: true,
  });

  return (
    <div
      className={cn(
        "flex mb-4",
        message.sender === "agent" ? "justify-end" : "justify-start"
      )}
    >
      <Card
        className={cn(
          "max-w-[80%]",
          message.sender === "agent"
            ? "bg-primary text-primary-foreground"
            : message.sender === "customer"
            ? "bg-muted"
            : "bg-blue-100"
        )}
      >
        <CardContent className="p-3">
          <p className="text-sm">{message.text}</p>
          <div className="flex items-center mt-1 text-xs opacity-70">
            <Badge variant="outline" className="mr-2 text-xs">
              {message.sender}
            </Badge>
            <span>{formattedTime}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
