"use client";

import { TabsContent } from "@/components/ui/tabs";
import { ActionCard, Action } from "@/components/common/action-card";

interface ActionPanelProps {
  actions: Action[];
  onExecuteAction: (actionId: string) => void;
}

export function ActionPanel({ actions, onExecuteAction }: ActionPanelProps) {
  return (
    <TabsContent value="actions" className="mt-4 space-y-4">
      {actions.map((action) => (
        <ActionCard 
          key={action.id} 
          action={action} 
          onExecute={onExecuteAction} 
        />
      ))}
    </TabsContent>
  );
}
