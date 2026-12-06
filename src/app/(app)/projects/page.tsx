"use client";

import { useState } from "react";
import { LayoutGrid, List, MapPin, Plus, Users } from "lucide-react";
import { Avatar, Badge, Btn, Card, KpiCard, PageHeader, Progress, SearchBox, Table, Tabs } from "@/components/ui";
import { Modal, Field } from "@/components/Modal";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectProjectDetails, selectProjectRows } from "@/lib/mock-data/selectors";

export default function ProjectsPage() {
  const { data, createProject } = useDemoData();
  const list = selectProjectRows(data);
  const [tab, setTab] = useState("All");
  const [priority, setPriority] = useState("All priorities");
  const [sortBy, setSortBy] = useState("Project name");
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [modal, setModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", location: "", type: "Residential", budget: "10" });

  const shown = list
    .filter((p) => (tab === "All" || p.status === tab) && (priority === "All priorities" || p.priority === priority) && (p.name + p.location + p.manager + p.client).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sortBy === "Due date" ? a.endDate.localeCompare(b.endDate) : sortBy === "Budget" ? b.budget - a.budget : a.name.localeCompare(b.name));
  const total = list.reduce((a, p) => a + p.budget, 0);

  const add = async () => {
    const budget = Number(form.budget);
    if (!form.name.trim() || !Number.isFinite(budget) || budget <= 0) return;
    await createProject({
      projectName: form.name,
      location: form.location,
      type: form.type,
      totalBudgetInRupees: budget * 10_000_000,
      priority: "Medium",
    });
    setForm({ name: "", location: "", type: "Residential", budget: "10" });
    setModal(false);
  };
  const selectedProject = selectedId ? data.projects.find((project) => project.id === selectedId) : undefined;
  const projectDetails = selectedProject ? selectProjectDetails(data, selectedProject) : undefined;

  return (
    <>
      <PageHeader title="Projects" subtitle="Manage and track every project across your portfolio.">
        <SearchBox value={q} onChange={setQ} placeholder="Search projects..." />
        <select aria-label="Filter projects by priority" value={priority} onChange={(e) => setPriority(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600">
          {["All priorities", "High", "Medium", "Low"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <select aria-label="Sort projects" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600">
          {["Project name", "Due date", "Budget"].map((item) => <option key={item}>{item}</option>)}
        </select>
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
                <div className="flex items-center gap-2"><span className="flex items-center gap-1 text-[11px] text-slate-500"><Users className="h-3 w-3" />{p.team} on site</span><Btn variant="ghost" onClick={() => setSelectedId(p.id)}>Details</Btn></div>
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
          <Field label="Project name"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sunrise Heights" /></Field>
          <Field label="Location"><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type"><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>{["Residential", "Commercial", "Industrial", "Retail", "Healthcare", "Villa"].map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Budget (₹ Cr)"><input type="number" min="0.1" step="0.1" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} /></Field>
          </div>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={() => void add()}>Create project</Btn></div>
        </Modal>
      )}
      {projectDetails && (
        <Modal title={projectDetails.project.projectName} onClose={() => setSelectedId(null)}>
          <div className="space-y-3 text-xs text-slate-600">
            <p>{projectDetails.project.description}</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-50 p-2.5"><span className="text-slate-400">Client</span><div className="font-semibold text-slate-800">{projectDetails.project.client}</div></div>
              <div className="rounded-lg bg-slate-50 p-2.5"><span className="text-slate-400">Project manager</span><div className="font-semibold text-slate-800">{projectDetails.manager}</div></div>
              <div className="rounded-lg bg-slate-50 p-2.5"><span className="text-slate-400">Budget / spent</span><div className="font-semibold text-slate-800">₹{(projectDetails.project.totalBudgetInRupees / 10_000_000).toFixed(2)} / ₹{(projectDetails.project.spentAmountInRupees / 10_000_000).toFixed(2)} Cr</div></div>
              <div className="rounded-lg bg-slate-50 p-2.5"><span className="text-slate-400">Activities / tasks</span><div className="font-semibold text-slate-800">{projectDetails.activities.length} / {projectDetails.tasks.length}</div></div>
            </div>
            <div><span className="font-semibold text-slate-700">Contractors: </span>{projectDetails.contractors.map((contractor) => contractor.companyName).join(", ")}</div>
          </div>
        </Modal>
      )}
    </>
  );
}
