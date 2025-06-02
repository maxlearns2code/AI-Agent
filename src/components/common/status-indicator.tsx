"use client";

import { Badge } from "@/components/ui/badge";
import { AgentStatus } from "@/lib/types";

interface StatusIndicatorProps {
  status: AgentStatus;
  onClick?: (status: AgentStatus) => void;
}

export function StatusIndicator({ status, onClick }: StatusIndicatorProps) {
  return (
    <Badge
      variant={status === "online" ? "default" : "outline"}
      className={onClick ? "cursor-pointer" : ""}
      onClick={onClick ? () => onClick(status) : undefined}
    >
      {status}
    </Badge>
  );
}
