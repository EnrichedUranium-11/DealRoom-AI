import { useState, useEffect } from "react";
import type { DocumentItem } from "@/types/deal.types";

export function useDocuments(dealId: string) {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDocuments() {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/deals/${dealId}/documents`);
        if (!res.ok) {
          throw new Error("Failed to fetch documents");
        }
        const data = await res.json();
        setDocuments(data.documents || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (dealId) {
      fetchDocuments();
    }
  }, [dealId]);

  return { documents, isLoading, error, setDocuments };
}
