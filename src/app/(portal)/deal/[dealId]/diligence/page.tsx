"use client";

import React from "react";
import { useDeal } from "@/hooks/useDeal";
import { DealHeader } from "@/components/portal/DealHeader";
import { ChatInterface } from "@/components/portal/ChatInterface";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

export default function AIDiligencePage({ params }: { params: { dealId: string } }) {
  const { deal, isLoading } = useDeal(params.dealId);

  if (isLoading || !deal) {
    return <LoadingSpinner label="Initializing AI Diligence Engine..." />;
  }

  return (
    <div className="space-y-4 pb-4">
      <DealHeader deal={deal} activeTab="diligence" />
      <div className="max-w-7xl mx-auto px-6">
        <ChatInterface dealId={params.dealId} />
      </div>
    </div>
  );
}
