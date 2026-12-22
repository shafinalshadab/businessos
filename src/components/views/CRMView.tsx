import React, { useState } from 'react';
import {
  Briefcase,
  Plus,
  DollarSign,
  UserCheck,
  Building,
  CheckCircle,
  Clock,
  ArrowRight,
  FileText,
  Sparkles,
} from 'lucide-react';
import { LeadDeal } from '../../types';

interface CRMViewProps {
  deals: LeadDeal[];
  branch: string;
  onAddDeal: (deal: LeadDeal) => void;
  onUpdateDealStage: (dealId: string, newStage: LeadDeal['stage']) => void;
}

export const CRMView: React.FC<CRMViewProps> = ({
  deals,
  branch,
  onAddDeal,
  onUpdateDealStage,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQuotationModal, setShowQuotationModal] = useState<LeadDeal | null>(null);
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [value, setValue] = useState(150000);

  const stages: LeadDeal['stage'][] = [
    'Lead',
    'Qualification',
    'Proposal',
    'Negotiation',
    'Closed Won',
  ];

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !companyName.trim()) return;

    const newDeal: LeadDeal = {
      id: `deal-${Date.now()}`,
      title,
      companyName,
      contactName: 'Executive Contact',
      email: `contact@${companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      value,
      stage: 'Lead',
      branch: branch || 'HQ - San Francisco',
      assignedTo: 'Michael Vance',
      probability: 25,
    };

    onAddDeal(newDeal);
    setTitle('');
    setCompanyName('');
    setShowAddModal(false);
  };

  const totalValue = deals.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">CRM & Sales Pipeline Hub</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Pipeline velocity, lead qualification, quotation drafting, and closed deals telemetry.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Enterprise Deal</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Pipeline Value</div>
          <div className="text-2xl font-black text-emerald-400">${totalValue.toLocaleString()}</div>
          <div className="text-[11px] text-slate-400">{deals.length} active opportunities</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Average Deal Size</div>
          <div className="text-2xl font-black text-white">
            ${Math.round(totalValue / (deals.length || 1)).toLocaleString()}
          </div>
          <div className="text-[11px] text-indigo-300">Enterprise tier deals</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Win Rate</div>
          <div className="text-2xl font-black text-amber-400">68%</div>
          <div className="text-[11px] text-amber-300">Top region: Chittagong Hub</div>
        </div>
      </div>

      {/* Kanban Pipeline Columns */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {stages.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage);
          const stageSum = stageDeals.reduce((acc, d) => acc + d.value, 0);

          return (
            <div
              key={stage}
              className="bg-slate-950 border border-slate-800/90 rounded-2xl p-3 flex flex-col min-w-[220px] min-h-[450px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <div>
                  <span className="text-xs font-bold text-white">{stage}</span>
                  <div className="text-[10px] text-emerald-400 font-semibold">${stageSum.toLocaleString()}</div>
                </div>
                <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {stageDeals.length}
                </span>
              </div>

              {/* Deal Cards */}
              <div className="space-y-3 flex-1">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 p-3 rounded-xl shadow-md space-y-2 transition group"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <div className="text-xs font-bold text-white group-hover:text-indigo-300 transition">
                        {deal.title}
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-400 font-medium">{deal.companyName}</div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                      <span className="text-xs font-black text-emerald-400">${deal.value.toLocaleString()}</span>
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                        {deal.branch}
                      </span>
                    </div>

                    {/* Stage Mover Quick Buttons */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => setShowQuotationModal(deal)}
                        className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1"
                      >
                        <FileText className="w-3 h-3" /> Quote
                      </button>

                      {stage !== 'Closed Won' && (
                        <button
                          onClick={() => {
                            const nextIndex = stages.indexOf(stage) + 1;
                            if (nextIndex < stages.length) {
                              onUpdateDealStage(deal.id, stages[nextIndex]);
                            }
                          }}
                          className="text-[10px] bg-indigo-600/80 hover:bg-indigo-600 text-white px-2 py-0.5 rounded flex items-center gap-0.5 transition"
                        >
                          <span>Move</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* New Deal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              Add New CRM Deal Opportunity
            </h3>
            <form onSubmit={handleCreateDeal} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Deal Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Chittagong Terminal Automation PaaS"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Client Company</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Bengal Logistics Ltd."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Estimated Deal Value ($)</label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-slate-800 text-slate-300 text-xs px-3 py-2 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-lg"
                >
                  Create Opportunity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quotation Preview Modal */}
      {showQuotationModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">
                  Generated Quotation: {showQuotationModal.title}
                </h3>
              </div>
              <button
                onClick={() => setShowQuotationModal(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 space-y-3 font-mono">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <div>
                  <div className="text-white font-bold">BusinessOS AI Enterprise Quote</div>
                  <div>Issued to: {showQuotationModal.companyName}</div>
                </div>
                <div className="text-right text-amber-300 font-bold">QUOTE-2026-88</div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>1x {showQuotationModal.title} Platform License</span>
                  <span>${(showQuotationModal.value * 0.8).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Implementation & Onboarding Support</span>
                  <span>${(showQuotationModal.value * 0.2).toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between border-t border-slate-800 pt-2 text-emerald-400 font-bold text-sm">
                <span>Total Quotation Amount:</span>
                <span>${showQuotationModal.value.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowQuotationModal(null)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl"
              >
                Download PDF / Send to Client
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
