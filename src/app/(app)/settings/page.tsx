"use client";

import { useEffect, useState } from "react";
import { Btn, Card, CardHeader, PageHeader, Tabs } from "@/components/ui";
import { Field } from "@/components/Modal";

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className={`relative h-5 w-9 rounded-full transition ${on ? "bg-blue-600" : "bg-slate-300"}`}>
      <i className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
    </button>
  );
}

const preferenceStorageKey = "buildaxis-demo-preferences-v1";
const defaultPreferences = { email: true, push: true, sms: false, digest: true, ai: true, risk: true, twofa: false, dark: false };

function isPreferences(value: unknown): value is typeof defaultPreferences {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return Object.keys(defaultPreferences).every((key) => typeof candidate[key] === "boolean");
}

export default function SettingsPage() {
  const [tab, setTab] = useState("Profile");
  const [saved, setSaved] = useState(false);
  const [prefs, setPrefs] = useState(defaultPreferences);
  const [preferenceError, setPreferenceError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(preferenceStorageKey);
        if (!raw) return;
        const stored: unknown = JSON.parse(raw);
        if (!isPreferences(stored)) throw new Error("Saved settings have an invalid format.");
        setPrefs(stored);
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Could not load saved settings.";
        console.error("Could not load BuildAxis demo preferences.", error);
        setPreferenceError(message);
      }
    });
    return () => { active = false; };
  }, []);

  const flip = (k: keyof typeof prefs) => setPrefs({ ...prefs, [k]: !prefs[k] });
  const save = () => {
    try {
      window.localStorage.setItem(preferenceStorageKey, JSON.stringify(prefs));
      setPreferenceError(null);
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Could not save settings in this browser.";
      console.error("Could not save BuildAxis demo preferences.", error);
      setPreferenceError(message);
      setSaved(false);
    }
  };
  const rows: [keyof typeof prefs, string, string][] = tab === "Notifications"
    ? [["email", "Email notifications", "Approvals, RFIs and PO updates"], ["push", "Push notifications", "Real-time site alerts"], ["sms", "SMS alerts", "Critical safety incidents only"], ["digest", "Daily digest", "Morning summary of all projects"]]
    : [["ai", "AI recommendations", "Show predictive insights on dashboard"], ["risk", "Delay risk alerts", "Notify when predicted delay > 5 days"], ["twofa", "Two-factor authentication", "Require OTP at sign in"], ["dark", "Compact density", "Tighter tables and cards"]];

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your profile, company and preferences.">
        <Btn onClick={save}>{saved ? "✓ Saved" : "Save changes"}</Btn>
      </PageHeader>
      {preferenceError && <p role="alert" className="mb-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">Settings could not be saved or loaded: {preferenceError}</p>}
      <div className="mb-4" data-anim><Tabs tabs={["Profile", "Company", "Notifications", "Security & AI"]} value={tab} onChange={setTab} /></div>
      {tab === "Profile" && (
        <Card className="max-w-2xl p-5">
          <div className="mb-5 flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xl font-bold text-white">RS</div>
            <div><div className="font-bold text-slate-900">Raj Sharma</div><div className="text-xs text-slate-500">Project Manager</div></div>
          </div>
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Field label="Full name"><input defaultValue="Raj Sharma" /></Field>
            <Field label="Role"><input defaultValue="Project Manager" /></Field>
            <Field label="Email"><input defaultValue="raj.sharma@techx.in" /></Field>
            <Field label="Phone"><input defaultValue="+91 98765 43210" /></Field>
          </div>
        </Card>
      )}
      {tab === "Company" && (
        <Card className="max-w-2xl p-5">
          <div className="grid gap-x-4 sm:grid-cols-2">
            <Field label="Company name"><input defaultValue="TechX Construction Ltd." /></Field>
            <Field label="Office"><select defaultValue="Head Office"><option>Head Office</option><option>Mumbai Branch</option><option>Bengaluru Branch</option></select></Field>
            <Field label="GSTIN"><input defaultValue="27AABCT1234F1Z5" /></Field>
            <Field label="Currency"><select><option>INR (₹)</option><option>USD ($)</option></select></Field>
            <Field label="Time zone"><select><option>Asia/Kolkata (IST)</option></select></Field>
            <Field label="Fiscal year start"><select><option>April</option><option>January</option></select></Field>
          </div>
        </Card>
      )}
      {(tab === "Notifications" || tab === "Security & AI") && (
        <Card className="max-w-2xl">
          <CardHeader title={tab} />
          <ul className="divide-y divide-slate-100 px-4 pb-2">
            {rows.map(([k, t, d]) => (
              <li key={k} className="flex items-center justify-between py-3.5">
                <div><div className="text-[13px] font-semibold text-slate-800">{t}</div><div className="text-[11.5px] text-slate-500">{d}</div></div>
                <Toggle on={prefs[k]} onChange={() => flip(k)} />
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
