"use client";

import React, { useState } from "react";
import { X, Send, AlertCircle, CheckCircle2 } from "lucide-react";

interface EscalationModalProps {
  dealId: string;
  initialQuestion?: string;
  onClose: () => void;
}

export function EscalationModal({ dealId, initialQuestion = "", onClose }: EscalationModalProps) {
  const [question, setQuestion] = useState(initialQuestion);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      const res = await fetch("/api/escalate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dealId, question }),
      });

      if (!res.ok) {
        throw new Error("Failed to submit question to seller management");
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="card-vault w-full max-w-lg bg-[var(--vault)] border-[var(--border-gold)] p-6 space-y-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[var(--slate)] hover:text-[var(--ivory)]"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[var(--gold)] mx-auto" />
            <h3 className="type-heading text-lg text-[var(--ivory)]">Question Escalated to Seller</h3>
            <p className="type-body text-xs text-[var(--slate)] max-w-sm mx-auto">
              Your inquiry has been transmitted to management. Responses are posted directly back to your secure dashboard.
            </p>
            <button onClick={onClose} className="btn-primary py-2 px-6 text-xs mt-4">
              Return to Data Room
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-[var(--gold)]">
              <AlertCircle className="w-5 h-5" />
              <h3 className="type-heading text-sm text-[var(--ivory)]">Escalate Question to Management</h3>
            </div>

            <p className="type-body text-xs text-[var(--slate)]">
              Submit complex diligence questions directly to the transaction advisory team and seller leadership.
            </p>

            {error && (
              <div className="p-3 bg-[rgba(124,45,45,0.3)] border border-red-800 rounded-sm text-xs text-red-300">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="type-caption text-[10px]">Your Question for Management</label>
              <textarea
                rows={4}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Specify question scope, desired supporting documentation, or management presentation clarification..."
                className="input-vault text-xs py-2"
                required
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-dim)]">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary py-2 px-4 text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !question.trim()}
                className="btn-primary py-2 px-5 text-xs flex items-center gap-2"
              >
                <span>Submit to Management</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
