import { create } from "zustand";
import type { Citation } from "@/types/ai.types";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  confidence?: "high" | "medium" | "low" | "escalated";
  wasEscalated?: boolean;
  timestamp: string;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  activeCitation: Citation | null;
  addMessage: (msg: Message) => void;
  updateLastMessage: (content: string, citations?: Citation[], confidence?: "high" | "medium" | "low" | "escalated", wasEscalated?: boolean) => void;
  setLoading: (loading: boolean) => void;
  setActiveCitation: (citation: Citation | null) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isLoading: false,
  activeCitation: null,
  addMessage: (msg: Message) => set((state: ChatState) => ({ messages: [...state.messages, msg] })),
  updateLastMessage: (content: string, citations?: Citation[], confidence?: "high" | "medium" | "low" | "escalated", wasEscalated?: boolean) =>
    set((state: ChatState) => {
      if (state.messages.length === 0) return state;
      const lastIndex = state.messages.length - 1;
      const updated = [...state.messages];
      updated[lastIndex] = {
        ...updated[lastIndex],
        content: updated[lastIndex].content + content,
        ...(citations && { citations }),
        ...(confidence && { confidence }),
        ...(wasEscalated !== undefined && { wasEscalated }),
      };
      return { messages: updated };
    }),
  setLoading: (isLoading: boolean) => set({ isLoading }),
  setActiveCitation: (activeCitation: Citation | null) => set({ activeCitation }),
  clearMessages: () => set({ messages: [], activeCitation: null }),
}));
