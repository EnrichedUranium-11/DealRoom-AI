import React, { useState } from "react";
import { X, Mail, Send, UserPlus } from "lucide-react";

interface InviteBuyerModalProps {
  dealId: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export function InviteBuyerModal({ dealId, onClose, onSuccess }: InviteBuyerModalProps) {
  const [firmName, setFirmName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [accessLevel, setAccessLevel] = useState("standard");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firmName || !contactEmail || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      const res = await fetch("/api/buyers/invite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dealId,
          firmName,
          contactName,
          contactEmail,
          accessLevel,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to invite buyer");
      }

      if (onSuccess) onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="card-vault w-full max-w-md bg-[var(--vault)] border-[var(--border-gold)] p-6 space-y-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-[var(--slate)] hover:text-[var(--ivory)]">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-[var(--gold)]">
          <UserPlus className="w-5 h-5" />
          <h3 className="type-heading text-sm text-[var(--ivory)]">Invite Buyer Group</h3>
        </div>

        <p className="type-body text-xs text-[var(--slate)]">
          Issue encrypted access invitation to prospective buyer firm. Magic link and watermark binding generated automatically.
        </p>

        {error && (
          <div className="p-3 bg-[rgba(124,45,45,0.3)] border border-red-800 rounded-sm text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="type-caption text-[10px]">Buyer Firm Name</label>
            <input
              type="text"
              value={firmName}
              onChange={(e) => setFirmName(e.target.value)}
              placeholder="e.g. Blackstone Private Equity"
              className="input-vault text-xs py-2"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="type-caption text-[10px]">Primary Contact Name</label>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="e.g. Marcus Vance (Managing Director)"
              className="input-vault text-xs py-2"
            />
          </div>

          <div className="space-y-1">
            <label className="type-caption text-[10px]">Contact Email Address</label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="mvance@blackstone.com"
              className="input-vault text-xs py-2"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="type-caption text-[10px]">Access Tier</label>
            <select
              value={accessLevel}
              onChange={(e) => setAccessLevel(e.target.value)}
              className="input-vault text-xs py-2"
            >
              <option value="standard">Standard Phase 1 Access</option>
              <option value="full">Full Phase 2 Confirmed Access</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--border-dim)]">
            <button type="button" onClick={onClose} className="btn-secondary text-xs py-1.5 px-4">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !firmName || !contactEmail}
              className="btn-primary text-xs py-1.5 px-4 flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Secure Invite</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
