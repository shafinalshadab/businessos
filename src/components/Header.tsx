import React from 'react';
import {
  Building2,
  MapPin,
  Shield,
  Sparkles,
  Bell,
  Search,
  ChevronDown,
  Globe2,
  Zap,
  Check,
} from 'lucide-react';
import { Company, UserRole } from '../types';

interface HeaderProps {
  companies?: Company[];
  selectedCompany?: Company;
  activeCompany?: Company;
  onSelectCompany: (company: Company) => void;
  selectedBranch?: string;
  activeBranch?: string;
  onSelectBranch: (branch: string) => void;
  userRole?: UserRole;
  activeRole?: string;
  onSelectRole: (role: any) => void;
  onOpenBrainModal?: () => void;
  onOpenBrain?: () => void;
  onToggleAiDrawer?: () => void;
  onOpenAssistant?: () => void;
  unreadNotifications?: number;
}

export const Header: React.FC<HeaderProps> = ({
  companies = [],
  selectedCompany,
  activeCompany,
  onSelectCompany,
  selectedBranch,
  activeBranch,
  onSelectBranch,
  userRole,
  activeRole,
  onSelectRole,
  onOpenBrainModal,
  onOpenBrain,
  onToggleAiDrawer,
  onOpenAssistant,
  unreadNotifications = 2,
}) => {
  const currentCompany = activeCompany || selectedCompany || { id: 'c1', name: 'Acme Corp', logo: '🏢', branches: ['HQ - San Francisco', 'London Hub', 'Chittagong Port'] };
  const currentBranch = activeBranch || selectedBranch || 'HQ - San Francisco';
  const currentRole = (activeRole || userRole || 'ceo') as UserRole;
  const handleBrain = onOpenBrainModal || onOpenBrain || (() => {});
  const handleAssistant = onToggleAiDrawer || onOpenAssistant || (() => {});

  const [showCompanyMenu, setShowCompanyMenu] = React.useState(false);
  const [showRoleMenu, setShowRoleMenu] = React.useState(false);

  const roleLabels: Record<string, string> = {
    super_admin: 'Super Admin',
    ceo: 'CEO / Executive',
    coo: 'COO Operations',
    cfo: 'CFO Finance',
    hr_manager: 'HR Manager',
    sales_manager: 'Sales Director',
    CEO: 'CEO / Executive',
    'Super Admin': 'Super Admin',
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0E0E10] border-b border-white/10 text-white px-6 py-3 flex items-center justify-between">
      {/* Left Branding & Tenant/Branch Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-lg shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            B
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white flex items-center gap-1.5">
              BusinessOS <span className="text-indigo-400 font-bold">AI</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">Enterprise Operations Engine</p>
          </div>
        </div>

        <div className="h-5 w-[1px] bg-white/10 hidden sm:block" />

        {/* Multi-Tenant Company Selector */}
        <div className="relative">
          <button
            onClick={() => setShowCompanyMenu(!showCompanyMenu)}
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-200 transition"
          >
            <span className="text-sm">{currentCompany.logo}</span>
            <span className="max-w-[130px] truncate font-medium">{currentCompany.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showCompanyMenu && (
            <div className="absolute left-0 mt-2 w-60 bg-[#161618] border border-white/10 rounded-2xl shadow-2xl z-50 py-2 backdrop-blur-xl">
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">
                Switch Tenant Organization
              </div>
              {companies.map((comp) => (
                <button
                  key={comp.id}
                  onClick={() => {
                    onSelectCompany(comp);
                    setShowCompanyMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 flex items-center justify-between hover:bg-white/5 text-xs text-slate-200 transition"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span>{comp.logo}</span>
                    <span className="truncate">{comp.name}</span>
                  </div>
                  {comp.id === currentCompany.id && <Check className="w-4 h-4 text-emerald-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Branch Selector */}
        <div className="hidden md:flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs text-slate-300">
          <MapPin className="w-3.5 h-3.5 text-indigo-400" />
          <select
            value={currentBranch}
            onChange={(e) => onSelectBranch(e.target.value)}
            className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer text-xs"
          >
            {(currentCompany.branches || ['HQ - San Francisco']).map((b) => (
              <option key={b} value={b} className="bg-[#161618] text-slate-200">
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center Search / Command Launcher */}
      <div className="flex-1 max-w-md mx-6 hidden lg:block">
        <div className="relative">
          <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            onClick={handleBrain}
            readOnly
            placeholder="Ask Business Brain: 'Predict next quarter revenue & cashflow'..."
            className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 rounded-full py-2 pl-10 pr-12 text-xs focus:outline-none transition-all placeholder:text-slate-500 text-slate-200 cursor-pointer"
          />
          <kbd className="absolute right-3 top-2 bg-white/10 text-slate-400 text-[10px] px-2 py-0.5 rounded-full border border-white/10 font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1.5 rounded-xl text-xs font-semibold transition"
          >
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">{roleLabels[currentRole] || currentRole}</span>
            <ChevronDown className="w-3 h-3 text-indigo-400" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-[#161618] border border-white/10 rounded-2xl shadow-2xl z-50 py-2 backdrop-blur-xl">
              <div className="px-3 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">
                Simulate Role
              </div>
              {['CEO', 'Super Admin', 'COO', 'CFO', 'HR Manager', 'Sales Director'].map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    onSelectRole(r);
                    setShowRoleMenu(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-white/5 flex items-center justify-between transition"
                >
                  <span>{r}</span>
                  {r === currentRole && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* AI Copilot Button */}
        <button
          onClick={handleAssistant}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-medium px-3.5 py-1.5 rounded-xl text-xs shadow-[0_0_15px_rgba(99,102,241,0.3)] transition"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">AI Copilot</span>
        </button>

        {/* Notifications */}
        <button className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition relative">
          <Bell className="w-4 h-4" />
          {unreadNotifications > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
          )}
        </button>

        {/* Profile Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 p-[1.5px] cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="User"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};
