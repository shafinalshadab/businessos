# BusinessOS AI

**BusinessOS AI** is a unified, multi-tenant Business Operating System PaaS combining ERP, CRM, HR, finance, inventory, project management, productivity tools, BI analytics, compliance, and workflow automation with Gemini-powered intelligence.

## Features

### Platform & Executive
- **Super Admin PaaS** (`super_admin`) — Multi-tenant organization overview
- **Executive CEO OS** (`ceo_dashboard`) — Unified executive overview across revenue, pipeline, staff, inventory, and cashflow
- **Tenant, Branch & Role Switching** — Switch between companies, office branches, and user roles from the top header

### Core Operations
- **HR & Payroll** (`hr`) — Employee directory and onboarding entries
- **CRM & Sales Deals** (`crm_sales`) — Sales pipeline tracking with stage updates
- **Procurement & Stock** (`inventory_procurement`) — Inventory and stock tracking
- **Finance & Cashflow** (`finance`) — Financial records and ledger entries

### Productivity Suite
- **Projects & Tasks** (`projects_tasks`) — Task creation and status tracking
- **Spreadsheet (Excel AI)** (`spreadsheet`) — Tabular data workspace with AI formula/SQL generation
- **Documents & OCR** (`documents`) — Document management workspace
- **Smart Forms Builder** (`forms`) — Form building view
- **Knowledge Base** (`knowledge_base`) — Internal wiki and documentation view

### Comms, Automation & Governance
- **Slack & Email Suite** (`communication`) — Unified messaging and email view
- **Workflow Engine** (`automation`) — Visual automation node workspace with AI workflow generation
- **BI Analytics** (`bi_analytics`) — Business intelligence and reporting view
- **Compliance & Legal** (`compliance_legal_lms`) — Compliance, legal, and LMS workspace

### AI Capabilities
- **AI Business Brain Modal** — Executive Q&A over operational context (`/api/ai/brain`)
- **Departmental AI Assistant Drawer** — Context-aware assistant scoped to the active module (`/api/ai/assistant`)
- **AI Formula & SQL Generator** — Converts natural language into spreadsheet formulas and SQL (`/api/ai/formula`)
- **AI Workflow Builder** — Generates trigger/condition/action/AI workflow nodes from a goal (`/api/ai/workflow`)

> **Note:** When `GEMINI_API_KEY` is not set, all `/api/ai/*` endpoints gracefully fall back to deterministic simulated responses. Core operational datasets currently run in client-side React state initialized from `src/data/mockData.ts`.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, Motion
- **Backend:** Express 4, `@google/genai` (Gemini `gemini-3.6-flash`), `tsx` / `esbuild`

## Project Structure

```text
├── server.ts                  # Express server, Vite middleware, and /api/ai/* routes
├── index.html                 # HTML entry point
├── package.json               # Scripts and dependencies
├── metadata.json              # App metadata and capabilities
├── .env.example               # Environment variable template
└── src/
    ├── App.tsx                # Main workspace shell, module routing, and state
    ├── types.ts               # Shared TypeScript interfaces and MainModule union
    ├── data/
    │   └── mockData.ts        # Initial seed data for all modules
    └── components/
        ├── Header.tsx         # Tenant, branch, role switchers & AI triggers
        ├── Sidebar.tsx        # Module navigation sidebar
        ├── AIBusinessBrainModal.tsx
        ├── AIAssistantDrawer.tsx
        └── views/             # Operational, productivity, and admin module views
            ├── SuperAdminView.tsx
            ├── CEODashboardView.tsx
            ├── HRView.tsx
            ├── CRMView.tsx
            ├── InventoryProcurementView.tsx
            ├── FinanceView.tsx
            ├── ProjectsTasksView.tsx
            ├── SpreadsheetView.tsx
            ├── DocumentsView.tsx
            ├── FormsView.tsx
            ├── ChatEmailView.tsx
            ├── KnowledgeBaseView.tsx
            ├── AutomationView.tsx
            ├── BIAnalyticsView.tsx
            ├── ComplianceLegalLMSView.tsx
            └── PortalsView.tsx
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and add your Gemini API key:
```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | API key used server-side by `@google/genai` for `/api/ai/*` routes |
| `APP_URL` | Hosted application URL (injected automatically in AI Studio) |

### 3. Run in development
```bash
npm run dev
```
Starts the Express server with Vite middleware at `http://0.0.0.0:3000`.

### 4. Type-check, build, and run in production
```bash
npm run lint     # tsc --noEmit
npm run build    # vite build + esbuild bundle for server.ts -> dist/server.cjs
npm start        # node dist/server.cjs
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service status, version, and whether `GEMINI_API_KEY` is configured |
| `POST` | `/api/ai/brain` | Executive Q&A (`{ query, contextData }`) |
| `POST` | `/api/ai/assistant` | Departmental AI reply (`{ department, prompt, messageHistory }`) |
| `POST` | `/api/ai/formula` | Natural language to Excel formula & SQL (`{ requestText, columns }`) |
| `POST` | `/api/ai/workflow` | Goal to visual automation workflow JSON (`{ goal }`) |
