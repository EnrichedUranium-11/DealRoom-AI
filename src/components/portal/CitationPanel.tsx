"use client";

import React from "react";
import { X, FileText, ExternalLink, Quote } from "lucide-react";
import type { Citation } from "@/types/ai.types";

interface CitationPanelProps {
  citation: Citation;
  onClose: () => void;
}

export function CitationPanel({ citation, onClose }: CitationPanelProps) {
  return (
    <div className="w-80 bg-[var(--chamber)] border-l border-[var(--border-dim)] flex flex-col h-full shrink-0 animate-in slide-in-from-right duration-200">
      <div className="p-4 border-b border-[var(--border-dim)] flex items-center justify-between bg-[var(--vault)]">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[var(--gold)]" />
          <span className="type-eyebrow text-[10px]">SOURCE CITATION</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-[var(--slate)] hover:text-[var(--ivory)] rounded-sm"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 flex-1 overflow-y-auto space-y-4">
        <div>
          <h4 className="type-heading text-xs text-[var(--gold)] mb-1">Document</h4>
          <p className="type-body text-sm font-semibold text-[var(--ivory)]">{citation.documentName}</p>
          {citation.pageNumber && (
            <p className="type-caption text-xs text-[var(--slate)] mt-0.5">Page {citation.pageNumber}</p>
          )}
        </div>

        <div className="p-4 bg-[var(--vault)] border border-[var(--border-mid)] rounded-sm space-y-2 relative">
          <Quote className="w-5 h-5 text-[var(--gold-dim)] opacity-40 absolute top-2 right-2" />
          <h5 className="type-eyebrow text-[9px]">EXCERPT FROM DATA ROOM</h5>
          <p className="type-body text-xs text-[var(--parchment)] italic leading-relaxed">
            "{citation.excerpt}"
          </p>
        </div>

        <div className="pt-2">
          <a
            href={`/api/documents/${citation.documentId}/download`}
            download
            className="btn-secondary w-full text-xs py-2 flex items-center justify-center gap-1.5"
          >
            <span>Open Document Source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
