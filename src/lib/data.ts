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
  { href: "/ai-insights", label: "AI Insights", icon: "ai", badge: "New" },
  { href: "/settings", label: "Settings", icon: "settings" },
] as const;

/* ---------------- Dashboard ---------------- */
export const stats = [
  { label: "Total Active Projects", value: 24, suffix: "", delta: "2 vs last month", up: true, good: true, tone: "blue", icon: "clipboard" },
  { label: "Completed Projects", value: 6, suffix: "", delta: "20% vs last month", up: true, good: true, tone: "green", icon: "check" },
  { label: "Delayed Projects", value: 3, suffix: "", delta: "2 vs last month", up: false, good: false, tone: "red", icon: "alert" },
  { label: "Ongoing Site Activities", value: 128, suffix: "", delta: "15% vs yesterday", up: true, good: true, tone: "teal", icon: "crane" },
  { label: "Pending Approvals", value: 18, suffix: "", delta: "3 vs yesterday", up: false, good: false, tone: "orange", icon: "clock" },
  { label: "Labor Attendance", value: 87, suffix: "%", delta: "4% vs yesterday", up: true, good: true, tone: "purple", icon: "users" },
] as const;

export const budgetSummary = {
  total: 125.8,
  utilized: 85.6,
  committed: 22.4,
  balance: 17.8,
  percent: 68,
};

export const months = ["Jan'26", "Feb'26", "Mar'26", "Apr'26", "May'26", "Jun'26", "Jul'26", "Aug'26", "Sep'26"];
export const timeline = {
  planned: [4, 12, 24, 36, 46, 58, 70, 82, 92] as (number | null)[],
  actual: [3, 10, 20, 30, 39, null, null, null, null] as (number | null)[],
  forecast: [null, null, null, null, 42, 54, 66, 77, 87] as (number | null)[],
  baseline: [5, 14, 26, 38, 50, 62, 74, 86, 96] as (number | null)[],
};

export const siteWise = [
  { name: "Greenfield Residences", city: "Bengaluru", value: 72, color: "#22c55e", hue: "from-emerald-400 to-emerald-600" },
  { name: "Skyline Towers", city: "Mumbai", value: 68, color: "#3b82f6", hue: "from-blue-400 to-blue-600" },
  { name: "TechX IT Park", city: "Hyderabad", value: 54, color: "#f59e0b", hue: "from-amber-400 to-orange-500" },
  { name: "Riverfront Villas", city: "Pune", value: 41, color: "#ef4444", hue: "from-rose-400 to-red-500" },
];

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

export const recentUpdates = [
  { title: "Skyline Towers - Tower A", text: "Concrete pouring completed for 12th floor", time: "10:30 AM", tone: "green" },
  { title: "Greenfield Residences", text: "MEP installation in progress - Block B", time: "09:45 AM", tone: "blue" },
  { title: "TechX IT Park", text: "Facade work started at East Block", time: "09:15 AM", tone: "orange" },
  { title: "Riverfront Villas", text: "Plumbing rough-in completed", time: "08:50 AM", tone: "green" },
];

export const issues = [
  { title: "Delay in Steel Delivery", project: "Skyline Towers", sev: "High" },
  { title: "Permit Approval Pending", project: "Greenfield Residences", sev: "High" },
  { title: "Low Stock Alert", project: "Cement PPC – 32 MT remaining", sev: "Medium" },
  { title: "Safety Non-Compliance", project: "Greenfield Residences", sev: "Medium" },
];

export const deadlines = [
  { title: "Structural Completion", project: "Skyline Towers", date: "May 28", tag: "Today+8" },
  { title: "MEP Rough-in Completion", project: "Greenfield Residences", date: "May 30", tag: "" },
  { title: "External Plastering", project: "TechX IT Park", date: "Jun 05", tag: "" },
  { title: "Handing Over - Phase 1", project: "Riverfront Villas", date: "Jun 15", tag: "" },
];

export const assistantChips = ["Project status summary", "Budget variance analysis", "Delay prediction", "Ask anything..."];

export type DashboardTask = { id: number; title: string; project: string; priority: string; done: boolean };
export const dashboardTasks: DashboardTask[] = [
  { id: 1, title: "Review RFI - #RFI-245", project: "Skyline Towers", priority: "High", done: false },
  { id: 2, title: "Approve Material Request", project: "Greenfield Residences", priority: "Medium", done: false },
  { id: 3, title: "Site Inspection Report", project: "TechX IT Park", priority: "Medium", done: false },
  { id: 4, title: "Update Weekly Progress", project: "Riverfront Villas", priority: "Low", done: false },
];

export type DashboardNotification = { id: number; text: string; kind: string; time: string; read: boolean };
export const dashboardNotifications: DashboardNotification[] = [
  { id: 1, text: "Material order #PO-8891 approved", kind: "success", time: "10:20 AM", read: false },
  { id: 2, text: "RFI #RFI-245 requires your review", kind: "info", time: "09:50 AM", read: false },
  { id: 3, text: "Daily site report submitted", kind: "success", time: "09:30 AM", read: false },
  { id: 4, text: "Delay predicted in Tower B", kind: "warning", time: "09:10 AM", read: false },
  { id: 5, text: "Safety audit scheduled tomorrow", kind: "info", time: "Yesterday", read: false },
];

export type ApprovalRequest = {
  id: number;
  ref: string;
  title: string;
  project: string;
  requester: string;
  type: string;
  amount: string;
  priority: string;
  status: string;
};
export const approvalRequests: ApprovalRequest[] = [
  { id: 8, ref: "PO-8899", title: "Vitrified tiles – 3000 m²", project: "Metro Square Mall", requester: "Procurement", type: "Purchase Order", amount: "₹12.6 L", priority: "Medium", status: "pending" },
  { id: 7, ref: "DOC-902", title: "Revised MEP layout Block B", project: "Greenfield Residences", requester: "BlueLine MEP", type: "Document", amount: "—", priority: "Medium", status: "pending" },
  { id: 6, ref: "LV-077", title: "Leave request – Site engineer (3 days)", project: "Metro Square Mall", requester: "Suresh Iyer", type: "Leave", amount: "—", priority: "Low", status: "pending" },
  { id: 5, ref: "MR-1182", title: "Material request – CPVC pipes", project: "Riverfront Villas", requester: "Neha Kulkarni", type: "Material Request", amount: "₹1.3 L", priority: "Low", status: "pending" },
  { id: 4, ref: "INV-4421", title: "Apex Structural – RA Bill #7", project: "Skyline Towers", requester: "Accounts", type: "Invoice", amount: "₹1.86 Cr", priority: "High", status: "pending" },
  { id: 3, ref: "CO-031", title: "Change order: additional basement waterproofing", project: "TechX IT Park", requester: "Vikram Rao", type: "Change Order", amount: "₹8.2 L", priority: "Medium", status: "pending" },
  { id: 2, ref: "RFI-245", title: "Beam detail clarification – Level 12", project: "Skyline Towers", requester: "Raj Sharma", type: "RFI", amount: "—", priority: "High", status: "pending" },
  { id: 1, ref: "PO-8892", title: "Cement PPC – 200 MT purchase", project: "Greenfield Residences", requester: "Anita Desai", type: "Purchase Order", amount: "₹12.4 L", priority: "High", status: "pending" },
];

export const calendarEvents: Record<string, string> = {
  "2026-05-05": "Site audit – Greenfield",
  "2026-05-12": "Client review meeting",
  "2026-05-20": "RFI review & PO approvals",
  "2026-05-22": "Steel delivery slot",
  "2026-05-26": "Safety training session",
  "2026-05-28": "Structural Completion – Skyline",
  "2026-05-30": "MEP Rough-in – Greenfield",
};

export const reminders = [
  { text: "Submit weekly progress report", time: "Today, 5:00 PM" },
  { text: "Steel supplier follow-up call", time: "Tomorrow, 10:30 AM" },
  { text: "Safety audit – Greenfield Residences", time: "Fri, 11:00 AM" },
  { text: "Review contractor invoices", time: "Mon, 9:00 AM" },
];

/* ---------------- Projects ---------------- */
export const projects = [
  { id: "PRJ-101", name: "Skyline Towers – Tower A", location: "Mumbai", type: "Residential", manager: "Raj Sharma", status: "On Track", progress: 68, budget: 32.5, spent: 22.1, start: "Jan 2025", end: "Dec 2026", team: 142 },
  { id: "PRJ-102", name: "Greenfield Residences", location: "Bengaluru", type: "Residential", manager: "Anita Desai", status: "At Risk", progress: 72, budget: 24.8, spent: 18.4, start: "Mar 2025", end: "Nov 2026", team: 118 },
  { id: "PRJ-103", name: "TechX IT Park", location: "Hyderabad", type: "Commercial", manager: "Vikram Rao", status: "On Track", progress: 54, budget: 41.2, spent: 21.9, start: "Jun 2025", end: "Mar 2027", team: 210 },
  { id: "PRJ-104", name: "Riverfront Villas", location: "Pune", type: "Villa", manager: "Neha Kulkarni", status: "Delayed", progress: 41, budget: 14.6, spent: 8.7, start: "Aug 2025", end: "Aug 2026", team: 76 },
  { id: "PRJ-105", name: "Metro Square Mall", location: "Chennai", type: "Retail", manager: "Suresh Iyer", status: "On Track", progress: 83, budget: 28.9, spent: 24.2, start: "Oct 2024", end: "Sep 2026", team: 164 },
  { id: "PRJ-106", name: "Orchid Heights", location: "Delhi NCR", type: "Residential", manager: "Priya Malhotra", status: "Completed", progress: 100, budget: 19.4, spent: 18.9, start: "Feb 2024", end: "Feb 2026", team: 0 },
  { id: "PRJ-107", name: "Harbor Logistics Hub", location: "Visakhapatnam", type: "Industrial", manager: "Karan Mehta", status: "Delayed", progress: 36, budget: 22.7, spent: 10.3, start: "Sep 2025", end: "Jan 2027", team: 98 },
  { id: "PRJ-108", name: "Lakeview Hospital Wing", location: "Kochi", type: "Healthcare", manager: "Dr. Arjun Nair", status: "On Track", progress: 59, budget: 36.0, spent: 20.7, start: "Apr 2025", end: "Apr 2027", team: 133 },
];

/* ---------------- Site progress ---------------- */
export const phases = [
  { name: "Excavation & Foundation", progress: 100, status: "Completed" },
  { name: "Structural Frame", progress: 78, status: "In Progress" },
  { name: "Masonry & Plastering", progress: 52, status: "In Progress" },
  { name: "MEP Works", progress: 41, status: "In Progress" },
  { name: "Facade & External", progress: 18, status: "In Progress" },
  { name: "Finishing & Handover", progress: 0, status: "Not Started" },
];

export const dailyLogs = [
  { time: "10:30 AM", site: "Skyline Towers", author: "R. Sharma", text: "12th floor slab concrete pour completed – 148 m³ M35 grade.", weather: "Sunny 29°" },
  { time: "09:45 AM", site: "Greenfield Residences", author: "A. Desai", text: "MEP conduit laying 60% done in Block B, plumbing sleeves aligned.", weather: "Cloudy 27°" },
  { time: "09:15 AM", site: "TechX IT Park", author: "V. Rao", text: "Facade bracket fixing started on the East block, 3 crews on site.", weather: "Sunny 31°" },
  { time: "08:50 AM", site: "Riverfront Villas", author: "N. Kulkarni", text: "Plumbing rough-in completed for villas 14–22. Pressure test passed.", weather: "Light rain 25°" },
  { time: "08:10 AM", site: "Metro Square Mall", author: "S. Iyer", text: "Escalator pit waterproofing inspection signed off.", weather: "Sunny 33°" },
];

export const siteActivities = [
  { activity: "Slab shuttering – Level 13", site: "Skyline Towers", crew: 34, status: "In Progress", progress: 62 },
  { activity: "Brick masonry – Block B", site: "Greenfield Residences", crew: 28, status: "In Progress", progress: 48 },
  { activity: "Curtain wall installation", site: "TechX IT Park", crew: 22, status: "In Progress", progress: 25 },
  { activity: "Road base compaction", site: "Riverfront Villas", crew: 16, status: "Delayed", progress: 33 },
  { activity: "HVAC ducting – Level 2", site: "Metro Square Mall", crew: 19, status: "In Progress", progress: 71 },
  { activity: "Rebar tying – Raft", site: "Harbor Logistics Hub", crew: 31, status: "Delayed", progress: 44 },
];

/* ---------------- Contractors ---------------- */
export const contractors = [
  { id: "CT-01", name: "Apex Structural Works", trade: "Civil & Structure", projects: 4, value: 18.4, rating: 4.7, workers: 220, status: "Active", compliance: 96 },
  { id: "CT-02", name: "BlueLine MEP Services", trade: "MEP", projects: 3, value: 9.8, rating: 4.4, workers: 112, status: "Active", compliance: 91 },
  { id: "CT-03", name: "Vertex Facades Pvt Ltd", trade: "Facade & Glazing", projects: 2, value: 7.2, rating: 4.1, workers: 64, status: "Active", compliance: 88 },
  { id: "CT-04", name: "Shree Interiors & Fitout", trade: "Interiors", projects: 3, value: 6.5, rating: 4.5, workers: 90, status: "Active", compliance: 93 },
  { id: "CT-05", name: "Titan Earthmovers", trade: "Excavation", projects: 2, value: 3.9, rating: 3.8, workers: 48, status: "Under Review", compliance: 78 },
  { id: "CT-06", name: "Prime Waterproofing Co.", trade: "Waterproofing", projects: 5, value: 2.6, rating: 4.3, workers: 36, status: "Active", compliance: 90 },
  { id: "CT-07", name: "Evergreen Landscapes", trade: "Landscaping", projects: 1, value: 1.8, rating: 4.0, workers: 24, status: "On Hold", compliance: 84 },
  { id: "CT-08", name: "Zenith Electricals", trade: "Electrical", projects: 4, value: 8.1, rating: 4.6, workers: 98, status: "Active", compliance: 95 },
  { id: "CT-09", name: "Rapid Road & Paving", trade: "Roads", projects: 2, value: 4.4, rating: 3.6, workers: 52, status: "Under Review", compliance: 74 },
];

/* ---------------- Materials ---------------- */
export const materials = [
  { sku: "MT-001", name: "Cement PPC (53 Grade)", category: "Cement", unit: "MT", stock: 32, reorder: 60, price: 6200, supplier: "UltraBuild Cements", site: "Skyline Towers" },
  { sku: "MT-002", name: "TMT Steel Fe500D", category: "Steel", unit: "MT", stock: 48, reorder: 40, price: 61500, supplier: "Bharat Steels", site: "Skyline Towers" },
  { sku: "MT-003", name: "River Sand (Zone II)", category: "Aggregates", unit: "m³", stock: 210, reorder: 120, price: 1450, supplier: "Sai Aggregates", site: "Greenfield Residences" },
  { sku: "MT-004", name: "20mm Aggregate", category: "Aggregates", unit: "m³", stock: 164, reorder: 150, price: 1280, supplier: "Sai Aggregates", site: "TechX IT Park" },
  { sku: "MT-005", name: "Red Clay Bricks", category: "Masonry", unit: "Nos", stock: 12400, reorder: 20000, price: 8, supplier: "Kumar Brick Works", site: "Greenfield Residences" },
  { sku: "MT-006", name: "AAC Blocks 200mm", category: "Masonry", unit: "Nos", stock: 6800, reorder: 4000, price: 52, supplier: "Aerocon Blocks", site: "Riverfront Villas" },
  { sku: "MT-007", name: "CPVC Pipes 1\"", category: "Plumbing", unit: "Nos", stock: 380, reorder: 200, price: 340, supplier: "FlowTech", site: "Greenfield Residences" },
  { sku: "MT-008", name: "FRLS Copper Cable 4 sqmm", category: "Electrical", unit: "Coil", stock: 18, reorder: 25, price: 4800, supplier: "Polycab Dist.", site: "TechX IT Park" },
  { sku: "MT-009", name: "Vitrified Tiles 600x600", category: "Finishing", unit: "m²", stock: 2400, reorder: 1500, price: 420, supplier: "Kajaria Dealer", site: "Metro Square Mall" },
  { sku: "MT-010", name: "Exterior Emulsion Paint", category: "Finishing", unit: "Ltr", stock: 520, reorder: 600, price: 380, supplier: "Asian Paints B2B", site: "Orchid Heights" },
  { sku: "MT-011", name: "Ready Mix Concrete M35", category: "Concrete", unit: "m³", stock: 90, reorder: 80, price: 5900, supplier: "RMC India", site: "Skyline Towers" },
  { sku: "MT-012", name: "Aluminium Glazing Profile", category: "Facade", unit: "Mtr", stock: 860, reorder: 500, price: 910, supplier: "Hindalco Fab", site: "TechX IT Park" },
];

/* ---------------- Purchase orders ---------------- */
export const purchaseOrders = [
  { id: "PO-8891", vendor: "Bharat Steels", project: "Skyline Towers", items: "TMT Steel Fe500D – 60 MT", amount: 36.9, date: "May 14, 2026", delivery: "May 24, 2026", status: "Approved" },
  { id: "PO-8892", vendor: "UltraBuild Cements", project: "Greenfield Residences", items: "Cement PPC – 200 MT", amount: 12.4, date: "May 15, 2026", delivery: "May 22, 2026", status: "Pending" },
  { id: "PO-8893", vendor: "Polycab Dist.", project: "TechX IT Park", items: "FRLS Cable – 40 Coils", amount: 1.9, date: "May 15, 2026", delivery: "May 27, 2026", status: "Pending" },
  { id: "PO-8894", vendor: "RMC India", project: "Skyline Towers", items: "RMC M35 – 450 m³", amount: 26.5, date: "May 12, 2026", delivery: "May 20, 2026", status: "Delivered" },
  { id: "PO-8895", vendor: "Kumar Brick Works", project: "Greenfield Residences", items: "Red Bricks – 30,000 Nos", amount: 2.4, date: "May 10, 2026", delivery: "May 18, 2026", status: "Delayed" },
  { id: "PO-8896", vendor: "Hindalco Fab", project: "TechX IT Park", items: "Glazing Profile – 1200 Mtr", amount: 10.9, date: "May 09, 2026", delivery: "May 30, 2026", status: "Approved" },
  { id: "PO-8897", vendor: "FlowTech", project: "Riverfront Villas", items: "CPVC Pipes & fittings", amount: 1.3, date: "May 08, 2026", delivery: "May 16, 2026", status: "Delivered" },
  { id: "PO-8898", vendor: "Asian Paints B2B", project: "Orchid Heights", items: "Exterior Emulsion – 1000 Ltr", amount: 3.8, date: "May 18, 2026", delivery: "Jun 02, 2026", status: "Draft" },
  { id: "PO-8899", vendor: "Kajaria Dealer", project: "Metro Square Mall", items: "Vitrified Tiles – 3000 m²", amount: 12.6, date: "May 18, 2026", delivery: "Jun 05, 2026", status: "Pending" },
  { id: "PO-8900", vendor: "Aerocon Blocks", project: "Riverfront Villas", items: "AAC Blocks – 9000 Nos", amount: 4.7, date: "May 19, 2026", delivery: "May 29, 2026", status: "Draft" },
];

/* ---------------- Budget ---------------- */
export const budgetCategories = [
  { name: "Civil & Structure", budget: 42.0, spent: 31.6, color: "#2563eb" },
  { name: "MEP Works", budget: 21.5, spent: 12.2, color: "#14b8a6" },
  { name: "Materials", budget: 26.3, spent: 20.8, color: "#f59e0b" },
  { name: "Labor", budget: 16.4, spent: 11.3, color: "#8b5cf6" },
  { name: "Equipment", budget: 8.9, spent: 5.7, color: "#ef4444" },
  { name: "Overheads & Misc", budget: 10.7, spent: 4.0, color: "#64748b" },
];
export const monthlySpend = [
  { m: "Dec", planned: 9.2, actual: 8.8 },
  { m: "Jan", planned: 10.5, actual: 10.9 },
  { m: "Feb", planned: 11.8, actual: 11.1 },
  { m: "Mar", planned: 12.6, actual: 13.4 },
  { m: "Apr", planned: 13.2, actual: 12.7 },
  { m: "May", planned: 14.0, actual: 11.9 },
];

/* ---------------- Reports ---------------- */
export const reportList = [
  { name: "Weekly Progress Report", type: "Progress", owner: "Raj Sharma", date: "May 18, 2026", size: "2.4 MB", format: "PDF" },
  { name: "Budget Variance – Q2", type: "Financial", owner: "Finance Team", date: "May 15, 2026", size: "1.1 MB", format: "XLSX" },
  { name: "Material Consumption Analysis", type: "Inventory", owner: "Store Dept.", date: "May 12, 2026", size: "3.8 MB", format: "PDF" },
  { name: "Labor Productivity Summary", type: "HR", owner: "Anita Desai", date: "May 10, 2026", size: "960 KB", format: "XLSX" },
  { name: "Safety Incident Register", type: "Safety", owner: "HSE Team", date: "May 08, 2026", size: "1.6 MB", format: "PDF" },
  { name: "Contractor Performance Scorecard", type: "Vendor", owner: "Procurement", date: "May 05, 2026", size: "2.0 MB", format: "PDF" },
];
export const reportKpis = [
  { label: "Schedule Performance Index", value: "0.94", note: "Slightly behind plan", tone: "amber" },
  { label: "Cost Performance Index", value: "1.03", note: "Under budget", tone: "green" },
  { label: "Productivity Rate", value: "82%", note: "+3% vs last month", tone: "blue" },
  { label: "Rework Rate", value: "3.2%", note: "-0.6% vs last month", tone: "green" },
];

/* ---------------- Documents ---------------- */
export const folders = [
  { name: "Drawings & Plans", files: 248, color: "text-blue-600 bg-blue-50" },
  { name: "Contracts", files: 64, color: "text-emerald-600 bg-emerald-50" },
  { name: "Permits & Approvals", files: 37, color: "text-amber-600 bg-amber-50" },
  { name: "RFIs", files: 112, color: "text-purple-600 bg-purple-50" },
  { name: "Invoices", files: 301, color: "text-rose-600 bg-rose-50" },
  { name: "Site Photos", files: 1840, color: "text-teal-600 bg-teal-50" },
];
export const documents = [
  { name: "Structural_Drawings_TowerA_Rev7.pdf", project: "Skyline Towers", type: "PDF", size: "18.2 MB", by: "Raj Sharma", date: "May 19, 2026", status: "Approved" },
  { name: "RFI-245_Beam_Detail_Clarification.docx", project: "Greenfield Residences", type: "DOCX", size: "420 KB", by: "Anita Desai", date: "May 19, 2026", status: "In Review" },
  { name: "Fire_NOC_Certificate.pdf", project: "TechX IT Park", type: "PDF", size: "1.2 MB", by: "Vikram Rao", date: "May 17, 2026", status: "Approved" },
  { name: "Contract_Apex_Structural_Addendum.pdf", project: "Skyline Towers", type: "PDF", size: "2.6 MB", by: "Legal Team", date: "May 16, 2026", status: "In Review" },
  { name: "MEP_Layout_BlockB.dwg", project: "Greenfield Residences", type: "DWG", size: "34.8 MB", by: "BlueLine MEP", date: "May 15, 2026", status: "Draft" },
  { name: "Invoice_INV-4412_BharatSteels.pdf", project: "Skyline Towers", type: "PDF", size: "310 KB", by: "Accounts", date: "May 14, 2026", status: "Approved" },
  { name: "BOQ_Riverfront_Phase2.xlsx", project: "Riverfront Villas", type: "XLSX", size: "1.9 MB", by: "Neha Kulkarni", date: "May 12, 2026", status: "Draft" },
  { name: "Site_Photos_Week20.zip", project: "Metro Square Mall", type: "ZIP", size: "212 MB", by: "Suresh Iyer", date: "May 11, 2026", status: "Approved" },
];

/* ---------------- Timesheet ---------------- */
export const timesheetDays = ["Mon 18", "Tue 19", "Wed 20", "Thu 21", "Fri 22", "Sat 23", "Sun 24"];
export const timesheet = [
  { name: "Ramesh Patil", role: "Site Engineer", site: "Skyline Towers", hours: [8, 8, 9, 8, 8, 4, 0] },
  { name: "Sunita Yadav", role: "Quantity Surveyor", site: "Greenfield Residences", hours: [8, 8, 8, 8, 7, 0, 0] },
  { name: "Imran Shaikh", role: "Foreman", site: "TechX IT Park", hours: [9, 9, 9, 9, 9, 5, 0] },
  { name: "Lakshmi Narayan", role: "Safety Officer", site: "Riverfront Villas", hours: [8, 8, 8, 8, 8, 0, 0] },
  { name: "Deepak Verma", role: "Electrician", site: "Metro Square Mall", hours: [8, 8, 0, 8, 8, 4, 0] },
  { name: "Farah Khan", role: "Architect", site: "Lakeview Hospital", hours: [7, 8, 8, 7, 8, 0, 0] },
  { name: "Arvind Joshi", role: "Crane Operator", site: "Skyline Towers", hours: [10, 10, 10, 10, 10, 6, 0] },
  { name: "Meena Rathod", role: "Planning Engineer", site: "Harbor Logistics Hub", hours: [8, 8, 8, 8, 8, 0, 0] },
];

/* ---------------- Safety ---------------- */
export const safetyKpis = [
  { label: "Days Without Lost-Time Incident", value: "46", tone: "green" },
  { label: "Open Incidents", value: "5", tone: "orange" },
  { label: "Safety Compliance", value: "93%", tone: "blue" },
  { label: "Quality Pass Rate", value: "96.4%", tone: "purple" },
];
export const incidents = [
  { id: "INC-231", title: "Worker without helmet at Level 9", site: "Greenfield Residences", sev: "Medium", status: "Open", date: "May 19" },
  { id: "INC-230", title: "Scaffold tag missing – Block C", site: "Skyline Towers", sev: "High", status: "Open", date: "May 18" },
  { id: "INC-229", title: "Minor hand injury – first aid", site: "TechX IT Park", sev: "Low", status: "Closed", date: "May 16" },
  { id: "INC-228", title: "Fire extinguisher expired", site: "Riverfront Villas", sev: "Medium", status: "In Progress", date: "May 14" },
  { id: "INC-227", title: "Excavation edge protection absent", site: "Harbor Logistics Hub", sev: "High", status: "In Progress", date: "May 12" },
  { id: "INC-226", title: "Electrical panel left unlocked", site: "Metro Square Mall", sev: "Low", status: "Closed", date: "May 10" },
];
export const inspections = [
  { name: "Concrete cube strength test", site: "Skyline Towers", result: "Pass", date: "May 19" },
  { name: "Rebar spacing check – Slab L12", site: "Skyline Towers", result: "Pass", date: "May 18" },
  { name: "Waterproofing flood test", site: "Greenfield Residences", result: "Fail", date: "May 17" },
  { name: "Fire-fighting pressure test", site: "TechX IT Park", result: "Pass", date: "May 16" },
  { name: "Plaster thickness audit", site: "Riverfront Villas", result: "Rework", date: "May 15" },
];

/* ---------------- Equipment ---------------- */
export const equipment = [
  { id: "EQ-01", name: "Tower Crane TC-7020", type: "Crane", site: "Skyline Towers", status: "In Use", util: 88, next: "Jun 02", operator: "Arvind Joshi" },
  { id: "EQ-02", name: "Excavator CAT 320", type: "Earthmoving", site: "Harbor Logistics Hub", status: "In Use", util: 76, next: "May 28", operator: "Mohan Lal" },
  { id: "EQ-03", name: "Concrete Pump M42", type: "Concrete", site: "Skyline Towers", status: "In Use", util: 64, next: "Jun 10", operator: "Santosh Pawar" },
  { id: "EQ-04", name: "Transit Mixer TM-12", type: "Concrete", site: "TechX IT Park", status: "Idle", util: 31, next: "May 25", operator: "—" },
  { id: "EQ-05", name: "Passenger Hoist PH-2", type: "Hoist", site: "Greenfield Residences", status: "Maintenance", util: 0, next: "May 22", operator: "—" },
  { id: "EQ-06", name: "Road Roller BW-203", type: "Compaction", site: "Riverfront Villas", status: "In Use", util: 59, next: "Jun 14", operator: "Ganesh Naik" },
  { id: "EQ-07", name: "Boom Lift JLG 600S", type: "Access", site: "Metro Square Mall", status: "In Use", util: 71, next: "Jun 01", operator: "Raju Mane" },
  { id: "EQ-08", name: "Diesel Generator 250kVA", type: "Power", site: "TechX IT Park", status: "In Use", util: 82, next: "May 30", operator: "—" },
];

/* ---------------- AI insights ---------------- */
export const aiInsights = [
  { title: "Steel shortage likely at Skyline Towers", body: "Current burn rate of 4.2 MT/day will exhaust stock in 11 days. PO-8891 delivery is on track but buffer is thin. Recommend a 15 MT emergency order.", impact: "High", confidence: 91, tone: "red", category: "Procurement" },
  { title: "Riverfront Villas likely to slip 18 days", body: "Productivity is 22% below plan on road base and plumbing. Adding one crew for 3 weeks can recover ~11 days.", impact: "High", confidence: 86, tone: "red", category: "Schedule" },
  { title: "Budget savings opportunity: Cement", body: "Bulk contracting with UltraBuild for Q3 could reduce unit cost by 4.5%, saving ≈ ₹0.62 Cr across three sites.", impact: "Medium", confidence: 79, tone: "green", category: "Cost" },
  { title: "Rain forecast may impact slab pours", body: "Heavy rain predicted May 26–28 in Mumbai. Reschedule L13 slab pour to May 24 or procure waterproof covers.", impact: "Medium", confidence: 83, tone: "amber", category: "Weather" },
  { title: "Contractor risk: Titan Earthmovers", body: "Compliance score fell to 78% with two repeat safety violations. Suggest a formal review before further work orders.", impact: "Medium", confidence: 74, tone: "amber", category: "Vendor" },
  { title: "Labor attendance trending up", body: "Attendance climbed 4% week-over-week at TechX IT Park thanks to the new shift roster. Consider rolling it out to other sites.", impact: "Low", confidence: 88, tone: "blue", category: "Workforce" },
];
export const aiPredictions = [
  { name: "Skyline Towers", success: 82, delay: "2 days" },
  { name: "Greenfield Residences", success: 71, delay: "9 days" },
  { name: "TechX IT Park", success: 78, delay: "5 days" },
  { name: "Riverfront Villas", success: 52, delay: "18 days" },
  { name: "Metro Square Mall", success: 88, delay: "On time" },
];

/* ---------------- Search index ---------------- */
export const searchIndex = [
  ...nav.map((n) => ({ label: n.label, href: n.href, kind: "Page" })),
  ...projects.map((p) => ({ label: p.name, href: "/projects", kind: "Project" })),
  ...contractors.map((c) => ({ label: c.name, href: "/contractors", kind: "Contractor" })),
  ...materials.map((m) => ({ label: m.name, href: "/materials", kind: "Material" })),
  ...purchaseOrders.map((p) => ({ label: `${p.id} – ${p.vendor}`, href: "/purchase-orders", kind: "PO" })),
  ...documents.map((d) => ({ label: d.name, href: "/documents", kind: "Document" })),
];

export function toneFor(status: string): Tone {
  const s = status.toLowerCase();
  if (["on track", "completed", "active", "approved", "delivered", "pass", "closed", "in stock", "in use", "low", "green"].includes(s)) return "green";
  if (["at risk", "medium", "pending", "in review", "under review", "low stock", "idle", "rework"].includes(s)) return "amber";
  if (["delayed", "high", "fail", "open", "out of stock", "critical", "rejected", "maintenance"].includes(s)) return "red";
  if (["draft", "on hold", "not started"].includes(s)) return "slate";
  return "blue";
}
