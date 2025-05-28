"use client";

import { ActionCard } from "@/components/common/action-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useWebSocket } from "@/hooks/use-websocket";
import { useActionStore } from "@/store/action-store";
import { useConversationStore } from "@/store/conversation-store";

export function ActionPanel() {
  const { actions } = useActionStore();
  const { addAgentMessage, addSystemMessage } = useConversationStore();
  const { executeAction, connected } = useWebSocket();

  // Execute action
  const handleExecuteAction = (action: any) => {
    if (connected) {
      executeAction(action.id, action.extracted_parameters);
      addSystemMessage(`Executing action: ${action.name}`);
    }
  };

  // Suggest action to customer
  const suggestToCustomer = (action: any) => {
    const text = `I can ${action.name.toLowerCase()} for you. Would you like me to proceed?`;
    addAgentMessage(text);
  };

  return (
    <ScrollArea className="h-full pr-4">
      {actions.length > 0 ? (
        <div className="py-4">
          {actions.map((action) => (
            <ActionCard
              key={action.id}
              action={action}
              onExecute={() => handleExecuteAction(action)}
              onSuggest={() => suggestToCustomer(action)}
              disabled={!connected}
            />
          ))}
        </div>
      ) : (
        <div className="h-full flex items-center justify-center">
          <p className="text-muted-foreground">
            No recommended actions available yet.
          </p>
        </div>
      )}
    </ScrollArea>
  );
}
