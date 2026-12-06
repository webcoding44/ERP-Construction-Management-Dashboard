import { getProjectTimeline, rupeesToCrores } from "./mock-data/calculations";
import { initialDemoData } from "./mock-data/seed";
import {
  selectAiInsights,
  selectAiPredictions,
  selectApprovalRows,
  selectBudgetCategoryRows,
  selectBudgetSummary,
  selectCalendarEvents,
  selectContractorRows,
  selectCriticalIssues,
  selectDashboardTasks,
  selectDailyLogRows,
  selectDocumentFolders,
  selectDocumentRows,
  selectEquipmentRows,
  selectMaterialRows,
  selectMonthlyBudgetRows,
  selectNotificationRows,
  selectPhaseRows,
  selectProjectRows,
  selectPurchaseOrderRows,
  selectRecentUpdates,
  selectReportKpis,
  selectReportRows,
  selectSafetyKpis,
  selectSafetyRows,
  selectSiteActivityRows,
  selectSiteWiseRows,
  selectStats,
  selectTimesheetRows,
  selectUpcomingDeadlines,
} from "./mock-data/selectors";

export type Tone = "red" | "amber" | "green" | "blue" | "slate" | "purple" | "orange";

export const nav = [
  { href: "/", label: "Project Dashboard", icon: "dashboard" },
  { href: "/projects", label: "Projects", icon: "projects" },
  { href: "/site-progress", label: "Site Progress", icon: "site" },
  { href: "/contractors", label: "Contractors", icon: "contractors" },
  { href: "/materials", label: "Materials", icon: "materials" },
  { href: "/purchase-orders", label: "Purchase Orders", icon: "po" },
  { href: "/budget", label: "Budget", icon: "budget" },
  { href: "/reports", label: "Reports & Analytics", icon: "reports" },
  { href: "/documents", label: "Documents", icon: "documents" },
  { href: "/approvals", label: "Approvals", icon: "approvals" },
  { href: "/timesheet", label: "Timesheet", icon: "timesheet" },
  { href: "/safety", label: "Safety & Quality", icon: "safety" },
  { href: "/equipment", label: "Equipment", icon: "equipment" },
  { href: "/ai-insights", label: "AI Insights", icon: "ai", badge: "Demo" },
  { href: "/settings", label: "Settings", icon: "settings" },
] as const;

export const stats = selectStats(initialDemoData);
export const budgetSummary = selectBudgetSummary(initialDemoData);
export const months = ["Jan'26", "Feb'26", "Mar'26", "Apr'26", "May'26", "Jun'26", "Jul'26", "Aug'26", "Sep'26"];
const initialTimeline = getProjectTimeline(initialDemoData);
export const timeline = {
  planned: initialTimeline.planned,
  actual: initialTimeline.actual,
  forecast: initialTimeline.forecast,
  baseline: initialTimeline.baseline,
};
export const siteWise = selectSiteWiseRows(initialDemoData);
export const quickLinks = [
  { label: "Projects", href: "/projects", icon: "projects", tone: "blue" },
  { label: "Site Progress", href: "/site-progress", icon: "site", tone: "teal" },
  { label: "Contractors", href: "/contractors", icon: "contractors", tone: "blue" },
  { label: "Materials", href: "/materials", icon: "materials", tone: "orange" },
  { label: "Purchase Orders", href: "/purchase-orders", icon: "po", tone: "amber" },
  { label: "Budget", href: "/budget", icon: "budget", tone: "blue" },
  { label: "Reports", href: "/reports", icon: "reports", tone: "orange" },
  { label: "AI Insights", href: "/ai-insights", icon: "ai", tone: "purple" },
] as const;
export const recentUpdates = selectRecentUpdates(initialDemoData);
export const issues = selectCriticalIssues(initialDemoData);
export const deadlines = selectUpcomingDeadlines(initialDemoData);
export const assistantChips = ["Project status summary", "Budget variance analysis", "Delay prediction", "Ask anything..."];

export type DashboardTask = ReturnType<typeof selectDashboardTasks>[number];
export const dashboardTasks = selectDashboardTasks(initialDemoData);

export type DashboardNotification = ReturnType<typeof selectNotificationRows>[number];
export const dashboardNotifications = selectNotificationRows(initialDemoData);

export type ApprovalRequest = ReturnType<typeof selectApprovalRows>[number];
export const approvalRequests = selectApprovalRows(initialDemoData);

export const calendarEvents = selectCalendarEvents(initialDemoData);
export const reminders = deadlines.map((deadline) => ({ text: `${deadline.title} – ${deadline.project}`, time: deadline.date }));

export const projects = selectProjectRows(initialDemoData);
export const phases = selectPhaseRows(initialDemoData);
export const dailyLogs = selectDailyLogRows(initialDemoData);
export const siteActivities = selectSiteActivityRows(initialDemoData);
export const contractors = selectContractorRows(initialDemoData);
export const materials = selectMaterialRows(initialDemoData);
export const purchaseOrders = selectPurchaseOrderRows(initialDemoData);
export const budgetCategories = selectBudgetCategoryRows(initialDemoData);
export const monthlySpend = selectMonthlyBudgetRows(initialDemoData);

export const reportList = selectReportRows(initialDemoData);
export const reportKpis = selectReportKpis(initialDemoData);
export const folders = selectDocumentFolders(initialDemoData);
export const documents = selectDocumentRows(initialDemoData);

export const timesheetDays = ["Mon 18", "Tue 19", "Wed 20", "Thu 21", "Fri 22", "Sat 23", "Sun 24"];
export const timesheet = selectTimesheetRows(initialDemoData);
export const safetyKpis = selectSafetyKpis(initialDemoData);
export const incidents = selectSafetyRows(initialDemoData);
export const inspections = initialDemoData.inspections.map((inspection) => ({
  ...inspection,
  name: inspection.title,
  site: initialDemoData.projects.find((project) => project.id === inspection.projectId)?.projectName ?? "Unassigned",
  date: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" }).format(new Date(`${inspection.date}T12:00:00Z`)),
}));
export const equipment = selectEquipmentRows(initialDemoData);

export const aiInsights = selectAiInsights(initialDemoData);
export const aiPredictions = selectAiPredictions(initialDemoData);
export const searchIndex = [
  ...nav.map((item) => ({ label: item.label, href: item.href, kind: "Page" })),
  ...initialDemoData.projects.map((project) => ({ label: project.projectName, href: "/projects", kind: "Project" })),
  ...initialDemoData.contractors.map((contractor) => ({ label: contractor.companyName, href: "/contractors", kind: "Contractor" })),
  ...initialDemoData.employees.map((employee) => ({ label: employee.name, href: "/timesheet", kind: "Employee" })),
  ...initialDemoData.materials.map((material) => ({ label: material.name, href: "/materials", kind: "Material" })),
  ...initialDemoData.purchaseOrders.map((order) => ({
    label: `${order.id} – ${initialDemoData.suppliers.find((supplier) => supplier.id === order.supplierId)?.companyName ?? "Supplier"}`,
    href: "/purchase-orders",
    kind: "PO",
  })),
  ...initialDemoData.documents.map((document) => ({ label: document.name, href: "/documents", kind: "Document" })),
];

export function toneFor(status: string): Tone {
  const value = status.toLowerCase();
  if (["on track", "completed", "active", "approved", "delivered", "pass", "closed", "in stock", "in use", "low", "green"].includes(value)) return "green";
  if (["at risk", "medium", "pending", "in review", "under review", "low stock", "idle", "rework", "in progress"].includes(value)) return "amber";
  if (["delayed", "high", "fail", "open", "out of stock", "critical", "rejected", "maintenance"].includes(value)) return "red";
  if (["draft", "on hold", "not started", "to do"].includes(value)) return "slate";
  return "blue";
}

export const projectPortfolioValueInCrores = initialDemoData.projects.reduce((sum, project) => sum + rupeesToCrores(project.totalBudgetInRupees), 0);
