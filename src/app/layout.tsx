import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DEALROOM AI — Institutional Data Room & Diligence Engine",
  description: "Secure, invitation-only M&A deal data room with embedded AI diligence chatbot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[var(--obsidian)] text-[var(--ivory)] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
