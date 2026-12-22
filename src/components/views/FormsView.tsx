import React, { useState } from 'react';
import {
  FileText,
  Plus,
  QrCode,
  Share2,
  CheckCircle2,
  Sparkles,
  Eye,
  Sliders,
  Send,
} from 'lucide-react';

export const FormsView: React.FC = () => {
  const [formFields, setFormFields] = useState([
    { id: '1', label: 'Company / Organization Name', type: 'text', required: true },
    { id: '2', label: 'Requested Service Tier', type: 'select', required: true, options: ['Enterprise PaaS', 'Chittagong Hub License', 'Custom AI Workflow'] },
    { id: '3', label: 'Estimated Budget ($)', type: 'number', required: false },
  ]);

  const [submissions, setSubmissions] = useState([
    { id: 's1', company: 'Chittagong Port Authority', tier: 'Chittagong Hub License', budget: '$185,000', date: '2026-08-01' },
    { id: 's2', company: 'Apex Capital International', tier: 'Enterprise PaaS', budget: '$240,000', date: '2026-08-02' },
  ]);

  const [newLabel, setNewLabel] = useState('');
  const [newType, setNewType] = useState('text');
  const [showQrModal, setShowQrModal] = useState(false);

  const handleAddField = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;

    setFormFields((prev) => [
      ...prev,
      { id: `${Date.now()}`, label: newLabel, type: newType, required: false },
    ]);
    setNewLabel('');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Enterprise Forms Builder & Survey OS</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Google Forms alternative with conditional logic, payment collection, QR codes, and automated approval workflows.
          </p>
        </div>

        <button
          onClick={() => setShowQrModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <QrCode className="w-4 h-4" />
          <span>Generate Public Link & QR</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Form Builder Canvas */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">Form Builder Inspector</h3>
            <span className="text-xs text-slate-400">{formFields.length} Fields Configured</span>
          </div>

          {/* Existing Fields */}
          <div className="space-y-3">
            {formFields.map((field, idx) => (
              <div key={field.id} className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 font-mono mr-2">{idx + 1}.</span>
                  <span className="font-bold text-white">{field.label}</span>
                  <span className="ml-2 text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                    {field.type}
                  </span>
                </div>
                <button
                  onClick={() => setFormFields((prev) => prev.filter((f) => f.id !== field.id))}
                  className="text-rose-400 hover:text-rose-300"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Add Field Form */}
          <form onSubmit={handleAddField} className="pt-3 border-t border-slate-800 space-y-3">
            <div className="text-xs font-bold text-slate-300">Add New Form Field</div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Field Label (e.g. Phone Number)"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="text">Short Text</option>
                <option value="number">Number</option>
                <option value="select">Dropdown Choice</option>
                <option value="file">File Upload</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs py-2 rounded-xl border border-slate-700 transition"
            >
              + Add Field to Form
            </button>
          </form>
        </div>

        {/* Right Form Submissions Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">Live Form Submissions</h3>
            <span className="text-xs text-emerald-400 font-bold">{submissions.length} Responses</span>
          </div>

          <div className="space-y-3">
            {submissions.map((sub) => (
              <div key={sub.id} className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1 text-xs">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{sub.company}</span>
                  <span className="text-emerald-400">{sub.budget}</span>
                </div>
                <div className="text-slate-400 text-[11px]">
                  Requested: {sub.tier} | Submitted: {sub.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4 text-center">
            <h3 className="text-base font-bold text-white">Public Form Share & QR Code</h3>
            <p className="text-xs text-slate-400">Scan this QR code to open the mobile intake form directly.</p>

            <div className="bg-white p-6 rounded-2xl w-48 h-48 mx-auto flex items-center justify-center shadow-inner">
              <QrCode className="w-36 h-36 text-slate-950" />
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px] text-indigo-300 font-mono truncate">
              https://businessos.ai/forms/public/org-acme-intake
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="bg-indigo-600 text-white font-semibold text-xs px-4 py-2 rounded-xl"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
