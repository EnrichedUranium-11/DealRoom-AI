"use client";

import React, { useState } from "react";
import { useDeal } from "@/hooks/useDeal";
import { useDocuments } from "@/hooks/useDocuments";
import { DealHeader } from "@/components/portal/DealHeader";
import { DocumentGrid } from "@/components/portal/DocumentGrid";
import { DocumentViewer } from "@/components/portal/DocumentViewer";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import type { DocumentItem } from "@/types/deal.types";

export default function DocumentLibraryPage({ params }: { params: { dealId: string } }) {
  const { deal, isLoading: dealLoading } = useDeal(params.dealId);
  const { documents, isLoading: docsLoading } = useDocuments(params.dealId);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);

  if (dealLoading || !deal) {
    return <LoadingSpinner label="Loading document catalog..." />;
  }

  return (
    <div className="space-y-6 pb-12">
      <DealHeader deal={deal} activeTab="documents" />

      <div className="max-w-7xl mx-auto px-6 space-y-6">
        <div className="flex items-center justify-between border-b border-[var(--border-dim)] pb-4">
          <div>
            <span className="type-eyebrow text-xs">VIRTUAL DATA ROOM</span>
            <h2 className="type-display text-2xl font-light text-[var(--ivory)]">Document Library</h2>
          </div>
          <p className="type-caption text-xs text-[var(--slate)]">
            Total {documents.length} verified documents • Dynamically watermarked
          </p>
        </div>

        {docsLoading ? (
          <LoadingSpinner label="Decrypting document index..." />
        ) : (
          <DocumentGrid
            documents={documents}
            onSelectDocument={(doc) => setSelectedDoc(doc)}
          />
        )}
      </div>

      {selectedDoc && (
        <DocumentViewer
          document={selectedDoc}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </div>
  );
}
