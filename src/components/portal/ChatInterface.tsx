"use client";

import React, { useState } from "react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { CitationPanel } from "./CitationPanel";
import { EscalationModal } from "./EscalationModal";
import { ActivityIndicator } from "./ActivityIndicator";
import { useChat } from "@/hooks/useChat";
import { Bot, Shield, Sparkles } from "lucide-react";
import type { Citation } from "@/types/ai.types";

interface ChatInterfaceProps {
  dealId: string;
}

export function ChatInterface({ dealId }: ChatInterfaceProps) {
  const { messages, isLoading, sendMessage } = useChat(dealId);
  const [activeCitation, setActiveCitation] = useState<Citation | null>(null);
  const [showEscalationModal, setShowEscalationModal] = useState(false);
  const [escalationQuestion, setEscalationQuestion] = useState("");

  const suggestedQuestions = [
    "What was the FY2023 EBITDA margin and recurring revenue percentage?",
    "Summarize key customer concentration risks and contract terms.",
    "What legal liabilities or pending disputes are noted in the VDD report?",
    "What are the terms of the management retention incentives?",
  ];

  const handleEscalateTrigger = (questionText: string) => {
    setEscalationQuestion(questionText);
    setShowEscalationModal(true);
  };

  return (
    <div className="flex h-[calc(100vh-140px)] card-vault overflow-hidden relative">
      {/* Main Chat Panel */}
      <div className="flex-1 flex flex-col justify-between bg-[var(--obsidian)]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 max-w-xl mx-auto space-y-6">
              <div className="p-4 rounded-full bg-[var(--chamber)] border border-[var(--border-gold)] text-[var(--gold)]">
                <Sparkles className="w-8 h-8" />
              </div>

              <div>
                <h2 className="type-heading text-base text-[var(--ivory)] mb-2">
                  AI Diligence Chatbot Active
                </h2>
                <p className="type-body text-xs text-[var(--slate)] leading-relaxed">
                  Ask factual questions about the indexed documents. The AI cites every claim from the Confidential Information Memorandum, Financial Models, and Legal VDD reports.
                </p>
              </div>

              {/* Sample Suggested Prompts */}
              <div className="w-full space-y-2">
                <p className="type-eyebrow text-[9px] text-[var(--gold-dim)]">SUGGESTED DILIGENCE QUERIES</p>
                <div className="grid grid-cols-1 gap-2">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendMessage(q)}
                      className="card-vault p-3 text-left hover:border-[var(--border-gold)] text-xs text-[var(--parchment)] hover:text-[var(--gold)] transition-all flex items-center justify-between group"
                    >
                      <span>"{q}"</span>
                      <Bot className="w-3.5 h-3.5 text-[var(--slate)] group-hover:text-[var(--gold)]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onCitationClick={(cit) => setActiveCitation(cit)}
                  onEscalateClick={(q) => handleEscalateTrigger(q)}
                />
              ))}
              {isLoading && <ActivityIndicator />}
            </div>
          )}
        </div>

        {/* Input Bar */}
        <ChatInput
          onSendMessage={sendMessage}
          isLoading={isLoading}
          onOpenEscalationModal={() => setShowEscalationModal(true)}
        />
      </div>

      {/* Side Citation Panel */}
      {activeCitation && (
        <CitationPanel citation={activeCitation} onClose={() => setActiveCitation(null)} />
      )}

      {/* Escalation Modal */}
      {showEscalationModal && (
        <EscalationModal
          dealId={dealId}
          initialQuestion={escalationQuestion}
          onClose={() => {
            setShowEscalationModal(false);
            setEscalationQuestion("");
          }}
        />
      )}
    </div>
  );
}
