"use client";

import { Lightbulb, Sparkles } from "lucide-react";
import { Badge, Btn, Card, CardHeader, PageHeader, Progress } from "@/components/ui";
import { Donut } from "@/components/charts";
import { aiInsights, aiPredictions } from "@/lib/data";
import { CountUp } from "@/components/Anim";
import { toneBg } from "@/components/icons";

export default function AIInsightsPage() {
  return (
    <>
      <PageHeader title="AI Insights" subtitle="Predictions and recommendations generated from your project data.">
        <Btn variant="ghost">Refresh analysis</Btn><Btn><Sparkles className="h-3.5 w-3.5" />Ask AI</Btn>
      </PageHeader>
      <div className="mb-4 grid gap-3 lg:grid-cols-[320px_1fr]">
        <Card className="p-5 text-center">
          <div className="text-[13px] font-semibold text-slate-800">Portfolio Success Probability</div>
          <div className="my-4 grid place-items-center">
            <Donut value={78} size={160} stroke={14} color="#2563eb" track="#e5edff">
              <div><div className="text-4xl font-bold text-slate-900"><CountUp to={78} /></div><div className="text-[11px] text-slate-400">out of 100</div></div>
            </Donut>
          </div>
          <div className="text-[12px] font-medium text-emerald-600">Good chance of on-time delivery</div>
          <div className="mt-3 flex gap-2 rounded-lg bg-blue-50/70 p-3 text-left text-[11.5px] text-slate-600"><Lightbulb className="h-4 w-4 shrink-0 text-blue-600" /><span>Improve material procurement planning to boost efficiency by 12%.</span></div>
        </Card>
        <Card>
          <CardHeader title="Project Delivery Predictions" />
          <div className="space-y-4 px-4 pb-4">
            {aiPredictions.map((p) => (
              <div key={p.name} className="flex items-center gap-4">
                <div className="w-40 text-[12.5px] font-semibold text-slate-800">{p.name}</div>
                <div className="flex-1"><Progress value={p.success} h="h-2.5" /></div>
                <b className="w-10 text-[12.5px]">{p.success}%</b>
                <Badge tone={p.delay === "On time" ? "green" : parseInt(p.delay) > 10 ? "red" : "amber"}>{p.delay === "On time" ? "On time" : `+${p.delay}`}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {aiInsights.map((i) => (
          <Card key={i.title} className="p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="mb-2 flex items-center justify-between">
              <span className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${toneBg[i.tone]}`}>{i.category}</span>
              <Badge tone={i.impact === "High" ? "red" : i.impact === "Medium" ? "amber" : "blue"}>{i.impact} impact</Badge>
            </div>
            <h3 className="text-[13.5px] font-bold text-slate-900">{i.title}</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{i.body}</p>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500"><span>Confidence</span><Progress value={i.confidence} color="#2563eb" className="flex-1" /><b className="text-slate-700">{i.confidence}%</b></div>
            <div className="mt-3 flex gap-2"><Btn>Apply suggestion</Btn><Btn variant="ghost">Dismiss</Btn></div>
          </Card>
        ))}
      </div>
    </>
  );
}
