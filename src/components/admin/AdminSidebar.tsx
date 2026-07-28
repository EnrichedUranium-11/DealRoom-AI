"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { LayoutDashboard, Briefcase, FileUp, Users, MessageSquare, Activity, Settings, ShieldCheck } from "lucide-react";

export function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/deals", label: "Deals", icon: Briefcase },
    { href: "/admin/settings", label: "AI Config", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[var(--vault)] border-r border-[var(--border-dim)] flex flex-col justify-between h-screen sticky top-0">
      <div className="p-6 space-y-8">
        <div className="flex items-center gap-2">
          <Logo size="md" />
        </div>

        <div className="space-y-1">
          <p className="type-eyebrow text-[9px] text-[var(--gold-dim)] px-3 mb-2">SELLER MANAGEMENT</p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                    isActive
                      ? "bg-[var(--steel)] text-[var(--gold)] border-l-2 border-[var(--gold)]"
                      : "text-[var(--slate)] hover:text-[var(--ivory)] hover:bg-[var(--chamber)]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Security Badge */}
      <div className="p-4 m-4 bg-[var(--chamber)] border border-[var(--border-dim)] rounded-sm space-y-1 text-center">
        <div className="flex items-center justify-center gap-1 text-[var(--gold)] text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>PRODUCTION VAULT</span>
        </div>
        <p className="type-caption text-[10px] text-[var(--slate)]">Row Level Security Active</p>
      </div>
    </aside>
  );
}
