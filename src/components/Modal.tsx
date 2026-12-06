"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { X } from "lucide-react";

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.fromTo(box.current, { y: 24, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" });
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div role="presentation" className="fixed inset-0 z-50 grid place-items-center bg-[#17231d]/45 p-4 backdrop-blur-[3px]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} ref={box} className="w-full max-w-md rounded-[12px] border border-[#dfe6e1] bg-white p-5 shadow-[0_24px_70px_rgba(23,35,29,0.22)]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          <button aria-label={`Close ${title}`} onClick={onClose} className="rounded-[7px] p-1.5 text-[#617068] hover:bg-[#f1f4f2]"><X className="h-4 w-4" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="mb-3 block text-[11.5px] font-bold text-[#3f5047]">
      {label}
      <div className="mt-1.5 font-normal [&_input]:w-full [&_select]:w-full [&_input]:rounded-[7px] [&_select]:rounded-[7px] [&_input]:border [&_select]:border [&_input]:border-[#dfe6e1] [&_select]:border-[#dfe6e1] [&_input]:px-3 [&_select]:px-3 [&_input]:py-2 [&_select]:py-2 [&_input]:text-[12.5px] [&_select]:text-[12.5px] [&_input]:outline-none [&_select]:outline-none [&_input:focus]:border-[#315f82] [&_select:focus]:border-[#315f82] [&_input]:bg-white [&_select]:bg-white [&_input]:focus:ring-2 [&_select]:focus:ring-2 [&_input]:focus:ring-[#315f82]/10 [&_select]:focus:ring-[#315f82]/10">{children}</div>
    </label>
  );
}
