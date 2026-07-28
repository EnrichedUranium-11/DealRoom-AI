import React from "react";
import { Folder, AlertCircle } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="card-vault p-12 text-center flex flex-col items-center justify-center gap-4">
      <div className="p-4 rounded-full bg-[var(--chamber)] border border-[var(--border-dim)]">
        <Folder className="w-8 h-8 text-[var(--gold-dim)]" />
      </div>
      <div>
        <h3 className="type-heading text-[var(--ivory)] text-sm mb-1">{title}</h3>
        {description && <p className="type-body text-xs text-[var(--slate)] max-w-md">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
