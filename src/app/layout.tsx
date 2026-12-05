import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Construction-Management-Dashboard",
  description: "AI-powered construction ERP – projects, sites, contractors, materials, budgets and more.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f4f7fb] text-slate-900 antialiased">{children}</body>
    </html>
  );
}
