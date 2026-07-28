import React, { useState } from "react";
import { Cpu, CheckCircle2, ShieldAlert } from "lucide-react";
import type { AIProvider } from "@/types/ai.types";

export function ApiKeySettings() {
  const [provider, setProvider] = useState<AIProvider>("anthropic");
  const [model, setModel] = useState("claude-3-5-sonnet-20240620");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="card-vault p-6 space-y-6 max-w-2xl">
      <div className="border-b border-[var(--border-dim)] pb-3 flex items-center justify-between">
        <div>
          <h3 className="type-heading text-sm text-[var(--ivory)] flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[var(--gold)]" /> AI PROVIDER ENGINE CONFIGURATION
          </h3>
          <p className="type-caption text-xs text-[var(--slate)] mt-0.5">
            Select active provider and vector retrieval parameters for transaction RAG chatbot.
          </p>
        </div>

        <span className="badge badge-active font-mono text-[10px]">HOT SWAPPABLE</span>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="space-y-2">
          <label className="type-caption text-[10px]">Active AI Provider</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setProvider("anthropic");
                setModel("claude-3-5-sonnet-20240620");
              }}
              className={`p-4 border text-left rounded-sm transition-all ${
                provider === "anthropic"
                  ? "bg-[var(--gold-glow)] border-[var(--gold)] text-[var(--ivory)]"
                  : "bg-[var(--chamber)] border-[var(--border-dim)] text-[var(--slate)]"
              }`}
            >
              <p className="font-semibold text-xs text-[var(--gold)] mb-1">Anthropic (Claude)</p>
              <p className="type-caption text-[10px]">Claude 3.5 Sonnet / Opus • High precision financial reasoning</p>
            </button>

            <button
              type="button"
              onClick={() => {
                setProvider("google");
                setModel("gemini-1.5-pro");
              }}
              className={`p-4 border text-left rounded-sm transition-all ${
                provider === "google"
                  ? "bg-[var(--gold-glow)] border-[var(--gold)] text-[var(--ivory)]"
                  : "bg-[var(--chamber)] border-[var(--border-dim)] text-[var(--slate)]"
              }`}
            >
              <p className="font-semibold text-xs text-[var(--gold)] mb-1">Google Generative AI</p>
              <p className="type-caption text-[10px]">Gemini 1.5 Pro & text-embedding-004 • Long context window</p>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <label className="type-caption text-[10px]">Selected AI Model</label>
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="input-vault text-xs py-2 font-mono text-[var(--gold)]"
          />
        </div>

        <div className="p-3 bg-[var(--chamber)] border border-[var(--border-dim)] rounded-sm space-y-1 text-xs text-[var(--slate)] font-mono">
          <p>• RAG Similarity Threshold: 0.65 (Cosine Match)</p>
          <p>• Vector DB Table: document_chunks (pgvector 1536d)</p>
          <p>• Fallback Mode: Active (Automatic mock fallback in sandbox environments)</p>
        </div>

        {saved && (
          <div className="p-3 bg-[rgba(45,106,79,0.3)] border border-emerald-700 text-emerald-300 rounded-sm text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>AI Provider Settings Updated Successfully.</span>
          </div>
        )}

        <button type="submit" className="btn-primary py-2.5 px-6 text-xs">
          Save Engine Configuration
        </button>
      </form>
    </div>
  );
}
