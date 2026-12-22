import React, { useState } from 'react';
import {
  BarChart3,
  PieChart,
  TrendingUp,
  Search,
  Sparkles,
  Download,
  Filter,
} from 'lucide-react';

export const BIAnalyticsView: React.FC = () => {
  const [nlqQuery, setNlqQuery] = useState('Show revenue distribution across Chittagong and San Francisco');
  const [nlqAnswer, setNlqAnswer] = useState<string | null>(null);

  const handleNlqSearch = () => {
    if (!nlqQuery.trim()) return;
    setNlqAnswer(
      `Executive BI Query Result for "${nlqQuery}":\n- Chittagong Terminal Hub: $680,000 (28.3% total revenue, +24% YoY growth)\n- HQ San Francisco: $1,250,000 (52.1% total revenue)\n- London EMEA: $520,000 (19.6% total revenue)\nInsight: Hardware terminal automation in South Asia provided highest profit margin (69.1%).`
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Business Intelligence & Visual Analytics (Power BI)</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Data warehouse, natural language analytics queries, custom chart dashboards, and automated forecasting.
          </p>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition">
          <Download className="w-4 h-4" />
          <span>Export BI Executive Report</span>
        </button>
      </div>

      {/* Natural Language Query Bar */}
      <div className="bg-slate-900 border border-indigo-500/30 rounded-2xl p-4 space-y-3">
        <div className="text-xs font-bold text-white flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>Natural Language BI Search</span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={nlqQuery}
            onChange={(e) => setNlqQuery(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={handleNlqSearch}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition"
          >
            Run Query
          </button>
        </div>

        {nlqAnswer && (
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs text-slate-200 font-mono whitespace-pre-line leading-relaxed">
            {nlqAnswer}
          </div>
        )}
      </div>

      {/* Chart Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Bar Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              <span>Regional Revenue Performance ($)</span>
            </h3>
            <span className="text-xs text-emerald-400 font-bold">+18.4% YoY</span>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { region: 'HQ - San Francisco', amount: 1250000, width: '85%', color: 'bg-indigo-500' },
              { region: 'Chittagong Distribution Hub', amount: 680000, width: '60%', color: 'bg-emerald-500' },
              { region: 'London EMEA', amount: 520000, width: '45%', color: 'bg-amber-500' },
              { region: 'Singapore APAC', amount: 410000, width: '35%', color: 'bg-cyan-500' },
            ].map((bar) => (
              <div key={bar.region} className="space-y-1">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>{bar.region}</span>
                  <span className="font-bold text-white">${bar.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden">
                  <div className={`${bar.color} h-full rounded-full transition-all duration-500`} style={{ width: bar.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Category Pie Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChart className="w-4 h-4 text-amber-400" />
              <span>Operating Expense Distribution</span>
            </h3>
            <span className="text-xs text-slate-400">Monthly Run-rate</span>
          </div>

          <div className="space-y-3 pt-2 text-xs">
            {[
              { name: 'Cloud Infrastructure & Gemini AI', pct: '42%', val: '$28,400', color: 'bg-indigo-500' },
              { name: 'Executive & Staff Payroll', pct: '38%', val: '$25,600', color: 'bg-emerald-500' },
              { name: 'Chittagong Freight & Logistics', pct: '20%', val: '$13,500', color: 'bg-amber-500' },
            ].map((exp) => (
              <div key={exp.name} className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${exp.color}`} />
                  <span className="text-white font-medium">{exp.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-white">{exp.val}</span>
                  <span className="ml-2 text-slate-400 font-mono">({exp.pct})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
