"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Badge, Btn, Card, CardHeader, KpiCard, PageHeader, Progress, SearchBox, Table, Tabs } from "@/components/ui";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectInventorySummary, selectMaterialRows } from "@/lib/mock-data/selectors";

export default function MaterialsPage() {
  const { data, createPurchaseOrder } = useDemoData();
  const materials = selectMaterialRows(data);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("All");
  const cats = ["All", ...Array.from(new Set(materials.map((m) => m.category)))];
  const list = materials.filter((m) => (tab === "All" || m.category === tab) && (m.name + m.supplier + m.site + m.warehouseLocation).toLowerCase().includes(q.toLowerCase()));
  const low = materials.filter((m) => m.stock < m.reorder);
  const inventory = selectInventorySummary(data);
  const openOrders = data.purchaseOrders.filter((order) => ["Draft", "Pending", "Approved"].includes(order.status)).length;
  const orderExists = (materialId: string) => data.purchaseOrders.some((order) => order.lineItems.some((line) => line.materialId === materialId) && ["Draft", "Pending", "Approved"].includes(order.status));
  const reorder = async (material: (typeof materials)[number]) => {
    const project = data.projects.find((item) => item.id === material.projectId);
    if (!project) return;
    await createPurchaseOrder({
      projectId: project.id,
      supplierId: material.supplierId,
      materialId: material.id,
      quantity: Math.max(1, material.reorder - material.stock),
      requestedByEmployeeId: project.projectManagerId,
    });
  };
  return (
    <>
      <PageHeader title="Materials" subtitle="Inventory levels, reorder alerts and supplier info.">
        <SearchBox value={q} onChange={setQ} placeholder="Search materials or suppliers..." />
        <Btn>+ Add Material</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Material Items" value={materials.length} tone="blue" icon="materials" />
        <KpiCard label="Below Reorder Level" value={low.length} tone="red" icon="alert" />
        <KpiCard label="Inventory Value" value={`₹${inventory.valueInCrores.toFixed(2)} Cr`} tone="green" icon="budget" />
        <KpiCard label="Open Purchase Orders" value={openOrders} tone="orange" icon="po" />
      </div>
      {low.length > 0 && (
        <Card className="mb-4 border-amber-200 bg-amber-50/50 p-4">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-amber-700"><AlertTriangle className="h-4 w-4" />{low.length} items need reordering</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {low.map((m) => (
              <button key={m.sku} onClick={() => void reorder(m)} disabled={orderExists(m.id)} className="rounded-full border border-amber-200 bg-white px-3 py-1 text-[11.5px] font-medium text-amber-800 transition hover:bg-amber-100 disabled:opacity-50">
                {orderExists(m.id) ? "✓ PO exists – " : "Create PO – "}{m.name}
              </button>
            ))}
          </div>
        </Card>
      )}
      <div className="mb-3" data-anim><Tabs tabs={cats} value={tab} onChange={setTab} /></div>
      <Card>
        <CardHeader title="Inventory" />
        <Table head={["SKU", "Material", "Category", "Site", "Stock", "Level", "Unit Price", "Supplier", "Status"]}>
          {list.map((m) => {
            const pct = Math.min(100, Math.round((m.stock / Math.max(1, m.reorder * 1.5)) * 100));
            return (
              <tr key={m.sku}>
                <td className="text-slate-400">{m.sku}</td><td className="font-semibold text-slate-800">{m.name}</td><td>{m.category}</td><td>{m.site}</td>
                <td>{m.stock.toLocaleString()} {m.unit}</td>
                <td className="w-28"><Progress value={pct} color={m.stock < m.reorder ? "#ef4444" : "#22c55e"} /></td>
                <td>₹{m.price.toLocaleString()}</td><td>{m.supplier}</td><td><Badge>{m.status}</Badge></td>
              </tr>
            );
          })}
        </Table>
      </Card>
    </>
  );
}
