"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge, Card, CardHeader, KpiCard, Progress, ViewLink } from "../ui";
import { Donut, LineChart } from "../charts";
import { Icon, toneBg } from "../icons";
import { CountUp } from "../Anim";
import { quickLinks } from "@/lib/data";
import { getProjectTimeline } from "@/lib/mock-data/calculations";
import { useDemoData } from "@/lib/mock-data/provider";
import {
  selectBudgetSummary,
  selectCriticalIssues,
  selectProjectRows,
  selectRecentUpdates,
  selectSiteWiseRows,
  selectStats,
  selectUpcomingDeadlines,
} from "@/lib/mock-data/selectors";

export function StatsRow() {
  const { data } = useDemoData();
  const stats = selectStats(data);
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      {stats.map((s) => (
        <KpiCard key={s.label} label={s.label} value={s.value} suffix={s.suffix} delta={s.delta} up={s.up} good={s.good} tone={s.tone} icon={s.icon} />
      ))}
    </div>
  );
}

export function BudgetCard() {
  const { data } = useDemoData();
  const b = selectBudgetSummary(data);
  const rows = [
    { l: "Total Budget", v: b.total, c: "#2563eb" },
    { l: "Utilized Budget", v: b.utilized, c: "#38bdf8" },
    { l: "Committed", v: b.committed, c: "#f59e0b" },
    { l: "Balance", v: b.balance, c: "#94a3b8" },
  ];
  return (
    <Card className="flex flex-col">
      <CardHeader title="Budget Utilization Overview" />
      <div className="flex flex-1 items-center gap-4 px-4 py-2">
        <Donut size={128} stroke={15} segments={[{ value: b.percent, color: "#2563eb" }, { value: 100 - b.percent, color: "#e6efff" }]} track="#e6efff">
          <div>
            <div className="text-[24px] font-bold leading-none text-slate-900"><CountUp to={b.percent} suffix="%" /></div>
            <div className="text-[10.5px] text-slate-500">Utilized</div>
          </div>
        </Donut>
        <ul className="flex-1 space-y-2.5">
          {rows.map((r) => (
            <li key={r.l} className="flex items-center justify-between text-[11.5px]">
              <span className="flex items-center gap-1.5 text-slate-500"><i className="h-2 w-2 rounded-sm" style={{ background: r.c }} />{r.l}</span>
              <b className="text-slate-800">₹ {r.v.toFixed(2)} Cr</b>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-4 pb-4">
        <div className="mb-2 text-[11px] font-medium text-slate-500">{data.projects.length} projects · values in ₹ Cr</div>
        <ViewLink href="/budget">View Budget Report</ViewLink>
      </div>
    </Card>
  );
}

export function TimelineCard() {
  const { data } = useDemoData();
  const [sel, setSel] = useState("All Projects");
  const projects = selectProjectRows(data);
  const selectedProject = projects.find((project) => project.name === sel);
  const timeline = getProjectTimeline(data, selectedProject?.id);
  return (
    <Card>
      <CardHeader
        title="Project Timeline Progress"
        right={
          <div className="relative">
            <select value={sel} onChange={(e) => setSel(e.target.value)} className="appearance-none rounded-md border border-slate-200 bg-white py-1 pl-2.5 pr-6 text-[11px] font-medium text-slate-600 outline-none focus:border-blue-400">
              <option>All Projects</option>
              {projects.filter((p) => p.lifecycle !== "Completed").map((p) => <option key={p.id}>{p.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 text-slate-400" />
          </div>
        }
      />
      <div className="px-3">
        <div className="flex gap-3 px-1 text-[10.5px] text-slate-500">
          {[["Planned", "#3b82f6"], ["Actual", "#22c55e"], ["Forecast", "#f59e0b"], ["Baseline", "#94a3b8"]].map(([n, c]) => (
            <span key={n} className="flex items-center gap-1"><i className="h-0.5 w-3 rounded" style={{ background: c }} />{n}</span>
          ))}
        </div>
        <LineChart
          key={sel}
          labels={timeline.labels}
          height={215}
          series={[
            { name: "Baseline", data: timeline.baseline, color: "#94a3b8", dashed: true },
            { name: "Planned", data: timeline.planned, color: "#3b82f6", dot: true },
            { name: "Forecast", data: timeline.forecast, color: "#f59e0b", dashed: true },
            { name: "Actual", data: timeline.actual, color: "#22c55e", dot: true },
          ]}
        />
      </div>
    </Card>
  );
}

export function SiteWiseCard() {
  const { data } = useDemoData();
  const siteWise = selectSiteWiseRows(data);
  return (
    <Card>
      <CardHeader title="Site-wise Performance" action="View All" href="/site-progress" />
      <ul className="space-y-3.5 px-4 pb-4 pt-1">
        {siteWise.map((s) => (
          <li key={s.name} className="flex items-center gap-3">
            <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${s.hue} text-white shadow-sm`}>
              <Icon name="building" className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between">
                <span className="truncate text-[12.5px] font-semibold text-slate-800">{s.name}</span>
                <b className="text-[12px] text-slate-700">{s.value}%</b>
              </div>
              <div className="mb-1 text-[10.5px] text-slate-400">{s.city}</div>
              <Progress value={s.value} color={s.color} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function QuickLinks() {
  return (
    <Card className="p-4">
      <h3 className="mb-3 text-[13.5px] font-semibold text-slate-800">Quick Links</h3>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-8">
        {quickLinks.map((q) => (
          <Link key={q.label} href={q.href} className="group flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[12px] font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
            <span className={`grid h-7 w-7 place-items-center rounded-md ${toneBg[q.tone]}`}><Icon name={q.icon} className="h-4 w-4" /></span>
            <span className="truncate">{q.label}</span>
          </Link>
        ))}
      </div>
    </Card>
  );
}

const dot: Record<string, string> = { green: "bg-emerald-500", blue: "bg-blue-500", orange: "bg-orange-500" };

export function RecentUpdates() {
  const { data } = useDemoData();
  const recentUpdates = selectRecentUpdates(data);
  return (
    <Card>
      <CardHeader title="Recent Project Updates" action="View All" href="/site-progress" />
      <ul className="space-y-3 px-4 pb-4 pt-1">
        {recentUpdates.map((u, index) => (
          <li key={`${u.title}-${index}`} className="flex items-start gap-2.5">
            <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${dot[u.tone]}`}><Icon name="check" className="h-3.5 w-3.5" /></span>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-semibold text-slate-800">{u.title}</div>
              <div className="text-[11px] leading-snug text-slate-500">{u.text}</div>
            </div>
            <span className="whitespace-nowrap text-[10.5px] text-slate-400">{u.time}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function CriticalIssues() {
  const { data } = useDemoData();
  const issues = selectCriticalIssues(data);
  return (
    <Card>
      <CardHeader title="Critical Issue Alerts" action="View All" href="/safety" />
      <ul className="space-y-3 px-4 pb-4 pt-1">
        {issues.map((i, index) => (
          <li key={`${i.title}-${i.project}-${index}`} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-rose-50 text-rose-500"><Icon name="alert" className="h-3.5 w-3.5" /></span>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-semibold text-slate-800">{i.title}</div>
              <div className="truncate text-[11px] text-slate-500">{i.project}</div>
            </div>
            <Badge tone={i.sev === "High" ? "red" : "orange"}>{i.sev}</Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function UpcomingDeadlines() {
  const { data } = useDemoData();
  const deadlines = selectUpcomingDeadlines(data);
  return (
    <Card>
      <CardHeader title="Upcoming Deadlines" action="View All" href="/projects" />
      <ul className="space-y-3 px-4 pb-4 pt-1">
        {deadlines.map((d, index) => (
          <li key={`${d.title}-${d.project}-${index}`} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600"><Icon name="clock" className="h-3.5 w-3.5" /></span>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-semibold text-slate-800">{d.title}</div>
              <div className="truncate text-[11px] text-slate-500">{d.project}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-slate-700">{d.date}</div>
              {d.tag && <Badge tone="amber">{d.tag}</Badge>}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
