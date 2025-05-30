import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2, Mic, MicOff } from "lucide-react";
import React, { useRef, useState } from "react";

interface VoiceRecorderProps {
  onTranscription: (text: string) => void;
  className?: string;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  onTranscription,
  className,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        setIsProcessing(true);

        try {
          const audioBlob = new Blob(audioChunksRef.current, {
            type: "audio/webm",
          });
          const text = await processAudio(audioBlob);
          onTranscription(text);
        } catch (error) {
          console.error("Error processing audio:", error);
          onTranscription(""); // Send empty string on error
        } finally {
          setIsProcessing(false);
        }

        // Stop all audio tracks
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const processAudio = async (audioBlob: Blob): Promise<string> => {
    // Option 1: Use Web Speech API (browser-based, no server needed)
    // This is a simplified example - in production, you might want to use a more robust solution

    /* return new Promise((resolve) => {
      // Simulate processing delay for demo purposes
      setTimeout(() => {
        // In a real implementation, you would process the audio and convert it to text
        // For now, we'll just return a placeholder message
        resolve("I need help with my order status");
      }, 1000);
    });
    */

    // Option 2: Send to server for processing (commented out)

    const formData = new FormData();
    formData.append("audio", audioBlob);

    const response = await fetch("/api/speech-to-text", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to process audio");
    }

    const data = await response.json();
    return data.text;
  };

  return (
    <Button
      variant={isRecording ? "destructive" : "outline"}
      size="icon"
      className={cn(
        "rounded-full transition-all",
        isRecording && "animate-pulse",
        className
      )}
      onClick={isRecording ? stopRecording : startRecording}
      disabled={isProcessing}
      title={isRecording ? "Stop recording" : "Start voice recording"}
    >
      {isProcessing ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isRecording ? (
        <MicOff className="h-4 w-4" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </Button>
  );
};
