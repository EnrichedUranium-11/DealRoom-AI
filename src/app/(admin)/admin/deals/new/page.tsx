"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, ArrowLeft, Plus } from "lucide-react";

export default function CreateDealPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [sector, setSector] = useState("Technology");
  const [description, setDescription] = useState("");
  const [processType, setProcessType] = useState("broad_auction");
  const [enterpriseValueHint, setEnterpriseValueHint] = useState("");
  const [aiProvider, setAiProvider] = useState("anthropic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !companyName || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      const res = await fetch("/api/deals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company_name: companyName,
          sector,
          description,
          process_type: processType,
          enterprise_value_hint: enterpriseValueHint,
          ai_provider: aiProvider,
        }),
      });

      if (!res.ok) throw new Error("Failed to create deal");

      const data = await res.json();
      router.push(`/admin/deals/${data.deal.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button onClick={() => router.back()} className="type-caption text-[var(--gold)] flex items-center gap-1 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Deals
      </button>

      <div className="border-b border-[var(--border-dim)] pb-4">
        <span className="type-eyebrow text-xs">INITIALIZE DATA ROOM</span>
        <h1 className="type-display text-2xl font-light text-[var(--ivory)]">Create New Transaction Vault</h1>
      </div>

      <div className="card-vault p-6 space-y-4 bg-[var(--vault)]">
        {error && (
          <div className="p-3 bg-[rgba(124,45,45,0.3)] border border-red-800 rounded-sm text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="type-caption text-[10px]">Code Name (e.g., Project Atlas)</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Project Atlas"
                className="input-vault text-xs py-2"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="type-caption text-[10px]">Target Company Legal Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Skroutz S.A."
                className="input-vault text-xs py-2"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="type-caption text-[10px]">Industry Sector</label>
              <input
                type="text"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                placeholder="Technology / E-Commerce"
                className="input-vault text-xs py-2"
              />
            </div>

            <div className="space-y-1">
              <label className="type-caption text-[10px]">Process Type</label>
              <select
                value={processType}
                onChange={(e) => setProcessType(e.target.value)}
                className="input-vault text-xs py-2"
              >
                <option value="broad_auction">Broad Auction</option>
                <option value="limited_process">Limited Process</option>
                <option value="bilateral">Bilateral Negotiation</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="type-caption text-[10px]">Indicative Enterprise Value Hint</label>
              <input
                type="text"
                value={enterpriseValueHint}
                onChange={(e) => setEnterpriseValueHint(e.target.value)}
                placeholder="e.g. €600M - €800M"
                className="input-vault text-xs py-2"
              />
            </div>

            <div className="space-y-1">
              <label className="type-caption text-[10px]">Default AI Engine</label>
              <select
                value={aiProvider}
                onChange={(e) => setAiProvider(e.target.value)}
                className="input-vault text-xs py-2"
              >
                <option value="anthropic">Anthropic Claude (Recommended)</option>
                <option value="google">Google Gemini 1.5 Pro</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="type-caption text-[10px]">Deal Description & Overview</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Executive summary of the transaction scope and asset..."
              className="input-vault text-xs py-2"
            />
          </div>

          <div className="pt-2 border-t border-[var(--border-dim)] flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !name || !companyName}
              className="btn-primary py-2.5 px-6 text-xs flex items-center gap-2"
            >
              <span>Initialize Data Room</span>
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
