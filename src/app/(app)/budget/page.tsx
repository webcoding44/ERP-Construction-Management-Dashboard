"use client";

import { Badge, Card, CardHeader, KpiCard, PageHeader, Progress, Table, Btn } from "@/components/ui";
import { BarChart, Donut } from "@/components/charts";
import { getBudgetOverview } from "@/lib/mock-data/calculations";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectBudgetCategoryRows, selectBudgetSummary, selectMonthlyBudgetRows, selectProjectRows } from "@/lib/mock-data/selectors";

export default function BudgetPage() {
  const { data } = useDemoData();
  const b = selectBudgetSummary(data);
  const budget = getBudgetOverview(data);
  const budgetCategories = selectBudgetCategoryRows(data);
  const monthlySpend = selectMonthlyBudgetRows(data);
  const projects = selectProjectRows(data);
  const committedPercent = budget.totalInRupees === 0 ? 0 : (budget.committedInRupees / budget.totalInRupees) * 100;
  const balancePercent = Math.max(0, 100 - (budget.utilizedInRupees / Math.max(1, budget.totalInRupees)) * 100 - committedPercent);
  return (
    <>
      <PageHeader title="Budget" subtitle="Budget vs. actuals, commitments and forecast across the portfolio.">
        <Btn variant="ghost">Export XLSX</Btn><Btn>Revise Budget</Btn>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <KpiCard label="Total Budget" value={`₹${b.total} Cr`} tone="blue" icon="budget" />
        <KpiCard label="Utilized" value={`₹${b.utilized} Cr`} tone="green" icon="check" delta="6% vs last month" up good />
        <KpiCard label="Committed" value={`₹${b.committed} Cr`} tone="orange" icon="clock" />
        <KpiCard label="Balance" value={`₹${b.balance} Cr`} tone="purple" icon="budget" />
      </div>
      <div className="mb-4 grid gap-3 lg:grid-cols-[320px_1fr]">
        <Card>
          <CardHeader title="Budget Utilization" />
          <div className="grid place-items-center py-2">
            <Donut size={170} stroke={20} segments={[{ value: b.percent, color: "#2563eb" }, { value: committedPercent, color: "#f59e0b" }, { value: balancePercent, color: "#cbd5e1" }]} track="#eef2f7">
              <div><div className="text-3xl font-bold text-slate-900">{b.percent}%</div><div className="text-[11px] text-slate-500">of ₹{b.total.toFixed(1)} Cr</div></div>
            </Donut>
          </div>
          <div className="flex justify-center gap-4 pb-4 text-[11px] text-slate-500">
            <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-blue-600" />Utilized</span>
            <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-amber-500" />Committed</span>
            <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-slate-200" />Balance</span>
          </div>
        </Card>
        <Card>
          <CardHeader title="Monthly Spend – Planned vs Actual (₹ Cr)" />
          <div className="px-4 pb-4">
            <BarChart height={190} keys={[{ name: "Planned", color: "#bfdbfe" }, { name: "Actual", color: "#2563eb" }]} data={monthlySpend.map((m) => ({ label: m.m, values: [m.planned, m.actual] }))} />
          </div>
        </Card>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader title="Cost Category Breakdown" />
          <div className="space-y-4 px-4 pb-4">
            {budgetCategories.map((c) => {
              const pct = Math.round((c.spent / c.budget) * 100);
              return (
                <div key={c.name}>
                  <div className="mb-1 flex justify-between text-[12px]"><b className="text-slate-800">{c.name}</b><span className="text-slate-500">₹{c.spent} / {c.budget} Cr · {pct}%</span></div>
                  <Progress value={pct} color={c.color} h="h-2" />
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <CardHeader title="Project-wise Budget" />
          <Table head={["Project", "Budget", "Spent", "Used", "Variance"]}>
            {projects.slice(0, 7).map((p) => {
              const used = Math.round((p.spent / p.budget) * 100);
              const over = used > p.progress + 5;
              return (
                <tr key={p.id}>
                  <td className="font-semibold text-slate-800">{p.name}</td><td>₹{p.budget} Cr</td><td>₹{p.spent} Cr</td><td>{used}%</td>
                  <td><Badge tone={over ? "red" : "green"}>{over ? "Over" : "Within"}</Badge></td>
                </tr>
              );
            })}
          </Table>
        </Card>
      </div>
    </>
  );
}
