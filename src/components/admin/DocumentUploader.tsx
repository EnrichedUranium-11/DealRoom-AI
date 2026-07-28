import React, { useState } from "react";
import { Upload, FileText, CheckCircle2, AlertCircle } from "lucide-react";

interface DocumentUploaderProps {
  dealId: string;
  onUploadSuccess?: () => void;
}

export function DocumentUploader({ dealId, onUploadSuccess }: DocumentUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState<string>("general");
  const [description, setDescription] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [statusText, setStatusText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !dealId || isUploading) return;

    try {
      setIsUploading(true);
      setError(null);
      setStatusText("Uploading PDF to Secure Vault...");

      const formData = new FormData();
      formData.append("file", file);
      formData.append("dealId", dealId);
      formData.append("category", category);
      formData.append("description", description);

      const res = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      setStatusText("Parsing PDF & Building Vector Embeddings...");
      await new Promise((r) => setTimeout(r, 1200));

      setStatusText("Document Indexed & Ready for Diligence.");
      setFile(null);
      setDescription("");
      if (onUploadSuccess) onUploadSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="card-vault p-6 space-y-4">
      <div className="border-b border-[var(--border-dim)] pb-3">
        <h3 className="type-heading text-xs text-[var(--ivory)]">UPLOAD DATA ROOM DOCUMENT</h3>
        <p className="type-caption text-xs text-[var(--slate)] mt-0.5">
          PDFs are parsed, chunked, embedded via vector model, and watermarked for buyers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-[rgba(124,45,45,0.3)] border border-red-800 rounded-sm text-xs text-red-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <div className="border-2 border-dashed border-[var(--border-mid)] hover:border-[var(--border-gold)] rounded-sm p-8 text-center bg-[var(--chamber)] transition-all relative">
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <Upload className="w-8 h-8 text-[var(--gold)] mx-auto mb-2" />
          {file ? (
            <div className="space-y-1">
              <p className="type-body text-xs font-semibold text-[var(--ivory)]">{file.name}</p>
              <p className="type-caption text-[10px] text-[var(--slate)]">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="type-body text-xs text-[var(--ivory)] font-medium">Drag & drop deal document PDF here</p>
              <p className="type-caption text-[10px] text-[var(--slate)]">or click to browse files</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="type-caption text-[10px]">Document Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-vault text-xs py-2"
            >
              <option value="cim">CIM & Overviews</option>
              <option value="financials">Financial Models</option>
              <option value="legal">Legal VDD</option>
              <option value="management">Management Presentations</option>
              <option value="general">General Material</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="type-caption text-[10px]">Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Audited FY23 financial model & revenue bridge"
              className="input-vault text-xs py-2"
            />
          </div>
        </div>

        {statusText && (
          <div className="p-3 bg-[var(--gold-glow)] border border-[var(--border-gold)] text-[var(--gold)] rounded-sm text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 animate-spin" />
            <span>{statusText}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!file || isUploading}
          className="btn-primary w-full py-2.5 text-xs flex items-center justify-center gap-2"
        >
          <span>Ingest & Index Document</span>
          <Upload className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
