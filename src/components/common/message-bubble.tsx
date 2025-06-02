"use client";

import { VirtualAgent } from "@/components/virtual-agent/virtual-agent";

// Message type definition
export interface Message {
  id: string;
  text: string;
  sender: "agent" | "customer" | "system";
  timestamp: string;
}

interface MessageBubbleProps {
  message: Message;
  showAvatar?: boolean;
}

export function MessageBubble({ message, showAvatar = true }: MessageBubbleProps) {
  return (
    <div
      className={`flex ${
        message.sender !== "agent" && message.sender !== "system"
          ? "justify-end"
          : ""
      }`}
    >
      {message.sender === "agent" && showAvatar && (
        <VirtualAgent
          size="sm"
          showName={false}
          showStatus={false}
          className="mr-2 mt-1"
        />
      )}

      <div
        className={`p-3 rounded-lg max-w-[80%] ${
          message.sender === "agent"
            ? "bg-slate-100 dark:bg-slate-800"
            : message.sender === "system"
            ? "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm"
            : "bg-blue-100 dark:bg-blue-900"
        }`}
      >
        <p>{message.text}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {new Date(message.timestamp).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
