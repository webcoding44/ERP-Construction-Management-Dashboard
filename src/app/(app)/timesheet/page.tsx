"use client";

import { useState } from "react";
import { Avatar, Btn, Card, KpiCard, PageHeader } from "@/components/ui";
import { timesheet as seed, timesheetDays } from "@/lib/data";

export default function TimesheetPage() {
  const [rows, setRows] = useState(seed);
  const [submitted, setSubmitted] = useState(false);
  const setH = (r: number, d: number, v: number) => setRows(rows.map((x, i) => (i === r ? { ...x, hours: x.hours.map((h, j) => (j === d ? Math.max(0, Math.min(24, v)) : h)) } : x)));
  const total = rows.reduce((a, r) => a + r.hours.reduce((s, h) => s + h, 0), 0);
  const overtime = rows.reduce((a, r) => a + r.hours.reduce((s, h) => s + Math.max(0, h - 8), 0), 0);
  const colTotal = (d: number) => rows.reduce((a, r) => a + r.hours[d], 0);
  return (
    <>
      <PageHeader title="Timesheet" subtitle="Weekly hours for May 18 – May 24, 2026. Click a cell to edit.">
        <Btn variant="ghost">‹ Prev</Btn><Btn variant="ghost">Next ›</Btn>
        <Btn onClick={() => setSubmitted(true)}>{submitted ? "✓ Submitted" : "Submit Week"}</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total Hours" value={total} tone="blue" icon="timesheet" />
        <KpiCard label="Overtime Hours" value={overtime} tone="orange" icon="clock" />
        <KpiCard label="Team Members" value={rows.length} tone="purple" icon="users" />
        <KpiCard label="Avg Hours / Person" value={(total / rows.length).toFixed(1)} tone="green" icon="check" />
      </div>
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-[12.5px]">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400">
              <th className="px-4 py-3 text-left">Employee</th><th className="text-left">Site</th>
              {timesheetDays.map((d) => <th key={d} className="px-2 text-center">{d}</th>)}
              <th className="px-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.name} className="border-b border-slate-50 hover:bg-slate-50/60">
                <td className="px-4 py-2.5"><div className="flex items-center gap-2"><Avatar name={r.name} /><div><b className="text-slate-800">{r.name}</b><div className="text-[11px] text-slate-400">{r.role}</div></div></div></td>
                <td className="text-slate-600">{r.site}</td>
                {r.hours.map((h, d) => (
                  <td key={d} className="px-1 text-center">
                    <input type="number" value={h} disabled={submitted} onChange={(e) => setH(i, d, Number(e.target.value))} className={`h-8 w-12 rounded-md border text-center text-[12px] outline-none focus:border-blue-400 ${h === 0 ? "border-transparent bg-slate-50 text-slate-300" : h > 8 ? "border-orange-200 bg-orange-50 font-semibold text-orange-600" : "border-slate-200"}`} />
                  </td>
                ))}
                <td className="px-4 text-right font-bold text-slate-800">{r.hours.reduce((a, b) => a + b, 0)}h</td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-bold text-slate-700">
              <td className="px-4 py-3" colSpan={2}>Daily total</td>
              {timesheetDays.map((_, d) => <td key={d} className="text-center">{colTotal(d)}</td>)}
              <td className="px-4 text-right text-blue-600">{total}h</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </>
  );
}
