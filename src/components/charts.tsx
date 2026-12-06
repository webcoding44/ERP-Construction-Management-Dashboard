"use client";

import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Donut({ value, size = 140, stroke = 16, color = "#2563eb", track = "#e8eefc", children, segments }: {
  value?: number; size?: number; stroke?: number; color?: string; track?: string; children?: ReactNode;
  segments?: { value: number; color: string }[];
}) {
  const ref = useRef<SVGSVGElement>(null);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const segs = segments ?? [{ value: value ?? 0, color }];
  const positionedSegments = segs.map((segment, index) => ({
    ...segment,
    rotation: segs.slice(0, index).reduce((sum, item) => sum + item.value, 0) * 3.6,
  }));

  useGSAP(
    () => {
      gsap.fromTo(".seg", { strokeDashoffset: c }, { strokeDashoffset: (_i: number, el: Element) => Number(el.getAttribute("data-off")), duration: 1.4, ease: "power3.out", delay: 0.3, stagger: 0.12 });
    },
    { scope: ref, dependencies: [value, c] },
  );

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg ref={ref} width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        {positionedSegments.map((s, i) => {
          const len = (s.value / 100) * c;
          return (
            <circle
              key={i}
              className="seg"
              data-off={c - len}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c}
              style={{ transform: `rotate(${s.rotation}deg)`, transformOrigin: "center" }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

type Series = { name: string; data: (number | null)[]; color: string; dashed?: boolean; dot?: boolean };

export function LineChart({ series, labels, height = 200, defaultIndex = 4, yMax = 100, suffix = "%" }: {
  series: Series[]; labels: string[]; height?: number; defaultIndex?: number; yMax?: number; suffix?: string;
}) {
  const W = 520;
  const H = height;
  const pad = { l: 30, r: 10, t: 10, b: 22 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const [hover, setHover] = useState<number>(defaultIndex);
  const ref = useRef<SVGSVGElement>(null);
  const x = (i: number) => pad.l + (i / (labels.length - 1)) * iw;
  const y = (v: number) => pad.t + ih - (v / yMax) * ih;

  const path = (d: (number | null)[]) => {
    let p = "";
    let started = false;
    d.forEach((v, i) => {
      if (v == null) return;
      p += `${started ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)} `;
      started = true;
    });
    return p;
  };

  useGSAP(
    () => {
      gsap.utils.toArray<SVGPathElement>(".lc-line").forEach((p, i) => {
        const len = p.getTotalLength();
        const dashed = p.getAttribute("data-dashed") === "1";
        if (dashed) {
          gsap.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.8, delay: 0.5 + i * 0.15 });
        } else {
          gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", delay: 0.3 + i * 0.15 });
        }
      });
    },
    { scope: ref },
  );

  const ticks = [0, 20, 40, 60, 80, 100].map((t) => (t / 100) * yMax);

  return (
    <div className="relative font-variant-numeric tabular-nums">
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - rect.left) / rect.width) * W;
          const i = Math.round(((px - pad.l) / iw) * (labels.length - 1));
          setHover(Math.max(0, Math.min(labels.length - 1, i)));
        }}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#eef2f7" />
            <text x={pad.l - 6} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#94a3b8">{Math.round(t)}{suffix}</text>
          </g>
        ))}
        {labels.map((l, i) => (
          <text key={l} x={x(i)} y={H - 6} textAnchor="middle" fontSize="9" fill="#94a3b8">{l}</text>
        ))}
        <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="#cbd5e1" strokeDasharray="3 3" />
        {series.map((s) => (
          <g key={s.name}>
            <path className="lc-line" data-dashed={s.dashed ? 1 : 0} d={path(s.data)} fill="none" stroke={s.color} strokeWidth="2.2" strokeDasharray={s.dashed ? "5 4" : undefined} strokeLinecap="round" strokeLinejoin="round" />
            {s.dot &&
              s.data.map((v, i) => (v == null ? null : <circle key={i} cx={x(i)} cy={y(v)} r="2.8" fill="#fff" stroke={s.color} strokeWidth="1.8" />))}
            {s.data[hover] != null && <circle cx={x(hover)} cy={y(s.data[hover]!)} r="4.5" fill={s.color} stroke="#fff" strokeWidth="2" />}
          </g>
        ))}
      </svg>
      <div
        className="pointer-events-none absolute z-10 min-w-[104px] rounded-lg border border-slate-200 bg-white p-2 text-[10.5px] shadow-lg"
        style={{ left: `${Math.min(72, (x(hover) / W) * 100 + 2)}%`, top: "38%" }}
      >
        <div className="mb-1 font-semibold text-slate-700">{labels[hover]}</div>
        {series.filter((s) => s.data[hover] != null && s.name !== "Baseline").map((s) => (
          <div key={s.name} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-1 text-slate-500"><i className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />{s.name}</span>
            <b className="text-slate-800">{s.data[hover]}{suffix}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BarChart({ data, height = 180, keys }: {
  data: { label: string; values: number[] }[]; height?: number; keys: { name: string; color: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...data.flatMap((d) => d.values)) * 1.15;
  useGSAP(
    () => {
      gsap.fromTo(".bc-bar", { scaleY: 0, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.9, ease: "back.out(1.2)", stagger: 0.04, delay: 0.3 });
    },
    { scope: ref },
  );
  return (
    <div ref={ref}>
      <div className="flex items-end gap-3 border-b border-slate-100 px-1" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="flex h-full flex-1 items-end justify-center gap-1">
            {d.values.map((v, i) => (
              <div key={i} title={`${keys[i].name}: ${v}`} className="bc-bar w-full max-w-[22px] rounded-t-md transition hover:opacity-80" style={{ height: `${(v / max) * 100}%`, background: keys[i].color }} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-3 px-1">
        {data.map((d) => (
          <div key={d.label} className="flex-1 text-center text-[10.5px] text-slate-400">{d.label}</div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-4 text-[11px] text-slate-500">
        {keys.map((k) => (
          <span key={k.name} className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm" style={{ background: k.color }} />{k.name}</span>
        ))}
      </div>
    </div>
  );
}
