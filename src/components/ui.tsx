"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUp, ArrowDown, ChevronRight } from "lucide-react";
import { Icon, toneBg } from "./icons";
import { CountUp } from "./Anim";
import { toneFor, type Tone } from "@/lib/data";

export function Card({ children, className = "", anim = true }: { children: ReactNode; className?: string; anim?: boolean }) {
  return (
    <section data-anim={anim ? "" : undefined} className={`rounded-[10px] border border-[#dfe6e1] bg-white shadow-[var(--shadow-panel)] ${className}`}>
      {children}
    </section>
  );
}

export function CardHeader({ title, action, href, right }: { title: string; action?: string; href?: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-[#edf1ee] px-4 py-3.5">
      <h3 className="text-[13px] font-bold tracking-[-0.01em] text-[#17231d]">{title}</h3>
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
  red: "bg-[#f8ece9] text-[#a43e31] ring-[#efd4cf]",
  amber: "bg-[#f7f0df] text-[#94631e] ring-[#eadbb4]",
  orange: "bg-[#faf1e7] text-[#9a6427] ring-[#eed8bd]",
  green: "bg-[#eaf4ef] text-[#216548] ring-[#cfe2d7]",
  blue: "bg-[#edf3f7] text-[#315f82] ring-[#d6e2ea]",
  purple: "bg-[#f0edf6] text-[#64577d] ring-[#ddd7e8]",
  slate: "bg-[#f1f4f2] text-[#617068] ring-[#dde5e0]",
};

export function Badge({ children, tone, className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  const t = tone ?? toneFor(String(children));
  return (
    <span className={`inline-flex items-center rounded-[5px] px-2 py-1 text-[10px] font-bold ring-1 ring-inset ${badgeTone[t]} ${className}`}>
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
    <div data-anim className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[22px] font-bold tracking-[-0.025em] text-[#17231d]">{title}</h1>
        {subtitle && <p className="mt-1 text-[12.5px] text-[#617068]">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

export function Btn({ children, variant = "primary", onClick, className = "", type = "button" }: { children: ReactNode; variant?: "primary" | "ghost" | "danger" | "success"; onClick?: () => void; className?: string; type?: "button" | "submit" }) {
  const v = {
    primary: "bg-[#185b46] text-white hover:bg-[#104936] shadow-[0_2px_8px_rgba(24,91,70,0.16)]",
    ghost: "bg-white text-[#3f5047] border border-[#dfe6e1] hover:border-[#bcc9c1] hover:bg-[#f7f9f8]",
    danger: "bg-[#f8ece9] text-[#a43e31] hover:bg-[#f2ddd8]",
    success: "bg-[#eaf4ef] text-[#216548] hover:bg-[#dfeee6]",
  }[variant];
  return (
    <button type={type} onClick={onClick} className={`inline-flex items-center gap-1.5 rounded-[7px] px-3 py-2 text-[11.5px] font-bold active:scale-[0.98] ${v} ${className}`}>
      {children}
    </button>
  );
}

export function KpiCard({ label, value, suffix = "", note, tone = "blue", icon = "clipboard", delta, up, good }: { label: string; value: number | string; suffix?: string; note?: string; tone?: string; icon?: string; delta?: string; up?: boolean; good?: boolean }) {
  return (
    <Card className="relative overflow-hidden p-4">
      <span className="absolute bottom-0 left-0 h-1 w-full" style={{ background: tone === "red" ? "#b84a3b" : tone === "green" ? "#3d8061" : tone === "orange" ? "#b77b25" : tone === "purple" ? "#6f6688" : "#315f82" }} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#7c8b83]">{label}</div>
          <div className="mt-1.5 text-[24px] font-bold leading-tight tracking-[-0.035em] text-[#17231d] tabular-nums">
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
        <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-[8px] ${toneBg[tone] ?? toneBg.blue}`}>
          <Icon name={icon} className="h-[17px] w-[17px]" />
        </div>
      </div>
    </Card>
  );
}

export function Tabs({ tabs, value, onChange }: { tabs: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="inline-flex flex-wrap gap-1 border-b border-[#dfe6e1]">
      {tabs.map((t) => (
        <button key={t} onClick={() => onChange(t)} className={`border-b-2 px-3 pb-2 pt-1 text-[11.5px] font-bold ${value === t ? "border-[#185b46] text-[#185b46]" : "border-transparent text-[#617068] hover:text-[#17231d]"}`}>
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
      className="h-9 w-56 rounded-[7px] border border-[#dfe6e1] bg-white px-3 text-[11.5px] outline-none focus:border-[#315f82] focus:ring-2 focus:ring-[#315f82]/10"
    />
  );
}

export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto overscroll-x-contain">
      <table className="w-full text-left text-[12.5px]">
        <thead>
          <tr className="border-b border-[#edf1ee] bg-[#f8faf9] text-[10px] font-bold uppercase tracking-[0.08em] text-[#7c8b83]">
            {head.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-bold">{h}</th>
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
    <Link href={href} className="inline-flex w-full items-center justify-center gap-1.5 rounded-[7px] border border-[#d9e4de] bg-[#f8faf9] py-2.5 text-[11.5px] font-bold text-[#185b46] hover:border-[#b9cfc2] hover:bg-[#edf5f0]">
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
