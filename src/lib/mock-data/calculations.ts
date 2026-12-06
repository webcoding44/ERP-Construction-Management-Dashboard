import type { BudgetLine, DemoDataState, Project } from "./types";

export interface BudgetOverview {
  totalInRupees: number;
  utilizedInRupees: number;
  committedInRupees: number;
  remainingInRupees: number;
  utilizationPercent: number;
}

export interface DashboardOverview {
  activeProjects: number;
  completedProjects: number;
  delayedProjects: number;
  ongoingActivities: number;
  pendingApprovals: number;
  laborAttendancePercent: number;
  workersOnSite: number;
  openSafetyReports: number;
}

export interface TimelineSeries {
  labels: string[];
  baseline: (number | null)[];
  planned: (number | null)[];
  actual: (number | null)[];
  forecast: (number | null)[];
}

export interface ProjectPerformance {
  projectId: string;
  projectName: string;
  location: string;
  progress: number;
  scheduleStatus: string;
  budgetUtilizationPercent: number;
  activeActivities: number;
}

export const rupeesToCrores = (amount: number) => amount / 10_000_000;
export const rupeesToLakhs = (amount: number) => amount / 100_000;
const clampPercent = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

export function getProjectProgress(data: DemoDataState, project: Project) {
  if (project.status === "Completed") return 100;
  const activities = data.siteActivities.filter((activity) => activity.projectId === project.id);
  if (activities.length === 0) return project.progress;
  return clampPercent(activities.reduce((sum, activity) => sum + activity.progress, 0) / activities.length);
}

export function getBudgetOverview(data: DemoDataState): BudgetOverview {
  const totalInRupees = data.budgetLines.reduce((sum, line) => sum + line.allocatedAmountInRupees, 0);
  const utilizedInRupees = data.budgetLines.reduce((sum, line) => sum + line.spentAmountInRupees, 0);
  const committedInRupees = data.purchaseOrders
    .filter((order) => order.status === "Pending" || order.status === "Approved")
    .reduce((sum, order) => sum + order.lineItems.reduce((lineSum, line) => lineSum + line.quantity * line.unitPriceInRupees, 0), 0);
  return {
    totalInRupees,
    utilizedInRupees,
    committedInRupees,
    remainingInRupees: totalInRupees - utilizedInRupees - committedInRupees,
    utilizationPercent: totalInRupees === 0 ? 0 : Math.round((utilizedInRupees / totalInRupees) * 100),
  };
}

export function getDashboardOverview(data: DemoDataState): DashboardOverview {
  const attendanceCount = data.attendance.length;
  return {
    activeProjects: data.projects.filter((project) => project.status === "Active").length,
    completedProjects: data.projects.filter((project) => project.status === "Completed").length,
    delayedProjects: data.projects.filter((project) => project.status === "Active" && project.scheduleStatus === "Delayed").length,
    ongoingActivities: data.siteActivities.filter((activity) => activity.status !== "In Progress" || activity.progress < 100).length,
    pendingApprovals: data.approvalRequests.filter((request) => request.status === "Pending").length,
    laborAttendancePercent: attendanceCount === 0 ? 0 : Math.round((data.attendance.filter((record) => record.present).length / attendanceCount) * 100),
    workersOnSite: data.attendance.filter((record) => record.present).length,
    openSafetyReports: data.safetyReports.filter((report) => report.status !== "Closed").length,
  };
}

export function getProjectPerformance(data: DemoDataState): ProjectPerformance[] {
  return data.projects.map((project) => {
    const budget = data.budgetLines.filter((line) => line.projectId === project.id);
    const allocated = budget.reduce((sum, line) => sum + line.allocatedAmountInRupees, 0);
    const spent = budget.reduce((sum, line) => sum + line.spentAmountInRupees, 0);
    return {
      projectId: project.id,
      projectName: project.projectName,
      location: project.location,
      progress: getProjectProgress(data, project),
      scheduleStatus: project.status === "Completed" ? "Completed" : project.scheduleStatus,
      budgetUtilizationPercent: allocated === 0 ? 0 : Math.round((spent / allocated) * 100),
      activeActivities: data.siteActivities.filter((activity) => activity.projectId === project.id).length,
    };
  });
}

const timelineLabels = ["Jan'26", "Feb'26", "Mar'26", "Apr'26", "May'26", "Jun'26", "Jul'26", "Aug'26", "Sep'26"];
const historicalOffsets = [28, 21, 14, 7, 0];

export function getProjectTimeline(data: DemoDataState, projectId?: string): TimelineSeries {
  const projects = projectId ? data.projects.filter((project) => project.id === projectId) : data.projects.filter((project) => project.status === "Active");
  if (projects.length === 0) {
    return { labels: timelineLabels, baseline: timelineLabels.map(() => null), planned: timelineLabels.map(() => null), actual: timelineLabels.map(() => null), forecast: timelineLabels.map(() => null) };
  }

  const perProject = projects.map((project) => {
    const actualAtNow = getProjectProgress(data, project);
    const scheduleGap = project.scheduleStatus === "Delayed" ? 14 : project.scheduleStatus === "At Risk" ? 7 : -2;
    const plannedAtNow = clampPercent(actualAtNow + scheduleGap);
    const futureRate = project.scheduleStatus === "Delayed" ? 4 : project.scheduleStatus === "At Risk" ? 6 : 8;
    return {
      baseline: timelineLabels.map((_, index) => clampPercent(plannedAtNow - 25 + index * 6 + 4)),
      planned: timelineLabels.map((_, index) => clampPercent(plannedAtNow - 25 + index * 6)),
      actual: timelineLabels.map((_, index) => index > 4 ? null : clampPercent(actualAtNow - historicalOffsets[index])),
      forecast: timelineLabels.map((_, index) => index < 4 ? null : clampPercent(actualAtNow + (index - 4) * futureRate)),
    };
  });
  const average = (key: keyof Omit<TimelineSeries, "labels">, index: number): number | null => {
    const values = perProject.map((series) => series[key][index]).filter((value): value is number => value !== null);
    return values.length === 0 ? null : clampPercent(values.reduce((sum, value) => sum + value, 0) / values.length);
  };
  return {
    labels: timelineLabels,
    baseline: timelineLabels.map((_, index) => average("baseline", index)),
    planned: timelineLabels.map((_, index) => average("planned", index)),
    actual: timelineLabels.map((_, index) => average("actual", index)),
    forecast: timelineLabels.map((_, index) => average("forecast", index)),
  };
}

export function getBudgetCategories(data: DemoDataState) {
  const categories = new Map<string, { name: string; budgetInRupees: number; spentInRupees: number }>();
  data.budgetLines.forEach((line: BudgetLine) => {
    const item = categories.get(line.category) ?? { name: line.category, budgetInRupees: 0, spentInRupees: 0 };
    item.budgetInRupees += line.allocatedAmountInRupees;
    item.spentInRupees += line.spentAmountInRupees;
    categories.set(line.category, item);
  });
  return Array.from(categories.values());
}

export function getMonthlyBudgetSpend(data: DemoDataState) {
  const monthly = new Map<string, { month: string; plannedInRupees: number; actualInRupees: number }>();
  data.budgetPeriods.forEach((record) => {
    const item = monthly.get(record.month) ?? { month: record.month, plannedInRupees: 0, actualInRupees: 0 };
    item.plannedInRupees += record.plannedAmountInRupees;
    item.actualInRupees += record.actualAmountInRupees;
    monthly.set(record.month, item);
  });
  return Array.from(monthly.values()).sort((a, b) => a.month.localeCompare(b.month));
}

export function getSitePerformance(data: DemoDataState) {
  return data.projects
    .filter((project) => project.status === "Active")
    .map((project) => ({
      projectId: project.id,
      name: project.projectName,
      city: project.location,
      value: getProjectProgress(data, project),
    }))
    .sort((a, b) => b.value - a.value);
}

export function getMaterialStockStatus(material: DemoDataState["materials"][number]) {
  if (material.quantityInStock === 0) return "Out of Stock";
  if (material.quantityInStock < material.minimumStock) return "Low Stock";
  return "In Stock";
}

export function getInventoryValueInRupees(data: DemoDataState) {
  return data.materials.reduce((sum, material) => sum + material.quantityInStock * material.unitPriceInRupees, 0);
}

export function getPortfolioSuccessScore(data: DemoDataState) {
  const active = data.projects.filter((project) => project.status === "Active");
  if (active.length === 0) return 0;
  const score = active.reduce((sum, project) => {
    const scheduleScore = project.scheduleStatus === "On Track" ? 90 : project.scheduleStatus === "At Risk" ? 68 : 42;
    const progressScore = getProjectProgress(data, project);
    return sum + scheduleScore * 0.7 + progressScore * 0.3;
  }, 0) / active.length;
  return clampPercent(score);
}
