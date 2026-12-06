"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { Badge, Btn, Card, KpiCard, PageHeader, Progress, Tabs } from "@/components/ui";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectEquipmentRows } from "@/lib/mock-data/selectors";

export default function EquipmentPage() {
  const { data } = useDemoData();
  const equipment = selectEquipmentRows(data);
  const [tab, setTab] = useState("All");
  const list = equipment.filter((e) => tab === "All" || e.status === tab);
  const avg = Math.round(equipment.reduce((a, e) => a + e.util, 0) / equipment.length);
  return (
    <>
      <PageHeader title="Equipment" subtitle="Fleet status, utilization and maintenance schedule."><Btn>+ Add Equipment</Btn></PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total Equipment" value={equipment.length} tone="blue" icon="equipment" />
        <KpiCard label="In Use" value={equipment.filter((e) => e.status === "In Use").length} tone="green" icon="check" />
        <KpiCard label="Under Maintenance" value={equipment.filter((e) => e.status === "Maintenance").length} tone="red" icon="alert" />
        <KpiCard label="Avg Utilization" value={avg} suffix="%" tone="purple" icon="clock" />
      </div>
      <div className="mb-3" data-anim><Tabs tabs={["All", "In Use", "Idle", "Maintenance"]} value={tab} onChange={setTab} /></div>
      <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4">
        {list.map((e) => (
          <Card key={e.id} className="p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Truck className="h-5 w-5" /></div>
              <Badge>{e.status}</Badge>
            </div>
            <h3 className="mt-3 text-[13.5px] font-bold text-slate-900">{e.name}</h3>
            <div className="text-[11.5px] text-slate-500">{e.id} · {e.type}</div>
            <div className="mt-3 flex justify-between text-[11.5px] text-slate-500"><span>Utilization</span><b className="text-slate-800">{e.util}%</b></div>
            <Progress value={e.util} className="mt-1" />
            <dl className="mt-3 space-y-1 text-[11.5px]">
              <div className="flex justify-between"><dt className="text-slate-400">Site</dt><dd className="font-medium text-slate-700">{e.site}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-400">Operator</dt><dd className="font-medium text-slate-700">{e.operator}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-400">Next service</dt><dd className="font-medium text-slate-700">{e.next}</dd></div>
            </dl>
          </Card>
        ))}
      </div>
    </>
  );
}
