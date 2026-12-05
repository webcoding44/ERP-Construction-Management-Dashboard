"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Bell, ChevronDown, Download, Mail, Plus, Search, Menu } from "lucide-react";
import { searchIndex, nav } from "@/lib/data";

const createItems = [
  { label: "New Project", href: "/projects" },
  { label: "New Purchase Order", href: "/purchase-orders" },
  { label: "Log Site Progress", href: "/site-progress" },
  { label: "Upload Document", href: "/documents" },
  { label: "Raise Approval Request", href: "/approvals" },
];

const bellItems = [
  "Material order #PO-8891 approved",
  "RFI #RFI-245 requires your review",
  "Daily site report submitted",
  "Delay predicted in Tower B",
  "Safety audit scheduled tomorrow",
];

export default function Topbar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<"" | "create" | "bell" | "mail" | "menu">("");
  const inputRef = useRef<HTMLInputElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const results = q.trim() ? searchIndex.filter((s) => s.label.toLowerCase().includes(q.toLowerCase())).slice(0, 7) : [];

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    const click = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen("");
    };
    window.addEventListener("keydown", k);
    window.addEventListener("mousedown", click);
    return () => {
      window.removeEventListener("keydown", k);
      window.removeEventListener("mousedown", click);
    };
  }, []);

  useEffect(() => {
    if (open) gsap.fromTo(".dd", { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2 });
  }, [open]);

  return (
    <header ref={wrap} className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur lg:px-5">
      <div className="relative lg:hidden">
        <button onClick={() => setOpen(open === "menu" ? "" : "menu")} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200"><Menu className="h-4 w-4" /></button>
        {open === "menu" && (
          <div className="dd absolute left-0 top-11 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen("")} className="block rounded-lg px-3 py-2 text-[13px] text-slate-700 hover:bg-slate-100">{n.label}</Link>
            ))}
          </div>
        )}
      </div>

      <div className="relative w-full max-w-[410px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) {
              router.push(results[0].href);
              setQ("");
            }
            if (e.key === "Escape") setQ("");
          }}
          placeholder="Search projects, sites, contractors, documents..."
          className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/60 pl-9 pr-12 text-[12.5px] outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">⌘ K</kbd>
        {q.trim() && (
          <div className="dd absolute left-0 right-0 top-11 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl">
            {results.length === 0 && <div className="px-3 py-3 text-xs text-slate-500">No results for “{q}”</div>}
            {results.map((r, i) => (
              <Link key={i} href={r.href} onClick={() => setQ("")} className="flex items-center justify-between rounded-lg px-3 py-2 text-[12.5px] hover:bg-slate-50">
                <span className="truncate text-slate-700">{r.label}</span>
                <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">{r.kind}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative">
          <button onClick={() => setOpen(open === "create" ? "" : "create")} className="flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-[12.5px] font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 active:scale-95">
            <Plus className="h-4 w-4" /> Quick Create <ChevronDown className="h-3.5 w-3.5 opacity-80" />
          </button>
          {open === "create" && (
            <div className="dd absolute right-0 top-11 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
              {createItems.map((c) => (
                <Link key={c.label} href={c.href} onClick={() => setOpen("")} className="block rounded-lg px-3 py-2 text-[13px] text-slate-700 hover:bg-blue-50 hover:text-blue-700">{c.label}</Link>
              ))}
            </div>
          )}
        </div>
        <Link href="/reports" title="Reports" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"><Download className="h-4 w-4" /></Link>
        <div className="relative">
          <button onClick={() => setOpen(open === "bell" ? "" : "bell")} className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50">
            <Bell className="h-4 w-4" />
            <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-blue-600 px-1 text-[9px] font-bold text-white">12</span>
          </button>
          {open === "bell" && (
            <div className="dd absolute right-0 top-11 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <div className="px-2 pb-1 text-xs font-bold text-slate-700">Notifications</div>
              {bellItems.map((b) => (
                <div key={b} className="rounded-lg px-2 py-2 text-[12px] text-slate-600 hover:bg-slate-50">{b}</div>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <button onClick={() => setOpen(open === "mail" ? "" : "mail")} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"><Mail className="h-4 w-4" /></button>
          {open === "mail" && (
            <div className="dd absolute right-0 top-11 w-64 rounded-xl border border-slate-200 bg-white p-3 text-[12px] text-slate-500 shadow-xl">
              <div className="mb-1 font-bold text-slate-700">Inbox</div>
              3 unread messages from Anita Desai, Vikram Rao and Procurement.
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
