"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { nav } from "@/lib/data";
import { Icon } from "./icons";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-[9px] border border-white/10 bg-[#edf5f0]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#185b46" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4v16M7 4h6a4 4 0 010 8H7m6 0a4 4 0 010 8H7" />
        </svg>
      </div>
      <div>
        <div className="text-[16px] font-bold tracking-[-0.02em] text-white">BuildAxis <span className="text-[#a8cbb8]">AI</span></div>
        <div className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#91a79b]">Construction ERP</div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".nav-item", { x: -20, opacity: 0, stagger: 0.035, duration: 0.5, ease: "power2.out", clearProps: "all" });
      gsap.from(".side-foot", { y: 20, opacity: 0, duration: 0.6, delay: 0.4, stagger: 0.1, clearProps: "all" });
    },
    { scope: ref },
  );

  return (
    <aside ref={ref} className="fixed inset-y-0 left-0 z-30 hidden w-[238px] flex-col border-r border-[#26382f] bg-[#17251e] lg:flex">
      <div className="h-16 px-5 flex items-center border-b border-white/[0.07]"><Logo /></div>
      <div className="px-5 pb-2 pt-4 text-[9px] font-bold uppercase tracking-[0.14em] text-[#7f978b]">Operations</div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-2">
        {nav.map((n) => {
          const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`nav-item group relative flex items-center gap-3 rounded-[7px] px-3 py-2.5 text-[12.5px] font-semibold ${
                active ? "bg-[#edf5f0] text-[#17251e]" : "text-[#b9c7bf] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {active && <span className="absolute -left-3 h-6 w-1 rounded-r bg-[#89bda5]" />}
              <Icon name={n.icon} className={`h-[17px] w-[17px] ${active ? "text-[#185b46]" : "text-[#91a79b] group-hover:text-white"}`} />
              <span className="flex-1">{n.label}</span>
              {"badge" in n && n.badge && (
                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold text-blue-600">{n.badge}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-2 px-3 pb-3">
        <div className="side-foot flex items-center gap-2.5 border-t border-white/[0.07] px-1 py-3">
          <div className="grid h-9 w-9 place-items-center rounded-[8px] bg-[#d3b15f] text-[11px] font-bold text-[#17251e]">RS</div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-white">Raj Sharma</div>
            <div className="text-[10.5px] text-[#91a79b]">Project Manager</div>
            <div className="mt-0.5 flex items-center gap-1 text-[9.5px] text-[#a8cbb8]"><i className="h-1.5 w-1.5 rounded-full bg-[#76b998]" />Online</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
