"use client";

import React, { useState } from "react";
import { Logo } from "@/components/shared/Logo";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (email.includes("admin") || email.includes("seller")) {
        router.push("/admin");
      } else {
        router.push("/deal/project-atlas-demo");
      }
    }, 600);
  };

  return (
    <div className="card-vault w-full max-w-md bg-[var(--vault)] border-[var(--border-gold)] p-8 space-y-6 shadow-2xl relative">
      <div className="text-center space-y-2">
        <div className="flex justify-center mb-2">
          <Logo size="lg" />
        </div>
        <span className="type-eyebrow text-[10px] text-[var(--gold)]">SECURE INVITATION-ONLY ACCESS</span>
        <h2 className="type-heading text-base text-[var(--ivory)] font-light">Authenticate Data Room Access</h2>
      </div>

      <form onSubmit={handleSignIn} className="space-y-4">
        <div className="space-y-1">
          <label className="type-caption text-[10px]">Authorized Corporate Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@firm.com"
            className="input-vault text-xs py-2.5"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="type-caption text-[10px]">Passcode / Access Key</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="input-vault text-xs py-2.5"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full py-2.5 text-xs flex items-center justify-center gap-2"
        >
          <span>{isLoading ? "Authenticating..." : "Enter Secure Vault"}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      <div className="pt-4 border-t border-[var(--border-dim)] text-center text-[10px] text-[var(--slate)] font-mono flex items-center justify-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[var(--gold-dim)]" />
        <span>TLS Encrypted • IP & Recipient Watermark Bounded</span>
      </div>
    </div>
  );
}
