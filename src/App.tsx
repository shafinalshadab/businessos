import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { AIBusinessBrainModal } from './components/AIBusinessBrainModal';
import { AIAssistantDrawer } from './components/AIAssistantDrawer';

// Views
import { SuperAdminView } from './components/views/SuperAdminView';
import { CEODashboardView } from './components/views/CEODashboardView';
import { HRView } from './components/views/HRView';
import { CRMView } from './components/views/CRMView';
import { InventoryProcurementView } from './components/views/InventoryProcurementView';
import { FinanceView } from './components/views/FinanceView';
import { ProjectsTasksView } from './components/views/ProjectsTasksView';
import { SpreadsheetView } from './components/views/SpreadsheetView';
import { DocumentsView } from './components/views/DocumentsView';
import { FormsView } from './components/views/FormsView';
import { ChatEmailView } from './components/views/ChatEmailView';
import { KnowledgeBaseView } from './components/views/KnowledgeBaseView';
import { AutomationView } from './components/views/AutomationView';
import { BIAnalyticsView } from './components/views/BIAnalyticsView';
import { ComplianceLegalLMSView } from './components/views/ComplianceLegalLMSView';
import { PortalsView } from './components/views/PortalsView';

// Mock Data
import {
  INITIAL_COMPANIES,
  INITIAL_EMPLOYEES,
  INITIAL_DEALS,
  INITIAL_INVENTORY,
  INITIAL_FINANCE,
  INITIAL_TASKS,
  INITIAL_SPREADSHEET,
  INITIAL_DOCUMENTS,
  INITIAL_AUTOMATIONS,
} from './data/mockData';

import {
  Company,
  Employee,
  LeadDeal,
  InventoryItem,
  FinancialRecord,
  ProjectTask,
  SpreadsheetRow,
  DocumentFile,
  AutomationNode,
  MainModule,
} from './types';

export default function App() {
  // Navigation & Tenant state
  const [activeModule, setActiveModule] = useState<MainModule>('ceo_dashboard');
  const [activeRole, setActiveRole] = useState('CEO');
  const [activeBranch, setActiveBranch] = useState('HQ - San Francisco');
  const [activeCompany, setActiveCompany] = useState<Company>(INITIAL_COMPANIES[0]);

  // AI Modals state
  const [showBrainModal, setShowBrainModal] = useState(false);
  const [showAssistantDrawer, setShowAssistantDrawer] = useState(false);

  // Core Datasets State
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [deals, setDeals] = useState<LeadDeal[]>(INITIAL_DEALS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [finance, setFinance] = useState<FinancialRecord[]>(INITIAL_FINANCE);
  const [tasks, setTasks] = useState<ProjectTask[]>(INITIAL_TASKS);
  const [spreadsheetRows, setSpreadsheetRows] = useState<SpreadsheetRow[]>(INITIAL_SPREADSHEET);
  const [documents, setDocuments] = useState<DocumentFile[]>(INITIAL_DOCUMENTS);
  const [automationNodes, setAutomationNodes] = useState<AutomationNode[]>(INITIAL_AUTOMATIONS);

  // Data Handlers
  const handleAddEmployee = (newEmp: Employee) => setEmployees((prev) => [newEmp, ...prev]);
  const handleAddDeal = (newDeal: LeadDeal) => setDeals((prev) => [newDeal, ...prev]);
  const handleUpdateDealStage = (id: string, stage: LeadDeal['stage']) => {
    setDeals((prev) => prev.map((d) => (d.id === id ? { ...d, stage } : d)));
  };
  const handleAddInventory = (newItem: InventoryItem) => setInventory((prev) => [newItem, ...prev]);
  const handleAddFinance = (rec: FinancialRecord) => setFinance((prev) => [rec, ...prev]);
  const handleAddTask = (task: ProjectTask) => setTasks((prev) => [task, ...prev]);
  const handleUpdateTaskStatus = (id: string, status: ProjectTask['status']) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };
  const handleAddSpreadsheetRow = (row: SpreadsheetRow) => setSpreadsheetRows((prev) => [...prev, row]);
  const handleAddDocument = (doc: DocumentFile) => setDocuments((prev) => [doc, ...prev]);
  const handleAddAutomationNode = (node: AutomationNode) => setAutomationNodes((prev) => [...prev, node]);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Header Bar */}
      <Header
        activeCompany={activeCompany}
        onSelectCompany={setActiveCompany}
        activeRole={activeRole}
        onSelectRole={setActiveRole}
        activeBranch={activeBranch}
        onSelectBranch={setActiveBranch}
        onOpenBrain={() => setShowBrainModal(true)}
        onOpenAssistant={() => setShowAssistantDrawer(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar
          currentModule={activeModule}
          onSelectModule={setActiveModule}
          userRole={activeRole as any}
        />

        {/* Main Operating Workspace */}
        <main className="flex-1 overflow-y-auto bg-[#0A0A0B] pb-10">
          {activeModule === 'super_admin' && <SuperAdminView companies={INITIAL_COMPANIES} />}

          {activeModule === 'ceo_dashboard' && (
            <CEODashboardView
              company={activeCompany}
              employees={employees}
              deals={deals}
              inventory={inventory}
              finance={finance}
              branch={activeBranch}
              onOpenBrain={() => setShowBrainModal(true)}
            />
          )}

          {activeModule === 'hr' && (
            <HRView
              employees={employees}
              branch={activeBranch}
              onAddEmployee={handleAddEmployee}
            />
          )}

          {activeModule === 'crm_sales' && (
            <CRMView
              deals={deals}
              branch={activeBranch}
              onAddDeal={handleAddDeal}
              onUpdateDealStage={handleUpdateDealStage}
            />
          )}

          {activeModule === 'inventory_procurement' && (
            <InventoryProcurementView
              inventory={inventory}
              branch={activeBranch}
              onAddItem={handleAddInventory}
            />
          )}

          {activeModule === 'finance' && (
            <FinanceView
              finance={finance}
              branch={activeBranch}
              onAddRecord={handleAddFinance}
            />
          )}

          {activeModule === 'projects_tasks' && (
            <ProjectsTasksView
              tasks={tasks}
              onAddTask={handleAddTask}
              onUpdateTaskStatus={handleUpdateTaskStatus}
            />
          )}

          {activeModule === 'spreadsheet' && (
            <SpreadsheetView rows={spreadsheetRows} onAddRow={handleAddSpreadsheetRow} />
          )}

          {activeModule === 'documents' && (
            <DocumentsView documents={documents} onAddDocument={handleAddDocument} />
          )}

          {activeModule === 'forms' && <FormsView />}

          {activeModule === 'communication' && <ChatEmailView />}

          {activeModule === 'knowledge_base' && <KnowledgeBaseView />}

          {activeModule === 'automation' && (
            <AutomationView nodes={automationNodes} onAddNode={handleAddAutomationNode} />
          )}

          {activeModule === 'bi_analytics' && <BIAnalyticsView />}

          {activeModule === 'compliance_legal_lms' && <ComplianceLegalLMSView />}

          {/* Catch-all Fallback View for Niche Modules */}
          {!['super_admin', 'ceo_dashboard', 'hr', 'crm_sales', 'inventory_procurement', 'finance', 'projects_tasks', 'spreadsheet', 'documents', 'forms', 'communication', 'knowledge_base', 'automation', 'bi_analytics', 'compliance_legal_lms'].includes(
            activeModule
          ) && (
            <div className="p-8 text-center space-y-4 max-w-lg mx-auto mt-12 bg-[#161618] border border-white/10 rounded-2xl shadow-2xl">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center mx-auto text-xl font-black shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                B
              </div>
              <h2 className="text-lg font-light text-white capitalize tracking-tight">
                {activeModule.replace('_', ' ')} <span className="font-semibold text-indigo-400">Suite</span>
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Integrated with BusinessOS AI Core Engine. Configured for tenant <strong>{activeCompany.name}</strong> at <strong>{activeBranch}</strong>.
              </p>
              <button
                onClick={() => setShowBrainModal(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] transition"
              >
                Ask AI Business Brain About {activeModule.replace('_', ' ')}
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Activity Ticker Footer */}
      <footer className="h-9 bg-[#0E0E10] border-t border-white/10 px-6 flex items-center justify-between text-[10px] text-slate-500 font-medium tracking-wide uppercase select-none shrink-0 z-30">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            System: Operational
          </div>
          <div className="opacity-60 hidden sm:block">Node: US-EAST-01</div>
          <div className="opacity-60 hidden md:block">API: 12ms latency</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-indigo-400 font-semibold">
            AI Telemetry Sync Active
          </div>
          <div className="font-mono text-slate-400">14:28:02 UTC</div>
        </div>
      </footer>

      {/* Global AI Modals */}
      <AIBusinessBrainModal isOpen={showBrainModal} onClose={() => setShowBrainModal(false)} />
      <AIAssistantDrawer
        isOpen={showAssistantDrawer}
        onClose={() => setShowAssistantDrawer(false)}
        activeModule={activeModule}
      />
    </div>
  );
}
