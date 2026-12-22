import React, { useState } from 'react';
import {
  BookOpen,
  Search,
  Sparkles,
  Plus,
  FileText,
  ChevronRight,
  Folder,
} from 'lucide-react';

export const KnowledgeBaseView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeArticle, setActiveArticle] = useState({
    title: 'Chittagong Hardware Terminal Operational SOP',
    category: 'Operations & Logistics',
    updatedAt: '2026-08-01',
    content: `1. Purpose
This Standard Operating Procedure (SOP) defines the intake, barcode scanning, and hardware provisioning workflow for Edge AI Server Nodes at the Chittagong Terminal Hub.

2. Receiving & Telemetry
- Inspect box seal integrity.
- Scan barcode label into BusinessOS Inventory & Procurement Module.
- Verify SKU registration code against Purchase Order #4819.

3. Provisioning & Deployment
- Connect node to power & 10G optical interface.
- Run multi-tenant initialization script via Super Admin PaaS panel.
- Confirm cluster connectivity status in CEO Dashboard.`,
  });

  const articles = [
    { title: 'Chittagong Hardware Terminal Operational SOP', category: 'Operations & Logistics' },
    { title: 'Enterprise PaaS SLA & Security Standards', category: 'Legal & Compliance' },
    { title: 'Employee Remote Working & Expense Policy', category: 'Human Resources' },
    { title: 'Sales AE Commission Structure 2026', category: 'Sales & CRM' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Enterprise Knowledge Base & SOP Wiki</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Notion alternative company wiki, Standard Operating Procedures, policies, and AI enterprise search.
          </p>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition">
          <Plus className="w-4 h-4" />
          <span>New SOP Article</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Tree Navigator */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 shadow-lg">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search wiki SOPs..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div className="space-y-1 text-xs">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2">Wiki Hierarchy</div>
            {articles.map((art) => (
              <button
                key={art.title}
                onClick={() => setActiveArticle({ ...activeArticle, title: art.title, category: art.category })}
                className={`w-full text-left px-3 py-2 rounded-xl transition flex items-center justify-between ${
                  activeArticle.title === art.title ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="truncate flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{art.title}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Reader Canvas */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
          <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded font-mono font-bold">
                {activeArticle.category}
              </span>
              <h2 className="text-lg font-bold text-white mt-1">{activeArticle.title}</h2>
            </div>
            <span className="text-xs text-slate-500 font-mono">Updated: {activeArticle.updatedAt}</span>
          </div>

          <div className="bg-slate-950 border border-slate-800/80 p-5 rounded-2xl text-xs text-slate-200 font-mono leading-relaxed whitespace-pre-line">
            {activeArticle.content}
          </div>
        </div>
      </div>
    </div>
  );
};
