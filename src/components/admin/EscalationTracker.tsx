import React, { useState } from "react";
import { Send, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { EscalationItem } from "@/types/deal.types";

interface EscalationTrackerProps {
  escalations: EscalationItem[];
  onAnswerSubmitted?: () => void;
}

export function EscalationTracker({ escalations, onAnswerSubmitted }: EscalationTrackerProps) {
  const [selectedEscalation, setSelectedEscalation] = useState<EscalationItem | null>(null);
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEscalation || !answer.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      // In production API endpoint or DB update
      await new Promise((r) => setTimeout(r, 600));
      setSelectedEscalation(null);
      setAnswer("");
      if (onAnswerSubmitted) onAnswerSubmitted();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="card-vault overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[var(--chamber)] border-b border-[var(--border-dim)] text-[var(--slate)] uppercase type-heading">
            <tr>
              <th className="p-4">Buyer Group</th>
              <th className="p-4">Question</th>
              <th className="p-4">Status</th>
              <th className="p-4">Priority</th>
              <th className="p-4">Submitted</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-dim)] text-[var(--parchment)]">
            {escalations.map((item) => (
              <tr key={item.id} className="hover:bg-[var(--chamber)] transition-colors">
                <td className="p-4 font-semibold text-[var(--ivory)]">
                  {item.buyer_groups?.firm_name || "Prospective Buyer"}
                </td>
                <td className="p-4 max-w-xs truncate">{item.question}</td>
                <td className="p-4">
                  <span className={`badge ${item.status === "answered" ? "badge-active" : "badge-open"}`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-4 uppercase type-data text-[10px]">{item.priority}</td>
                <td className="p-4 type-data text-[11px] text-[var(--slate)]">{formatDate(item.created_at)}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => {
                      setSelectedEscalation(item);
                      setAnswer(item.answer || "");
                    }}
                    className="btn-secondary text-xs py-1 px-3"
                  >
                    {item.status === "answered" ? "View Answer" : "Respond"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Answer Modal */}
      {selectedEscalation && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card-vault w-full max-w-lg bg-[var(--vault)] border-[var(--border-gold)] p-6 space-y-4">
            <h3 className="type-heading text-sm text-[var(--gold)]">Management Response</h3>

            <div className="p-3 bg-[var(--chamber)] border border-[var(--border-dim)] rounded-sm space-y-1">
              <span className="type-caption text-[10px]">Buyer Question</span>
              <p className="type-body text-xs text-[var(--ivory)] font-medium">"{selectedEscalation.question}"</p>
            </div>

            <form onSubmit={handleAnswerSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="type-caption text-[10px]">Seller Response</label>
                <textarea
                  rows={4}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Provide definitive management answer..."
                  className="input-vault text-xs py-2"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-dim)]">
                <button
                  type="button"
                  onClick={() => setSelectedEscalation(null)}
                  className="btn-secondary text-xs py-1.5 px-4"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !answer.trim()}
                  className="btn-primary text-xs py-1.5 px-4 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Save & Notify Buyer</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
