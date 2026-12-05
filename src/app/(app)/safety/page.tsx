"use client";

import { useState } from "react";
import { Badge, Btn, Card, CardHeader, KpiCard, PageHeader, Table } from "@/components/ui";
import { Donut } from "@/components/charts";
import { incidents as seed, inspections, safetyKpis } from "@/lib/data";

const icons = ["safety", "alert", "check", "ai"];
const checklist = ["PPE compliance (helmets, vests, boots)", "Scaffold tags & load checks", "Fire extinguishers & exits clear", "Excavation edge protection", "Electrical panels locked & labelled", "Toolbox talk completed today"];

export default function SafetyPage() {
  const [inc, setInc] = useState(seed);
  const [checks, setChecks] = useState<boolean[]>([true, true, false, false, true, false]);
  const done = checks.filter(Boolean).length;
  return (
    <>
      <PageHeader title="Safety & Quality" subtitle="Incidents, inspections and compliance across all sites."><Btn>+ Report Incident</Btn></PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {safetyKpis.map((k, i) => <KpiCard key={k.label} label={k.label} value={k.value} tone={k.tone} icon={icons[i]} />)}
      </div>
      <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_340px]">
        <Card>
          <CardHeader title="Incident Register" />
          <Table head={["ID", "Incident", "Site", "Severity", "Date", "Status", ""]}>
            {inc.map((i) => (
              <tr key={i.id}>
                <td className="text-slate-400">{i.id}</td><td className="font-semibold text-slate-800">{i.title}</td><td>{i.site}</td>
                <td><Badge>{i.sev}</Badge></td><td>May {i.date.split(" ")[1]}</td><td><Badge>{i.status}</Badge></td>
                <td>{i.status !== "Closed" && <Btn variant="ghost" onClick={() => setInc(inc.map((x) => (x.id === i.id ? { ...x, status: "Closed" } : x)))}>Close</Btn>}</td>
              </tr>
            ))}
          </Table>
        </Card>
        <Card>
          <CardHeader title="Daily Safety Checklist" />
          <div className="flex items-center gap-4 px-4 pb-2">
            <Donut size={84} stroke={9} value={Math.round((done / checks.length) * 100)} color="#22c55e" track="#e8f7ee"><b className="text-[15px]">{Math.round((done / checks.length) * 100)}%</b></Donut>
            <div className="text-[12px] text-slate-500">{done} of {checks.length} items verified today</div>
          </div>
          <ul className="space-y-2 px-4 pb-4">
            {checklist.map((c, i) => (
              <li key={c}>
                <label className="flex cursor-pointer items-start gap-2.5 text-[12px] text-slate-700">
                  <input type="checkbox" checked={checks[i]} onChange={() => setChecks(checks.map((v, j) => (j === i ? !v : v)))} className="mt-0.5 h-4 w-4 accent-blue-600" />
                  <span className={checks[i] ? "text-slate-400 line-through" : ""}>{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card>
        <CardHeader title="Quality Inspections" />
        <Table head={["Inspection", "Site", "Date", "Result"]}>
          {inspections.map((i) => (
            <tr key={i.name}><td className="font-semibold text-slate-800">{i.name}</td><td>{i.site}</td><td>May {i.date.split(" ")[1]}</td><td><Badge>{i.result}</Badge></td></tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
