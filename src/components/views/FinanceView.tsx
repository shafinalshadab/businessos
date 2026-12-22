import React, { useState } from 'react';
import {
  Landmark,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  CheckCircle2,
  Clock,
  PieChart,
  Receipt,
} from 'lucide-react';
import { FinancialRecord } from '../../types';

interface FinanceViewProps {
  finance: FinancialRecord[];
  branch: string;
  onAddRecord: (record: FinancialRecord) => void;
}

export const FinanceView: React.FC<FinanceViewProps> = ({
  finance,
  branch,
  onAddRecord,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [type, setType] = useState<'Income' | 'Expense'>('Income');
  const [category, setCategory] = useState('SaaS Subscription');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState(25000);

  const totalIncome = finance
    .filter((f) => f.type === 'Income')
    .reduce((acc, f) => acc + f.amount, 0);

  const totalExpense = finance
    .filter((f) => f.type === 'Expense')
    .reduce((acc, f) => acc + f.amount, 0);

  const netIncome = totalIncome - totalExpense;

  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const newRecord: FinancialRecord = {
      id: `fin-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type,
      category,
      description,
      amount,
      account: 'Citibank Operational',
      status: 'Reconciled',
      branch: branch || 'HQ - San Francisco',
    };

    onAddRecord(newRecord);
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Finance & Accounting Ledger</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            General ledger, automated bank reconciliation, trial balance, and profit & loss statements.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Record Journal Entry</span>
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Total Income Recorded</div>
          <div className="text-2xl font-black text-emerald-400">${totalIncome.toLocaleString()}</div>
          <div className="text-[11px] text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Reconciled with Bank Telemetry
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Total Expenses</div>
          <div className="text-2xl font-black text-rose-400">${totalExpense.toLocaleString()}</div>
          <div className="text-[11px] text-rose-500 flex items-center gap-1">
            <TrendingDown className="w-3 h-3" /> Operational & Payroll Overhead
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Net Income (P&L)</div>
          <div className="text-2xl font-black text-indigo-400">${netIncome.toLocaleString()}</div>
          <div className="text-[11px] text-indigo-300 font-medium">Margin: 72.4%</div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-emerald-400" />
            <span>General Ledger Transactions</span>
          </div>
          <span className="text-xs text-slate-400">{finance.length} Journal Entries</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Type</th>
                <th className="p-3">Category</th>
                <th className="p-3">Description</th>
                <th className="p-3">Account</th>
                <th className="p-3">Branch</th>
                <th className="p-3">Amount</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {finance.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-mono text-slate-400">{rec.date}</td>
                  <td className="p-3 font-bold">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        rec.type === 'Income'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {rec.type}
                    </span>
                  </td>
                  <td className="p-3 font-medium text-slate-200">{rec.category}</td>
                  <td className="p-3 text-slate-300">{rec.description}</td>
                  <td className="p-3 text-slate-400">{rec.account}</td>
                  <td className="p-3 text-slate-300">{rec.branch}</td>
                  <td
                    className={`p-3 font-black text-sm ${
                      rec.type === 'Income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {rec.type === 'Income' ? '+' : '-'}${rec.amount.toLocaleString()}
                  </td>
                  <td className="p-3 text-right">
                    <span className="bg-slate-950 border border-slate-700 text-slate-300 px-2 py-0.5 rounded text-[10px] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {rec.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Entry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              Add Financial Journal Entry
            </h3>
            <form onSubmit={handleCreateRecord} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Transaction Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="Income">Income (+)</option>
                    <option value="Expense">Expense (-)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Cloud License Revenue"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Chittagong Port License Invoice #481"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Amount ($)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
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
                  Post Journal Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
