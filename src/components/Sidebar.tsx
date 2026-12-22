import React from 'react';
import {
  Crown,
  LayoutDashboard,
  Users,
  Briefcase,
  Package,
  Landmark,
  Kanban,
  Table,
  FolderGit2,
  FileText,
  MessageSquare,
  BookOpen,
  Workflow,
  BarChart3,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { MainModule, UserRole } from '../types';

interface SidebarProps {
  currentModule: MainModule;
  onSelectModule: (module: MainModule) => void;
  userRole: UserRole;
}

interface NavItem {
  id: MainModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeColor?: string;
  rolesAllowed?: UserRole[];
}

interface NavGroup {
  groupName: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentModule,
  onSelectModule,
  userRole,
}) => {
  const groups: NavGroup[] = [
    {
      groupName: 'Platform & Strategy',
      items: [
        {
          id: 'super_admin',
          label: 'Super Admin PaaS',
          icon: Crown,
          badge: 'SuperAdmin',
          badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        },
        {
          id: 'ceo_dashboard',
          label: 'Executive CEO OS',
          icon: LayoutDashboard,
          badge: 'Live',
          badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        },
      ],
    },
    {
      groupName: 'Core Operations',
      items: [
        { id: 'hr', label: 'HR & Payroll', icon: Users, badge: '5 Staff' },
        { id: 'crm_sales', label: 'CRM & Sales Deals', icon: Briefcase, badge: '$892k' },
        { id: 'inventory_procurement', label: 'Procurement & Stock', icon: Package },
        { id: 'finance', label: 'Finance & Cashflow', icon: Landmark },
      ],
    },
    {
      groupName: 'Productivity Suite',
      items: [
        { id: 'projects_tasks', label: 'Projects & Tasks', icon: Kanban, badge: '3 Active' },
        { id: 'spreadsheet', label: 'Spreadsheet (Excel AI)', icon: Table },
        { id: 'documents', label: 'Documents & OCR', icon: FolderGit2 },
        { id: 'forms', label: 'Smart Forms Builder', icon: FileText },
        { id: 'knowledge_base', label: 'Knowledge Base', icon: BookOpen },
      ],
    },
    {
      groupName: 'Communication & AI',
      items: [
        { id: 'communication', label: 'Slack & Email Suite', icon: MessageSquare, badge: '4 New' },
        { id: 'automation', label: 'Workflow Engine', icon: Workflow, badge: 'AI Flow' },
        { id: 'bi_analytics', label: 'BI Analytics', icon: BarChart3 },
        { id: 'compliance_legal_lms', label: 'Compliance & Legal', icon: ShieldCheck },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-[#0E0E10] border-r border-white/10 text-slate-300 flex flex-col h-[calc(100vh-61px)] sticky top-[61px] overflow-y-auto shrink-0 select-none">
      <div className="p-4 space-y-6">
        {groups.map((group) => (
          <div key={group.groupName} className="space-y-1.5">
            <div className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              {group.groupName}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentModule === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectModule(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition group ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.35)]'
                      : 'hover:bg-white/5 text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full border font-mono ${
                        item.badgeColor || 'bg-white/5 text-slate-400 border-white/10'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer System Status Banner */}
      <div className="mt-auto p-4 border-t border-white/5 bg-[#0A0A0B]">
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span>BusinessOS Cluster Active</span>
        </div>
        <div className="text-[10px] text-slate-500 mt-1 font-mono">
          CPU: 12% | Latency: 14ms | Gemini: Online
        </div>
      </div>
    </aside>
  );
};
