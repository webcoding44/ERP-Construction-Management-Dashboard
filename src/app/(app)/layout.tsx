import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { PageTransition } from "@/components/Anim";
import { DemoDataProvider } from "@/lib/mock-data/provider";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <DemoDataProvider>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[100] focus:rounded-[7px] focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-[#185b46]">Skip to main content</a>
      <div className="min-h-screen">
        <Sidebar />
        <div className="lg:pl-[238px]">
          <Topbar />
          <main id="main-content" className="p-4 lg:p-6">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>
    </DemoDataProvider>
  );
}
