"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Avatar, Badge, Btn, Card, KpiCard, PageHeader, Tabs } from "@/components/ui";
import { Modal, Field } from "@/components/Modal";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectApprovalRows } from "@/lib/mock-data/selectors";
import type { Priority } from "@/lib/mock-data/types";

export default function ApprovalsPage() {
  const { data, createApproval, updateApproval } = useDemoData();
  const items = selectApprovalRows(data);
  const [tab, setTab] = useState("pending");
  const [modal, setModal] = useState(false);
  const [f, setF] = useState<{ title: string; type: string; projectId: string; amount: string; priority: Priority }>({ title: "", type: "Purchase Order", projectId: "PRJ-101", amount: "", priority: "Medium" });

  const act = (id: string, status: "Approved" | "Rejected" | "Pending") => void updateApproval(id, status);
  const create = async () => {
    if (!f.title.trim()) return;
    const project = data.projects.find((item) => item.id === f.projectId);
    if (!project) return;
    const amount = Number(f.amount.replace(/[^\d.]/g, ""));
    await createApproval({
      title: f.title.trim().slice(0, 140),
      projectId: project.id,
      requestedByEmployeeId: project.projectManagerId,
      type: f.type,
      amountInRupees: Number.isFinite(amount) ? amount * 100_000 : 0,
      priority: f.priority,
    });
    setModal(false);
    setF({ ...f, title: "", amount: "" });
  };
  const count = (s: string) => items.filter((a) => a.status === s.toLowerCase()).length;
  const shown = items.filter((a) => a.status === tab);

  return (
    <>
      <PageHeader title="Approvals" subtitle="Review and action requests waiting on you.">
        <Btn onClick={() => setModal(true)}>+ Raise Request</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Pending" value={count("Pending")} tone="orange" icon="clock" />
        <KpiCard label="Approved" value={count("Approved")} tone="green" icon="check" />
        <KpiCard label="Rejected" value={count("Rejected")} tone="red" icon="alert" />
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
                <Btn variant="success" onClick={() => act(a.id, "Approved")}><Check className="h-3.5 w-3.5" />Approve</Btn>
                <Btn variant="danger" onClick={() => act(a.id, "Rejected")}><X className="h-3.5 w-3.5" />Reject</Btn>
              </div>
            ) : (
              <Btn variant="ghost" onClick={() => act(a.id, "Pending")}>Undo</Btn>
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
            <Field label="Priority"><select value={f.priority} onChange={(e) => {
              const priority = (["High", "Medium", "Low"] as const).find((item) => item === e.target.value);
              if (priority) setF({ ...f, priority });
            }}>{["High", "Medium", "Low"].map((t) => <option key={t}>{t}</option>)}</select></Field>
          </div>
          <Field label="Project"><select value={f.projectId} onChange={(e) => setF({ ...f, projectId: e.target.value })}>{data.projects.filter((project) => project.status === "Active").map((project) => <option key={project.id} value={project.id}>{project.projectName}</option>)}</select></Field>
          <Field label="Amount (optional)"><input value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} placeholder="₹5 L" /></Field>
          <div className="flex justify-end gap-2"><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={() => void create()}>Submit</Btn></div>
        </Modal>
      )}
    </>
  );
}
