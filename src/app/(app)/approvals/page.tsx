"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Avatar, Badge, Btn, Card, KpiCard, PageHeader, Tabs } from "@/components/ui";
import { Modal, Field } from "@/components/Modal";
import { approvalRequests, type ApprovalRequest } from "@/lib/data";

export default function ApprovalsPage() {
  const [items, setItems] = useState(approvalRequests);
  const [tab, setTab] = useState("pending");
  const [modal, setModal] = useState(false);
  const [f, setF] = useState({ title: "", type: "Purchase Order", project: "Skyline Towers", amount: "", priority: "Medium" });

  const act = (id: number, status: string) => {
    setItems((l) => l.map((a) => (a.id === id ? { ...a, status } : a)));
  };
  const create = () => {
    if (!f.title.trim()) return;
    const row: ApprovalRequest = {
      id: Math.max(0, ...items.map((item) => item.id)) + 1,
      ref: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
      title: f.title.trim().slice(0, 140),
      project: f.project || "General",
      requester: "Raj Sharma",
      type: f.type,
      amount: f.amount || "—",
      priority: f.priority,
      status: "pending",
    };
    setItems((l) => [row, ...l]);
    setModal(false);
    setF({ ...f, title: "", amount: "" });
  };
  const count = (s: string) => items.filter((a) => a.status === s).length;
  const shown = items.filter((a) => a.status === tab);

  return (
    <>
      <PageHeader title="Approvals" subtitle="Review and action requests waiting on you.">
        <Btn onClick={() => setModal(true)}>+ Raise Request</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Pending" value={count("pending")} tone="orange" icon="clock" />
        <KpiCard label="Approved" value={count("approved")} tone="green" icon="check" />
        <KpiCard label="Rejected" value={count("rejected")} tone="red" icon="alert" />
        <KpiCard label="High Priority" value={items.filter((a) => a.priority === "High" && a.status === "pending").length} tone="purple" icon="approvals" />
      </div>
      <div className="mb-3" data-anim><Tabs tabs={["pending", "approved", "rejected"]} value={tab} onChange={setTab} /></div>
      <div className="space-y-2.5">
        {shown.map((a) => (
          <Card key={a.id} className="flex flex-wrap items-center gap-4 p-4">
            <Avatar name={a.requester} size="h-10 w-10" />
            <div className="min-w-[220px] flex-1">
              <div className="flex flex-wrap items-center gap-2"><b className="text-[13.5px] text-slate-900">{a.title}</b><Badge tone="slate">{a.type}</Badge><Badge>{a.priority}</Badge></div>
              <div className="text-[12px] text-slate-500">{a.ref} · {a.project} · requested by {a.requester}</div>
            </div>
            <div className="w-24 text-right text-[14px] font-bold text-slate-800">{a.amount}</div>
            {a.status === "pending" ? (
              <div className="flex gap-2">
                <Btn variant="success" onClick={() => act(a.id, "approved")}><Check className="h-3.5 w-3.5" />Approve</Btn>
                <Btn variant="danger" onClick={() => act(a.id, "rejected")}><X className="h-3.5 w-3.5" />Reject</Btn>
              </div>
            ) : (
              <Btn variant="ghost" onClick={() => act(a.id, "pending")}>Undo</Btn>
            )}
          </Card>
        ))}
        {shown.length === 0 && <div className="py-12 text-center text-sm text-slate-400">Nothing here 🎉</div>}
      </div>
      {modal && (
        <Modal title="Raise Approval Request" onClose={() => setModal(false)}>
          <Field label="Title"><input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Type"><select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{["Purchase Order", "RFI", "Change Order", "Invoice", "Material Request", "Leave", "Document"].map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Priority"><select value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value })}>{["High", "Medium", "Low"].map((t) => <option key={t}>{t}</option>)}</select></Field>
          </div>
          <Field label="Project"><select value={f.project} onChange={(e) => setF({ ...f, project: e.target.value })}>{["Skyline Towers", "Greenfield Residences", "TechX IT Park", "Riverfront Villas", "Metro Square Mall"].map((t) => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Amount (optional)"><input value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} placeholder="₹5 L" /></Field>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={create}>Submit</Btn></div>
        </Modal>
      )}
    </>
  );
}
