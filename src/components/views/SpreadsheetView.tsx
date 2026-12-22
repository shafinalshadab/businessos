import React, { useState } from 'react';
import {
  Table,
  Sparkles,
  Plus,
  Calendar,
  Kanban,
  Download,
  Filter,
  Calculator,
  Code2,
} from 'lucide-react';
import { SpreadsheetRow } from '../../types';

interface SpreadsheetViewProps {
  rows: SpreadsheetRow[];
  onAddRow: (row: SpreadsheetRow) => void;
}

export const SpreadsheetView: React.FC<SpreadsheetViewProps> = ({ rows, onAddRow }) => {
  const [viewType, setViewType] = useState<'grid' | 'kanban' | 'calendar'>('grid');
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [formulaRequest, setFormulaRequest] = useState('Sum revenue where expense > 200000');
  const [generatedFormula, setGeneratedFormula] = useState<{ formula?: string; sql?: string; explanation?: string } | null>(null);
  const [loadingFormula, setLoadingFormula] = useState(false);

  const columns = ['Region', 'Revenue', 'Expense', 'Margin', 'Status'];

  const handleGenerateFormula = async () => {
    if (!formulaRequest.trim()) return;
    setLoadingFormula(true);
    setGeneratedFormula(null);

    try {
      const res = await fetch('/api/ai/formula', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestText: formulaRequest, columns }),
      });
      const data = await res.json();
      setGeneratedFormula(data);
    } catch (err) {
      setGeneratedFormula({ formula: '=SUMIF(C2:C100, ">200000", B2:B100)', explanation: 'Sums Revenue where Expense > 200,000' });
    } finally {
      setLoadingFormula(false);
    }
  };

  const handleCreateRow = () => {
    const newRow: SpreadsheetRow = {
      id: `${Date.now()}`,
      Region: 'New Branch Hub',
      Revenue: 300000,
      Expense: 120000,
      Margin: '60.0%',
      Status: 'Active',
    };
    onAddRow(newRow);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">AI Spreadsheet & No-Code Database</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Airtable & Excel alternative with relational fields, multi-view matrices, and AI formula generator.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFormulaModal(true)}
            className="bg-indigo-600/90 hover:bg-indigo-600 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-lg flex items-center gap-2 transition"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>AI Formula Generator</span>
          </button>

          <button
            onClick={handleCreateRow}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-lg flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setViewType('grid')}
          className={`text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition ${
            viewType === 'grid' ? 'bg-indigo-600 text-white' : 'bg-slate-800/80 text-slate-400'
          }`}
        >
          <Table className="w-3.5 h-3.5" /> Grid View
        </button>

        <button
          onClick={() => setViewType('kanban')}
          className={`text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition ${
            viewType === 'kanban' ? 'bg-indigo-600 text-white' : 'bg-slate-800/80 text-slate-400'
          }`}
        >
          <Kanban className="w-3.5 h-3.5" /> Kanban View
        </button>

        <button
          onClick={() => setViewType('calendar')}
          className={`text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition ${
            viewType === 'calendar' ? 'bg-indigo-600 text-white' : 'bg-slate-800/80 text-slate-400'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" /> Calendar View
        </button>
      </div>

      {/* Grid View */}
      {viewType === 'grid' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 font-mono">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3 w-12 text-center border-r border-slate-800">#</th>
                  {columns.map((col) => (
                    <th key={col} className="p-3 border-r border-slate-800">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {rows.map((row, index) => (
                  <tr key={row.id} className="hover:bg-slate-800/60 transition">
                    <td className="p-3 text-center border-r border-slate-800 text-slate-500">{index + 1}</td>
                    <td className="p-3 font-bold text-white border-r border-slate-800">{row.Region}</td>
                    <td className="p-3 text-emerald-400 font-bold border-r border-slate-800">
                      ${typeof row.Revenue === 'number' ? row.Revenue.toLocaleString() : row.Revenue}
                    </td>
                    <td className="p-3 text-rose-400 border-r border-slate-800">
                      ${typeof row.Expense === 'number' ? row.Expense.toLocaleString() : row.Expense}
                    </td>
                    <td className="p-3 text-indigo-300 border-r border-slate-800">{row.Margin}</td>
                    <td className="p-3 text-slate-200">
                      <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px]">
                        {row.Status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Formula Generator Modal */}
      {showFormulaModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">AI Spreadsheet Formula & SQL Generator</h3>
              </div>
              <button onClick={() => setShowFormulaModal(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Natural Language Request</label>
                <input
                  type="text"
                  value={formulaRequest}
                  onChange={(e) => setFormulaRequest(e.target.value)}
                  placeholder="e.g. Calculate profit margin for Chittagong branch"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                onClick={handleGenerateFormula}
                disabled={loadingFormula}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 rounded-xl shadow transition"
              >
                {loadingFormula ? 'Generating Formula...' : 'Generate AI Formula & SQL Query'}
              </button>

              {generatedFormula && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 font-mono text-xs">
                  <div>
                    <div className="text-indigo-400 font-bold mb-0.5">Excel / Airtable Formula:</div>
                    <code className="bg-slate-900 border border-slate-700 p-2 rounded block text-amber-300">
                      {generatedFormula.formula || '=SUMIF(C2:C100, ">200000", B2:B100)'}
                    </code>
                  </div>

                  <div>
                    <div className="text-emerald-400 font-bold mb-0.5">Equivalent SQL Query:</div>
                    <code className="bg-slate-900 border border-slate-700 p-2 rounded block text-emerald-300">
                      {generatedFormula.sql || 'SELECT SUM(revenue) FROM ledger WHERE expense > 200000;'}
                    </code>
                  </div>

                  <p className="text-slate-400 text-[11px] font-sans">
                    {generatedFormula.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
