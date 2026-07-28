"use client";

import React, { useState } from "react";
import { FileText, Download, Eye, CheckCircle2, Shield, Search } from "lucide-react";
import { formatBytes, formatDate } from "@/lib/utils";
import type { DocumentItem } from "@/types/deal.types";

interface DocumentGridProps {
  documents: DocumentItem[];
  onSelectDocument?: (doc: DocumentItem) => void;
}

export function DocumentGrid({ documents, onSelectDocument }: DocumentGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Materials" },
    { id: "cim", label: "CIM & Overviews" },
    { id: "financials", label: "Financial Models" },
    { id: "legal", label: "Legal VDD" },
    { id: "management", label: "Management Presentations" },
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (doc.description && doc.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-dim)] pb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all whitespace-nowrap ${
                selectedCategory === cat.id
                  ? "bg-[var(--steel)] text-[var(--gold)] border border-[var(--border-gold)]"
                  : "text-[var(--slate)] hover:text-[var(--ivory)] hover:bg-[var(--chamber)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[var(--slate)]" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-vault pl-9 text-xs py-1.5"
          />
        </div>
      </div>

      {/* Document Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="card-vault p-5 flex flex-col justify-between hover:border-[var(--border-mid)] transition-all group"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="p-2.5 rounded-sm bg-[var(--chamber)] border border-[var(--border-dim)] text-[var(--gold)]">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge badge-active flex items-center gap-1 text-[10px]">
                    <Shield className="w-2.5 h-2.5" /> WATERMARKED
                  </span>
                  {doc.is_indexed && (
                    <span className="badge badge-open flex items-center gap-1 text-[10px]" title="Indexed for AI Diligence">
                      <CheckCircle2 className="w-2.5 h-2.5 text-[var(--gold)]" /> AI READY
                    </span>
                  )}
                </div>
              </div>

              <h3 className="type-body font-semibold text-[var(--ivory)] text-sm mb-1 group-hover:text-[var(--gold)] transition-colors line-clamp-1">
                {doc.name}
              </h3>
              <p className="type-caption text-[var(--slate)] text-xs mb-3 line-clamp-2">
                {doc.description || "Official deal documentation uploaded for diligence review."}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border-dim)] flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs type-data text-[var(--slate)]">
                <span>{formatBytes(doc.file_size || 0)}</span>
                <span>•</span>
                <span>{doc.page_count ? `${doc.page_count} Pages` : "PDF"}</span>
              </div>

              <div className="flex items-center gap-2">
                {onSelectDocument && (
                  <button
                    onClick={() => onSelectDocument(doc)}
                    className="btn-secondary text-xs py-1 px-3 flex items-center gap-1"
                  >
                    <Eye className="w-3 h-3" /> Preview
                  </button>
                )}
                <a
                  href={`/api/documents/${doc.id}/download`}
                  download
                  className="btn-primary text-xs py-1 px-3 flex items-center gap-1"
                >
                  <Download className="w-3 h-3" /> Download
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
