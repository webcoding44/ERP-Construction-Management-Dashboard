"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CalendarDays, CloudSun, Lightbulb, Sparkles } from "lucide-react";
import { Badge, Card } from "../ui";
import { Donut } from "../charts";
import { CountUp } from "../Anim";
import { useDemoData } from "@/lib/mock-data/provider";
import { getPortfolioSuccessScore } from "@/lib/mock-data/calculations";
import { selectAiInsights } from "@/lib/mock-data/selectors";

export default function Hero() {
  const { data } = useDemoData();
  const successScore = getPortfolioSuccessScore(data);
  const insight = selectAiInsights(data)[0];
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".hero-img", { scale: 1.12, duration: 1.8, ease: "power3.out" });
      gsap.from(".hero-text > *", { y: 16, opacity: 0, stagger: 0.1, duration: 0.7, delay: 0.2, ease: "power3.out" });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_300px]">
      <section data-anim className="relative min-h-[178px] overflow-hidden rounded-[10px] border border-[#dfe6e1] bg-[#eaf1ed]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero.jpg" alt="Construction site operations" width={900} height={500} className="hero-img absolute inset-y-0 right-0 h-full w-[52%] object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#edf4f0_0%,#edf4f0_54%,rgba(237,244,240,0.15)_78%,transparent_100%)]" />
        <div className="hero-text relative z-10 max-w-[520px] p-6">
          <div className="mb-3 flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#617068]">
            <span className="h-px w-7 bg-[#185b46]" /> Operational control
          </div>
          <h2 className="text-[27px] font-bold leading-[1.08] tracking-[-0.035em] text-[#17231d]">
            Good morning, Raj.
          </h2>
          <p className="mt-2 text-[12.5px] text-[#617068]">Here&apos;s what&apos;s happening across your projects today.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] font-semibold text-[#4f6257]">
            <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-[#315f82]" />20 May 2026, Wednesday</span>
            <span className="flex items-center gap-1.5"><CloudSun className="h-3.5 w-3.5 text-[#b77b25]" />28°C <small className="text-[#829087]">Partly cloudy</small></span>
            <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#185b46]" />Demo data</span>
          </div>
        </div>
      </section>

      <Card className="p-4">
        <div className="flex items-center gap-1.5 border-b border-[#edf1ee] pb-3 text-[12.5px] font-bold text-[#17231d]"><Sparkles className="h-4 w-4 text-[#315f82]" />Project insight <Badge tone="slate">Simulated</Badge></div>
        <div className="mt-3 flex items-center gap-3">
          <Donut value={successScore} size={92} stroke={9} color="#2563eb" track="#e5edff">
            <div>
              <div className="text-[22px] font-bold leading-none text-slate-900"><CountUp to={successScore} /></div>
              <div className="text-[9px] text-slate-400">/100</div>
            </div>
          </Donut>
          <div>
            <div className="text-[13px] font-semibold text-slate-800">Portfolio schedule indicator</div>
            <div className="mt-0.5 text-[11.5px] font-medium text-slate-500">Calculated from demo project statuses</div>
          </div>
        </div>
        <div className="mt-3 flex gap-2 border-l-2 border-[#315f82] bg-[#f5f8f9] px-3 py-2.5">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#315f82]" />
          <div className="text-[10.5px] leading-snug text-[#617068]"><b className="text-[#17231d]">{insight.title}</b><br />{insight.body}</div>
        </div>
        <Link href="/ai-insights" className="mt-2.5 flex items-center justify-center gap-1 text-[12px] font-semibold text-blue-600 hover:text-blue-700">View Full AI Analysis <ArrowRight className="h-3.5 w-3.5" /></Link>
      </Card>
    </div>
  );
}
