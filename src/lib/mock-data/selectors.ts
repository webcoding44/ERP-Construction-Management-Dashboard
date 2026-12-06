import {
  getBudgetCategories,
  getBudgetOverview,
  getDashboardOverview,
  getInventoryValueInRupees,
  getMaterialStockStatus,
  getMonthlyBudgetSpend,
  getPortfolioSuccessScore,
  getProjectPerformance,
  getProjectProgress,
  getProjectTimeline,
  getSitePerformance,
  rupeesToCrores,
  rupeesToLakhs,
} from "./calculations";
import { DEMO_REFERENCE_DATE } from "./seed";
import type { DemoDataState, Notification, Project } from "./types";

const dateValue = (value: string) => new Date(`${value.slice(0, 10)}T12:00:00.000Z`);
export const formatShortDate = (value: string) => new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" }).format(dateValue(value));
export const formatDate = (value: string) => new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" }).format(dateValue(value));
export const formatMonthYear = (value: string) => new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(dateValue(value));
const projectById = (data: DemoDataState, id: string) => data.projects.find((project) => project.id === id);
const employeeById = (data: DemoDataState, id: string) => data.employees.find((employee) => employee.id === id);
const supplierById = (data: DemoDataState, id: string) => data.suppliers.find((supplier) => supplier.id === id);

export function selectProjectRows(data: DemoDataState) {
  return data.projects.map((project) => ({
    id: project.id,
    projectCode: project.projectCode,
    name: project.projectName,
    location: project.location,
    type: project.type,
    client: project.client,
    manager: employeeById(data, project.projectManagerId)?.name ?? "Unassigned",
    managerId: project.projectManagerId,
    status: project.status === "Completed" ? "Completed" : project.scheduleStatus,
    scheduleStatus: project.scheduleStatus,
    progress: getProjectProgress(data, project),
    budget: Number(rupeesToCrores(project.totalBudgetInRupees).toFixed(2)),
    spent: Number(rupeesToCrores(project.spentAmountInRupees).toFixed(2)),
    budgetInRupees: project.totalBudgetInRupees,
    spentInRupees: project.spentAmountInRupees,
    start: formatMonthYear(project.startDate),
    end: formatMonthYear(project.expectedEndDate),
    endDate: project.expectedEndDate,
    team: project.teamSize,
    priority: project.priority,
    lifecycle: project.status,
  }));
}

export function selectContractorRows(data: DemoDataState) {
  return data.contractors.map((contractor) => ({
    id: contractor.id,
    name: contractor.companyName,
    trade: contractor.specialization,
    contactPerson: contractor.contactPerson,
    email: contractor.email,
    phone: contractor.phone,
    projects: contractor.projectIds.filter((id) => projectById(data, id)?.status === "Active").length,
    projectIds: contractor.projectIds,
    value: Number(rupeesToCrores(contractor.contractValueInRupees).toFixed(2)),
    rating: contractor.rating,
    workers: contractor.workers,
    status: contractor.status,
    compliance: contractor.compliance,
  }));
}

export function selectMaterialRows(data: DemoDataState) {
  return data.materials.map((material) => ({
    ...material,
    sku: material.id,
    stock: material.quantityInStock,
    reorder: material.minimumStock,
    price: material.unitPriceInRupees,
    supplier: supplierById(data, material.supplierId)?.companyName ?? "Unknown supplier",
    site: projectById(data, material.projectId)?.projectName ?? "Unassigned",
    status: getMaterialStockStatus(material),
  }));
}

export function selectPurchaseOrderRows(data: DemoDataState) {
  return data.purchaseOrders.map((order) => {
    const lineSummary = order.lineItems.map((line) => {
      const material = data.materials.find((item) => item.id === line.materialId);
      return `${material?.name ?? "Unknown material"} – ${line.quantity} ${material?.unit ?? "units"}`;
    }).join(", ");
    const amount = order.lineItems.reduce((sum, line) => sum + line.quantity * line.unitPriceInRupees, 0);
    return {
      id: order.id,
      vendor: supplierById(data, order.supplierId)?.companyName ?? "Unknown supplier",
      supplierId: order.supplierId,
      project: projectById(data, order.projectId)?.projectName ?? "Unassigned",
      projectId: order.projectId,
      items: lineSummary,
      amount: Number(rupeesToLakhs(amount).toFixed(2)),
      amountInRupees: amount,
      date: formatDate(order.orderDate),
      delivery: formatDate(order.expectedDeliveryDate),
      status: order.status,
      requestedByEmployeeId: order.requestedByEmployeeId,
      lineItems: order.lineItems,
    };
  });
}

export function selectApprovalRows(data: DemoDataState) {
  return data.approvalRequests.map((request) => {
    const amount = request.amountInRupees === 0
      ? "—"
      : request.amountInRupees >= 10_000_000
        ? `₹${rupeesToCrores(request.amountInRupees).toFixed(2)} Cr`
        : `₹${rupeesToLakhs(request.amountInRupees).toFixed(1)} L`;
    return {
      id: request.id,
      ref: request.requestCode,
      title: request.title,
      project: projectById(data, request.projectId)?.projectName ?? "Unassigned",
      projectId: request.projectId,
      requester: employeeById(data, request.requestedByEmployeeId)?.name ?? "Unassigned",
      requesterId: request.requestedByEmployeeId,
      type: request.type,
      amount,
      amountInRupees: request.amountInRupees,
      priority: request.priority,
      status: request.status.toLowerCase(),
      entityId: request.entityId,
    };
  });
}

export function selectDashboardTasks(data: DemoDataState) {
  return data.tasks.map((task) => ({
    id: task.id,
    title: task.title,
    project: projectById(data, task.projectId)?.projectName ?? "Unassigned",
    projectId: task.projectId,
    priority: task.priority,
    done: task.status === "Done",
    status: task.status,
    dueDate: task.dueDate,
    assignedToEmployeeId: task.assignedToEmployeeId,
  }));
}

export function selectNotificationRows(data: DemoDataState) {
  return data.notifications.map((notification) => ({
    ...notification,
    time: notification.createdAt.slice(0, 10) === DEMO_REFERENCE_DATE
      ? new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(new Date(notification.createdAt))
      : formatShortDate(notification.createdAt),
  }));
}

export function selectCalendarEvents(data: DemoDataState): Record<string, string> {
  const events = new Map<string, string[]>();
  const add = (date: string, title: string) => events.set(date, [...(events.get(date) ?? []), title]);
  data.tasks.filter((task) => task.status !== "Done").forEach((task) => {
    const project = projectById(data, task.projectId);
    add(task.dueDate, `${task.title}${project ? ` – ${project.projectName}` : ""}`);
  });
  data.siteActivities.forEach((activity) => {
    const project = projectById(data, activity.projectId);
    add(activity.expectedEndDate, `${activity.title}${project ? ` – ${project.projectName}` : ""}`);
  });
  data.projects.filter((project) => project.status === "Active").forEach((project) => add(project.expectedEndDate, `${project.projectName} – project milestone`));
  return Object.fromEntries(Array.from(events, ([date, titles]) => [date, titles.slice(0, 3).join(" · ")]));
}

export function selectBudgetCategoryRows(data: DemoDataState) {
  const colors = ["#2563eb", "#14b8a6", "#f59e0b", "#8b5cf6", "#ef4444", "#64748b"];
  return getBudgetCategories(data).map((category, index) => ({
    name: category.name,
    budget: Number(rupeesToCrores(category.budgetInRupees).toFixed(2)),
    spent: Number(rupeesToCrores(category.spentInRupees).toFixed(2)),
    color: colors[index % colors.length],
  }));
}

export function selectMonthlyBudgetRows(data: DemoDataState) {
  return getMonthlyBudgetSpend(data).map((month) => ({
    m: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(dateValue(`${month.month}-01`)),
    planned: Number(rupeesToCrores(month.plannedInRupees).toFixed(2)),
    actual: Number(rupeesToCrores(month.actualInRupees).toFixed(2)),
  }));
}

export function selectSiteWiseRows(data: DemoDataState) {
  const colors = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];
  const hues = ["from-emerald-400 to-emerald-600", "from-blue-400 to-blue-600", "from-amber-400 to-orange-500", "from-rose-400 to-red-500", "from-violet-400 to-purple-600"];
  return getSitePerformance(data).slice(0, 5).map((site, index) => ({
    name: site.name,
    city: site.city,
    value: site.value,
    color: colors[index % colors.length],
    hue: hues[index % hues.length],
  }));
}

export function selectRecentUpdates(data: DemoDataState) {
  return data.siteActivities.slice(0, 6).map((activity, index) => ({
    title: projectById(data, activity.projectId)?.projectName ?? "Unassigned project",
    text: activity.latestUpdate,
    time: `${String(10 - Math.floor(index / 2)).padStart(2, "0")}:${index % 2 === 0 ? "30" : "15"} AM`,
    tone: activity.status === "Delayed" ? "orange" : activity.progress > 60 ? "green" : "blue",
  }));
}

export function selectCriticalIssues(data: DemoDataState) {
  const safety = data.safetyReports.filter((report) => report.status !== "Closed").map((report) => ({
    title: report.title,
    project: projectById(data, report.projectId)?.projectName ?? "Unassigned",
    sev: report.severity,
  }));
  const delayedProjects = data.projects.filter((project) => project.status === "Active" && project.scheduleStatus === "Delayed").map((project) => ({
    title: "Schedule recovery plan required",
    project: project.projectName,
    sev: "High",
  }));
  const stockIssues = data.materials.filter((material) => material.quantityInStock < material.minimumStock).map((material) => ({
    title: `Low stock – ${material.name}`,
    project: projectById(data, material.projectId)?.projectName ?? "Warehouse",
    sev: "Medium",
  }));
  return [...safety, ...delayedProjects, ...stockIssues].slice(0, 6);
}

export function selectUpcomingDeadlines(data: DemoDataState) {
  const reference = dateValue(DEMO_REFERENCE_DATE).getTime();
  const tasks = data.tasks.filter((task) => task.status !== "Done" && dateValue(task.dueDate).getTime() >= reference).map((task) => ({
    title: task.title,
    project: projectById(data, task.projectId)?.projectName ?? "Unassigned",
    date: formatShortDate(task.dueDate),
    dueDate: task.dueDate,
  }));
  const projects = data.projects.filter((project) => project.status === "Active" && dateValue(project.expectedEndDate).getTime() >= reference).map((project) => ({
    title: "Project completion milestone",
    project: project.projectName,
    date: formatShortDate(project.expectedEndDate),
    dueDate: project.expectedEndDate,
  }));
  return [...tasks, ...projects].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5).map((deadline, index) => ({
    ...deadline,
    tag: index < 2 ? "Due soon" : "",
  }));
}

export function selectPhaseRows(data: DemoDataState, projectId = data.projects[0]?.id) {
  const phaseNames = ["Excavation & Foundation", "Structural Frame", "Masonry & Plastering", "MEP Works", "Facade & External", "Finishing & Handover"];
  return phaseNames.map((name) => {
    const activities = data.siteActivities.filter((activity) => activity.projectId === projectId && activity.phase === name);
    const progress = activities.length === 0 ? 0 : Math.round(activities.reduce((sum, activity) => sum + activity.progress, 0) / activities.length);
    return { name, progress, status: progress === 100 ? "Completed" : progress === 0 ? "Not Started" : "In Progress" };
  });
}

export function selectDailyLogRows(data: DemoDataState) {
  return data.dailyLogs.map((log, index) => {
    const activity = data.siteActivities.find((item) => item.id === log.activityId);
    return {
      time: `${String(10 - Math.floor(index / 2)).padStart(2, "0")}:${index % 2 === 0 ? "30" : "15"} AM`,
      site: activity ? projectById(data, activity.projectId)?.projectName ?? "Unassigned" : "Unassigned",
      author: employeeById(data, log.authorEmployeeId)?.name ?? "Unassigned",
      text: log.text,
      weather: log.weather,
    };
  });
}

export function selectSiteActivityRows(data: DemoDataState) {
  return data.siteActivities.map((activity) => ({
    id: activity.id,
    activity: activity.title,
    site: projectById(data, activity.projectId)?.projectName ?? "Unassigned",
    projectId: activity.projectId,
    crew: activity.crewSize,
    status: activity.status,
    progress: activity.progress,
    expectedEndDate: activity.expectedEndDate,
  }));
}

export function selectTimesheetRows(data: DemoDataState, weekStartDate = "2026-05-18") {
  return data.timesheets.filter((timesheet) => timesheet.weekStartDate === weekStartDate).map((timesheet) => {
    const employee = employeeById(data, timesheet.employeeId);
    return {
      id: timesheet.id,
      name: employee?.name ?? "Unassigned",
      role: employee?.role ?? "Employee",
      site: projectById(data, timesheet.projectId)?.projectName ?? "Unassigned",
      projectId: timesheet.projectId,
      hours: timesheet.dailyHours,
      submitted: timesheet.submitted,
    };
  });
}

export function selectTimesheetDayLabels(weekStartDate: string) {
  const start = dateValue(weekStartDate);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(date.getUTCDate() + index);
    const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" }).format(date);
    return `${weekday} ${date.getUTCDate()}`;
  });
}

export function selectEquipmentRows(data: DemoDataState) {
  return data.equipment.map((equipment) => ({
    ...equipment,
    site: projectById(data, equipment.projectId)?.projectName ?? "Unassigned",
    util: equipment.utilization,
    next: formatShortDate(equipment.nextServiceDate),
    operator: equipment.operatorEmployeeId ? employeeById(data, equipment.operatorEmployeeId)?.name ?? "Unassigned" : "—",
  }));
}

export function selectSafetyRows(data: DemoDataState) {
  return data.safetyReports.map((report) => ({
    ...report,
    title: report.title,
    site: projectById(data, report.projectId)?.projectName ?? "Unassigned",
    sev: report.severity,
    date: formatShortDate(report.date),
  }));
}

export function selectInspectionRows(data: DemoDataState) {
  return data.inspections.map((inspection) => ({
    ...inspection,
    name: inspection.title,
    site: projectById(data, inspection.projectId)?.projectName ?? "Unassigned",
    date: formatShortDate(inspection.date),
  }));
}

export function selectDocumentRows(data: DemoDataState) {
  return data.documents.map((document) => ({
    ...document,
    project: projectById(data, document.projectId)?.projectName ?? "Unassigned",
    by: employeeById(data, document.ownerEmployeeId)?.name ?? "Unassigned",
    date: formatShortDate(document.updatedAt),
  }));
}

export function selectDocumentFolders(data: DemoDataState) {
  const folders = ["Drawings & Plans", "Contracts", "Permits & Approvals", "RFIs", "Invoices", "Site Photos", "Project Files"];
  const colors = ["text-blue-600 bg-blue-50", "text-emerald-600 bg-emerald-50", "text-amber-600 bg-amber-50", "text-purple-600 bg-purple-50", "text-rose-600 bg-rose-50", "text-teal-600 bg-teal-50", "text-slate-600 bg-slate-100"];
  return folders.map((name, index) => ({ name, files: data.documents.filter((document) => document.folder === name).length, color: colors[index] }));
}

export function selectReportRows(data: DemoDataState) {
  return data.reports.map((report) => ({
    ...report,
    owner: employeeById(data, report.ownerEmployeeId)?.name ?? "Unassigned",
    date: formatShortDate(report.createdAt),
  }));
}

export function selectReportKpis(data: DemoDataState) {
  const active = data.projects.filter((project) => project.status === "Active");
  const performance = getProjectPerformance(data).filter((project) => project.scheduleStatus !== "Completed");
  const progress = performance.length === 0 ? 0 : performance.reduce((sum, project) => sum + project.progress, 0) / performance.length;
  const planned = getProjectTimeline(data).planned[4] ?? progress;
  const earnedValue = active.reduce((sum, project) => sum + project.totalBudgetInRupees * getProjectProgress(data, project) / 100, 0);
  const actualCost = active.reduce((sum, project) => sum + project.spentAmountInRupees, 0);
  const failCount = data.inspections.filter((inspection) => inspection.result === "Fail" || inspection.result === "Rework").length;
  const scheduleIndex = planned === 0 ? 0 : progress / planned;
  const costIndex = actualCost === 0 ? 0 : earnedValue / actualCost;
  const reworkRate = data.inspections.length === 0 ? 0 : (failCount / data.inspections.length) * 100;
  return [
    { label: "Schedule Performance Index", value: scheduleIndex.toFixed(2), note: scheduleIndex >= 1 ? "At or ahead of plan" : "Behind plan", tone: scheduleIndex >= 1 ? "green" : "amber" },
    { label: "Cost Performance Index", value: costIndex.toFixed(2), note: costIndex >= 1 ? "Earned value exceeds spend" : "Spend exceeds earned value", tone: costIndex >= 1 ? "green" : "amber" },
    { label: "Labor Attendance", value: `${getDashboardOverview(data).laborAttendancePercent}%`, note: "From daily attendance records", tone: "blue" },
    { label: "Inspection Rework Rate", value: `${reworkRate.toFixed(1)}%`, note: `${failCount} of ${data.inspections.length} inspections need follow-up`, tone: reworkRate > 10 ? "amber" : "green" },
  ];
}

export function selectSafetyKpis(data: DemoDataState) {
  const open = data.safetyReports.filter((report) => report.status !== "Closed").length;
  const compliance = data.contractors.length === 0 ? 0 : Math.round(data.contractors.reduce((sum, contractor) => sum + contractor.compliance, 0) / data.contractors.length);
  const totalInspections = data.inspections.length;
  const passed = data.inspections.filter((inspection) => inspection.result === "Pass").length;
  const passRate = totalInspections === 0 ? 0 : Math.round((passed / totalInspections) * 1000) / 10;
  const lostTimeIncidents = data.safetyReports.filter((report) => report.lostTimeIncident);
  const latestLostTimeIncident = lostTimeIncidents.reduce<string | null>((latest, report) => !latest || report.date > latest ? report.date : latest, null);
  const daysWithoutLostTimeIncident = latestLostTimeIncident
    ? Math.max(0, Math.floor((Date.parse(`${DEMO_REFERENCE_DATE}T12:00:00.000Z`) - Date.parse(`${latestLostTimeIncident}T12:00:00.000Z`)) / 86_400_000))
    : null;
  return [
    { label: "Days Without Lost-Time Incident", value: daysWithoutLostTimeIncident === null ? "Not recorded" : String(daysWithoutLostTimeIncident), tone: daysWithoutLostTimeIncident === null ? "slate" : "green" },
    { label: "Open Incidents", value: String(open), tone: "orange" },
    { label: "Safety Compliance", value: `${compliance}%`, tone: "blue" },
    { label: "Quality Pass Rate", value: `${passRate}%`, tone: "purple" },
  ];
}

export function selectLaborProductivityRows(data: DemoDataState) {
  const week = data.timesheets.filter((timesheet) => timesheet.weekStartDate === "2026-05-18");
  const groups = [
    { label: "Civil", roles: ["Site Engineer", "Foreman"] },
    { label: "Planning", roles: ["Planning Engineer", "Quantity Surveyor"] },
    { label: "Safety", roles: ["Safety Officer"] },
    { label: "Electrical", roles: ["Electrician"] },
    { label: "Design", roles: ["Architect"] },
    { label: "Equipment", roles: ["Crane Operator"] },
  ];
  return groups.map((group) => {
    const records = week.filter((timesheet) => group.roles.includes(employeeById(data, timesheet.employeeId)?.role ?? ""));
    const target = records.length * 48;
    const actual = records.reduce((sum, timesheet) => sum + timesheet.dailyHours.reduce((hours, day) => hours + day, 0), 0);
    return { label: group.label, values: [100, target === 0 ? 0 : Math.min(100, Math.round((actual / target) * 100))] };
  });
}

export function selectAiInsights(data: DemoDataState) {
  const lowStock = data.materials.filter((material) => material.quantityInStock < material.minimumStock);
  const delayed = data.projects.filter((project) => project.status === "Active" && project.scheduleStatus === "Delayed");
  const openSafety = data.safetyReports.filter((report) => report.status !== "Closed");
  const topMaterial = lowStock[0];
  const topDelay = delayed[0];
  const topSafety = openSafety[0];
  const insights = [
    {
      title: topMaterial ? `${topMaterial.name} is below its reorder point` : "Material stock is within reorder limits",
      body: topMaterial ? `${topMaterial.quantityInStock} ${topMaterial.unit} remain against a minimum of ${topMaterial.minimumStock}. Supplier: ${supplierById(data, topMaterial.supplierId)?.companyName ?? "not assigned"}.` : "All stocked materials are above their minimum quantity.",
      impact: topMaterial ? "High" : "Low",
      evidenceCount: lowStock.length,
      tone: topMaterial ? "red" : "blue",
      category: "Procurement",
    },
    {
      title: topDelay ? `${topDelay.projectName} is behind its baseline` : "Active projects are tracking to schedule",
      body: topDelay ? `${topDelay.progress}% complete, with ${topDelay.scheduleStatus.toLowerCase()} status. Review the linked field activities and recovery tasks.` : "No delayed active projects appear in the current demo records.",
      impact: topDelay ? "High" : "Low",
      evidenceCount: delayed.length,
      tone: topDelay ? "red" : "green",
      category: "Schedule",
    },
    {
      title: topSafety ? "Open safety actions need follow-up" : "No open safety actions",
      body: topSafety ? `${topSafety.title} remains ${topSafety.status.toLowerCase()} at ${projectById(data, topSafety.projectId)?.projectName ?? "a project site"}.` : "All recorded safety reports are closed.",
      impact: topSafety?.severity === "High" ? "High" : "Medium",
      evidenceCount: openSafety.length,
      tone: topSafety?.severity === "High" ? "red" : "amber",
      category: "Safety",
    },
  ];
  return insights;
}

export function selectAiPredictions(data: DemoDataState) {
  return data.projects.filter((project) => project.status === "Active").slice(0, 6).map((project) => ({
    name: project.projectName,
    score: getPortfolioSuccessScore({ ...data, projects: [project] }),
    delay: project.scheduleStatus === "On Track" ? "On time" : `${Math.max(3, Math.round((100 - project.progress) * (project.scheduleStatus === "Delayed" ? 0.35 : 0.18)))} days`,
  }));
}

export function selectBudgetSummary(data: DemoDataState) {
  const overview = getBudgetOverview(data);
  return {
    total: rupeesToCrores(overview.totalInRupees),
    utilized: rupeesToCrores(overview.utilizedInRupees),
    committed: rupeesToCrores(overview.committedInRupees),
    balance: rupeesToCrores(overview.remainingInRupees),
    percent: overview.utilizationPercent,
  };
}

export function selectStats(data: DemoDataState) {
  const overview = getDashboardOverview(data);
  return [
    { label: "Total Active Projects", value: overview.activeProjects, suffix: "", delta: "Portfolio demo records", up: true, good: true, tone: "blue", icon: "clipboard" },
    { label: "Completed Projects", value: overview.completedProjects, suffix: "", delta: "Portfolio demo records", up: true, good: true, tone: "green", icon: "check" },
    { label: "Delayed Projects", value: overview.delayedProjects, suffix: "", delta: "Schedule status", up: false, good: false, tone: "red", icon: "alert" },
    { label: "Ongoing Site Activities", value: overview.ongoingActivities, suffix: "", delta: "Field work items", up: true, good: true, tone: "teal", icon: "crane" },
    { label: "Pending Approvals", value: overview.pendingApprovals, suffix: "", delta: "Requests waiting for review", up: false, good: false, tone: "orange", icon: "clock" },
    { label: "Labor Attendance", value: overview.laborAttendancePercent, suffix: "%", delta: `${overview.workersOnSite} of ${data.attendance.length} recorded`, up: true, good: true, tone: "purple", icon: "users" },
  ];
}

export function selectSearchIndex(data: DemoDataState, nav: readonly { href: string; label: string }[]) {
  return [
    ...nav.map((item) => ({ label: item.label, href: item.href, kind: "Page" })),
    ...data.projects.map((project) => ({ label: project.projectName, href: "/projects", kind: "Project" })),
    ...data.contractors.map((contractor) => ({ label: contractor.companyName, href: "/contractors", kind: "Contractor" })),
    ...data.employees.map((employee) => ({ label: employee.name, href: "/timesheet", kind: "Employee" })),
    ...data.materials.map((material) => ({ label: material.name, href: "/materials", kind: "Material" })),
    ...data.purchaseOrders.map((order) => ({ label: `${order.id} – ${supplierById(data, order.supplierId)?.companyName ?? "Supplier"}`, href: "/purchase-orders", kind: "PO" })),
    ...data.documents.map((document) => ({ label: document.name, href: "/documents", kind: "Document" })),
  ];
}

export function selectProjectDetails(data: DemoDataState, project: Project) {
  const manager = employeeById(data, project.projectManagerId);
  const contractors = project.contractorIds.map((id) => data.contractors.find((contractor) => contractor.id === id)).filter((contractor) => contractor !== undefined);
  return {
    project,
    manager: manager?.name ?? "Unassigned",
    contractors,
    activities: data.siteActivities.filter((activity) => activity.projectId === project.id),
    tasks: data.tasks.filter((task) => task.projectId === project.id),
  };
}

export function selectInventorySummary(data: DemoDataState) {
  return {
    itemCount: data.materials.length,
    lowStockCount: data.materials.filter((material) => material.quantityInStock < material.minimumStock).length,
    valueInCrores: rupeesToCrores(getInventoryValueInRupees(data)),
  };
}

export function selectEmployeeNames(data: DemoDataState) {
  return data.employees.map((employee) => ({ id: employee.id, name: employee.name }));
}

export function selectNotificationUnreadCount(notifications: Notification[]) {
  return notifications.filter((notification) => !notification.read).length;
}
