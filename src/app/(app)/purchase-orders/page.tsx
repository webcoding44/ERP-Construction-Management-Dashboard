"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Badge, Btn, Card, KpiCard, PageHeader, SearchBox, Table, Tabs } from "@/components/ui";
import { Modal, Field } from "@/components/Modal";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectPurchaseOrderRows } from "@/lib/mock-data/selectors";

export default function POPage() {
  const { data, createPurchaseOrder, updatePurchaseOrder } = useDemoData();
  const list = selectPurchaseOrderRows(data);
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(false);
  const [f, setF] = useState({ projectId: "PRJ-101", materialId: "MT-001", quantity: "20" });
  const shown = list.filter((p) => (tab === "All" || p.status === tab) && (p.id + p.vendor + p.project + p.items).toLowerCase().includes(q.toLowerCase()));
  const sum = (s?: string) => list.filter((p) => !s || p.status === s).reduce((a, p) => a + p.amount, 0);
  const add = async () => {
    const material = data.materials.find((item) => item.id === f.materialId);
    const project = data.projects.find((item) => item.id === f.projectId);
    const quantity = Number(f.quantity);
    if (!material || !project || !Number.isInteger(quantity) || quantity <= 0) return;
    await createPurchaseOrder({
      projectId: project.id,
      supplierId: material.supplierId,
      materialId: material.id,
      quantity,
      requestedByEmployeeId: project.projectManagerId,
    });
    setF({ projectId: "PRJ-101", materialId: "MT-001", quantity: "20" });
    setModal(false);
  };
  const setStatus = (id: string, status: "Pending" | "Approved" | "Delivered") => void updatePurchaseOrder(id, status);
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
      <div className="mb-3" data-anim><Tabs tabs={["All", "Draft", "Pending", "Approved", "Delivered", "Delayed", "Rejected"]} value={tab} onChange={setTab} /></div>
      <Card>
        <Table head={["PO #", "Vendor", "Project", "Items", "Amount (₹ L)", "Ordered", "Delivery", "Status", ""]}>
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
          <Field label="Project"><select value={f.projectId} onChange={(e) => setF({ ...f, projectId: e.target.value })}>{data.projects.filter((project) => project.status === "Active").map((project) => <option key={project.id} value={project.id}>{project.projectName}</option>)}</select></Field>
          <Field label="Material"><select value={f.materialId} onChange={(e) => setF({ ...f, materialId: e.target.value })}>{data.materials.map((material) => <option key={material.id} value={material.id}>{material.name} · {data.suppliers.find((supplier) => supplier.id === material.supplierId)?.companyName}</option>)}</select></Field>
          <Field label="Quantity"><input type="number" min="1" step="1" value={f.quantity} onChange={(e) => setF({ ...f, quantity: e.target.value })} /></Field>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={() => void add()}>Create PO</Btn></div>
        </Modal>
      )}
    </>
  );
}
