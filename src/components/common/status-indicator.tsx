"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface StatusIndicatorProps {
  connected: boolean;
  onConnect: () => void;
}

export function StatusIndicator({
  connected,
  onConnect,
}: StatusIndicatorProps) {
  return (
    <div className="flex items-center space-x-2">
      <Badge
        variant={connected ? "default" : "destructive"}
        className={
          connected ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }
      >
        {connected ? "Connected" : "Disconnected"}
      </Badge>
      <Button
        variant="outline"
        size="sm"
        onClick={onConnect}
        disabled={connected}
      >
        {connected ? "Connected" : "Reconnect"}
      </Button>
    </div>
  );
}
