"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { Avatar, Badge, Btn, Card, KpiCard, PageHeader, Progress, SearchBox, Table, Tabs } from "@/components/ui";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectContractorRows } from "@/lib/mock-data/selectors";

export default function ContractorsPage() {
  const { data } = useDemoData();
  const contractors = selectContractorRows(data);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("All");
  const [sel, setSel] = useState(contractors[0].id);
  const list = contractors.filter((c) => {
    const employeeNames = data.employees.filter((employee) => employee.contractorId === c.id).map((employee) => employee.name).join(" ");
    return (tab === "All" || c.status === tab) && (c.name + c.trade + c.contactPerson + c.email + employeeNames).toLowerCase().includes(q.toLowerCase());
  });
  const cur = contractors.find((c) => c.id === sel)!;
  const totalValue = contractors.reduce((a, c) => a + c.value, 0);
  return (
    <>
      <PageHeader title="Contractors" subtitle="Vendor performance, compliance and contract values.">
        <SearchBox value={q} onChange={setQ} placeholder="Search contractors or employees..." />
        <Btn>+ Add Contractor</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total Contractors" value={contractors.length} tone="blue" icon="contractors" />
        <KpiCard label="Active Contracts" value={contractors.filter((c) => c.status === "Active").length} tone="green" icon="check" />
        <KpiCard label="Workforce Deployed" value={contractors.reduce((a, c) => a + c.workers, 0)} tone="purple" icon="users" />
        <KpiCard label="Contract Value" value={`₹${totalValue.toFixed(1)} Cr`} tone="orange" icon="budget" />
      </div>
      <div className="grid gap-3 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <div className="mb-3" data-anim><Tabs tabs={["All", "Active", "Under Review", "On Hold"]} value={tab} onChange={setTab} /></div>
          <Card>
            <Table head={["Contractor", "Trade", "Projects", "Value", "Rating", "Compliance", "Status"]}>
              {list.map((c) => (
                <tr key={c.id} onClick={() => setSel(c.id)} className={`cursor-pointer ${sel === c.id ? "bg-blue-50/50" : ""}`}>
                  <td><div className="flex items-center gap-2"><Avatar name={c.name} /><b className="text-slate-800">{c.name}</b></div></td>
                  <td>{c.trade}</td><td>{c.projects}</td><td>₹{c.value} Cr</td>
                  <td><span className="flex items-center gap-1 font-semibold text-slate-700"><Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{c.rating}</span></td>
                  <td className="w-32"><div className="flex items-center gap-2"><Progress value={c.compliance} /><span className="text-[11px]">{c.compliance}%</span></div></td>
                  <td><Badge>{c.status}</Badge></td>
                </tr>
              ))}
            </Table>
          </Card>
        </div>
        <Card className="h-fit p-4">
          <div className="flex items-center gap-3"><Avatar name={cur.name} size="h-12 w-12" /><div><h3 className="text-[14px] font-bold text-slate-900">{cur.name}</h3><div className="text-xs text-slate-500">{cur.trade}</div></div></div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[12px]">
            {[["Contract ID", cur.id], ["Projects", cur.projects], ["Workers", cur.workers], ["Value", `₹${cur.value} Cr`], ["Contact", cur.contactPerson], ["Email", cur.email]].map(([k, v]) => (
              <div key={String(k)} className="rounded-lg bg-slate-50 p-2.5"><div className="text-slate-400">{k}</div><b className="text-slate-800">{v}</b></div>
            ))}
          </div>
          <div className="mt-4 space-y-2.5 text-[12px]">
            {[["Quality", Math.round(cur.rating * 20)], ["Timeliness", Math.round(cur.compliance * 0.97)], ["Safety", cur.compliance]].map(([k, v]) => (
              <div key={String(k)}><div className="mb-1 flex justify-between text-slate-500"><span>{k}</span><b className="text-slate-700">{v}%</b></div><Progress value={Number(v)} /></div>
            ))}
          </div>
          <div className="mt-4 flex gap-2"><Btn className="flex-1 justify-center">Contact</Btn><Btn variant="ghost" className="flex-1 justify-center">View Contracts</Btn></div>
        </Card>
      </div>
    </>
  );
}
