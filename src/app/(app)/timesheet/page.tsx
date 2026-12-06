"use client";

import { useState } from "react";
import { Avatar, Btn, Card, KpiCard, PageHeader } from "@/components/ui";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectTimesheetDayLabels, selectTimesheetRows } from "@/lib/mock-data/selectors";

export default function TimesheetPage() {
  const { data, updateTimesheetHour, submitTimesheetWeek } = useDemoData();
  const [weekStartDate, setWeekStartDate] = useState("2026-05-18");
  const rows = selectTimesheetRows(data, weekStartDate);
  const timesheetDays = selectTimesheetDayLabels(weekStartDate);
  const weeks = Array.from(new Set(data.timesheets.map((timesheet) => timesheet.weekStartDate))).sort();
  const weekIndex = weeks.indexOf(weekStartDate);
  const submitted = rows.length > 0 && rows.every((row) => row.submitted);
  const changeWeek = (delta: number) => {
    const next = weeks[weekIndex + delta];
    if (next) setWeekStartDate(next);
  };
  const setH = (rowId: string, day: number, value: number) => void updateTimesheetHour(rowId, day, value);
  const total = rows.reduce((a, r) => a + r.hours.reduce((s, h) => s + h, 0), 0);
  const overtime = rows.reduce((a, r) => a + r.hours.reduce((s, h) => s + Math.max(0, h - 8), 0), 0);
  const colTotal = (d: number) => rows.reduce((a, r) => a + r.hours[d], 0);
  const weekEnd = new Date(`${weekStartDate}T12:00:00.000Z`);
  weekEnd.setUTCDate(weekEnd.getUTCDate() + 6);
  const weekLabel = `${timesheetDays[0]} – ${timesheetDays[6]}, ${weekEnd.getUTCFullYear()}`;
  return (
    <>
      <PageHeader title="Timesheet" subtitle={`Weekly hours for ${weekLabel}. Click a cell to edit.`}>
        <Btn variant="ghost" onClick={() => changeWeek(-1)}><span aria-hidden="true">‹</span> Prev</Btn><Btn variant="ghost" onClick={() => changeWeek(1)}>Next <span aria-hidden="true">›</span></Btn>
        <Btn onClick={() => void submitTimesheetWeek(weekStartDate)}>{submitted ? "✓ Submitted" : "Submit Week"}</Btn>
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
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50/60">
                <td className="px-4 py-2.5"><div className="flex items-center gap-2"><Avatar name={r.name} /><div><b className="text-slate-800">{r.name}</b><div className="text-[11px] text-slate-400">{r.role}</div></div></div></td>
                <td className="text-slate-600">{r.site}</td>
                {r.hours.map((h, d) => (
                  <td key={d} className="px-1 text-center">
                    <input type="number" min="0" max="24" value={h} disabled={submitted || r.submitted} onChange={(e) => setH(r.id, d, Number(e.target.value))} className={`h-8 w-12 rounded-md border text-center text-[12px] outline-none focus:border-blue-400 ${h === 0 ? "border-transparent bg-slate-50 text-slate-300" : h > 8 ? "border-orange-200 bg-orange-50 font-semibold text-orange-600" : "border-slate-200"}`} />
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
