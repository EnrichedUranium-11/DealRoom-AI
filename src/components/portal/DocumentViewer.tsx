"use client";

import React from "react";
import { X, Download, Shield, FileText } from "lucide-react";
import type { DocumentItem } from "@/types/deal.types";

interface DocumentViewerProps {
  document: DocumentItem;
  onClose: () => void;
}

export function DocumentViewer({ document, onClose }: DocumentViewerProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="card-vault w-full max-w-5xl h-[85vh] flex flex-col bg-[var(--vault)] border-[var(--border-gold)]">
        {/* Modal Header */}
        <div className="p-4 border-b border-[var(--border-dim)] flex items-center justify-between bg-[var(--chamber)]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-sm bg-[var(--steel)] text-[var(--gold)]">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="type-eyebrow text-[10px]">{document.category}</span>
                <span className="badge badge-active text-[10px]">WATERMARKED PREVIEW</span>
              </div>
              <h2 className="type-body text-sm font-semibold text-[var(--ivory)]">{document.name}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`/api/documents/${document.id}/download`}
              download
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download Watermarked PDF
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-[var(--slate)] hover:text-[var(--ivory)] rounded-sm hover:bg-[var(--steel)]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PDF Document Preview Canvas Container */}
        <div className="flex-1 bg-[var(--obsidian)] p-6 overflow-auto flex flex-col items-center justify-center relative">
          <div className="w-full max-w-3xl bg-[var(--chamber)] border border-[var(--border-mid)] p-8 rounded-sm text-center relative shadow-2xl">
            {/* Watermark overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
              <p className="text-4xl font-bold uppercase tracking-widest text-[var(--gold)] rotate-45">
                CONFIDENTIAL — WATERMARKED
              </p>
            </div>

            <FileText className="w-16 h-16 text-[var(--gold-dim)] mx-auto mb-4" />
            <h3 className="type-heading text-lg text-[var(--ivory)] mb-2">{document.name}</h3>
            <p className="type-body text-sm text-[var(--slate)] max-w-md mx-auto mb-6">
              {document.description || "PDF document is prepared with recipient security watermarking."}
            </p>

            <div className="bg-[var(--vault)] p-4 border border-[var(--border-dim)] rounded-sm inline-block text-left text-xs font-mono text-[var(--parchment)] space-y-1 mb-6">
              <p>• Category: {document.category.toUpperCase()}</p>
              <p>• Page Count: {document.page_count || 85} Pages</p>
              <p>• RAG Indexing: {document.is_indexed ? "Completed (Vector Enabled)" : "Pending"}</p>
              <p>• Dynamic Watermark: Active (Recipient IP & Email Logged)</p>
            </div>

            <div>
              <a
                href={`/api/documents/${document.id}/download`}
                download
                className="btn-primary text-sm py-2 px-6 inline-flex items-center gap-2"
              >
                <Shield className="w-4 h-4" /> Open Full Watermarked Document
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
