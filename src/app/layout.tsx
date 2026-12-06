import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildAxis AI ERP",
  description: "Construction operations dashboard for projects, sites, procurement, budgets and workforce.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="text-[#17231d] antialiased">{children}</body>
    </html>
  );
}
