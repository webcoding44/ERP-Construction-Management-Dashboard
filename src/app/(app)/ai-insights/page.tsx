"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lightbulb, Sparkles } from "lucide-react";
import { Badge, Btn, Card, CardHeader, PageHeader, Progress } from "@/components/ui";
import { Donut } from "@/components/charts";
import { useDemoData } from "@/lib/mock-data/provider";
import { getPortfolioSuccessScore } from "@/lib/mock-data/calculations";
import { selectAiInsights, selectAiPredictions } from "@/lib/mock-data/selectors";
import { CountUp } from "@/components/Anim";
import { toneBg } from "@/components/icons";

export default function AIInsightsPage() {
  const { data, refresh, refreshing } = useDemoData();
  const router = useRouter();
  const score = getPortfolioSuccessScore(data);
  const aiInsights = selectAiInsights(data);
  const aiPredictions = selectAiPredictions(data);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const applyInsight = (category: string) => router.push(category === "Procurement" ? "/materials" : category === "Safety" ? "/safety" : "/projects");
  return (
    <>
      <PageHeader title="AI Insights" subtitle="Deterministic demo summaries from mock records — not real AI predictions.">
        <Btn variant="ghost" onClick={() => void refresh()}>{refreshing ? "Refreshing…" : "Refresh analysis"}</Btn><Btn onClick={() => router.push("/")}><Sparkles className="h-3.5 w-3.5" />Ask AI</Btn>
      </PageHeader>
      <div className="mb-4 grid gap-3 lg:grid-cols-[320px_1fr]">
        <Card className="p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-[13px] font-semibold text-slate-800">Portfolio Schedule Indicator <Badge tone="slate">Demo</Badge></div>
          <div className="my-4 grid place-items-center">
            <Donut value={score} size={160} stroke={14} color="#2563eb" track="#e5edff">
              <div><div className="text-4xl font-bold text-slate-900"><CountUp to={score} /></div><div className="text-[11px] text-slate-400">derived score / 100</div></div>
            </Donut>
          </div>
          <div className="text-[12px] font-medium text-slate-600">Calculated from seeded schedule statuses and completion</div>
          <div className="mt-3 flex gap-2 rounded-lg bg-blue-50/70 p-3 text-left text-[11.5px] text-slate-600"><Lightbulb className="h-4 w-4 shrink-0 text-blue-600" /><span>These summaries are simulated demo insights, not predictions or professional advice.</span></div>
        </Card>
        <Card>
          <CardHeader title="Project Status Summary (simulated)" />
          <div className="space-y-4 px-4 pb-4">
            {aiPredictions.map((p) => (
              <div key={p.name} className="flex items-center gap-4">
                <div className="w-40 text-[12.5px] font-semibold text-slate-800">{p.name}</div>
                <div className="flex-1"><Progress value={p.score} h="h-2.5" /></div>
                <b title="Heuristic score, not a probability" className="w-10 text-[12.5px]">{p.score}%</b>
                <Badge tone={p.delay === "On time" ? "green" : Number.parseInt(p.delay, 10) > 10 ? "red" : "amber"}>{p.delay === "On time" ? "On track" : `Demo +${p.delay}`}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {aiInsights.filter((insight) => !dismissed.includes(insight.title)).map((i) => (
          <Card key={i.title} className="p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="mb-2 flex items-center justify-between">
              <span className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${toneBg[i.tone]}`}>{i.category}</span>
              <Badge tone={i.impact === "High" ? "red" : i.impact === "Medium" ? "amber" : "blue"}>{i.impact} impact</Badge>
            </div>
            <h3 className="text-[13.5px] font-bold text-slate-900">{i.title}</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{i.body}</p>
            <div className="mt-3 text-[11px] text-slate-500">Based on {i.evidenceCount} linked mock record{i.evidenceCount === 1 ? "" : "s"}</div>
            <div className="mt-3 flex gap-2"><Btn onClick={() => applyInsight(i.category)}>Review records</Btn><Btn variant="ghost" onClick={() => setDismissed((items) => [...items, i.title])}>Dismiss</Btn></div>
          </Card>
        ))}
      </div>
    </>
  );
}
