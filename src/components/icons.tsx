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
  blue: "bg-[#edf3f7] text-[#315f82]",
  green: "bg-[#eaf4ef] text-[#216548]",
  red: "bg-[#f8ece9] text-[#a43e31]",
  teal: "bg-[#e9f3f1] text-[#397267]",
  orange: "bg-[#faf1e7] text-[#9a6427]",
  amber: "bg-[#f7f0df] text-[#94631e]",
  purple: "bg-[#f0edf6] text-[#64577d]",
  slate: "bg-[#f1f4f2] text-[#617068]",
};
