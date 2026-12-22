import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  Laptop,
  PenTool,
  Award,
} from 'lucide-react';

export const ComplianceLegalLMSView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'compliance' | 'legal' | 'lms' | 'assets'>('compliance');
  const [signature, setSignature] = useState('');
  const [signed, setSigned] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Compliance, Legal & LMS Portal</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            ISO 27001 & SOC 2 audit center, e-signature contract execution, employee LMS training, and asset registry.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveSubTab('compliance')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'compliance' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Compliance Audits
          </button>
          <button
            onClick={() => setActiveSubTab('legal')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'legal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Legal E-Sign
          </button>
          <button
            onClick={() => setActiveSubTab('lms')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'lms' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            LMS Training
          </button>
          <button
            onClick={() => setActiveSubTab('assets')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition ${
              activeSubTab === 'assets' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Assets
          </button>
        </div>
      </div>

      {/* Compliance Section */}
      {activeSubTab === 'compliance' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SOC 2 Type II & ISO 27001 Security Readiness</span>
            </h3>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded font-bold">
              98.2% Audit Score
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { check: 'Multi-Tenant RBAC & Encrypted Data Isolation', status: 'Passed', cert: 'SOC2-CC6.1' },
              { check: 'Server-Side Gemini API Key Vault Security', status: 'Passed', cert: 'ISO27001-A.10' },
              { check: 'Chittagong Hardware Depot Physical Telemetry Audit', status: 'Passed', cert: 'SOC2-CC6.4' },
              { check: 'Disaster Recovery & Redundant Multi-Branch Replication', status: 'In Review', cert: 'ISO27001-A.17' },
            ].map((item) => (
              <div key={item.check} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-200 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{item.check}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-slate-500">{item.cert}</span>
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-bold">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Legal Contract E-Sign */}
      {activeSubTab === 'legal' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg max-w-xl">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PenTool className="w-4 h-4 text-indigo-400" />
              <span>Electronic Contract Signer (MSA-2026-08)</span>
            </h3>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs text-slate-300 space-y-2 font-mono">
            <div><strong>Document:</strong> Global Enterprise Master Service Agreement</div>
            <div><strong>Parties:</strong> BusinessOS AI Inc. & Apex Capital International</div>
            <p className="text-slate-400 text-[11px] pt-1">
              By signing below, you agree to the 99.99% PaaS SLA uptime and data privacy terms.
            </p>
          </div>

          {!signed ? (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Type Full Legal Name</label>
                <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="e.g. David Sterling, Managing Director"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                disabled={!signature.trim()}
                onClick={() => setSigned(true)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-xs py-2.5 rounded-xl shadow transition"
              >
                Sign & Execute Agreement
              </button>
            </div>
          ) : (
            <div className="bg-emerald-950/60 border border-emerald-500/30 p-4 rounded-xl text-xs text-emerald-300 flex items-center gap-2 font-mono">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="font-bold">Contract Executed Electronically</div>
                <div className="text-[10px] text-emerald-400">Signed by: {signature} | Hash: 0x88f294a...</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* LMS Courses */}
      {activeSubTab === 'lms' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <span>Employee LMS Certification Courses</span>
            </h3>
            <span className="text-xs text-slate-400">AI Tutor Assisted</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex justify-between font-bold text-white">
                <span>BusinessOS Platform Certification</span>
                <span className="text-emerald-400">Completed</span>
              </div>
              <p className="text-slate-400 text-[11px]">Mastering cross-module ERP, CRM, and AI Business Brain tools.</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex justify-between font-bold text-white">
                <span>Chittagong Terminal Logistics Protocol</span>
                <span className="text-amber-400">In Progress (80%)</span>
              </div>
              <p className="text-slate-400 text-[11px]">Barcode scanning, stock audit, and optical network troubleshooting.</p>
            </div>
          </div>
        </div>
      )}

      {/* Assets */}
      {activeSubTab === 'assets' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Laptop className="w-4 h-4 text-indigo-400" />
              <span>Corporate Physical & Software Assets</span>
            </h3>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { asset: 'MacBook Pro M3 Max (16")', assigned: 'Sarah Jenkins', loc: 'HQ - San Francisco' },
              { asset: 'Edge AI Server Node Cluster x142', assigned: 'Tariq Rahman', loc: 'Chittagong Hub' },
              { asset: 'Dell UltraSharp 4K Monitor', assigned: 'Elena Rostova', loc: 'London EMEA' },
            ].map((a) => (
              <div key={a.asset} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between">
                <div>
                  <div className="font-bold text-white">{a.asset}</div>
                  <div className="text-[10px] text-slate-400">Assigned: {a.assigned}</div>
                </div>
                <span className="text-xs text-indigo-300 font-semibold">{a.loc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
