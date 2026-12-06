import {
  getBudgetOverview as calculateBudgetOverview,
  getDashboardOverview as calculateDashboardOverview,
  getProjectPerformance as calculateProjectPerformance,
} from "./calculations";
import { DEMO_REFERENCE_DATE, initialDemoData } from "./seed";
import type {
  ApprovalRequest,
  BudgetPeriodRecord,
  DemoDataState,
  Equipment,
  Material,
  Notification,
  Project,
  ProjectDocument,
  PurchaseOrder,
  SafetyReport,
  SiteActivity,
  Task,
  Timesheet,
} from "./types";

export const DEMO_STORAGE_KEY = "buildaxis-demo-data-v1";
const SIMULATED_DELAY_MS = 70;

export interface DemoSnapshot {
  data: DemoDataState;
  lastUpdated: string;
}

export interface CreateProjectInput {
  projectName: string;
  location: string;
  type: string;
  totalBudgetInRupees: number;
  priority: Project["priority"];
}

export interface CreateTaskInput {
  title: string;
  projectId: string;
  assignedToEmployeeId: string;
  priority: Task["priority"];
  dueDate: string;
}

export interface CreatePurchaseOrderInput {
  projectId: string;
  supplierId: string;
  materialId: string;
  quantity: number;
  requestedByEmployeeId: string;
}

export interface CreateApprovalInput {
  title: string;
  projectId: string;
  requestedByEmployeeId: string;
  type: string;
  amountInRupees: number;
  priority: ApprovalRequest["priority"];
}

export interface CreateSafetyReportInput {
  title: string;
  projectId: string;
  reportedByEmployeeId: string;
  severity: SafetyReport["severity"];
  lostTimeIncident: boolean;
}

const delay = () => new Promise<void>((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
const nextNumber = (values: string[], prefix: string) => values.reduce((max, value) => {
  const parsed = Number(value.replace(prefix, ""));
  return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
}, 0) + 1;
const getNextRecordId = (values: string[], prefix: string, digits = 3) => `${prefix}${String(nextNumber(values, prefix)).padStart(digits, "0")}`;
const dateAfter = (date: string, days: number) => {
  const result = new Date(`${date}T12:00:00Z`);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
};
const makeNotification = (state: DemoDataState, text: string, href: string, kind: Notification["kind"]): Notification => ({
  id: getNextRecordId(state.notifications.map((item) => item.id), "NTF-"),
  text,
  kind,
  createdAt: new Date().toISOString(),
  read: false,
  href,
});

function isDemoDataState(value: unknown): value is DemoDataState {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  const collections = [
    "projects", "contractors", "suppliers", "employees", "materials", "purchaseOrders", "budgetLines",
    "budgetPeriods", "siteActivities", "tasks", "approvalRequests", "attendance", "timesheets", "equipment",
    "safetyReports", "inspections", "documents", "reports", "notifications", "dailyLogs",
  ];
  return candidate.schemaVersion === 1 && collections.every((name) => Array.isArray(candidate[name]));
}

export async function getDemoSnapshot(): Promise<DemoSnapshot> {
  await delay();
  if (typeof window === "undefined") {
    return { data: initialDemoData, lastUpdated: `${DEMO_REFERENCE_DATE}T10:30:00.000Z` };
  }
  const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
  if (!raw) return { data: initialDemoData, lastUpdated: `${DEMO_REFERENCE_DATE}T10:30:00.000Z` };
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null) throw new Error("Saved demo data has an invalid format.");
  const snapshot = parsed as Record<string, unknown>;
  if (!isDemoDataState(snapshot.data) || typeof snapshot.lastUpdated !== "string") {
    throw new Error("Saved demo data is incomplete or from an unsupported version. Clear the BuildAxis demo data to reset it.");
  }
  return { data: snapshot.data, lastUpdated: snapshot.lastUpdated };
}

export async function saveDemoSnapshot(snapshot: DemoSnapshot): Promise<void> {
  if (typeof window === "undefined") throw new Error("Demo data can only be saved in a browser.");
  window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(snapshot));
}

export async function getDashboardOverview(state = initialDemoData) {
  await delay();
  return {
    ...calculateDashboardOverview(state),
    ...calculateBudgetOverview(state),
    projects: state.projects,
  };
}

export async function getProjects(state = initialDemoData): Promise<Project[]> { await delay(); return state.projects; }
export async function getProjectById(id: string, state = initialDemoData): Promise<Project | undefined> { await delay(); return state.projects.find((project) => project.id === id); }
export async function getContractors(state = initialDemoData) { await delay(); return state.contractors; }
export async function getEmployees(state = initialDemoData) { await delay(); return state.employees; }
export async function getMaterials(state = initialDemoData): Promise<Material[]> { await delay(); return state.materials; }
export async function getPurchaseOrders(state = initialDemoData): Promise<PurchaseOrder[]> { await delay(); return state.purchaseOrders; }
export async function getPendingApprovals(state = initialDemoData): Promise<ApprovalRequest[]> { await delay(); return state.approvalRequests.filter((request) => request.status === "Pending"); }
export async function getSiteActivities(state = initialDemoData): Promise<SiteActivity[]> { await delay(); return state.siteActivities; }
export async function getTasks(state = initialDemoData): Promise<Task[]> { await delay(); return state.tasks; }
export async function getTimesheets(state = initialDemoData): Promise<Timesheet[]> { await delay(); return state.timesheets; }
export async function getEquipment(state = initialDemoData): Promise<Equipment[]> { await delay(); return state.equipment; }
export async function getDocuments(state = initialDemoData): Promise<ProjectDocument[]> { await delay(); return state.documents; }
export async function getReports(state = initialDemoData) { await delay(); return state.reports; }
export async function getNotifications(state = initialDemoData): Promise<Notification[]> { await delay(); return state.notifications; }
export async function getBudgetOverview(state = initialDemoData) { await delay(); return calculateBudgetOverview(state); }
export async function getProjectPerformance(state = initialDemoData) { await delay(); return calculateProjectPerformance(state); }

export async function createProjectRecord(state: DemoDataState, input: CreateProjectInput): Promise<DemoDataState> {
  await delay();
  const id = `PRJ-${nextNumber(state.projects.map((project) => project.id), "PRJ-")}`;
  const managerId = state.employees.find((employee) => employee.role.includes("Project Manager"))?.id;
  const manager = managerId ? state.employees.find((employee) => employee.id === managerId) : undefined;
  const contractorIds = state.contractors.slice(0, 2).map((contractor) => contractor.id);
  const endDate = dateAfter(DEMO_REFERENCE_DATE, 730);
  const project: Project = {
    id,
    projectCode: id,
    projectName: input.projectName.trim(),
    description: `Demo ${input.type.toLowerCase()} project in ${input.location.trim()}.`,
    client: "BuildAxis Demo Client",
    location: input.location.trim() || "Location to be confirmed",
    type: input.type,
    projectManagerId: managerId ?? state.employees[0]?.id ?? "",
    contractorIds,
    startDate: DEMO_REFERENCE_DATE,
    expectedEndDate: endDate,
    actualEndDate: null,
    totalBudgetInRupees: Math.max(0, Math.round(input.totalBudgetInRupees)),
    spentAmountInRupees: 0,
    progress: 0,
    priority: input.priority,
    status: "Active",
    scheduleStatus: "On Track",
    teamSize: 0,
  };
  const weights = [0.34, 0.18, 0.19, 0.14, 0.08, 0.07];
  const categories = ["Civil & Structure", "MEP Works", "Materials", "Labor", "Equipment", "Overheads & Misc"];
  let allocated = 0;
  const budgetLines = categories.map((category, index) => {
    const amount = index === categories.length - 1
      ? project.totalBudgetInRupees - allocated
      : Math.round(project.totalBudgetInRupees * weights[index]);
    allocated += amount;
    return {
      id: `BDG-${id}-${String(index + 1).padStart(2, "0")}`,
      projectId: id,
      category,
      allocatedAmountInRupees: amount,
      spentAmountInRupees: 0,
    };
  });
  const projectMonths = ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10"];
  const monthWeights = [0.1, 0.12, 0.14, 0.16, 0.19, 0.29];
  const budgetPeriods: BudgetPeriodRecord[] = budgetLines.flatMap((line) => {
    let plannedAssigned = 0;
    return projectMonths.map((month, index) => {
      const plannedTotal = Math.round(line.allocatedAmountInRupees * 0.8);
      const plannedAmountInRupees = index === projectMonths.length - 1
        ? plannedTotal - plannedAssigned
        : Math.round(plannedTotal * monthWeights[index]);
      plannedAssigned += plannedAmountInRupees;
      return {
        id: `${line.id}-${month}`,
        budgetLineId: line.id,
        projectId: id,
        category: line.category,
        month,
        plannedAmountInRupees,
        actualAmountInRupees: 0,
      };
    });
  });
  const updatedEmployees = manager
    ? state.employees.map((employee) => employee.id === manager.id ? { ...employee, projectIds: Array.from(new Set([...employee.projectIds, id])) } : employee)
    : state.employees;
  return {
    ...state,
    projects: [...state.projects, project],
    budgetLines: [...state.budgetLines, ...budgetLines],
    budgetPeriods: [...state.budgetPeriods, ...budgetPeriods],
    contractors: state.contractors.map((contractor) => contractorIds.includes(contractor.id)
      ? { ...contractor, projectIds: [...contractor.projectIds, id] }
      : contractor),
    employees: updatedEmployees,
    notifications: [makeNotification(state, `${project.projectName} was added to the portfolio`, "/projects", "success"), ...state.notifications],
  };
}

export async function createTaskRecord(state: DemoDataState, input: CreateTaskInput): Promise<DemoDataState> {
  await delay();
  const task: Task = {
    id: getNextRecordId(state.tasks.map((item) => item.id), "TSK-"),
    title: input.title.trim(),
    projectId: input.projectId,
    assignedToEmployeeId: input.assignedToEmployeeId,
    priority: input.priority,
    status: "To Do",
    dueDate: input.dueDate,
  };
  return { ...state, tasks: [task, ...state.tasks] };
}

export async function updateTaskStatus(state: DemoDataState, id: string, status: Task["status"]): Promise<DemoDataState> {
  await delay();
  if (!state.tasks.some((task) => task.id === id)) throw new Error(`Task ${id} was not found.`);
  return { ...state, tasks: state.tasks.map((task) => task.id === id ? { ...task, status } : task) };
}

export async function deleteTaskRecord(state: DemoDataState, id: string): Promise<DemoDataState> {
  await delay();
  if (!state.tasks.some((task) => task.id === id)) throw new Error(`Task ${id} was not found.`);
  return { ...state, tasks: state.tasks.filter((task) => task.id !== id) };
}

export async function updateApprovalStatus(state: DemoDataState, id: string, status: ApprovalRequest["status"]): Promise<DemoDataState> {
  await delay();
  const request = state.approvalRequests.find((item) => item.id === id);
  if (!request) throw new Error(`Approval request ${id} was not found.`);
  const orderStatus: PurchaseOrder["status"] = status === "Approved" ? "Approved" : status === "Rejected" ? "Rejected" : "Pending";
  const next: DemoDataState = {
    ...state,
    approvalRequests: state.approvalRequests.map((item) => item.id === id ? { ...item, status } : item),
    purchaseOrders: request.entityType === "Purchase Order"
      ? state.purchaseOrders.map((order) => order.id === request.entityId ? { ...order, status: orderStatus } : order)
      : state.purchaseOrders,
  };
  return {
    ...next,
    notifications: [makeNotification(next, `${request.requestCode} was ${status.toLowerCase()}`, "/approvals", status === "Approved" ? "success" : status === "Rejected" ? "danger" : "info"), ...next.notifications],
  };
}

export async function createApprovalRequestRecord(state: DemoDataState, input: CreateApprovalInput): Promise<DemoDataState> {
  await delay();
  const project = state.projects.find((item) => item.id === input.projectId);
  const requester = state.employees.find((item) => item.id === input.requestedByEmployeeId);
  if (!project || !requester) throw new Error("An approval request must reference an existing project and requester.");
  const request: ApprovalRequest = {
    id: getNextRecordId(state.approvalRequests.map((item) => item.id), "APR-"),
    requestCode: getNextRecordId(state.approvalRequests.map((item) => item.requestCode), "REQ-"),
    title: input.title.trim(),
    projectId: project.id,
    requestedByEmployeeId: requester.id,
    entityType: "Project",
    entityId: project.id,
    type: input.type,
    amountInRupees: Math.max(0, Math.round(input.amountInRupees)),
    priority: input.priority,
    status: "Pending",
    requestedDate: DEMO_REFERENCE_DATE,
  };
  const next = { ...state, approvalRequests: [request, ...state.approvalRequests] };
  return {
    ...next,
    notifications: [makeNotification(next, `${request.requestCode} was submitted for approval`, "/approvals", "info"), ...next.notifications],
  };
}

export async function createPurchaseOrderRecord(state: DemoDataState, input: CreatePurchaseOrderInput): Promise<DemoDataState> {
  await delay();
  const material = state.materials.find((item) => item.id === input.materialId);
  const project = state.projects.find((item) => item.id === input.projectId);
  const supplier = state.suppliers.find((item) => item.id === input.supplierId);
  const employee = state.employees.find((item) => item.id === input.requestedByEmployeeId);
  if (!material || !project || !supplier || !employee) throw new Error("A purchase order must reference an existing project, supplier, material and requester.");
  if (material.supplierId !== supplier.id) throw new Error("The selected supplier does not supply this material.");
  if (!Number.isInteger(input.quantity) || input.quantity <= 0) throw new Error("Purchase order quantity must be a positive whole number.");
  const order: PurchaseOrder = {
    id: `PO-${nextNumber(state.purchaseOrders.map((item) => item.id), "PO-")}`,
    projectId: project.id,
    supplierId: supplier.id,
    requestedByEmployeeId: employee.id,
    orderDate: DEMO_REFERENCE_DATE,
    expectedDeliveryDate: dateAfter(DEMO_REFERENCE_DATE, 14),
    status: "Draft",
    lineItems: [{ materialId: material.id, quantity: input.quantity, unitPriceInRupees: material.unitPriceInRupees }],
  };
  return { ...state, purchaseOrders: [order, ...state.purchaseOrders] };
}

export async function updatePurchaseOrderStatus(state: DemoDataState, id: string, status: PurchaseOrder["status"]): Promise<DemoDataState> {
  await delay();
  const order = state.purchaseOrders.find((item) => item.id === id);
  if (!order) throw new Error(`Purchase order ${id} was not found.`);
  let approvalRequests = state.approvalRequests;
  const linkedRequest = approvalRequests.find((request) => request.entityId === id);
  if (status === "Pending" && !linkedRequest) {
    const project = state.projects.find((item) => item.id === order.projectId);
    const requester = state.employees.find((item) => item.id === order.requestedByEmployeeId);
    const amountInRupees = order.lineItems.reduce((sum, line) => sum + line.quantity * line.unitPriceInRupees, 0);
    const request: ApprovalRequest = {
      id: getNextRecordId(approvalRequests.map((item) => item.id), "APR-"),
      requestCode: order.id,
      title: `Purchase order ${order.id}`,
      projectId: order.projectId,
      requestedByEmployeeId: order.requestedByEmployeeId,
      entityType: "Purchase Order",
      entityId: order.id,
      type: "Purchase Order",
      amountInRupees,
      priority: "Medium",
      status: "Pending",
      requestedDate: DEMO_REFERENCE_DATE,
    };
    if (!project || !requester) throw new Error("The purchase order references missing project or requester data.");
    approvalRequests = [request, ...approvalRequests];
  } else if (linkedRequest) {
    const approvalStatus = status === "Approved" || status === "Delivered" ? "Approved"
      : status === "Rejected" ? "Rejected" : status === "Pending" ? "Pending" : linkedRequest.status;
    approvalRequests = approvalRequests.map((request) => request.entityId === id ? { ...request, status: approvalStatus } : request);
  }
  return {
    ...state,
    approvalRequests,
    purchaseOrders: state.purchaseOrders.map((item) => item.id === id ? { ...item, status } : item),
  };
}

export async function setNotificationRead(state: DemoDataState, id: string, read: boolean): Promise<DemoDataState> {
  await delay();
  if (!state.notifications.some((notification) => notification.id === id)) throw new Error(`Notification ${id} was not found.`);
  return { ...state, notifications: state.notifications.map((notification) => notification.id === id ? { ...notification, read } : notification) };
}

export async function markAllNotificationsRead(state: DemoDataState): Promise<DemoDataState> {
  await delay();
  return { ...state, notifications: state.notifications.map((notification) => ({ ...notification, read: true })) };
}

export async function addDocumentRecords(state: DemoDataState, files: { name: string; size: number }[], projectId: string, ownerEmployeeId: string): Promise<DemoDataState> {
  await delay();
  if (!state.projects.some((project) => project.id === projectId) || !state.employees.some((employee) => employee.id === ownerEmployeeId)) {
    throw new Error("Uploaded demo documents must reference an existing project and employee.");
  }
  let nextId = nextNumber(state.documents.map((document) => document.id), "DOC-");
  const documents: ProjectDocument[] = files.map((file) => {
    const extension = file.name.split(".").pop() || "FILE";
    return {
      id: `DOC-${nextId++}`,
      name: file.name,
      folder: "Project Files",
      projectId,
      ownerEmployeeId,
      type: extension.toUpperCase(),
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      status: "Draft",
      updatedAt: DEMO_REFERENCE_DATE,
    };
  });
  return { ...state, documents: [...documents, ...state.documents] };
}

export async function closeSafetyReport(state: DemoDataState, id: string): Promise<DemoDataState> {
  await delay();
  if (!state.safetyReports.some((report) => report.id === id)) throw new Error(`Safety report ${id} was not found.`);
  return { ...state, safetyReports: state.safetyReports.map((report) => report.id === id ? { ...report, status: "Closed" } : report) };
}

export async function createSafetyReportRecord(state: DemoDataState, input: CreateSafetyReportInput): Promise<DemoDataState> {
  await delay();
  const project = state.projects.find((item) => item.id === input.projectId);
  const employee = state.employees.find((item) => item.id === input.reportedByEmployeeId);
  if (!project || !employee) throw new Error("A safety report must reference an existing project and reporter.");
  const report: SafetyReport = {
    id: getNextRecordId(state.safetyReports.map((item) => item.id), "INC-"),
    title: input.title.trim(),
    projectId: project.id,
    reportedByEmployeeId: employee.id,
    lostTimeIncident: input.lostTimeIncident,
    severity: input.severity,
    status: "Open",
    date: DEMO_REFERENCE_DATE,
  };
  const next = { ...state, safetyReports: [report, ...state.safetyReports] };
  return {
    ...next,
    notifications: [makeNotification(next, `Safety report created: ${report.title}`, "/safety", "danger"), ...next.notifications],
  };
}

export async function updateTimesheetHour(state: DemoDataState, id: string, day: number, hours: number): Promise<DemoDataState> {
  await delay();
  const timesheet = state.timesheets.find((item) => item.id === id);
  if (!timesheet) throw new Error(`Timesheet ${id} was not found.`);
  if (!Number.isInteger(day) || day < 0 || day >= timesheet.dailyHours.length) throw new Error("Timesheet day is out of range.");
  const safeHours = Math.max(0, Math.min(24, Math.round(hours)));
  return {
    ...state,
    timesheets: state.timesheets.map((item) => item.id === id
      ? { ...item, dailyHours: item.dailyHours.map((value, index) => index === day ? safeHours : value) }
      : item),
  };
}

export async function submitTimesheetWeek(state: DemoDataState, weekStartDate: string): Promise<DemoDataState> {
  await delay();
  if (!state.timesheets.some((timesheet) => timesheet.weekStartDate === weekStartDate)) throw new Error(`No timesheets exist for week starting ${weekStartDate}.`);
  return {
    ...state,
    timesheets: state.timesheets.map((timesheet) => timesheet.weekStartDate === weekStartDate ? { ...timesheet, submitted: true } : timesheet),
  };
}
