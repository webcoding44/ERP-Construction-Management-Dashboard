import type {
  ApprovalRequest,
  AttendanceRecord,
  BudgetLine,
  BudgetPeriodRecord,
  Contractor,
  DailySiteLog,
  DemoDataState,
  Employee,
  Equipment,
  Material,
  Notification,
  Project,
  ProjectDocument,
  ReportRecord,
  PurchaseOrder,
  QualityInspection,
  SafetyReport,
  SiteActivity,
  Supplier,
  Task,
  Timesheet,
} from "./types";

export const DEMO_REFERENCE_DATE = "2026-05-20";

const dateAt = (offset: number) => {
  const date = new Date(`${DEMO_REFERENCE_DATE}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
};

const projectSpecs = [
  { name: "Skyline Towers – Tower A", location: "Mumbai", type: "Residential", manager: "Raj Sharma", lifecycle: "Active", schedule: "On Track", progress: 68, budgetCr: 8.6, priority: "High", end: "2026-12-20", client: "Meridian Living" },
  { name: "Greenfield Residences", location: "Bengaluru", type: "Residential", manager: "Anita Desai", lifecycle: "Active", schedule: "At Risk", progress: 72, budgetCr: 7.4, priority: "High", end: "2026-11-18", client: "Greenfield Properties" },
  { name: "TechX IT Park", location: "Hyderabad", type: "Commercial", manager: "Vikram Rao", lifecycle: "Active", schedule: "On Track", progress: 54, budgetCr: 12.2, priority: "Medium", end: "2027-03-15", client: "TechX Systems" },
  { name: "Riverfront Villas", location: "Pune", type: "Villa", manager: "Neha Kulkarni", lifecycle: "Active", schedule: "Delayed", progress: 41, budgetCr: 5.8, priority: "High", end: "2026-08-28", client: "Riverfront Estates" },
  { name: "Metro Square Mall", location: "Chennai", type: "Retail", manager: "Suresh Iyer", lifecycle: "Active", schedule: "On Track", progress: 83, budgetCr: 9.2, priority: "Medium", end: "2026-09-24", client: "Metro Retail Group" },
  { name: "Harbor Logistics Hub", location: "Visakhapatnam", type: "Industrial", manager: "Karan Mehta", lifecycle: "Active", schedule: "Delayed", progress: 36, budgetCr: 7.6, priority: "High", end: "2027-01-30", client: "Eastern Freight Ltd." },
  { name: "Lakeview Hospital Wing", location: "Kochi", type: "Healthcare", manager: "Arjun Nair", lifecycle: "Active", schedule: "On Track", progress: 59, budgetCr: 10.4, priority: "High", end: "2027-04-15", client: "Lakeview Health Network" },
  { name: "Crescent Business Centre", location: "Gurugram", type: "Commercial", manager: "Priya Malhotra", lifecycle: "Active", schedule: "On Track", progress: 63, budgetCr: 11.6, priority: "Medium", end: "2027-02-10", client: "Crescent Workspaces" },
  { name: "Cedar Grove Apartments", location: "Jaipur", type: "Residential", manager: "Manish Kapoor", lifecycle: "Active", schedule: "On Track", progress: 48, budgetCr: 6.1, priority: "Medium", end: "2027-06-22", client: "Cedar Grove Developers" },
  { name: "Meridian Data Centre", location: "Noida", type: "Industrial", manager: "Farah Khan", lifecycle: "Active", schedule: "At Risk", progress: 57, budgetCr: 13.8, priority: "High", end: "2027-01-16", client: "Meridian Cloud Services" },
  { name: "Westgate Transit Terminal", location: "Ahmedabad", type: "Infrastructure", manager: "Deepak Verma", lifecycle: "Active", schedule: "On Track", progress: 31, budgetCr: 15.4, priority: "High", end: "2028-03-30", client: "Westgate Urban Authority" },
  { name: "Amberfield School Campus", location: "Lucknow", type: "Institutional", manager: "Sunita Yadav", lifecycle: "Active", schedule: "On Track", progress: 77, budgetCr: 4.9, priority: "Medium", end: "2026-10-12", client: "Amberfield Education Trust" },
  { name: "Nova Tech Park – Phase 2", location: "Hyderabad", type: "Commercial", manager: "Imran Shaikh", lifecycle: "Active", schedule: "On Track", progress: 44, budgetCr: 10.8, priority: "Medium", end: "2027-08-25", client: "Nova Digital Parks" },
  { name: "East Harbor Cold Storage", location: "Kolkata", type: "Industrial", manager: "Lakshmi Narayan", lifecycle: "Active", schedule: "On Track", progress: 62, budgetCr: 8.2, priority: "Medium", end: "2027-02-28", client: "East Harbor Foods" },
  { name: "Horizon Senior Living", location: "Mysuru", type: "Healthcare", manager: "Ramesh Patil", lifecycle: "Active", schedule: "On Track", progress: 39, budgetCr: 5.6, priority: "Low", end: "2027-09-30", client: "Horizon Care Group" },
  { name: "Summit Convention Centre", location: "Indore", type: "Commercial", manager: "Meera Joshi", lifecycle: "Active", schedule: "Delayed", progress: 33, budgetCr: 9.7, priority: "High", end: "2027-05-18", client: "Summit Events" },
  { name: "BlueOak Residences – Block C", location: "Mumbai", type: "Residential", manager: "Nikhil Bhat", lifecycle: "Active", schedule: "At Risk", progress: 69, budgetCr: 7.9, priority: "Medium", end: "2026-12-08", client: "BlueOak Realty" },
  { name: "Crestview Medical Centre", location: "Nagpur", type: "Healthcare", manager: "Kavita Rao", lifecycle: "Active", schedule: "On Track", progress: 52, budgetCr: 6.8, priority: "Medium", end: "2027-06-12", client: "Crestview Hospitals" },
  { name: "Maple Heights – Phase 1", location: "Surat", type: "Residential", manager: "Amit Kulkarni", lifecycle: "Active", schedule: "On Track", progress: 84, budgetCr: 8.1, priority: "Low", end: "2026-08-16", client: "Maple Communities" },
  { name: "Vertex Manufacturing Plant", location: "Coimbatore", type: "Industrial", manager: "Pooja Menon", lifecycle: "Active", schedule: "On Track", progress: 27, budgetCr: 17.2, priority: "High", end: "2028-02-12", client: "Vertex Components" },
  { name: "Riverside Promenade", location: "Patna", type: "Infrastructure", manager: "Vivek Sinha", lifecycle: "Active", schedule: "On Track", progress: 46, budgetCr: 12.5, priority: "Medium", end: "2027-11-20", client: "Patna Riverfront Authority" },
  { name: "Oakline Retail Pavilion", location: "Bhopal", type: "Retail", manager: "Tanya Bose", lifecycle: "Active", schedule: "On Track", progress: 74, budgetCr: 5.2, priority: "Low", end: "2026-11-04", client: "Oakline Retail" },
  { name: "Pioneer Water Treatment Plant", location: "Nashik", type: "Infrastructure", manager: "Rahul Nair", lifecycle: "Active", schedule: "On Track", progress: 38, budgetCr: 14.1, priority: "High", end: "2028-01-26", client: "Pioneer Municipal Works" },
  { name: "Lotus International School", location: "Vadodara", type: "Institutional", manager: "Asha Reddy", lifecycle: "Active", schedule: "On Track", progress: 66, budgetCr: 6.4, priority: "Medium", end: "2026-12-14", client: "Lotus Learning Foundation" },
  { name: "Orchid Heights", location: "Delhi NCR", type: "Residential", manager: "Aarav Singh", lifecycle: "Completed", schedule: "On Track", progress: 100, budgetCr: 6.9, priority: "Medium", end: "2026-02-12", client: "Orchid Housing" },
  { name: "Old Port Office Retrofit", location: "Mumbai", type: "Commercial", manager: "Simran Kaur", lifecycle: "Completed", schedule: "On Track", progress: 100, budgetCr: 4.2, priority: "Low", end: "2026-01-18", client: "Portside Estates" },
  { name: "Pinecrest Villas", location: "Goa", type: "Villa", manager: "Dev Shah", lifecycle: "Completed", schedule: "On Track", progress: 100, budgetCr: 5.1, priority: "Medium", end: "2026-03-28", client: "Pinecrest Leisure" },
  { name: "Central Market Renewal", location: "Jaipur", type: "Retail", manager: "Isha Nambiar", lifecycle: "Completed", schedule: "On Track", progress: 100, budgetCr: 3.8, priority: "Low", end: "2026-04-12", client: "Jaipur Market Board" },
  { name: "South Campus Lecture Hall", location: "Chennai", type: "Institutional", manager: "Mohan Lal", lifecycle: "Completed", schedule: "On Track", progress: 100, budgetCr: 4.6, priority: "Low", end: "2026-03-06", client: "South Campus University" },
  { name: "Meadowbrook Clinic", location: "Bengaluru", type: "Healthcare", manager: "Nandita Bose", lifecycle: "Completed", schedule: "On Track", progress: 100, budgetCr: 3.5, priority: "Medium", end: "2026-05-08", client: "Meadowbrook Care" },
] as const;

const contractorSpecs = [
  ["Apex Structural Works", "Civil & Structure", "Anil Deshmukh", 220, 4.7, 96],
  ["BlueLine MEP Services", "MEP", "Ritu Thomas", 112, 4.4, 91],
  ["Vertex Facades Pvt Ltd", "Facade & Glazing", "Sanjay Pillai", 64, 4.1, 88],
  ["Shree Interiors & Fitout", "Interiors", "Pallavi Shah", 90, 4.5, 93],
  ["Titan Earthmovers", "Excavation", "Mahesh Jadhav", 48, 3.8, 78],
  ["Prime Waterproofing Co.", "Waterproofing", "Rohit Balan", 36, 4.3, 90],
  ["Evergreen Landscapes", "Landscaping", "Nisha Kumar", 24, 4.0, 84],
  ["Zenith Electricals", "Electrical", "Dinesh Rao", 98, 4.6, 95],
  ["Rapid Road & Paving", "Roads", "Kishore Reddy", 52, 3.6, 74],
  ["SafeSpan Scaffolding", "Scaffolding", "Maya Iyer", 72, 4.5, 94],
  ["NorthStar Fire Systems", "Fire Protection", "Faisal Khan", 44, 4.2, 89],
  ["Stonebridge Concrete", "Concrete & RMC", "Gopal Shetty", 86, 4.6, 92],
] as const;

export const seedContractors: Contractor[] = contractorSpecs.map((spec, index) => {
  const id = `CT-${String(index + 1).padStart(2, "0")}`;
  const projectIds = projectSpecs
    .map((project, projectIndex) => `PRJ-${101 + projectIndex}`)
    .filter((_, projectIndex) => {
      const contractorIds = [`CT-${String((projectIndex % 12) + 1).padStart(2, "0")}`, `CT-${String(((projectIndex + 4) % 12) + 1).padStart(2, "0")}`];
      return contractorIds.includes(id);
    });
  return {
    id,
    companyName: spec[0],
    specialization: spec[1],
    contactPerson: spec[2],
    email: `projects@${["apexworks", "bluelinemep", "vertexfacades", "shreefitout", "titanearth", "primewater", "evergreen", "zenithelectricals", "rapidroad", "safespan", "northstarfire", "stonebridge"][index]}.in`,
    phone: `+91 98${String(4100 + index * 137).padStart(5, "0")}`,
    workers: spec[3],
    rating: spec[4],
    compliance: spec[5],
    status: index === 4 || index === 8 ? "Under Review" : index === 6 ? "On Hold" : "Active",
    projectIds,
    contractValueInRupees: (projectIds.length * (12_000_000 + index * 1_250_000)),
  };
});

const supplierSpecs = [
  ["UltraBuild Cements", "Cement & Concrete", "Ravi Bansal"],
  ["Bharat Steels", "Steel", "Kavita Joshi"],
  ["Sai Aggregates", "Aggregates", "Suresh Patil"],
  ["Kumar Brick Works", "Masonry", "Ajay Kumar"],
  ["Aerocon Blocks", "Masonry", "Nitin Rao"],
  ["FlowTech", "Plumbing", "Sana Sheikh"],
  ["Polycab Distribution", "Electrical", "Harish Mehta"],
  ["Kajaria Dealer Network", "Finishing", "Anita Roy"],
  ["Asian Paints Projects", "Finishing", "Gaurav Nair"],
  ["RMC India", "Ready-mix concrete", "Vijay Menon"],
  ["Hindalco Fabrication", "Facade", "Priti Shah"],
  ["SiteSafe Equipment Supply", "Safety", "Farhan Ali"],
] as const;

export const seedSuppliers: Supplier[] = supplierSpecs.map((supplier, index) => ({
  id: `SUP-${String(index + 1).padStart(2, "0")}`,
  companyName: supplier[0],
  category: supplier[1],
  contactPerson: supplier[2],
  email: `orders@${["ultrabuild", "bharatsteels", "saiaggregates", "kumarbricks", "aerocon", "flowtech", "polycabdist", "kajaria", "asianpaints", "rmcindia", "hindalcofab", "sitesafe"][index]}.in`,
  phone: `+91 97${String(2200 + index * 149).padStart(5, "0")}`,
}));

const projectCodes = projectSpecs.map((_, index) => `PRJ-${101 + index}`);
const managerIds = projectSpecs.map((_, index) => `EMP-${String(index + 1).padStart(3, "0")}`);
const fieldFirstNames = ["Ramesh", "Sunita", "Imran", "Lakshmi", "Deepak", "Farah", "Arvind", "Meena", "Sanjay", "Kavita", "Amit", "Pooja", "Vivek", "Tanya", "Rahul", "Asha", "Naveen", "Priya"];
const fieldLastNames = ["Patil", "Yadav", "Shaikh", "Narayan", "Verma", "Khan", "Joshi", "Rathod", "Pillai", "Rao", "Kulkarni", "Menon", "Sinha", "Bose", "Nair", "Reddy", "Shah", "Iyer"];
const managerRoles = ["Project Manager", "Senior Project Manager", "Project Manager", "Project Manager", "Project Manager", "Construction Manager"];

export const seedEmployees: Employee[] = [
  ...projectSpecs.map((project, index) => ({
    id: managerIds[index],
    name: project.manager,
    role: managerRoles[index % managerRoles.length],
    email: `${project.manager.toLowerCase().replaceAll(" ", ".")}@buildaxis-demo.in`,
    phone: `+91 99${String(1000 + index * 173).padStart(5, "0")}`,
    projectIds: [projectCodes[index]],
    contractorId: null,
  })),
  ...Array.from({ length: 70 }, (_, index) => {
    const projectIndex = index % 24;
    const contractorId = `CT-${String(((projectIndex + 4) % 12) + 1).padStart(2, "0")}`;
    const name = `${fieldFirstNames[index % fieldFirstNames.length]} ${fieldLastNames[(index * 5 + 2) % fieldLastNames.length]}`;
    return {
      id: `EMP-${String(index + 31).padStart(3, "0")}`,
      name,
      role: ["Site Engineer", "Quantity Surveyor", "Foreman", "Safety Officer", "Electrician", "Architect", "Crane Operator", "Planning Engineer"][index % 8],
      email: `employee${index + 31}@buildaxis-demo.in`,
      phone: `+91 96${String(3100 + index * 127).padStart(5, "0")}`,
      projectIds: [projectCodes[projectIndex]],
      contractorId,
    };
  }),
];

const categoryWeights = [
  ["Civil & Structure", 0.34],
  ["MEP Works", 0.18],
  ["Materials", 0.19],
  ["Labor", 0.14],
  ["Equipment", 0.08],
  ["Overheads & Misc", 0.07],
] as const;

const spendRatio = (projectIndex: number) => projectSpecs[projectIndex].lifecycle === "Completed"
  ? 0.92
  : 0.597 + ((projectIndex * 7) % 12) / 100;

export const seedBudgetLines: BudgetLine[] = projectSpecs.flatMap((project, projectIndex) => {
  const total = Math.round(project.budgetCr * 10_000_000);
  let allocated = 0;
  return categoryWeights.map(([category, weight], categoryIndex) => {
    const allocatedAmountInRupees = categoryIndex === categoryWeights.length - 1
      ? total - allocated
      : Math.round(total * weight);
    allocated += allocatedAmountInRupees;
    return {
      id: `BDG-${String(projectIndex + 1).padStart(3, "0")}-${String(categoryIndex + 1).padStart(2, "0")}`,
      projectId: projectCodes[projectIndex],
      category,
      allocatedAmountInRupees,
      spentAmountInRupees: Math.round(allocatedAmountInRupees * spendRatio(projectIndex)),
    };
  });
});

const budgetMonths = ["2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05"];
const actualMonthWeights = [0.1, 0.12, 0.14, 0.16, 0.19, 0.29];
const plannedMonthWeights = [0.1, 0.11, 0.13, 0.14, 0.19, 0.33];
const splitAmount = (amount: number, weights: number[]) => {
  let assigned = 0;
  return weights.map((weight, index) => {
    const value = index === weights.length - 1 ? amount - assigned : Math.round(amount * weight);
    assigned += value;
    return value;
  });
};

export const seedBudgetPeriods: BudgetPeriodRecord[] = seedBudgetLines.flatMap((line) => {
  const planned = splitAmount(Math.round(line.allocatedAmountInRupees * 0.8), plannedMonthWeights);
  const actual = splitAmount(line.spentAmountInRupees, actualMonthWeights);
  return budgetMonths.map((month, index) => ({
    id: `${line.id}-${month}`,
    budgetLineId: line.id,
    projectId: line.projectId,
    category: line.category,
    month,
    plannedAmountInRupees: planned[index],
    actualAmountInRupees: actual[index],
  }));
});

export const seedProjects: Project[] = projectSpecs.map((project, index) => {
  const budgetLines = seedBudgetLines.filter((line) => line.projectId === projectCodes[index]);
  const contractorIds = [`CT-${String((index % 12) + 1).padStart(2, "0")}`, `CT-${String(((index + 4) % 12) + 1).padStart(2, "0")}`];
  const totalBudgetInRupees = budgetLines.reduce((sum, line) => sum + line.allocatedAmountInRupees, 0);
  const spentAmountInRupees = budgetLines.reduce((sum, line) => sum + line.spentAmountInRupees, 0);
  return {
    id: projectCodes[index],
    projectCode: projectCodes[index],
    projectName: project.name,
    description: `${project.type} construction programme for ${project.client}, including design coordination, procurement and site delivery.`,
    client: project.client,
    location: project.location,
    type: project.type,
    projectManagerId: managerIds[index],
    contractorIds,
    startDate: index < 5 ? "2025-01-15" : dateAt(-540 + index * 9),
    expectedEndDate: project.end,
    actualEndDate: project.lifecycle === "Completed" ? project.end : null,
    totalBudgetInRupees,
    spentAmountInRupees,
    progress: project.progress,
    priority: project.priority,
    status: project.lifecycle,
    scheduleStatus: project.schedule,
    teamSize: project.lifecycle === "Completed" ? 0 : 68 + ((index * 17) % 151),
  };
});

const materialSpecs = [
  ["Cement PPC (53 Grade)", "Cement", "MT", 32, 60, 6200, 1, 0],
  ["TMT Steel Fe500D", "Steel", "MT", 48, 40, 61500, 2, 0],
  ["River Sand (Zone II)", "Aggregates", "m³", 210, 120, 1450, 3, 1],
  ["20mm Aggregate", "Aggregates", "m³", 164, 150, 1280, 3, 2],
  ["Red Clay Bricks", "Masonry", "Nos", 12400, 20000, 8, 4, 1],
  ["AAC Blocks 200mm", "Masonry", "Nos", 6800, 4000, 5, 4, 3],
  ["CPVC Pipes 1 inch", "Plumbing", "Nos", 380, 200, 340, 6, 1],
  ["FRLS Copper Cable 4 sqmm", "Electrical", "Coil", 18, 25, 4800, 7, 2],
  ["Vitrified Tiles 600x600", "Finishing", "m²", 2400, 1500, 420, 8, 4],
  ["Exterior Emulsion Paint", "Finishing", "Ltr", 520, 600, 380, 9, 7],
  ["Ready Mix Concrete M35", "Concrete", "m³", 90, 80, 5900, 10, 0],
  ["Aluminium Glazing Profile", "Facade", "Mtr", 860, 500, 910, 11, 2],
  ["Fire-rated Gypsum Board", "Finishing", "Sheet", 740, 350, 680, 8, 6],
  ["HDPE Drainage Pipe 160mm", "Plumbing", "Mtr", 410, 250, 520, 6, 3],
  ["Rebar Coupler 20mm", "Steel", "Nos", 620, 400, 155, 2, 5],
  ["AAC Block Adhesive", "Masonry", "Bag", 280, 180, 390, 5, 8],
  ["LED Panel Light 36W", "Electrical", "Nos", 156, 100, 1450, 7, 4],
  ["PPE Safety Helmet", "Safety", "Nos", 84, 100, 620, 12, 1],
  ["Waterproofing Membrane", "Waterproofing", "Roll", 62, 40, 2850, 6, 3],
  ["Formwork Plywood 18mm", "Formwork", "Sheet", 95, 70, 2350, 4, 6],
  ["Crushed Stone Dust", "Aggregates", "m³", 180, 120, 970, 3, 5],
  ["Copper Earthing Strip", "Electrical", "Mtr", 230, 160, 310, 7, 9],
  ["Stainless Steel Railing", "Finishing", "Mtr", 144, 90, 2200, 8, 10],
  ["Fire Sprinkler Head", "Fire Protection", "Nos", 540, 300, 385, 12, 6],
] as const;

export const seedMaterials: Material[] = materialSpecs.map((item, index) => ({
  id: `MT-${String(index + 1).padStart(3, "0")}`,
  name: item[0],
  category: item[1],
  unit: item[2],
  quantityInStock: item[3],
  minimumStock: item[4],
  unitPriceInRupees: item[5],
  supplierId: `SUP-${String(item[6]).padStart(2, "0")}`,
  warehouseLocation: ["Mumbai Central Store", "Bengaluru Site Store", "Hyderabad Depot", "Pune Yard", "Chennai Store"][index % 5],
  projectId: projectCodes[item[7]],
}));

const activityTemplates = [
  "Slab shuttering and reinforcement",
  "Brick masonry and blockwork",
  "MEP conduit and pipe installation",
  "Curtain wall bracket installation",
  "Road base compaction",
  "Rebar fixing and inspection",
  "Concrete placement and curing",
  "Waterproofing membrane application",
  "Electrical cable tray installation",
  "Interior finishing and tiling",
  "Fire protection riser installation",
  "External drainage connection",
] as const;
const constructionPhases = ["Excavation & Foundation", "Structural Frame", "Masonry & Plastering", "MEP Works", "Facade & External", "Finishing & Handover"];
const progressOffsets = [-8, -4, 0, 4, 8];
const sixActivityOffsets = [-10, -6, -2, 2, 6, 10];
const fieldEmployeeIds = seedEmployees.slice(30).map((employee) => employee.id);

export const seedSiteActivities: SiteActivity[] = seedProjects
  .filter((project) => project.status === "Active")
  .flatMap((project, projectIndex) => {
    const count = projectIndex < 8 ? 6 : 5;
    const offsets = count === 6 ? sixActivityOffsets : progressOffsets;
    return Array.from({ length: count }, (_, activityIndex) => {
      const id = `ACT-${String((projectIndex < 8 ? projectIndex * 6 : 48 + (projectIndex - 8) * 5) + activityIndex + 1).padStart(3, "0")}`;
      const crew = 12 + ((projectIndex * 7 + activityIndex * 5) % 29);
      const startOffset = -30 + ((projectIndex * 3 + activityIndex * 4) % 22);
      return {
        id,
        projectId: project.id,
        phase: constructionPhases[activityIndex % constructionPhases.length],
        title: activityTemplates[(projectIndex * 3 + activityIndex) % activityTemplates.length],
        contractorId: project.contractorIds[activityIndex % project.contractorIds.length],
        employeeIds: [
          project.projectManagerId,
          fieldEmployeeIds[(projectIndex * 5 + activityIndex) % fieldEmployeeIds.length],
          fieldEmployeeIds[(projectIndex * 5 + activityIndex + 17) % fieldEmployeeIds.length],
        ],
        startDate: dateAt(startOffset),
        expectedEndDate: dateAt(startOffset + 18 + (activityIndex % 5)),
        status: project.scheduleStatus === "Delayed" && activityIndex === 0 ? "Delayed" : "In Progress",
        progress: Math.max(0, Math.min(98, project.progress + offsets[activityIndex])),
        crewSize: crew,
        priority: activityIndex === 0 && project.scheduleStatus === "Delayed" ? "High" : project.priority,
        latestUpdate: `${activityTemplates[(projectIndex * 3 + activityIndex) % activityTemplates.length]}: ${Math.max(0, Math.min(98, project.progress + offsets[activityIndex]))}% complete.`,
      };
    });
  });

export const seedPurchaseOrders: PurchaseOrder[] = seedMaterials.concat(seedMaterials.slice(0, 6)).map((material, index) => {
  const quantity = 18 + ((index * 13) % 42);
  return {
    id: `PO-${8891 + index}`,
    projectId: material.projectId,
    supplierId: material.supplierId,
    requestedByEmployeeId: seedProjects[index % seedProjects.length].projectManagerId,
    orderDate: dateAt(-12 + (index % 14)),
    expectedDeliveryDate: dateAt(3 + (index % 20)),
    status: index < 18 ? "Pending" : (["Approved", "Delivered", "Draft", "Delayed", "Approved", "Delivered"] as const)[(index - 18) % 6],
    lineItems: [{ materialId: material.id, quantity, unitPriceInRupees: material.unitPriceInRupees }],
  };
});

export const seedApprovalRequests: ApprovalRequest[] = seedPurchaseOrders.slice(0, 18).map((order, index) => {
  const material = seedMaterials.find((item) => item.id === order.lineItems[0].materialId)!;
  return {
    id: `APR-${String(index + 1).padStart(3, "0")}`,
    requestCode: order.id,
    title: `${material.name} – ${order.lineItems[0].quantity} ${material.unit}`,
    projectId: order.projectId,
    requestedByEmployeeId: order.requestedByEmployeeId,
    entityType: "Purchase Order",
    entityId: order.id,
    type: "Purchase Order",
    amountInRupees: order.lineItems.reduce((sum, line) => sum + line.quantity * line.unitPriceInRupees, 0),
    priority: index % 5 === 0 ? "High" : index % 3 === 0 ? "Low" : "Medium",
    status: "Pending",
    requestedDate: order.orderDate,
  };
});

export const seedTasks: Task[] = [
  ["Review RFI – Beam detail", 0, 0, "High", "To Do", 1],
  ["Approve material submittal", 1, 1, "Medium", "In Progress", 2],
  ["Complete site inspection report", 2, 2, "Medium", "To Do", 3],
  ["Update weekly progress", 3, 3, "Low", "To Do", 1],
  ["Confirm concrete pour checklist", 4, 4, "High", "In Progress", 2],
  ["Review scaffold inspection tags", 5, 5, "High", "To Do", 1],
  ["Issue revised MEP coordination plan", 6, 6, "Medium", "To Do", 4],
  ["Close waterproofing observation", 7, 7, "Low", "Done", -1],
  ["Check electrical panel labels", 8, 8, "Medium", "In Progress", 3],
  ["Submit monthly cost forecast", 9, 9, "High", "To Do", 5],
  ["Review subcontractor look-ahead", 10, 10, "Medium", "To Do", 6],
  ["Inspect formwork before concrete", 11, 11, "High", "Done", -2],
  ["Confirm fire-stopping materials", 12, 12, "Medium", "To Do", 7],
  ["Update site logistics plan", 13, 13, "Low", "In Progress", 4],
  ["Complete toolbox talk register", 14, 14, "Medium", "To Do", 2],
  ["Review delayed activity recovery plan", 15, 15, "High", "To Do", 1],
  ["Reconcile vendor delivery notes", 16, 16, "Low", "Done", -3],
  ["Prepare client coordination minutes", 17, 17, "Medium", "To Do", 8],
].map(([title, projectIndex, employeeIndex, priority, status, dueOffset], index) => ({
  id: `TSK-${String(index + 1).padStart(3, "0")}`,
  title: String(title),
  projectId: projectCodes[Number(projectIndex)],
  assignedToEmployeeId: seedEmployees[Number(employeeIndex)].id,
  priority: String(priority) as Task["priority"],
  status: String(status) as Task["status"],
  dueDate: dateAt(Number(dueOffset)),
}));

export const seedAttendance: AttendanceRecord[] = seedEmployees.map((employee, index) => ({
  id: `ATT-${String(index + 1).padStart(3, "0")}`,
  employeeId: employee.id,
  projectId: employee.projectIds[0],
  date: DEMO_REFERENCE_DATE,
  present: index < 87,
}));

export const seedTimesheets: Timesheet[] = ["2026-05-04", "2026-05-11", "2026-05-18", "2026-05-25"].flatMap((weekStartDate, weekIndex) =>
  seedEmployees.slice(0, 24).map((employee, index) => ({
    id: `TIM-${String(weekIndex * 24 + index + 1).padStart(3, "0")}`,
    employeeId: employee.id,
    projectId: employee.projectIds[0],
    weekStartDate,
    dailyHours: Array.from({ length: 7 }, (_, day) => (day === 6 ? 0 : day === 5 && index % 3 === 0 ? 4 : 8 + ((index + day + weekIndex) % 4 === 0 ? 1 : 0))),
    submitted: index % 4 !== 0 || weekIndex < 2,
  })),
);

const equipmentSpecs = [
  ["Tower Crane TC-7020", "Crane", 0, "In Use", 88, 6],
  ["Excavator CAT 320", "Earthmoving", 5, "In Use", 76, 36],
  ["Concrete Pump M42", "Concrete", 0, "In Use", 64, 8],
  ["Transit Mixer TM-12", "Concrete", 2, "Idle", 31, 5],
  ["Passenger Hoist PH-2", "Hoist", 1, "Maintenance", 0, 2],
  ["Road Roller BW-203", "Compaction", 3, "In Use", 59, 14],
  ["Boom Lift JLG 600S", "Access", 4, "In Use", 71, 10],
  ["Diesel Generator 250kVA", "Power", 2, "In Use", 82, 12],
  ["Mobile Crane 35T", "Crane", 10, "In Use", 67, 24],
  ["Backhoe Loader JCB 3DX", "Earthmoving", 8, "Idle", 29, 18],
  ["Rebar Bending Machine", "Fabrication", 15, "In Use", 73, 21],
  ["Scissor Lift 12m", "Access", 12, "Maintenance", 0, 4],
  ["Transit Mixer TM-18", "Concrete", 6, "In Use", 61, 17],
  ["Water Tanker 10KL", "Site Support", 3, "In Use", 54, 15],
  ["Passenger Hoist PH-4", "Hoist", 16, "In Use", 79, 11],
  ["Piling Rig PR-220", "Foundation", 22, "Idle", 35, 29],
  ["Air Compressor 500L", "Site Support", 9, "In Use", 69, 13],
  ["Forklift 5T", "Material Handling", 14, "In Use", 58, 20],
] as const;

export const seedEquipment: Equipment[] = equipmentSpecs.map((item, index) => ({
  id: `EQ-${String(index + 1).padStart(2, "0")}`,
  name: item[0],
  type: item[1],
  projectId: projectCodes[item[2]],
  status: item[3],
  utilization: item[4],
  nextServiceDate: dateAt(item[5]),
  operatorEmployeeId: item[3] === "Maintenance" || item[3] === "Idle" ? null : seedEmployees[30 + index].id,
}));

const incidentSpecs = [
  ["Worker without helmet at Level 9", 1, "Medium", "Open", 2],
  ["Scaffold tag missing – Block C", 0, "High", "Open", 1],
  ["Minor hand injury – first aid", 2, "Low", "Closed", -4],
  ["Fire extinguisher inspection overdue", 3, "Medium", "In Progress", -6],
  ["Excavation edge protection incomplete", 5, "High", "In Progress", -8],
  ["Temporary electrical panel unlocked", 4, "Low", "Closed", -10],
  ["Loose debris near pedestrian route", 8, "Low", "Open", 1],
  ["Lifting exclusion zone not marked", 9, "Medium", "In Progress", -2],
  ["Damaged access ladder removed from use", 11, "Medium", "Closed", -5],
  ["PPE register needs shift update", 15, "Low", "Open", 0],
  ["Near miss during material unloading", 16, "High", "In Progress", -1],
  ["Housekeeping observation at stair core", 19, "Low", "Closed", -7],
] as const;

export const seedSafetyReports: SafetyReport[] = incidentSpecs.map((incident, index) => ({
  id: `INC-${231 - index}`,
  title: incident[0],
  projectId: projectCodes[incident[1]],
  reportedByEmployeeId: seedEmployees[30 + index].id,
  lostTimeIncident: false,
  severity: incident[2],
  status: incident[3],
  date: dateAt(incident[4]),
}));

const inspectionSpecs = [
  ["Concrete cube strength test", 0, "Pass"],
  ["Rebar spacing check – Slab L12", 0, "Pass"],
  ["Waterproofing flood test", 1, "Fail"],
  ["Fire-fighting pressure test", 2, "Pass"],
  ["Plaster thickness audit", 3, "Rework"],
  ["Electrical insulation resistance test", 4, "Pass"],
  ["Pile integrity test", 5, "Pass"],
  ["MEP sleeve coordination check", 6, "Pass"],
  ["Roof drainage flow test", 7, "Pass"],
  ["Blockwork line and level survey", 8, "Rework"],
  ["HVAC duct leakage test", 9, "Pass"],
  ["Road sub-base compaction test", 10, "Fail"],
  ["Fire door installation audit", 11, "Pass"],
  ["Facade anchor pull-out test", 12, "Pass"],
  ["Water tank hydrostatic test", 13, "Pass"],
  ["Lift guide rail alignment", 14, "Pass"],
  ["Concrete cover meter survey", 15, "Rework"],
  ["Emergency lighting function test", 16, "Pass"],
] as const;

export const seedInspections: QualityInspection[] = inspectionSpecs.map((inspection, index) => ({
  id: `QCI-${String(410 + index).padStart(3, "0")}`,
  title: inspection[0],
  projectId: projectCodes[inspection[1]],
  inspectorEmployeeId: seedEmployees[30 + ((index + 9) % 70)].id,
  result: inspection[2],
  date: dateAt(-1 - (index % 14)),
}));

const documentNames = [
  "Structural_Drawings_TowerA_Rev7.pdf",
  "RFI-245_Beam_Detail_Clarification.docx",
  "Fire_NOC_Certificate.pdf",
  "Contract_Apex_Structural_Addendum.pdf",
  "MEP_Layout_BlockB.dwg",
  "Invoice_INV-4412_BharatSteels.pdf",
  "BOQ_Riverfront_Phase2.xlsx",
  "Site_Photos_Week20.zip",
  "Concrete_Pour_Checklist_L13.pdf",
  "Lookahead_Programme_Week22.xlsx",
  "Shop_Drawing_Facade_Rev3.pdf",
  "Safety_Induction_Register_May.xlsx",
  "Waterproofing_Test_Report.pdf",
  "Material_Submittal_Copper_Cable.pdf",
  "Client_Meeting_Minutes_2026-05-18.docx",
  "Crane_Inspection_Certificate.pdf",
  "Monthly_Cost_Report_April.xlsx",
  "Environmental_Monitoring_Log.pdf",
  "Site_Log_2026-05-19.pdf",
  "Structural_Calculation_Addendum.pdf",
  "Fire_Strategy_Revision_2.pdf",
  "AsBuilt_Drainage_Network.dwg",
  "Concrete_Cube_Results_Week20.xlsx",
  "Handover_Readiness_Checklist.pdf",
];

const documentFolders = ["Drawings & Plans", "RFIs", "Permits & Approvals", "Contracts", "Drawings & Plans", "Invoices", "Contracts", "Site Photos"];

export const seedDocuments: ProjectDocument[] = documentNames.map((name, index) => ({
  id: `DOC-${String(901 + index)}`,
  name,
  folder: documentFolders[index % documentFolders.length],
  projectId: projectCodes[index % 24],
  ownerEmployeeId: seedEmployees[index % seedEmployees.length].id,
  type: (name.split(".").pop() || "FILE").toUpperCase(),
  size: ["18.2 MB", "420 KB", "1.2 MB", "2.6 MB", "34.8 MB", "310 KB", "1.9 MB", "212 MB"][index % 8],
  status: index % 5 === 0 ? "In Review" : index % 4 === 0 ? "Draft" : "Approved",
  updatedAt: dateAt(-1 - (index % 16)),
}));

const reportDefinitions: [name: string, type: string, ownerIndex: number, size: string, format: "PDF" | "XLSX"][] = [
  ["Weekly Progress Report", "Progress", 0, "2.4 MB", "PDF"],
  ["Budget Variance – Q2", "Financial", 1, "1.1 MB", "XLSX"],
  ["Material Consumption Analysis", "Inventory", 2, "3.8 MB", "PDF"],
  ["Labor Productivity Summary", "Workforce", 3, "960 KB", "XLSX"],
  ["Safety Incident Register", "Safety", 4, "1.6 MB", "PDF"],
  ["Contractor Performance Scorecard", "Vendor", 5, "2.0 MB", "PDF"],
];

export const seedReports: ReportRecord[] = reportDefinitions.map((report, index) => ({
  id: `RPT-${String(index + 1).padStart(3, "0")}`,
  name: report[0],
  type: report[1],
  ownerEmployeeId: seedEmployees[report[2]].id,
  createdAt: dateAt(-2 - index * 2),
  size: report[3],
  format: report[4],
}));

export const seedNotifications: Notification[] = [
  ...seedApprovalRequests.slice(0, 6).map((request, index) => ({
    id: `NTF-${String(index + 1).padStart(3, "0")}`,
    text: `${request.requestCode} is awaiting approval`,
    kind: "warning" as const,
    createdAt: `${dateAt(-index)}T${String(9 + index).padStart(2, "0")}:20:00.000Z`,
    read: index > 2,
    href: "/approvals",
  })),
  ...seedSafetyReports.slice(0, 3).map((report, index) => ({
    id: `NTF-${String(index + 7).padStart(3, "0")}`,
    text: `${report.title} – ${seedProjects.find((project) => project.id === report.projectId)?.projectName ?? "Site"}`,
    kind: report.severity === "High" ? "danger" as const : "info" as const,
    createdAt: `${report.date}T08:30:00.000Z`,
    read: index > 0,
    href: "/safety",
  })),
  ...seedSiteActivities.slice(0, 3).map((activity, index) => ({
    id: `NTF-${String(index + 10).padStart(3, "0")}`,
    text: `${activity.title} updated to ${activity.progress}%`,
    kind: "success" as const,
    createdAt: `${dateAt(-index)}T07:45:00.000Z`,
    read: true,
    href: "/site-progress",
  })),
];

export const seedDailyLogs: DailySiteLog[] = seedSiteActivities.slice(0, 10).map((activity, index) => ({
  id: `LOG-${String(index + 1).padStart(3, "0")}`,
  activityId: activity.id,
  authorEmployeeId: activity.employeeIds[0],
  text: activity.latestUpdate,
  weather: ["Sunny 29°", "Cloudy 27°", "Sunny 31°", "Light rain 25°"][index % 4],
}));

export const initialDemoData: DemoDataState = {
  schemaVersion: 1,
  projects: seedProjects,
  contractors: seedContractors,
  suppliers: seedSuppliers,
  employees: seedEmployees,
  materials: seedMaterials,
  purchaseOrders: seedPurchaseOrders,
  budgetLines: seedBudgetLines,
  budgetPeriods: seedBudgetPeriods,
  siteActivities: seedSiteActivities,
  tasks: seedTasks,
  approvalRequests: seedApprovalRequests,
  attendance: seedAttendance,
  timesheets: seedTimesheets,
  equipment: seedEquipment,
  safetyReports: seedSafetyReports,
  inspections: seedInspections,
  documents: seedDocuments,
  reports: seedReports,
  notifications: seedNotifications,
  dailyLogs: seedDailyLogs,
};
