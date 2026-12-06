"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Bell, ChevronDown, Download, Mail, Plus, Search, Menu, RefreshCw, X } from "lucide-react";
import { nav } from "@/lib/data";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectNotificationRows, selectNotificationUnreadCount, selectSearchIndex } from "@/lib/mock-data/selectors";

const createItems = [
  { label: "New Project", href: "/projects" },
  { label: "New Purchase Order", href: "/purchase-orders" },
  { label: "Log Site Progress", href: "/site-progress" },
  { label: "Upload Document", href: "/documents" },
  { label: "Raise Approval Request", href: "/approvals" },
];

export default function Topbar() {
  const router = useRouter();
  const { data, lastUpdated, loading, refreshing, error, refresh, setNotificationRead, markAllNotificationsRead, clearError } = useDemoData();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<"" | "create" | "bell" | "mail" | "menu">("");
  const inputRef = useRef<HTMLInputElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const searchIndex = selectSearchIndex(data, nav);
  const notifications = selectNotificationRows(data).slice(0, 6);
  const unreadCount = selectNotificationUnreadCount(data.notifications);
  const results = q.trim() ? searchIndex.filter((s) => s.label.toLowerCase().includes(q.toLowerCase())).slice(0, 7) : [];
  const updatedLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(lastUpdated));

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
    <>
    <header ref={wrap} className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[#dfe6e1] bg-white/95 px-4 backdrop-blur lg:px-6">
      <div className="relative lg:hidden">
        <button aria-label="Open navigation" aria-expanded={open === "menu"} onClick={() => setOpen(open === "menu" ? "" : "menu")} className="grid h-9 w-9 place-items-center rounded-[7px] border border-[#dfe6e1]"><Menu className="h-4 w-4" /></button>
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
          placeholder="Search projects, sites, contractors, documents…"
          className="h-10 w-full rounded-[8px] border border-[#dfe6e1] bg-[#f7f9f8] pl-9 pr-12 text-[12px] outline-none placeholder:text-[#8a9891] focus:border-[#315f82] focus:bg-white focus:ring-2 focus:ring-[#315f82]/10"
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
        <span title="All records are simulated demo data" className="whitespace-nowrap rounded border border-blue-100 bg-blue-50 px-1.5 py-1 text-[9px] font-bold tracking-wide text-blue-700 sm:hidden">DEMO</span>
        <span title="All records are simulated demo data" className="hidden whitespace-nowrap rounded border border-blue-100 bg-blue-50 px-1.5 py-1 text-[9px] font-bold tracking-wide text-blue-700 sm:inline-flex xl:hidden">DEMO DATA</span>
        <div className="hidden items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50/60 px-2 py-1.5 xl:flex">
          <span className="rounded bg-white px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-blue-700">DEMO DATA</span>
          <span role={loading ? "status" : undefined} className="text-[10px] text-slate-500">{loading ? "Loading demo records…" : `Updated ${updatedLabel}`}</span>
          <button type="button" aria-label="Refresh dashboard data" title="Refresh dashboard data" disabled={refreshing} onClick={() => void refresh()} className="rounded p-1 text-slate-500 transition hover:bg-white hover:text-blue-600 disabled:opacity-50">
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        </div>
        <div className="relative">
          <button aria-expanded={open === "create"} onClick={() => setOpen(open === "create" ? "" : "create")} className="flex h-10 items-center gap-1.5 rounded-[7px] bg-[#185b46] px-3.5 text-[11.5px] font-bold text-white shadow-[0_2px_8px_rgba(24,91,70,0.16)] hover:bg-[#104936] active:scale-[0.98]">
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
        <Link href="/reports" aria-label="Reports" title="Reports" className="grid h-9 w-9 place-items-center rounded-[7px] border border-[#dfe6e1] text-[#617068] hover:bg-[#f7f9f8]"><Download className="h-4 w-4" /></Link>
        <div className="relative">
          <button aria-label={`Notifications, ${unreadCount} unread`} aria-expanded={open === "bell"} onClick={() => setOpen(open === "bell" ? "" : "bell")} className="relative grid h-9 w-9 place-items-center rounded-[7px] border border-[#dfe6e1] text-[#617068] hover:bg-[#f7f9f8]">
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-blue-600 px-1 text-[9px] font-bold text-white">{unreadCount}</span>}
          </button>
          {open === "bell" && (
            <div className="dd absolute right-0 top-11 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
              <div className="flex items-center justify-between px-2 pb-1">
                <span className="text-xs font-bold text-slate-700">Notifications</span>
                {unreadCount > 0 && <button type="button" onClick={() => void markAllNotificationsRead()} className="text-[10px] font-medium text-blue-600">Mark all read</button>}
              </div>
              {notifications.length === 0 && <div className="px-2 py-3 text-xs text-slate-500">No notifications yet.</div>}
              {notifications.map((notification) => (
                <Link
                  key={notification.id}
                  href={notification.href}
                  onClick={() => { void setNotificationRead(notification.id, true); setOpen(""); }}
                  className={`block rounded-lg px-2 py-2 text-[12px] hover:bg-slate-50 ${notification.read ? "text-slate-400" : "text-slate-700"}`}
                >
                  <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full ${notification.read ? "bg-slate-300" : "bg-blue-500"}`} />
                  {notification.text}
                  <span className="mt-0.5 block pl-3.5 text-[10px] text-slate-400">{notification.time}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <button aria-label="Inbox" aria-expanded={open === "mail"} onClick={() => setOpen(open === "mail" ? "" : "mail")} className="grid h-9 w-9 place-items-center rounded-[7px] border border-[#dfe6e1] text-[#617068] hover:bg-[#f7f9f8]"><Mail className="h-4 w-4" /></button>
          {open === "mail" && (
            <div className="dd absolute right-0 top-11 w-64 rounded-xl border border-slate-200 bg-white p-3 text-[12px] text-slate-500 shadow-xl">
              <div className="mb-1 font-bold text-slate-700">Inbox</div>
              3 unread messages from Anita Desai, Vikram Rao and Procurement.
            </div>
          )}
        </div>
      </div>
    </header>
    {error && (
      <div role="alert" className="flex items-center justify-between gap-3 border-b border-rose-200 bg-rose-50 px-4 py-2 text-xs text-rose-700">
        <span>Demo data issue: {error}</span>
        <button type="button" aria-label="Dismiss error" onClick={clearError} className="rounded p-1 hover:bg-rose-100"><X className="h-3.5 w-3.5" /></button>
      </div>
    )}
    </>
  );
}
