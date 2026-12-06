"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { Bell, Check, ChevronDown, ChevronLeft, ChevronRight, HelpCircle, Plus, Send, Sparkles, X } from "lucide-react";
import { Badge, Card, CardHeader } from "../ui";
import { assistantChips } from "@/lib/data";
import { DEMO_REFERENCE_DATE } from "@/lib/mock-data/seed";
import { getBudgetOverview, getProjectProgress, rupeesToCrores } from "@/lib/mock-data/calculations";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectCalendarEvents, selectDashboardTasks, selectNotificationRows, selectNotificationUnreadCount, selectUpcomingDeadlines } from "@/lib/mock-data/selectors";
import type { DashboardNotification, DashboardTask } from "@/lib/data";

const pad = (n: number) => String(n).padStart(2, "0");

export function CalendarCard() {
  const { data } = useDemoData();
  const calendarEvents = selectCalendarEvents(data);
  const [cur, setCur] = useState({ y: 2026, m: 4 });
  const [sel, setSel] = useState("2026-05-20");
  const first = new Date(cur.y, cur.m, 1);
  const startOffset = (first.getDay() + 6) % 7; // Monday first
  const days = new Date(cur.y, cur.m + 1, 0).getDate();
  const prevDays = new Date(cur.y, cur.m, 0).getDate();
  const cells: { d: number; iso: string; other: boolean }[] = [];
  for (let i = 0; i < 42; i++) {
    const n = i - startOffset + 1;
    if (n < 1) cells.push({ d: prevDays + n, iso: "", other: true });
    else if (n > days) cells.push({ d: n - days, iso: "", other: true });
    else cells.push({ d: n, iso: `${cur.y}-${pad(cur.m + 1)}-${pad(n)}`, other: false });
  }
  const label = first.toLocaleString("en-US", { month: "long", year: "numeric" });
  const move = (dm: number) => {
    const d = new Date(cur.y, cur.m + dm, 1);
    setCur({ y: d.getFullYear(), m: d.getMonth() });
  };
  return (
    <Card className="p-3.5">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[13.5px] font-semibold text-slate-800">Calendar</h3>
        <div className="flex items-center gap-1 text-[11.5px] font-medium text-slate-600">
          <button onClick={() => move(-1)} className="rounded p-0.5 hover:bg-slate-100"><ChevronLeft className="h-3.5 w-3.5" /></button>
          <span className="min-w-[78px] text-center">{label}</span>
          <button onClick={() => move(1)} className="rounded p-0.5 hover:bg-slate-100"><ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center text-[10px] font-medium text-slate-400">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5 text-center text-[11.5px]">
        {cells.map((c, i) => {
          const ev = c.iso && calendarEvents[c.iso];
          const isSel = c.iso === sel;
          return (
            <button
              key={i}
              disabled={c.other}
              onClick={() => setSel(c.iso)}
              title={ev || undefined}
              className={`relative mx-auto grid h-7 w-7 place-items-center rounded-full transition ${c.other ? "text-slate-300" : isSel ? "bg-blue-600 font-bold text-white shadow-md shadow-blue-600/30" : "text-slate-700 hover:bg-blue-50"}`}
            >
              {c.d}
              {ev && !isSel && <i className="absolute bottom-0.5 h-1 w-1 rounded-full bg-blue-500" />}
            </button>
          );
        })}
      </div>
      <div className="mt-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-500">
        {calendarEvents[sel] ? <><b className="text-slate-700">Event:</b> {calendarEvents[sel]}</> : "No events scheduled"}
      </div>
    </Card>
  );
}

const prio: Record<string, "red" | "amber" | "green"> = { High: "red", Medium: "amber", Low: "green" };

export function TasksCard() {
  const { data, createTask, updateTask, removeTask } = useDemoData();
  const tasks = selectDashboardTasks(data);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  const toggle = (task: DashboardTask) => {
    void updateTask(task.id, task.done ? "To Do" : "Done");
  };
  const add = async () => {
    if (!title.trim()) return;
    const project = data.projects.find((item) => item.status === "Active");
    const employee = project && data.employees.find((item) => item.id === project.projectManagerId);
    if (!project || !employee) return;
    await createTask({
      title: title.trim().slice(0, 120),
      projectId: project.id,
      assignedToEmployeeId: employee.id,
      priority: "Medium",
      dueDate: "2026-05-27",
    });
    setTitle("");
    setAdding(false);
  };

  return (
    <Card>
      <CardHeader title="My Tasks" right={<button onClick={() => setAdding(!adding)} className="flex items-center gap-0.5 text-[11px] font-medium text-blue-600"><Plus className="h-3 w-3" />{adding ? "Cancel" : "Add"}</button>} />
      {adding && (
        <div className="flex gap-1.5 px-4 pb-2">
          <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="New task..." className="min-w-0 flex-1 rounded-md border border-slate-200 px-2 py-1 text-xs outline-none focus:border-blue-400" />
          <button onClick={() => void add()} className="rounded-md bg-blue-600 px-2.5 text-xs font-semibold text-white">Add</button>
        </div>
      )}
      <ul className="space-y-2.5 px-4 pb-4">
        {tasks.map((t) => (
          <li key={t.id} className="group flex items-center gap-2.5">
            <button aria-label={`${t.done ? "Reopen" : "Complete"} ${t.title}`} onClick={() => toggle(t)} className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition ${t.done ? "border-blue-600 bg-blue-600" : "border-slate-300 hover:border-blue-400"}`}>
              {t.done && <Check className="h-3 w-3 text-white" />}
            </button>
            <div className="min-w-0 flex-1">
              <div className={`truncate text-[12px] font-semibold ${t.done ? "text-slate-400 line-through" : "text-slate-800"}`}>{t.title}</div>
              <div className="truncate text-[10.5px] text-slate-400">{t.project}</div>
            </div>
            <Badge tone={prio[t.priority] ?? "amber"}>{t.priority}</Badge>
            <button aria-label={`Remove ${t.title}`} onClick={() => void removeTask(t.id)} className="hidden text-slate-300 hover:text-rose-500 group-hover:block"><X className="h-3 w-3" /></button>
          </li>
        ))}
        {tasks.length === 0 && <li className="py-2 text-center text-xs text-slate-400">All caught up 🎉</li>}
      </ul>
    </Card>
  );
}

const nDot: Record<string, string> = { success: "bg-emerald-500", info: "bg-blue-500", warning: "bg-amber-500", danger: "bg-rose-500" };

export function NotificationsCard() {
  const { data, markAllNotificationsRead, setNotificationRead } = useDemoData();
  const list = selectNotificationRows(data);
  const unread = selectNotificationUnreadCount(data.notifications);
  return (
    <Card>
      <CardHeader title="Notifications" right={<button onClick={() => void markAllNotificationsRead()} className="text-[11px] font-medium text-blue-600">{unread ? `Mark ${unread} read` : "All read"}</button>} />
      <ul className="space-y-2.5 px-4 pb-4">
        {list.map((n) => (
          <li key={n.id} className="flex items-start gap-2.5">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${nDot[n.kind] ?? "bg-blue-500"} ${n.read ? "opacity-30" : ""}`} />
            <Link href={n.href} onClick={() => void setNotificationRead(n.id, true)} className={`flex-1 text-[11.5px] leading-snug ${n.read ? "text-slate-400" : "text-slate-700"}`}>{n.text}</Link>
            <span className="whitespace-nowrap text-[10px] text-slate-400">{n.time}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

type Msg = { from: "bot" | "me"; text: string };

function assistantReply(message: string, data: ReturnType<typeof useDemoData>["data"]) {
  const m = message.toLowerCase();
  if (m.includes("status") || m.includes("summary")) {
    const active = data.projects.filter((project) => project.status === "Active");
    const delayed = active.filter((project) => project.scheduleStatus === "Delayed");
    const atRisk = active.filter((project) => project.scheduleStatus === "At Risk");
    const completed = data.projects.filter((project) => project.status === "Completed");
    const leader = active.reduce((best, project) => getProjectProgress(data, project) > getProjectProgress(data, best) ? project : best, active[0]);
    return `Demo portfolio: ${active.length} active, ${completed.length} completed, ${delayed.length} delayed and ${atRisk.length} at risk. ${leader?.projectName ?? "No active projects"} currently leads at ${leader ? getProjectProgress(data, leader) : 0}% completion.`;
  }
  if (m.includes("budget") || m.includes("variance") || m.includes("cost")) {
    const budget = getBudgetOverview(data);
    return `Mock budget records total ₹${rupeesToCrores(budget.totalInRupees).toFixed(1)} Cr, with ₹${rupeesToCrores(budget.utilizedInRupees).toFixed(1)} Cr (${budget.utilizationPercent}%) spent and ₹${rupeesToCrores(budget.committedInRupees).toFixed(1)} Cr committed. Remaining after commitments: ₹${rupeesToCrores(budget.remainingInRupees).toFixed(1)} Cr.`;
  }
  if (m.includes("delay") || m.includes("predict") || m.includes("risk")) {
    const delayed = data.projects.filter((project) => project.status === "Active" && project.scheduleStatus === "Delayed").map((project) => project.projectName);
    return `Simulated demo schedule risk: ${delayed.length ? delayed.join(", ") : "no active project is marked delayed"}. This is a summary of seeded project statuses, not a forecast.`;
  }
  if (m.includes("material") || m.includes("stock") || m.includes("cement") || m.includes("steel")) {
    const low = data.materials.filter((material) => material.quantityInStock < material.minimumStock).map((material) => material.name);
    return `${low.length} demo materials are below minimum stock: ${low.slice(0, 4).join(", ") || "none"}. Review supplier and purchase-order records before taking action.`;
  }
  if (m.includes("po") || m.includes("purchase") || m.includes("order")) {
    const pending = data.purchaseOrders.filter((order) => order.status === "Pending").length;
    const delayed = data.purchaseOrders.filter((order) => order.status === "Delayed").length;
    return `There are ${pending} demo purchase orders pending and ${delayed} marked delayed. Open Approvals or Purchase Orders to review their linked records.`;
  }
  if (m.includes("hi") || m.includes("hello")) {
    return "Hello Raj! I can summarise project status, analyse budgets, predict delays or check material stock. What would you like?";
  }
  return "I can help with project status, budget variance, delay predictions, material stock and purchase orders. Try asking one of those!";
}

export function AssistantCard() {
  const { data } = useDemoData();
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi Raj! How can I help you today?" }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    setMsgs((m) => [...m, { from: "me", text: t }]);
    setInput("");
    setBusy(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: assistantReply(t, data) }]);
      setBusy(false);
    }, 400);
  };

  return (
    <section data-anim className="rounded-xl border border-blue-200 bg-white shadow-[0_2px_12px_rgba(37,99,235,0.08)]">
      <div className="flex items-center gap-2 px-4 pt-3 pb-2">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-blue-600 text-white"><Sparkles className="h-3.5 w-3.5" /></span>
        <span className="text-[13px] font-semibold text-slate-800">BuildAxis AI Assistant</span>
        <Badge tone="blue">Beta</Badge>
      </div>
      <div ref={box} className="max-h-[170px] space-y-2 overflow-y-auto px-4">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[92%] rounded-xl px-3 py-2 text-[11.5px] leading-snug ${m.from === "bot" ? "bg-slate-100 text-slate-700" : "ml-auto bg-blue-600 text-white"}`}>{m.text}</div>
        ))}
        {busy && <div className="flex w-12 gap-1 rounded-xl bg-slate-100 px-3 py-2.5">{[0, 1, 2].map((i) => <i key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${i * 120}ms` }} />)}</div>}
      </div>
      <div className="flex flex-wrap gap-1.5 px-4 py-2.5">
        {assistantChips.map((c) => (
          <button key={c} onClick={() => (c === "Ask anything..." ? document.getElementById("ai-input")?.focus() : send(c))} className="rounded-full border border-blue-200 bg-blue-50/40 px-2.5 py-1 text-[10.5px] font-medium text-blue-700 transition hover:bg-blue-100">{c}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-slate-100 px-3 py-2.5">
        <input id="ai-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question..." className="min-w-0 flex-1 bg-transparent px-1 text-[12px] outline-none placeholder:text-slate-400" />
        <button type="submit" className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 active:scale-90"><Send className="h-3.5 w-3.5" /></button>
      </form>
    </section>
  );
}

export function SmartReminders() {
  const { data } = useDemoData();
  const reminders = selectUpcomingDeadlines(data).slice(0, 4).map((deadline) => ({ text: `${deadline.title} – ${deadline.project}`, time: deadline.date }));
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open && panel.current) gsap.fromTo(panel.current, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.35, ease: "power2.out" });
  }, [open]);
  return (
    <div data-anim className="overflow-hidden rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/25">
      {open && (
        <div ref={panel} className="overflow-hidden">
          <ul className="space-y-2 px-4 pt-3">
            {reminders.map((r, index) => (
              <li key={`${r.time}-${index}`} className="flex items-start gap-2 text-[11.5px]">
                <Bell className="mt-0.5 h-3 w-3 shrink-0 text-blue-200" />
                <span className="flex-1">{r.text}</span>
                <span className="whitespace-nowrap text-[10px] text-blue-200">{r.time}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 px-4 py-3 text-[13px] font-semibold">
        <Bell className="h-4 w-4" /> Smart Reminders
        <HelpCircle className="ml-auto h-4 w-4 text-blue-200" />
        <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
