"use client";

import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Animates every [data-anim] card and .bar-fill inside on route change. */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-anim]",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.05, clearProps: "transform,opacity" },
      );
      gsap.fromTo(
        ".bar-fill",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.9, ease: "power2.out", delay: 0.25, clearProps: "transform" },
      );
    },
    { scope: ref, dependencies: [pathname] },
  );

  return <div ref={ref}>{children}</div>;
}

export function CountUp({ to, suffix = "", decimals = 0, prefix = "" }: { to: number; suffix?: string; decimals?: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const o = { v: 0 };
      gsap.to(o, {
        v: to,
        duration: 1.3,
        ease: "power2.out",
        delay: 0.2,
        onUpdate: () => {
          if (ref.current) ref.current.textContent = `${prefix}${o.v.toFixed(decimals)}${suffix}`;
        },
      });
    },
    { dependencies: [to] },
  );
  return <span ref={ref}>{`${prefix}${to.toFixed(decimals)}${suffix}`}</span>;
}
