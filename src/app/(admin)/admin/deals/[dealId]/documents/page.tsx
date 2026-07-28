"use client";

import React from "react";
import { DocumentUploader } from "@/components/admin/DocumentUploader";
import { DocumentGrid } from "@/components/portal/DocumentGrid";
import { useDocuments } from "@/hooks/useDocuments";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminDocumentsPage({ params }: { params: { dealId: string } }) {
  const { documents, isLoading, setDocuments } = useDocuments(params.dealId);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <Link href={`/admin/deals/${params.dealId}`} className="type-caption text-[var(--gold)] flex items-center gap-1 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Deal Hub
      </Link>

      <div className="border-b border-[var(--border-dim)] pb-4">
        <span className="type-eyebrow text-xs">DATA ROOM INGESTION</span>
        <h1 className="type-display text-2xl font-light text-[var(--ivory)]">Document Repository & Vector Indexing</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <DocumentUploader
            dealId={params.dealId}
            onUploadSuccess={() => {
              // Refresh documents
              fetch(`/api/deals/${params.dealId}/documents`)
                .then((r) => r.json())
                .then((d) => setDocuments(d.documents || []));
            }}
          />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="type-heading text-xs text-[var(--ivory)] border-b border-[var(--border-dim)] pb-2">
            INDEXED DOCUMENTS IN VAULT ({documents.length})
          </h3>
          {isLoading ? <LoadingSpinner label="Loading documents..." /> : <DocumentGrid documents={documents} />}
        </div>
      </div>
    </div>
  );
}
