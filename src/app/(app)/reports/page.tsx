"use client";

import { useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { Badge, Btn, Card, CardHeader, PageHeader, Table, Tabs } from "@/components/ui";
import { BarChart, LineChart } from "@/components/charts";
import { getProjectTimeline } from "@/lib/mock-data/calculations";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectLaborProductivityRows, selectMonthlyBudgetRows, selectReportKpis, selectReportRows } from "@/lib/mock-data/selectors";

export default function ReportsPage() {
  const { data } = useDemoData();
  const [range, setRange] = useState("Last 6 months");
  const [generated, setGenerated] = useState<string[]>([]);
  const reportKpis = selectReportKpis(data);
  const reportList = selectReportRows(data);
  const monthlySpend = selectMonthlyBudgetRows(data);
  const filteredSpend = range === "Last 30 days"
    ? monthlySpend.slice(-1)
    : range === "This year"
      ? monthlySpend.filter((month) => month.m !== "Dec")
      : monthlySpend;
  const timeline = getProjectTimeline(data);
  const productivityRows = selectLaborProductivityRows(data);
  return (
    <>
      <PageHeader title="Reports & Analytics" subtitle="Performance indices, trends and downloadable reports.">
        <Tabs tabs={["Last 30 days", "Last 6 months", "This year"]} value={range} onChange={setRange} />
        <Btn><Download className="h-3.5 w-3.5" />Export All</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {reportKpis.map((k) => (
          <Card key={k.label} className="p-4">
            <div className="text-[11.5px] text-slate-500">{k.label}</div>
            <div className="mt-1 text-[26px] font-bold text-slate-900">{k.value}</div>
            <Badge tone={k.tone as "green"}>{k.note}</Badge>
          </Card>
        ))}
      </div>
      <div className="mb-4 grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader title="Planned vs Actual Progress" />
          <div className="px-3 pb-3">
            <LineChart labels={timeline.labels} height={220} series={[
              { name: "Planned", data: timeline.planned, color: "#3b82f6", dot: true },
              { name: "Forecast", data: timeline.forecast, color: "#f59e0b", dashed: true },
              { name: "Actual", data: timeline.actual, color: "#22c55e", dot: true },
            ]} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Weekly Hours Logged by Role (%)" />
          <div className="px-4 pb-4">
            <BarChart height={200} keys={[{ name: "Weekly target", color: "#bfdbfe" }, { name: "Hours logged", color: "#2563eb" }]} data={productivityRows} />
          </div>
        </Card>
      </div>
      <Card className="mb-4">
        <CardHeader title="Monthly Budget Spend – Planned vs Actual (₹ Cr)" />
        <div className="px-4 pb-4">
          <BarChart height={170} keys={[{ name: "Planned", color: "#bfdbfe" }, { name: "Actual", color: "#2563eb" }]} data={filteredSpend.map((month) => ({ label: month.m, values: [month.planned, month.actual] }))} />
        </div>
      </Card>
      <Card>
        <CardHeader title="Generated Reports" />
        <Table head={["Report", "Type", "Owner", "Date", "Size", "Format", ""]}>
          {reportList.map((r) => (
            <tr key={r.id}>
              <td><span className="flex items-center gap-2 font-semibold text-slate-800">{r.format === "PDF" ? <FileText className="h-4 w-4 text-rose-500" /> : <FileSpreadsheet className="h-4 w-4 text-emerald-600" />}{r.name}</span></td>
              <td>{r.type}</td><td>{r.owner}</td><td>{r.date}</td><td>{r.size}</td><td><Badge tone="slate">{r.format}</Badge></td>
              <td><Btn variant="ghost" onClick={() => setGenerated([...generated, r.name])}>{generated.includes(r.name) ? "✓ Queued" : "Download"}</Btn></td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
