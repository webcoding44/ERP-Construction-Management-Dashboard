"use client";

import { useState } from "react";
import { Badge, Btn, Card, CardHeader, KpiCard, PageHeader, Table } from "@/components/ui";
import { Donut } from "@/components/charts";
import { Modal, Field } from "@/components/Modal";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectInspectionRows, selectSafetyKpis, selectSafetyRows } from "@/lib/mock-data/selectors";
import type { SafetyReport } from "@/lib/mock-data/types";

const icons = ["safety", "alert", "check", "ai"];
const checklist = ["PPE compliance (helmets, vests, boots)", "Scaffold tags & load checks", "Fire extinguishers & exits clear", "Excavation edge protection", "Electrical panels locked & labelled", "Toolbox talk completed today"];

export default function SafetyPage() {
  const { data, closeSafetyReport, createSafetyReport } = useDemoData();
  const inc = selectSafetyRows(data);
  const inspections = selectInspectionRows(data);
  const safetyKpis = selectSafetyKpis(data);
  const [checks, setChecks] = useState<boolean[]>([true, true, false, false, true, false]);
  const [modal, setModal] = useState(false);
  const [report, setReport] = useState<{ title: string; projectId: string; severity: SafetyReport["severity"]; lostTimeIncident: boolean }>({ title: "", projectId: "PRJ-101", severity: "Medium", lostTimeIncident: false });
  const done = checks.filter(Boolean).length;
  const create = async () => {
    const project = data.projects.find((item) => item.id === report.projectId);
    if (!report.title.trim() || !project) return;
    await createSafetyReport({ title: report.title, projectId: project.id, reportedByEmployeeId: project.projectManagerId, severity: report.severity, lostTimeIncident: report.lostTimeIncident });
    setReport({ title: "", projectId: "PRJ-101", severity: "Medium", lostTimeIncident: false });
    setModal(false);
  };
  return (
    <>
      <PageHeader title="Safety & Quality" subtitle="Incidents, inspections and compliance across all sites."><Btn onClick={() => setModal(true)}>+ Report Incident</Btn></PageHeader>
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
                <td><Badge>{i.sev}</Badge></td><td>{i.date}</td><td><Badge>{i.status}</Badge></td>
                <td>{i.status !== "Closed" && <Btn variant="ghost" onClick={() => void closeSafetyReport(i.id)}>Close</Btn>}</td>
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
            <tr key={i.id}><td className="font-semibold text-slate-800">{i.name}</td><td>{i.site}</td><td>{i.date}</td><td><Badge>{i.result}</Badge></td></tr>
          ))}
        </Table>
      </Card>
      {modal && (
        <Modal title="Report Safety Incident" onClose={() => setModal(false)}>
          <Field label="Incident"><input required value={report.title} onChange={(e) => setReport({ ...report, title: e.target.value })} placeholder="Describe the incident" /></Field>
          <Field label="Project"><select value={report.projectId} onChange={(e) => setReport({ ...report, projectId: e.target.value })}>{data.projects.filter((project) => project.status === "Active").map((project) => <option key={project.id} value={project.id}>{project.projectName}</option>)}</select></Field>
          <Field label="Severity"><select value={report.severity} onChange={(e) => setReport({ ...report, severity: e.target.value as SafetyReport["severity"] })}>{["Low", "Medium", "High"].map((item) => <option key={item}>{item}</option>)}</select></Field>
          <label className="mb-4 flex items-center gap-2 text-[12px] text-slate-700"><input type="checkbox" checked={report.lostTimeIncident} onChange={(e) => setReport({ ...report, lostTimeIncident: e.target.checked })} className="h-4 w-4 accent-blue-600" />Record as a lost-time incident</label>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={() => void create()}>Save report</Btn></div>
        </Modal>
      )}
    </>
  );
}
