"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CalendarDays, CloudSun, Lightbulb, Sparkles } from "lucide-react";
import { Card } from "../ui";
import { Donut } from "../charts";
import { CountUp } from "../Anim";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".hero-img", { scale: 1.12, duration: 1.8, ease: "power3.out" });
      gsap.from(".hero-text > *", { y: 16, opacity: 0, stagger: 0.1, duration: 0.7, delay: 0.2, ease: "power3.out" });
      gsap.to(".wave", { rotate: 18, transformOrigin: "70% 70%", repeat: -1, yoyo: true, duration: 0.5, ease: "sine.inOut", repeatDelay: 1.2 });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="grid gap-3 xl:grid-cols-[1fr_300px]">
      <section data-anim className="relative min-h-[190px] overflow-hidden rounded-xl border border-slate-200/80 bg-sky-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero.jpg" alt="Construction engineer" className="hero-img absolute inset-y-0 right-0 h-full w-[58%] object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/60 to-transparent" />
        <div className="hero-text relative z-10 max-w-[420px] p-6">
          <h2 className="text-[28px] font-bold leading-tight text-slate-900">
            Good morning, Raj! <span className="wave inline-block">👋</span>
          </h2>
          <p className="mt-2 text-[13.5px] text-slate-600">Here&apos;s what&apos;s happening across your projects today.</p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[11.5px] text-slate-600">
            <span className="flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1.5 shadow-sm ring-1 ring-slate-200"><CalendarDays className="h-3.5 w-3.5 text-blue-600" />20 May 2026, Wednesday</span>
            <span className="flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1.5 shadow-sm ring-1 ring-slate-200"><CloudSun className="h-3.5 w-3.5 text-amber-500" />28°C <small className="text-slate-400">Partly Cloudy</small></span>
            <span className="flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1.5 shadow-sm ring-1 ring-slate-200"><i className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />Live Data</span>
          </div>
        </div>
      </section>

      <Card className="p-4">
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-800"><Sparkles className="h-4 w-4 text-blue-600" />AI Project Insights</div>
        <div className="mt-2 flex items-center gap-3">
          <Donut value={78} size={92} stroke={9} color="#2563eb" track="#e5edff">
            <div>
              <div className="text-[22px] font-bold leading-none text-slate-900"><CountUp to={78} /></div>
              <div className="text-[9px] text-slate-400">/100</div>
            </div>
          </Donut>
          <div>
            <div className="text-[13px] font-semibold text-slate-800">Project Success Probability</div>
            <div className="mt-0.5 text-[11.5px] font-medium text-emerald-600">Good chance of on-time delivery</div>
          </div>
        </div>
        <div className="mt-3 flex gap-2 rounded-lg bg-blue-50/70 p-2.5">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-[11px] leading-snug text-slate-600"><b className="text-slate-800">Key Insight</b><br />Improve material procurement planning to boost efficiency by 12%.</div>
        </div>
        <Link href="/ai-insights" className="mt-2.5 flex items-center justify-center gap-1 text-[12px] font-semibold text-blue-600 hover:text-blue-700">View Full AI Analysis <ArrowRight className="h-3.5 w-3.5" /></Link>
      </Card>
    </div>
  );
}
