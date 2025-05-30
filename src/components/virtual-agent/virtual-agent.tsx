import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AgentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAgentStore } from "@/store/agent-store";
import React from "react";

// Status indicator colors
const statusColors: Record<AgentStatus, string> = {
  online: "bg-green-500",
  thinking: "bg-amber-500",
  responding: "bg-blue-500",
  idle: "bg-slate-400",
  offline: "bg-red-500",
};

// Status descriptions
const statusDescriptions: Record<AgentStatus, string> = {
  online: "Online",
  thinking: "Thinking",
  responding: "Responding",
  idle: "Idle",
  offline: "Offline",
};

interface VirtualAgentProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showStatus?: boolean;
  showName?: boolean;
  interactive?: boolean;
  onClick?: () => void;
}

export const VirtualAgent: React.FC<VirtualAgentProps> = ({
  className,
  size = "md",
  showStatus = true,
  showName = true,
  interactive = true,
  onClick,
}) => {
  // Get agent state from the store
  const { status, name, avatarUrl, isTyping } = useAgentStore();

  // Define avatar sizes
  const avatarSizes = {
    sm: "h-10 w-10",
    md: "h-12 w-12",
    lg: "h-16 w-16",
    xl: "h-24 w-24",
  };

  // Define container sizes
  const containerSizes = {
    sm: "p-1",
    md: "p-2",
    lg: "p-3",
    xl: "p-4",
  };

  // Define name text sizes
  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
    xl: "text-lg",
  };

  // Define badge sizes
  const badgeSizes = {
    sm: "h-2 w-2",
    md: "h-2.5 w-2.5",
    lg: "h-3 w-3",
    xl: "h-4 w-4",
  };

  // Generate initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center",
        interactive && "cursor-pointer transition-transform hover:scale-105",
        className
      )}
      onClick={interactive ? onClick : undefined}
    >
      <div className={cn("relative", containerSizes[size])}>
        <Avatar
          className={cn(
            avatarSizes[size],
            "border-2 border-slate-200 dark:border-slate-800",
            isTyping && "animate-pulse"
          )}
        >
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>

        {showStatus && (
          <div className="absolute bottom-0 right-0">
            <div className="relative">
              <Badge
                variant="outline"
                className={cn(
                  "rounded-full p-0 border-2 border-white dark:border-slate-800",
                  badgeSizes[size],
                  statusColors[status]
                )}
                title={statusDescriptions[status]}
              />
              {(status === "thinking" || status === "responding") && (
                <span className="absolute inset-0 rounded-full animate-ping opacity-75 bg-current" />
              )}
            </div>
          </div>
        )}
      </div>

      {showName && (
        <span className={cn("mt-1 font-medium text-center", textSizes[size])}>
          {name}
        </span>
      )}
    </div>
  );
};

// Enhanced version with card background and additional information
export const VirtualAgentCard: React.FC<
  VirtualAgentProps & { description?: string }
> = ({
  className,
  size = "lg",
  showStatus = true,
  showName = true,
  interactive = true,
  description,
  onClick,
}) => {
  const { status, name } = useAgentStore();

  return (
    <Card
      className={cn(
        "p-4 flex flex-col items-center",
        interactive && "cursor-pointer transition-all hover:shadow-md",
        className
      )}
      onClick={interactive ? onClick : undefined}
    >
      <VirtualAgent
        size={size}
        showStatus={showStatus}
        showName={false}
        interactive={false}
      />

      {showName && (
        <div className="mt-3 text-center">
          <h3 className="font-semibold">{name}</h3>
          {showStatus && (
            <div className="flex items-center justify-center mt-1 text-sm">
              <div
                className={cn(
                  "h-2 w-2 rounded-full mr-1.5",
                  statusColors[status]
                )}
              />
              <span className="text-slate-600 dark:text-slate-400">
                {statusDescriptions[status]}
              </span>
            </div>
          )}
          {description && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
      )}
    </Card>
  );
};

// Typing indicator component
export const TypingIndicator: React.FC<{ className?: string }> = ({
  className,
}) => {
  const { isTyping } = useAgentStore();

  if (!isTyping) return null;

  return (
    <div
      className={cn(
        "flex items-center space-x-1 px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800",
        className
      )}
    >
      <div
        className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
        style={{ animationDelay: "0ms" }}
      />
      <div
        className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
        style={{ animationDelay: "150ms" }}
      />
      <div
        className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
};
