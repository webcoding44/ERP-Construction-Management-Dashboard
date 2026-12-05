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
    <div className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-600/30">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 4v16M7 4h6a4 4 0 010 8H7m6 0a4 4 0 010 8H7" />
        </svg>
      </div>
      <div className="text-[17px] font-bold tracking-tight text-slate-900">
        BuildAxis <span className="text-blue-600">AI</span> <span className="text-[11px] font-semibold text-slate-500">ERP</span>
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
    <aside ref={ref} className="fixed inset-y-0 left-0 z-30 hidden w-[215px] flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="px-4 pt-4 pb-4"><Logo /></div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-2">
        {nav.map((n) => {
          const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`nav-item group flex items-center gap-2.5 rounded-lg px-3 py-[9px] text-[13px] font-medium transition ${
                active ? "bg-blue-600 text-white shadow-md shadow-blue-600/25" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon name={n.icon} className={`h-[17px] w-[17px] ${active ? "" : "text-slate-500 group-hover:text-blue-600"}`} />
              <span className="flex-1">{n.label}</span>
              {"badge" in n && n.badge && (
                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold text-blue-600">{n.badge}</span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-2 px-3 pb-3">
        <div className="side-foot flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[12px] font-bold text-white">RS</div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-slate-800">Raj Sharma</div>
            <div className="text-[10.5px] text-slate-500">Project Manager</div>
            <div className="flex items-center gap-1 text-[10.5px] text-emerald-600"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Online</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
