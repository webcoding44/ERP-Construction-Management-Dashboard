"use client";

import { CloudSun } from "lucide-react";
import { Badge, Card, CardHeader, KpiCard, PageHeader, Progress, Table } from "@/components/ui";
import { Donut } from "@/components/charts";
import { getDashboardOverview, getProjectPerformance } from "@/lib/mock-data/calculations";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectDailyLogRows, selectPhaseRows, selectSiteActivityRows, selectSiteWiseRows } from "@/lib/mock-data/selectors";

export default function SiteProgressPage() {
  const { data } = useDemoData();
  const overview = getDashboardOverview(data);
  const performance = getProjectPerformance(data).filter((project) => project.scheduleStatus !== "Completed");
  const overallProgress = performance.length === 0 ? 0 : Math.round(performance.reduce((sum, project) => sum + project.progress, 0) / performance.length);
  const siteWise = selectSiteWiseRows(data);
  const phases = selectPhaseRows(data, "PRJ-101");
  const dailyLogs = selectDailyLogRows(data);
  const siteActivities = selectSiteActivityRows(data);
  const activeSites = new Set(data.projects.filter((project) => project.status === "Active").map((project) => project.location)).size;
  const delayedActivities = data.siteActivities.filter((activity) => activity.status === "Delayed").length;
  return (
    <>
      <PageHeader title="Site Progress" subtitle="Live view of work phases, daily logs and field activities across sites." />
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Active Sites" value={activeSites} tone="blue" icon="site" />
        <KpiCard label="Ongoing Activities" value={overview.ongoingActivities} tone="teal" icon="crane" />
        <KpiCard label="Workers On Site" value={overview.workersOnSite} tone="purple" icon="users" />
        <KpiCard label="Delayed Activities" value={delayedActivities} tone="red" icon="alert" />
      </div>

      <div className="mb-4 grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Construction Phases – Skyline Towers" />
          <div className="space-y-3.5 px-4 pb-4">
            {phases.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-600">{i + 1}</span>
                <div className="flex-1">
                  <div className="mb-1 flex justify-between text-[12.5px]"><b className="text-slate-800">{p.name}</b><span className="text-slate-500">{p.progress}%</span></div>
                  <Progress value={p.progress} h="h-2" color={p.progress === 100 ? "#22c55e" : p.progress === 0 ? "#cbd5e1" : "#3b82f6"} />
                </div>
                <div className="w-24 text-right"><Badge>{p.status}</Badge></div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title="Overall Completion" />
          <div className="grid place-items-center pb-3">
            <Donut size={150} stroke={16} value={overallProgress} color="#2563eb" track="#e6efff">
              <div><div className="text-3xl font-bold text-slate-900">{overallProgress}%</div><div className="text-[11px] text-slate-500">Active project average</div></div>
            </Donut>
          </div>
          <ul className="space-y-2 px-4 pb-4">
            {siteWise.map((s) => (
              <li key={s.name} className="flex justify-between text-[12px]"><span className="flex items-center gap-1.5 text-slate-500"><i className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.name}</span><b>{s.value}%</b></li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mb-4 grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader title="Daily Site Log" />
          <ul className="relative space-y-4 px-4 pb-4 before:absolute before:bottom-6 before:left-[26px] before:top-2 before:w-px before:bg-slate-200">
            {dailyLogs.map((l) => (
              <li key={l.time + l.site} className="relative flex gap-3">
                <span className="z-10 mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-blue-500 bg-white" />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px]"><b className="text-slate-800">{l.site}</b><span className="text-slate-400">{l.time} · {l.author}</span></div>
                  <p className="text-[12px] text-slate-600">{l.text}</p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] text-slate-400"><CloudSun className="h-3 w-3" />{l.weather}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Site Photo Updates" />
          <div className="grid grid-cols-3 gap-2 px-4 pb-4">
            {["from-sky-300 to-blue-500", "from-amber-300 to-orange-500", "from-emerald-300 to-teal-500", "from-violet-300 to-indigo-500", "from-rose-300 to-pink-500", "from-slate-300 to-slate-500"].map((g, i) => (
              <div key={i} className={`group relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br ${g}`}>
                <div className="absolute inset-0 grid place-items-center text-white/80 transition group-hover:scale-110"><svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" /></svg></div>
                <div className="absolute inset-x-0 bottom-0 bg-black/30 px-2 py-1 text-[10px] text-white">{siteWise[i % 4].name}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Ongoing Field Activities" />
        <Table head={["Activity", "Site", "Crew", "Progress", "Status"]}>
          {siteActivities.map((a) => (
            <tr key={a.id}>
              <td className="font-semibold text-slate-800">{a.activity}</td><td>{a.site}</td><td>{a.crew} workers</td>
              <td className="w-44"><div className="flex items-center gap-2"><Progress value={a.progress} /><span className="text-[11px]">{a.progress}%</span></div></td>
              <td><Badge tone={a.status === "Delayed" ? "red" : "blue"}>{a.status}</Badge></td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
