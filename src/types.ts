export type UserRole =
  | 'super_admin'
  | 'ceo'
  | 'coo'
  | 'cfo'
  | 'hr_manager'
  | 'sales_manager'
  | 'operations_manager'
  | 'project_manager'
  | 'employee'
  | 'customer_portal'
  | 'vendor_portal';

export type MainModule =
  | 'super_admin'
  | 'ceo_dashboard'
  | 'hr'
  | 'crm_sales'
  | 'inventory_procurement'
  | 'finance'
  | 'projects_tasks'
  | 'spreadsheet'
  | 'documents'
  | 'forms'
  | 'communication'
  | 'knowledge_base'
  | 'automation'
  | 'bi_analytics'
  | 'compliance_legal_lms';

export interface Company {
  id: string;
  name: string;
  logo: string;
  plan: 'Startup' | 'Growth' | 'Business' | 'Enterprise';
  status: 'active' | 'suspended';
  mrr: number;
  usersCount: number;
  branches: string[];
  features: Record<string, boolean>;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  branch: string;
  status: 'active' | 'on_leave' | 'resigned';
  salary: number;
  joinDate: string;
  avatar: string;
  performanceScore: number;
  riskOfResignation: 'Low' | 'Medium' | 'High';
}

export interface LeadDeal {
  id: string;
  title: string;
  companyName: string;
  contactName: string;
  email: string;
  value: number;
  stage: 'Lead' | 'Qualification' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  branch: string;
  assignedTo: string;
  probability: number;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  warehouse: string;
  stockLevel: number;
  reorderPoint: number;
  unitPrice: number;
  barcode: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface FinancialRecord {
  id: string;
  date: string;
  type: 'Income' | 'Expense';
  category: string;
  description: string;
  amount: number;
  account: string;
  status: 'Reconciled' | 'Pending';
  branch: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  projectName: string;
  assignee: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'To Do' | 'In Progress' | 'Review' | 'Completed';
  loggedHours: number;
  estimatedHours: number;
}

export interface SpreadsheetRow {
  id: string;
  [key: string]: any;
}

export interface DocumentFile {
  id: string;
  name: string;
  type: 'folder' | 'pdf' | 'doc' | 'sheet' | 'image';
  size: string;
  updatedAt: string;
  owner: string;
  sharedWith: string[];
  ocrSummary?: string;
}

export interface AutomationNode {
  id: string;
  type: 'trigger' | 'condition' | 'action' | 'ai_action';
  title: string;
  subtitle: string;
  status: 'active' | 'paused';
  iconName: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  timestamp: string;
  isAi?: boolean;
}
