"use client";

import React from "react";
import { Bot, User, FileText, AlertTriangle, CheckCircle } from "lucide-react";
import type { Message } from "@/stores/chatStore";
import type { Citation } from "@/types/ai.types";

interface ChatMessageProps {
  message: Message;
  onCitationClick?: (citation: Citation) => void;
  onEscalateClick?: (question: string) => void;
}

export function ChatMessage({ message, onCitationClick, onEscalateClick }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";

  return (
    <div className={`flex gap-4 p-4 ${isAssistant ? "bg-[var(--chamber)] border-y border-[var(--border-dim)]" : ""}`}>
      <div
        className={`w-8 h-8 rounded-sm flex items-center justify-center shrink-0 ${
          isAssistant
            ? "bg-[var(--gold-glow)] text-[var(--gold)] border border-[var(--border-gold)]"
            : "bg-[var(--steel)] text-[var(--ivory)]"
        }`}
      >
        {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>

      <div className="flex-1 space-y-3 min-w-0">
        <div className="flex items-center justify-between">
          <span className="type-eyebrow text-[10px]">
            {isAssistant ? "AI DILIGENCE ASSISTANT" : "BUYER QUESTION"}
          </span>
          <span className="type-caption text-[10px]">{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>

        <div className="type-body text-sm text-[var(--ivory)] whitespace-pre-wrap leading-relaxed">
          {message.content || (isAssistant ? "Analyzing data room materials..." : "")}
        </div>

        {/* Citations list */}
        {isAssistant && message.citations && message.citations.length > 0 && (
          <div className="pt-2 border-t border-[var(--border-dim)] space-y-1.5">
            <p className="type-eyebrow text-[9px] text-[var(--gold-dim)]">VERIFIED SOURCES & CITATIONS:</p>
            <div className="flex flex-wrap gap-2">
              {message.citations.map((cit, idx) => (
                <button
                  key={idx}
                  onClick={() => onCitationClick && onCitationClick(cit)}
                  className="bg-[var(--vault)] hover:bg-[var(--steel)] border border-[var(--border-mid)] hover:border-[var(--border-gold)] text-[var(--parchment)] hover:text-[var(--gold)] px-2.5 py-1 rounded-sm text-xs flex items-center gap-1.5 transition-all text-left"
                >
                  <FileText className="w-3 h-3 text-[var(--gold)] shrink-0" />
                  <span className="truncate max-w-[200px]">{cit.documentName}</span>
                  {cit.pageNumber && <span className="type-data text-[10px] text-[var(--slate)]">p.{cit.pageNumber}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Escalation recommended banner */}
        {isAssistant && message.wasEscalated && (
          <div className="mt-3 p-3 bg-[rgba(201,168,76,0.1)] border border-[var(--border-gold)] rounded-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[var(--gold)] font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Requires direct management clarification</span>
            </div>
            {onEscalateClick && (
              <button
                onClick={() => onEscalateClick(message.content)}
                className="btn-primary text-xs py-1 px-3 whitespace-nowrap"
              >
                Escalate to Seller
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
