import { useState, useEffect } from "react";
import type { Deal } from "@/types/deal.types";

export function useDeal(dealId: string) {
  const [deal, setDeal] = useState<Deal | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDeal() {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/deals/${dealId}`);
        if (!res.ok) {
          throw new Error("Failed to load deal");
        }
        const data = await res.json();
        setDeal(data.deal);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (dealId) {
      fetchDeal();
    }
  }, [dealId]);

  return { deal, isLoading, error, setDeal };
}
