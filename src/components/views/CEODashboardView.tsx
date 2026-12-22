import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Briefcase,
  AlertTriangle,
  Sparkles,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { Company, Employee, LeadDeal, FinancialRecord } from '../../types';

interface CEODashboardViewProps {
  company: Company;
  employees: Employee[];
  deals: LeadDeal[];
  finance: FinancialRecord[];
  branch: string;
  onOpenBrain: () => void;
}

export const CEODashboardView: React.FC<CEODashboardViewProps> = ({
  company,
  employees,
  deals,
  finance,
  branch,
  onOpenBrain,
}) => {
  const totalPipeline = deals.reduce((acc, d) => acc + d.value, 0);
  const totalIncome = finance
    .filter((f) => f.type === 'Income')
    .reduce((acc, f) => acc + f.amount, 0);
  const totalExpense = finance
    .filter((f) => f.type === 'Expense')
    .reduce((acc, f) => acc + f.amount, 0);
  const netProfit = totalIncome - totalExpense;

  return (
    <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
      {/* Top Banner Bar */}
      <div className="bg-[#161618] border border-white/10 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{company.logo}</span>
            <h1 className="text-2xl font-light tracking-tight text-white">
              {company.name} <span className="text-indigo-400 font-semibold">Executive OS</span>
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold uppercase tracking-wider">
              {branch}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Real-time business telemetry, automated financial pulse, and predictive AI model forecasting.
          </p>
        </div>

        <button
          onClick={onOpenBrain}
          className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>Execute Brain Forecast</span>
        </button>
      </div>

      {/* Main Content Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Financial Pulse (4 cols) */}
        <div className="md:col-span-4 bg-[#161618] rounded-2xl border border-white/10 p-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Cash Flow Pulse</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                +14.2%
              </span>
            </div>
            <h2 className="text-4xl font-light text-white tracking-tight mt-3">${totalIncome.toLocaleString()}</h2>
            <p className="text-xs text-slate-400 mt-1">Net profit: ${netProfit.toLocaleString()}</p>
          </div>

          <div className="h-24 flex items-end gap-1.5 pt-4">
            <div className="flex-1 bg-white/10 h-1/2 rounded-md"></div>
            <div className="flex-1 bg-white/10 h-2/3 rounded-md"></div>
            <div className="flex-1 bg-white/10 h-3/4 rounded-md"></div>
            <div className="flex-1 bg-indigo-500 h-full rounded-md shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
            <div className="flex-1 bg-white/10 h-2/3 rounded-md"></div>
            <div className="flex-1 bg-white/10 h-5/6 rounded-md"></div>
            <div className="flex-1 bg-emerald-500 h-4/5 rounded-md"></div>
          </div>

          <div className="flex justify-between text-[10px] text-slate-500 font-mono tracking-wider">
            <span>MON</span><span>WED</span><span>FRI</span><span>SUN</span>
          </div>
        </div>

        {/* AI Business Brain Forecasting (8 cols) */}
        <div className="md:col-span-8 bg-gradient-to-br from-indigo-900/20 via-[#161618] to-[#161618] rounded-2xl border border-indigo-500/20 p-6 flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">AI Predictive Model</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">Gemini 1.5 Pro Telemetry</span>
          </div>

          <div className="flex-1 my-2">
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              "Based on active <span className="text-white font-medium">Sales Velocity (${totalPipeline.toLocaleString()})</span> and <span className="text-white font-medium">Chittagong Port Terminal Growth</span>, we predict an <span className="text-indigo-400 font-semibold">8.4% revenue uptick</span> by end of quarter. Recommended action: reallocate $50k marketing budget to EMEA expansion."
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-2">
              <button onClick={onOpenBrain} className="text-xs bg-white/5 border border-white/10 hover:border-indigo-500/40 text-slate-200 px-3.5 py-2 rounded-xl transition-colors">
                Generate Full Audit Report
              </button>
              <button onClick={onOpenBrain} className="text-xs bg-white/5 border border-white/10 hover:border-indigo-500/40 text-slate-200 px-3.5 py-2 rounded-xl transition-colors">
                Adjust Financial Parameters
              </button>
            </div>
            <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> High Confidence (94%)
            </span>
          </div>
        </div>

        {/* Strategic Deals Pipeline (6 cols) */}
        <div className="md:col-span-6 bg-[#161618] rounded-2xl border border-white/10 p-6 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Deal Pipeline Overview</span>
            <span className="text-xs text-indigo-400 font-medium cursor-pointer hover:underline">View All CRM →</span>
          </div>

          <div className="space-y-3">
            {deals.slice(0, 3).map((d) => (
              <div key={d.id} className="flex items-center gap-3 p-3.5 bg-white/[0.02] border border-white/5 rounded-xl hover:border-white/10 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/20">
                  {d.companyName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{d.companyName}</div>
                  <div className="text-[10px] text-slate-400">{d.title} • {d.assignedTo}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-emerald-400">${d.value.toLocaleString()}</div>
                  <div className="text-[10px] text-amber-400">{d.stage}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
              <div className="text-xl font-light text-white">${totalPipeline.toLocaleString()}</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-0.5">Pipeline Value</div>
            </div>
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
              <div className="text-xl font-light text-emerald-400">21.4%</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-0.5">Win Rate</div>
            </div>
          </div>
        </div>

        {/* Global Operations Hubs (6 cols) */}
        <div className="md:col-span-6 bg-[#161618] rounded-2xl border border-white/10 p-6 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Global Branch Network</span>
            <span className="text-xs text-slate-400 font-mono">{company.branches.length} Active Hubs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {company.branches.map((b) => (
              <div key={b} className="p-3.5 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{b}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">
                    {b.includes('Chittagong') ? 'Port & Distribution' : b.includes('San Francisco') ? 'HQ & Engineering' : 'EMEA Regional Hub'}
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                    Online
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              <span className="text-xs text-slate-300">Executive Headcount Active</span>
            </div>
            <span className="text-xs font-bold text-white">{employees.length} Personnel</span>
          </div>
        </div>
      </div>
    </div>
  );
};
