import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--obsidian)] text-[var(--ivory)] flex flex-col items-center justify-center p-6 text-center">
      <div className="card-vault p-8 max-w-md bg-[var(--vault)] border-[var(--border-gold)] space-y-4">
        <div className="p-3 bg-[var(--chamber)] text-[var(--gold)] rounded-full w-fit mx-auto border border-[var(--border-dim)]">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="type-heading text-lg text-[var(--ivory)]">Resource Restricted or Not Found</h2>
        <p className="type-body text-xs text-[var(--slate)]">
          The requested data room URL is invalid, revoked, or requires re-authentication.
        </p>
        <Link href="/sign-in" className="btn-primary py-2 px-6 text-xs inline-flex items-center gap-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Sign In</span>
        </Link>
      </div>
    </div>
  );
}
