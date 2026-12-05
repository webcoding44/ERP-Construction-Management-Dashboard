"use client";

import { useState } from "react";
import { LayoutGrid, List, MapPin, Plus, Users } from "lucide-react";
import { Avatar, Badge, Btn, Card, KpiCard, PageHeader, Progress, SearchBox, Table, Tabs } from "@/components/ui";
import { Modal, Field } from "@/components/Modal";
import { projects as seed } from "@/lib/data";

export default function ProjectsPage() {
  const [list, setList] = useState(seed);
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", location: "", type: "Residential", budget: "10" });

  const shown = list.filter((p) => (tab === "All" || p.status === tab) && (p.name + p.location + p.manager).toLowerCase().includes(q.toLowerCase()));
  const total = list.reduce((a, p) => a + p.budget, 0);

  const add = () => {
    if (!form.name.trim()) return;
    setList([{ id: `PRJ-${110 + list.length}`, name: form.name, location: form.location || "TBD", type: form.type, manager: "Raj Sharma", status: "On Track", progress: 0, budget: Number(form.budget) || 10, spent: 0, start: "May 2026", end: "May 2028", team: 0 }, ...list]);
    setForm({ name: "", location: "", type: "Residential", budget: "10" });
    setModal(false);
  };

  return (
    <>
      <PageHeader title="Projects" subtitle="Manage and track every project across your portfolio.">
        <SearchBox value={q} onChange={setQ} placeholder="Search projects..." />
        <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
          <button onClick={() => setView("grid")} className={`rounded-md p-1.5 ${view === "grid" ? "bg-blue-600 text-white" : "text-slate-500"}`}><LayoutGrid className="h-3.5 w-3.5" /></button>
          <button onClick={() => setView("table")} className={`rounded-md p-1.5 ${view === "table" ? "bg-blue-600 text-white" : "text-slate-500"}`}><List className="h-3.5 w-3.5" /></button>
        </div>
        <Btn onClick={() => setModal(true)}><Plus className="h-3.5 w-3.5" />New Project</Btn>
      </PageHeader>

      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total Projects" value={list.length} tone="blue" icon="projects" />
        <KpiCard label="On Track" value={list.filter((p) => p.status === "On Track").length} tone="green" icon="check" />
        <KpiCard label="Delayed / At Risk" value={list.filter((p) => p.status === "Delayed" || p.status === "At Risk").length} tone="red" icon="alert" />
        <KpiCard label="Portfolio Value" value={`₹${total.toFixed(1)} Cr`} tone="purple" icon="budget" />
      </div>

      <div className="mb-3" data-anim><Tabs tabs={["All", "On Track", "At Risk", "Delayed", "Completed"]} value={tab} onChange={setTab} /></div>

      {view === "grid" ? (
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {shown.map((p) => (
            <Card key={p.id} className="p-4 transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10.5px] font-semibold text-slate-400">{p.id} · {p.type}</div>
                  <h3 className="text-[14px] font-bold text-slate-900">{p.name}</h3>
                  <div className="mt-0.5 flex items-center gap-1 text-[11.5px] text-slate-500"><MapPin className="h-3 w-3" />{p.location}</div>
                </div>
                <Badge>{p.status}</Badge>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11.5px] text-slate-500"><span>Progress</span><b className="text-slate-800">{p.progress}%</b></div>
              <Progress value={p.progress} className="mt-1" />
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                <div><div className="text-slate-400">Budget</div><b className="text-slate-800">₹{p.budget} Cr</b></div>
                <div><div className="text-slate-400">Spent</div><b className="text-slate-800">₹{p.spent} Cr</b></div>
                <div><div className="text-slate-400">Due</div><b className="text-slate-800">{p.end}</b></div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex items-center gap-2"><Avatar name={p.manager} size="h-6 w-6" /><span className="text-[11.5px] text-slate-600">{p.manager}</span></div>
                <span className="flex items-center gap-1 text-[11px] text-slate-500"><Users className="h-3 w-3" />{p.team} on site</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <Table head={["ID", "Project", "Location", "Manager", "Progress", "Budget", "Spent", "Due", "Status"]}>
            {shown.map((p) => (
              <tr key={p.id}>
                <td className="text-slate-400">{p.id}</td>
                <td className="font-semibold text-slate-800">{p.name}</td>
                <td>{p.location}</td>
                <td>{p.manager}</td>
                <td className="w-36"><div className="flex items-center gap-2"><Progress value={p.progress} /><span className="text-[11px]">{p.progress}%</span></div></td>
                <td>₹{p.budget} Cr</td>
                <td>₹{p.spent} Cr</td>
                <td>{p.end}</td>
                <td><Badge>{p.status}</Badge></td>
              </tr>
            ))}
          </Table>
        </Card>
      )}
      {shown.length === 0 && <div className="py-12 text-center text-sm text-slate-400">No projects match your filters.</div>}

      {modal && (
        <Modal title="New Project" onClose={() => setModal(false)}>
          <Field label="Project name"><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sunrise Heights" /></Field>
          <Field label="Location"><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type"><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{["Residential", "Commercial", "Industrial", "Retail", "Healthcare", "Villa"].map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Budget (₹ Cr)"><input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} /></Field>
          </div>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={add}>Create project</Btn></div>
        </Modal>
      )}
    </>
  );
}
