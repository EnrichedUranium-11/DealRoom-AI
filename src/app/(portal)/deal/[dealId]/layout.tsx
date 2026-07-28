import React from "react";

export default function DealPortalLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-full flex flex-col">{children}</div>;
}
