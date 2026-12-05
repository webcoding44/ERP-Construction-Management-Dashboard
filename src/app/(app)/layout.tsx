import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { PageTransition } from "@/components/Anim";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      <Sidebar />
      <div className="lg:pl-[215px]">
        <Topbar />
        <main className="p-4 lg:p-5">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
