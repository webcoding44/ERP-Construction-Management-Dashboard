"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUp, ArrowDown, ChevronRight } from "lucide-react";
import { Icon, toneBg } from "./icons";
import { CountUp } from "./Anim";
import { toneFor, type Tone } from "@/lib/data";

export function Card({ children, className = "", anim = true }: { children: ReactNode; className?: string; anim?: boolean }) {
  return (
    <section data-anim={anim ? "" : undefined} className={`rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}>
      {children}
    </section>
  );
}

export function CardHeader({ title, action, href, right }: { title: string; action?: string; href?: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
      <h3 className="text-[13.5px] font-semibold text-slate-800">{title}</h3>
      {right}
      {action && (
        <Link href={href ?? "#"} className="flex items-center gap-0.5 text-[11px] font-medium text-blue-600 hover:text-blue-700">
          {action} <ChevronRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}

const badgeTone: Record<Tone, string> = {
  red: "bg-rose-50 text-rose-600 ring-rose-100",
  amber: "bg-amber-50 text-amber-600 ring-amber-100",
  orange: "bg-orange-50 text-orange-600 ring-orange-100",
  green: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  blue: "bg-blue-50 text-blue-600 ring-blue-100",
  purple: "bg-violet-50 text-violet-600 ring-violet-100",
  slate: "bg-slate-100 text-slate-600 ring-slate-200",
};

export function Badge({ children, tone, className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  const t = tone ?? toneFor(String(children));
  return (
    <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold ring-1 ring-inset ${badgeTone[t]} ${className}`}>
      {children}
    </span>
  );
}

export function Progress({ value, color, h = "h-1.5", className = "" }: { value: number; color?: string; h?: string; className?: string }) {
  const c = color ?? (value >= 70 ? "#22c55e" : value >= 50 ? "#3b82f6" : value >= 35 ? "#f59e0b" : "#ef4444");
  return (
    <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${h} ${className}`}>
      <div className="bar-fill h-full rounded-full" style={{ width: `${Math.min(100, value)}%`, background: c }} />
    </div>
  );
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div data-anim className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="mt-0.5 text-[13px] text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

export function Btn({ children, variant = "primary", onClick, className = "", type = "button" }: { children: ReactNode; variant?: "primary" | "ghost" | "danger" | "success"; onClick?: () => void; className?: string; type?: "button" | "submit" }) {
  const v = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    ghost: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    success: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
  }[variant];
  return (
    <button type={type} onClick={onClick} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${v} ${className}`}>
      {children}
    </button>
  );
}

export function KpiCard({ label, value, suffix = "", note, tone = "blue", icon = "clipboard", delta, up, good }: { label: string; value: number | string; suffix?: string; note?: string; tone?: string; icon?: string; delta?: string; up?: boolean; good?: boolean }) {
  return (
    <Card className="p-3.5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${toneBg[tone] ?? toneBg.blue}`}>
          <Icon name={icon} className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="truncate text-[11px] font-medium text-slate-500">{label}</div>
          <div className="text-[22px] font-bold leading-tight text-slate-900">
            {typeof value === "number" ? <CountUp to={value} suffix={suffix} /> : value}
          </div>
          {delta && (
            <div className={`flex items-center gap-0.5 text-[10.5px] font-medium ${good ? "text-emerald-600" : "text-rose-500"}`}>
              {up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
              {delta}
            </div>
          )}
          {note && <div className="text-[10.5px] text-slate-500">{note}</div>}
        </div>
      </div>
    </Card>
  );
}

export function Tabs({ tabs, value, onChange }: { tabs: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
      {tabs.map((t) => (
        <button key={t} onClick={() => onChange(t)} className={`rounded-md px-3 py-1 text-xs font-semibold transition ${value === t ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = "Search..." }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-56 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
    />
  );
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[12.5px]">
        <thead>
          <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400">
            {head.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-2.5 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50 [&_td]:px-4 [&_td]:py-2.5 [&_tr]:transition [&_tr:hover]:bg-slate-50/70">{children}</tbody>
      </table>
    </div>
  );
}

export function useFilter<T>(items: T[], fields: (keyof T)[]) {
  const [q, setQ] = useState("");
  const list = items.filter((i) => fields.some((f) => String(i[f]).toLowerCase().includes(q.toLowerCase())));
  return { q, setQ, list };
}

export function ViewLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-white py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50">
      {children} <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  );
}

export function Avatar({ name, size = "h-8 w-8" }: { name: string; size?: string }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((s) => s[0]).join("");
  const colors = ["bg-blue-500", "bg-emerald-500", "bg-violet-500", "bg-amber-500", "bg-rose-500", "bg-teal-500"];
  const c = colors[name.length % colors.length];
  return <div className={`grid shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${size} ${c}`}>{initials}</div>;
}
