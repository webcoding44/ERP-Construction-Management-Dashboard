export type ProjectLifecycle = "Active" | "Completed";
export type ScheduleStatus = "On Track" | "At Risk" | "Delayed";
export type Priority = "Low" | "Medium" | "High";

export interface Project {
  id: string;
  projectCode: string;
  projectName: string;
  description: string;
  client: string;
  location: string;
  type: string;
  projectManagerId: string;
  contractorIds: string[];
  startDate: string;
  expectedEndDate: string;
  actualEndDate: string | null;
  totalBudgetInRupees: number;
  spentAmountInRupees: number;
  progress: number;
  priority: Priority;
  status: ProjectLifecycle;
  scheduleStatus: ScheduleStatus;
  teamSize: number;
}

export interface Contractor {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  specialization: string;
  projectIds: string[];
  contractValueInRupees: number;
  rating: number;
  workers: number;
  status: "Active" | "Under Review" | "On Hold";
  compliance: number;
}

export interface Supplier {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  projectIds: string[];
  contractorId: string | null;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  quantityInStock: number;
  minimumStock: number;
  unitPriceInRupees: number;
  supplierId: string;
  warehouseLocation: string;
  projectId: string;
}

export interface PurchaseOrderLine {
  materialId: string;
  quantity: number;
  unitPriceInRupees: number;
}

export interface PurchaseOrder {
  id: string;
  projectId: string;
  supplierId: string;
  requestedByEmployeeId: string;
  orderDate: string;
  expectedDeliveryDate: string;
  status: "Draft" | "Pending" | "Approved" | "Delivered" | "Delayed" | "Rejected";
  lineItems: PurchaseOrderLine[];
}

export interface BudgetLine {
  id: string;
  projectId: string;
  category: string;
  allocatedAmountInRupees: number;
  spentAmountInRupees: number;
}

export interface BudgetPeriodRecord {
  id: string;
  budgetLineId: string;
  projectId: string;
  category: string;
  month: string;
  plannedAmountInRupees: number;
  actualAmountInRupees: number;
}

export interface SiteActivity {
  id: string;
  projectId: string;
  phase: string;
  title: string;
  contractorId: string;
  employeeIds: string[];
  startDate: string;
  expectedEndDate: string;
  status: "In Progress" | "Delayed";
  progress: number;
  crewSize: number;
  priority: Priority;
  latestUpdate: string;
}

export interface Task {
  id: string;
  title: string;
  projectId: string;
  assignedToEmployeeId: string;
  priority: Priority;
  status: "To Do" | "In Progress" | "Done";
  dueDate: string;
}

export interface ApprovalRequest {
  id: string;
  requestCode: string;
  title: string;
  projectId: string;
  requestedByEmployeeId: string;
  entityType: "Purchase Order" | "Project";
  entityId: string;
  type: string;
  amountInRupees: number;
  priority: Priority;
  status: "Pending" | "Approved" | "Rejected";
  requestedDate: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  projectId: string;
  date: string;
  present: boolean;
}

export interface Timesheet {
  id: string;
  employeeId: string;
  projectId: string;
  weekStartDate: string;
  dailyHours: number[];
  submitted: boolean;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  projectId: string;
  status: "In Use" | "Idle" | "Maintenance";
  utilization: number;
  nextServiceDate: string;
  operatorEmployeeId: string | null;
}

export interface SafetyReport {
  id: string;
  title: string;
  projectId: string;
  reportedByEmployeeId: string;
  lostTimeIncident: boolean;
  severity: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Closed";
  date: string;
}

export interface QualityInspection {
  id: string;
  title: string;
  projectId: string;
  inspectorEmployeeId: string;
  result: "Pass" | "Fail" | "Rework";
  date: string;
}

export interface ProjectDocument {
  id: string;
  name: string;
  folder: string;
  projectId: string;
  ownerEmployeeId: string;
  type: string;
  size: string;
  status: "Approved" | "In Review" | "Draft";
  updatedAt: string;
}

export interface ReportRecord {
  id: string;
  name: string;
  type: string;
  ownerEmployeeId: string;
  createdAt: string;
  size: string;
  format: "PDF" | "XLSX";
}

export interface Notification {
  id: string;
  text: string;
  kind: "success" | "info" | "warning" | "danger";
  createdAt: string;
  read: boolean;
  href: string;
}

export interface DailySiteLog {
  id: string;
  activityId: string;
  authorEmployeeId: string;
  text: string;
  weather: string;
}

export interface DemoDataState {
  schemaVersion: 1;
  projects: Project[];
  contractors: Contractor[];
  suppliers: Supplier[];
  employees: Employee[];
  materials: Material[];
  purchaseOrders: PurchaseOrder[];
  budgetLines: BudgetLine[];
  budgetPeriods: BudgetPeriodRecord[];
  siteActivities: SiteActivity[];
  tasks: Task[];
  approvalRequests: ApprovalRequest[];
  attendance: AttendanceRecord[];
  timesheets: Timesheet[];
  equipment: Equipment[];
  safetyReports: SafetyReport[];
  inspections: QualityInspection[];
  documents: ProjectDocument[];
  reports: ReportRecord[];
  notifications: Notification[];
  dailyLogs: DailySiteLog[];
}
