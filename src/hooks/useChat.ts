import { useState } from "react";
import { useChatStore, Message } from "@/stores/chatStore";

export function useChat(dealId: string) {
  const { messages, isLoading, addMessage, updateLastMessage, setLoading, setActiveCitation } = useChatStore();
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (promptText: string) => {
    if (!promptText.trim() || isLoading) return;

    setError(null);

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: promptText,
      timestamp: new Date().toISOString(),
    };

    const assistantMsg: Message = {
      id: `asst-${Date.now()}`,
      role: "assistant",
      content: "",
      timestamp: new Date().toISOString(),
    };

    addMessage(userMsg);
    addMessage(assistantMsg);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dealId, query: promptText }),
      });

      if (!res.ok) {
        throw new Error(`Chat error: ${res.statusText}`);
      }

      if (!res.body) {
        throw new Error("No response body received");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunkStr = decoder.decode(value, { stream: true });
          const lines = chunkStr.split("\n\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.replace("data: ", ""));
                if (data.text) {
                  updateLastMessage(data.text);
                }
                if (data.citations) {
                  updateLastMessage("", data.citations, data.confidence, data.wasEscalated);
                }
              } catch (e) {
                // partial chunk skip
              }
            }
          }
        }
      }
    } catch (err: any) {
      console.error("Failed to send message:", err);
      setError(err.message || "Failed to process question");
      updateLastMessage("I encountered an issue processing your query. Please try again or escalate to management.");
    } finally {
      setLoading(false);
    }
  };

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    setActiveCitation,
  };
}
