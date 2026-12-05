"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Badge, Btn, Card, CardHeader, KpiCard, PageHeader, Progress, SearchBox, Table, Tabs } from "@/components/ui";
import { materials } from "@/lib/data";

const status = (m: (typeof materials)[number]) => (m.stock < m.reorder * 0.6 ? "Out of Stock" : m.stock < m.reorder ? "Low Stock" : "In Stock");

export default function MaterialsPage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("All");
  const [ordered, setOrdered] = useState<string[]>([]);
  const cats = ["All", ...Array.from(new Set(materials.map((m) => m.category)))];
  const list = materials.filter((m) => (tab === "All" || m.category === tab) && (m.name + m.supplier).toLowerCase().includes(q.toLowerCase()));
  const low = materials.filter((m) => m.stock < m.reorder);
  const value = materials.reduce((a, m) => a + m.stock * m.price, 0) / 1e7;
  return (
    <>
      <PageHeader title="Materials" subtitle="Inventory levels, reorder alerts and supplier info.">
        <SearchBox value={q} onChange={setQ} placeholder="Search materials..." />
        <Btn>+ Add Material</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Material Items" value={materials.length} tone="blue" icon="materials" />
        <KpiCard label="Below Reorder Level" value={low.length} tone="red" icon="alert" />
        <KpiCard label="Inventory Value" value={`₹${value.toFixed(2)} Cr`} tone="green" icon="budget" />
        <KpiCard label="Open Purchase Orders" value={7} tone="orange" icon="po" />
      </div>
      {low.length > 0 && (
        <Card className="mb-4 border-amber-200 bg-amber-50/50 p-4">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-amber-700"><AlertTriangle className="h-4 w-4" />{low.length} items need reordering</div>
          <div className="mt-2 flex flex-wrap gap-2">
            {low.map((m) => (
              <button key={m.sku} onClick={() => setOrdered([...ordered, m.sku])} disabled={ordered.includes(m.sku)} className="rounded-full border border-amber-200 bg-white px-3 py-1 text-[11.5px] font-medium text-amber-800 transition hover:bg-amber-100 disabled:opacity-50">
                {ordered.includes(m.sku) ? "✓ PO drafted – " : "Reorder – "}{m.name}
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
            const pct = Math.min(100, Math.round((m.stock / (m.reorder * 1.5)) * 100));
            return (
              <tr key={m.sku}>
                <td className="text-slate-400">{m.sku}</td><td className="font-semibold text-slate-800">{m.name}</td><td>{m.category}</td><td>{m.site}</td>
                <td>{m.stock.toLocaleString()} {m.unit}</td>
                <td className="w-28"><Progress value={pct} color={m.stock < m.reorder ? "#ef4444" : "#22c55e"} /></td>
                <td>₹{m.price.toLocaleString()}</td><td>{m.supplier}</td><td><Badge>{status(m)}</Badge></td>
              </tr>
            );
          })}
        </Table>
      </Card>
    </>
  );
}
