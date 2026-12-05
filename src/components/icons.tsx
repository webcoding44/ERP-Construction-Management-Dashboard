import {
  AlertTriangle, BarChart3, Boxes, Building2, CheckCircle2, CheckSquare, ClipboardList, Clock, FileText,
  FolderKanban, HardHat, LayoutDashboard, Settings, ShieldCheck, ShoppingCart, Sparkles, Truck, Users, Wallet,
  Construction, type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  projects: FolderKanban,
  site: HardHat,
  contractors: Users,
  materials: Boxes,
  po: ShoppingCart,
  budget: Wallet,
  reports: BarChart3,
  documents: FileText,
  approvals: CheckSquare,
  timesheet: Clock,
  safety: ShieldCheck,
  equipment: Truck,
  ai: Sparkles,
  settings: Settings,
  clipboard: ClipboardList,
  check: CheckCircle2,
  alert: AlertTriangle,
  crane: Construction,
  clock: Clock,
  users: Users,
  building: Building2,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = iconMap[name] ?? FolderKanban;
  return <C className={className} />;
}

export const toneBg: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-emerald-50 text-emerald-600",
  red: "bg-rose-50 text-rose-600",
  teal: "bg-teal-50 text-teal-600",
  orange: "bg-orange-50 text-orange-500",
  amber: "bg-amber-50 text-amber-500",
  purple: "bg-violet-50 text-violet-600",
  slate: "bg-slate-100 text-slate-600",
};
