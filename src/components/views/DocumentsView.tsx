import React, { useState } from 'react';
import {
  FolderGit2,
  FileText,
  FileSpreadsheet,
  FileCode,
  Upload,
  Search,
  Sparkles,
  Eye,
  FolderPlus,
  Share2,
} from 'lucide-react';
import { DocumentFile } from '../../types';

interface DocumentsViewProps {
  documents: DocumentFile[];
  onAddDocument: (doc: DocumentFile) => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({ documents, onAddDocument }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<DocumentFile | null>(null);

  const filteredDocs = documents.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSimulateUpload = () => {
    const newDoc: DocumentFile = {
      id: `doc-${Date.now()}`,
      name: `Chittagong Hardware Contract Q3 2026.pdf`,
      type: 'pdf',
      size: '3.4 MB',
      updatedAt: new Date().toISOString().split('T')[0],
      owner: 'Tariq Rahman',
      sharedWith: ['Executive Team', 'Legal'],
      ocrSummary: 'Extracted PDF text: Hardware procurement SLA guaranteeing 99.9% uptime for Edge AI server nodes in Chittagong.',
    };
    onAddDocument(newDoc);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Enterprise Document Vault & AI OCR</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Google Drive / Dropbox alternative with permissions, versioning, e-signatures, and AI OCR summary.
          </p>
        </div>

        <button
          onClick={handleSimulateUpload}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document + Run OCR</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search documents by title or AI OCR contents..."
          className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none"
        />
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 p-4 rounded-2xl space-y-3 shadow-md transition group"
          >
            <div className="flex items-start justify-between">
              <div className="p-2.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-xl">
                {doc.type === 'pdf' ? (
                  <FileText className="w-5 h-5 text-rose-400" />
                ) : doc.type === 'sheet' ? (
                  <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
                ) : (
                  <FileCode className="w-5 h-5 text-indigo-400" />
                )}
              </div>

              <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded font-mono">
                {doc.size}
              </span>
            </div>

            <div>
              <h3 className="text-xs font-bold text-white group-hover:text-indigo-300 transition truncate">
                {doc.name}
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Owner: {doc.owner} | Updated: {doc.updatedAt}
              </p>
            </div>

            {doc.ocrSummary && (
              <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-[11px] text-slate-300 leading-normal line-clamp-2">
                <span className="text-amber-400 font-bold flex items-center gap-1 text-[10px]">
                  <Sparkles className="w-3 h-3" /> AI OCR Insight:
                </span>
                {doc.ocrSummary}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
              <span className="text-[10px] text-slate-400">Shared with {doc.sharedWith.length} roles</span>
              <button
                onClick={() => setSelectedDoc(doc)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1 rounded text-xs flex items-center gap-1 transition"
              >
                <Eye className="w-3 h-3" /> View OCR
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Document View Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white truncate max-w-[300px]">{selectedDoc.name}</h3>
              </div>
              <button onClick={() => setSelectedDoc(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <div><strong className="text-white">File Owner:</strong> {selectedDoc.owner}</div>
                <div><strong className="text-white">Size:</strong> {selectedDoc.size}</div>
                <div><strong className="text-white">Permissions:</strong> {selectedDoc.sharedWith.join(', ')}</div>
              </div>

              <div className="bg-indigo-950/40 border border-indigo-500/30 p-4 rounded-xl space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Gemini 3.6 OCR Extracted Document Summary:
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedDoc.ocrSummary || 'Full text extracted and indexed in enterprise search.'}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedDoc(null)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-xl"
              >
                Close Document Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
