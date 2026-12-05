"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Badge, Btn, Card, KpiCard, PageHeader, SearchBox, Table, Tabs } from "@/components/ui";
import { Modal, Field } from "@/components/Modal";
import { purchaseOrders as seed } from "@/lib/data";

export default function POPage() {
  const [list, setList] = useState(seed);
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(false);
  const [f, setF] = useState({ vendor: "", project: "Skyline Towers", items: "", amount: "" });
  const shown = list.filter((p) => (tab === "All" || p.status === tab) && (p.id + p.vendor + p.project + p.items).toLowerCase().includes(q.toLowerCase()));
  const sum = (s?: string) => list.filter((p) => !s || p.status === s).reduce((a, p) => a + p.amount, 0);
  const add = () => {
    if (!f.vendor || !f.items) return;
    setList([{ id: `PO-${8901 + list.length - seed.length}`, vendor: f.vendor, project: f.project, items: f.items, amount: Number(f.amount) || 1, date: "May 20, 2026", delivery: "Jun 05, 2026", status: "Draft" }, ...list]);
    setF({ vendor: "", project: "Skyline Towers", items: "", amount: "" });
    setModal(false);
  };
  const setStatus = (id: string, status: string) => setList(list.map((p) => (p.id === id ? { ...p, status } : p)));
  return (
    <>
      <PageHeader title="Purchase Orders" subtitle="Create, approve and track material orders.">
        <SearchBox value={q} onChange={setQ} placeholder="Search POs..." />
        <Btn onClick={() => setModal(true)}><Plus className="h-3.5 w-3.5" />New PO</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total POs" value={list.length} tone="blue" icon="po" />
        <KpiCard label="Total Value" value={`₹${sum().toFixed(1)} L`} tone="purple" icon="budget" />
        <KpiCard label="Pending Approval" value={list.filter((p) => p.status === "Pending").length} tone="orange" icon="clock" />
        <KpiCard label="Delayed Deliveries" value={list.filter((p) => p.status === "Delayed").length} tone="red" icon="alert" />
      </div>
      <div className="mb-3" data-anim><Tabs tabs={["All", "Draft", "Pending", "Approved", "Delivered", "Delayed"]} value={tab} onChange={setTab} /></div>
      <Card>
        <Table head={["PO #", "Vendor", "Project", "Items", "Amount", "Ordered", "Delivery", "Status", ""]}>
          {shown.map((p) => (
            <tr key={p.id}>
              <td className="font-semibold text-blue-600">{p.id}</td><td className="font-medium text-slate-800">{p.vendor}</td><td>{p.project}</td><td className="max-w-[220px] truncate">{p.items}</td>
              <td className="font-semibold">₹{p.amount} L</td><td>{p.date}</td><td>{p.delivery}</td><td><Badge>{p.status}</Badge></td>
              <td className="whitespace-nowrap">
                {p.status === "Draft" && <Btn variant="ghost" onClick={() => setStatus(p.id, "Pending")}>Submit</Btn>}
                {p.status === "Pending" && <Btn variant="success" onClick={() => setStatus(p.id, "Approved")}>Approve</Btn>}
                {p.status === "Approved" && <Btn variant="ghost" onClick={() => setStatus(p.id, "Delivered")}>Mark delivered</Btn>}
              </td>
            </tr>
          ))}
        </Table>
      </Card>
      {modal && (
        <Modal title="New Purchase Order" onClose={() => setModal(false)}>
          <Field label="Vendor"><input value={f.vendor} onChange={(e) => setF({ ...f, vendor: e.target.value })} /></Field>
          <Field label="Project"><select value={f.project} onChange={(e) => setF({ ...f, project: e.target.value })}>{["Skyline Towers", "Greenfield Residences", "TechX IT Park", "Riverfront Villas", "Metro Square Mall"].map((p) => <option key={p}>{p}</option>)}</select></Field>
          <Field label="Items"><input value={f.items} onChange={(e) => setF({ ...f, items: e.target.value })} placeholder="e.g. Cement PPC – 100 MT" /></Field>
          <Field label="Amount (₹ Lakh)"><input type="number" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={add}>Create PO</Btn></div>
        </Modal>
      )}
    </>
  );
}
