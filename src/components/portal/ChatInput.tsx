"use client";

import React, { useState } from "react";
import { Send, Shield, AlertCircle } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (query: string) => void;
  isLoading: boolean;
  onOpenEscalationModal?: () => void;
}

export function ChatInput({ onSendMessage, isLoading, onOpenEscalationModal }: ChatInputProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onSendMessage(query);
    setQuery("");
  };

  return (
    <div className="p-4 bg-[var(--vault)] border-t border-[var(--border-dim)] space-y-2">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a diligence question (e.g., 'What is FY23 EBITDA margin breakdown?')"
          disabled={isLoading}
          className="input-vault flex-1 py-2.5 text-sm"
        />

        <button
          type="submit"
          disabled={!query.trim() || isLoading}
          className="btn-primary py-2.5 px-5 flex items-center gap-2 disabled:opacity-50"
        >
          <span>Ask AI</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="flex items-center justify-between text-[11px] text-[var(--slate)] px-1">
        <div className="flex items-center gap-1.5">
          <Shield className="w-3 h-3 text-[var(--gold-dim)]" />
          <span>Answers derived strictly from indexed data room documents.</span>
        </div>

        {onOpenEscalationModal && (
          <button
            type="button"
            onClick={onOpenEscalationModal}
            className="text-[var(--gold)] hover:underline flex items-center gap-1 font-semibold"
          >
            <AlertCircle className="w-3 h-3" /> Direct Management Q&A
          </button>
        )}
      </div>
    </div>
  );
}
