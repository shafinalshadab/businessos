import React, { useState } from 'react';
import {
  Crown,
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Sliders,
  Plus,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HardDrive,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Company } from '../../types';

interface SuperAdminViewProps {
  companies: Company[];
  onUpdateCompany: (company: Company) => void;
  onCreateCompany: (newComp: Company) => void;
}

export const SuperAdminView: React.FC<SuperAdminViewProps> = ({
  companies,
  onUpdateCompany,
  onCreateCompany,
}) => {
  const [selectedCompForFeatures, setSelectedCompForFeatures] = useState<Company | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCompName, setNewCompName] = useState('');
  const [newCompPlan, setNewCompPlan] = useState<'Startup' | 'Growth' | 'Business' | 'Enterprise'>('Growth');

  const totalMRR = companies.reduce((acc, c) => acc + c.mrr, 0);
  const totalARR = totalMRR * 12;
  const totalUsers = companies.reduce((acc, c) => acc + c.usersCount, 0);

  const handleToggleFeature = (featureKey: string) => {
    if (!selectedCompForFeatures) return;
    const updated = {
      ...selectedCompForFeatures,
      features: {
        ...selectedCompForFeatures.features,
        [featureKey]: !selectedCompForFeatures.features[featureKey],
      },
    };
    setSelectedCompForFeatures(updated);
    onUpdateCompany(updated);
  };

  const handleAddCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompName.trim()) return;

    const newCompany: Company = {
      id: `comp-${Date.now()}`,
      name: newCompName,
      logo: '🚀',
      plan: newCompPlan,
      status: 'active',
      mrr: newCompPlan === 'Enterprise' ? 120000 : newCompPlan === 'Business' ? 45000 : 18000,
      usersCount: 25,
      branches: ['HQ - Primary'],
      features: {
        hr: true,
        crm_sales: true,
        inventory_procurement: true,
        finance: true,
        projects_tasks: true,
        spreadsheet: true,
        documents: true,
        forms: true,
        communication: true,
        knowledge_base: true,
        automation: true,
        bi_analytics: true,
        compliance_legal_lms: true,
      },
    };

    onCreateCompany(newCompany);
    setNewCompName('');
    setShowCreateModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Crown className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl font-black tracking-tight">Super Admin Platform Control (PaaS)</h1>
            <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs px-2.5 py-0.5 rounded-full font-mono font-bold">
              Multi-Tenant Owner
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Global tenant provisioning, subscription billing, API usage limits, and per-company feature management.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Provision New Company</span>
        </button>
      </div>

      {/* Global SaaS Platform Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Total Platform MRR</div>
          <div className="text-2xl font-black text-emerald-400">${totalMRR.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.4% YoY Growth
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Annual Recurring Revenue (ARR)</div>
          <div className="text-2xl font-black text-white">${totalARR.toLocaleString()}</div>
          <div className="text-[11px] text-slate-400">Run-rate across {companies.length} active tenants</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Active Provisioned Users</div>
          <div className="text-2xl font-black text-indigo-400">{totalUsers.toLocaleString()}</div>
          <div className="text-[11px] text-indigo-300">Across 8 global branch hubs</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">AI API Credit Telemetry</div>
          <div className="text-2xl font-black text-amber-400">1,480,200</div>
          <div className="text-[11px] text-amber-300 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Gemini 3.6 Flash Active
          </div>
        </div>
      </div>

      {/* Tenants Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-white">Active Tenant Organizations</h3>
          </div>
          <span className="text-xs text-slate-400">{companies.length} Companies Total</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Company</th>
                <th className="p-3">Plan Tier</th>
                <th className="p-3">Monthly Revenue</th>
                <th className="p-3">Active Users</th>
                <th className="p-3">Branches</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {companies.map((c) => (
                <tr key={c.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-bold text-white flex items-center gap-2">
                    <span className="text-base">{c.logo}</span>
                    <span>{c.name}</span>
                  </td>
                  <td className="p-3">
                    <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-semibold">
                      {c.plan}
                    </span>
                  </td>
                  <td className="p-3 font-semibold text-emerald-400">${c.mrr.toLocaleString()}/mo</td>
                  <td className="p-3">{c.usersCount} users</td>
                  <td className="p-3 text-slate-400">{c.branches.join(', ')}</td>
                  <td className="p-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold ${
                        c.status === 'active'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {c.status === 'active' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {c.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => setSelectedCompForFeatures(c)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1 rounded text-xs transition"
                    >
                      Feature Flags
                    </button>
                    <button
                      onClick={() => {
                        const updated = { ...c, status: c.status === 'active' ? ('suspended' as const) : ('active' as const) };
                        onUpdateCompany(updated);
                      }}
                      className="bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800 px-2.5 py-1 rounded text-xs transition"
                    >
                      {c.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Flags Modal */}
      {selectedCompForFeatures && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">
                  Per-Company Module Controls: {selectedCompForFeatures.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCompForFeatures(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
              {Object.entries(selectedCompForFeatures.features).map(([key, enabled]) => (
                <div
                  key={key}
                  className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between"
                >
                  <span className="text-xs font-semibold text-slate-200 capitalize">
                    {key.replace('_', ' ')}
                  </span>
                  <button
                    onClick={() => handleToggleFeature(key)}
                    className={`w-10 h-5 flex items-center rounded-full p-1 transition ${
                      enabled ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                    }`}
                  >
                    <div className="w-3.5 h-3.5 bg-white rounded-full shadow" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedCompForFeatures(null)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Provision Company Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              Provision New Tenant Organization
            </h3>
            <form onSubmit={handleAddCompany} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Organization Name
                </label>
                <input
                  type="text"
                  required
                  value={newCompName}
                  onChange={(e) => setNewCompName(e.target.value)}
                  placeholder="e.g. Chittagong Global Shipping Co."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Subscription Tier
                </label>
                <select
                  value={newCompPlan}
                  onChange={(e) => setNewCompPlan(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Startup">Startup ($18,000/mo)</option>
                  <option value="Growth">Growth ($25,000/mo)</option>
                  <option value="Business">Business ($45,000/mo)</option>
                  <option value="Enterprise">Enterprise ($120,000/mo)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-lg"
                >
                  Provision Tenant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
