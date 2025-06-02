"use client";

import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VirtualAgent, TypingIndicator } from "@/components/virtual-agent/virtual-agent";
import { VoiceRecorder } from "@/components/virtual-agent/voice-recorder";
import { MessageBubble, Message } from "@/components/common/message-bubble";

interface ConversationPanelProps {
  messages: Message[];
  isTyping: boolean;
  inputText: string;
  setInputText: (text: string) => void;
  sendMessage: () => void;
}

export function ConversationPanel({
  messages,
  isTyping,
  inputText,
  setInputText,
  sendMessage
}: ConversationPanelProps) {
  return (
    <Card className="flex flex-col h-[600px]">
      {/* Panel header with agent */}
      <div className="flex items-center p-4 border-b">
        <VirtualAgent size="sm" showName={true} />
        <h2 className="ml-4 font-semibold">Conversation</h2>
      </div>

      {/* Messages area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <MessageBubble 
              key={message.id} 
              message={message} 
              showAvatar={message.sender === "agent"}
            />
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex">
              <VirtualAgent
                size="sm"
                showName={false}
                showStatus={false}
                className="mr-2 mt-1"
              />
              <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                <TypingIndicator />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input area */}
      <div className="p-4 border-t">
        <div className="flex space-x-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <VoiceRecorder
            onTranscription={(text) => setInputText(text)}
            className="flex-shrink-0"
          />
          <Button onClick={sendMessage}>Send</Button>
        </div>
      </div>
    </Card>
  );
}
