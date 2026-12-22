import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, Database, ArrowRight, ShieldAlert, TrendingUp, HelpCircle } from 'lucide-react';

interface AIBusinessBrainModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextData: any;
}

export const AIBusinessBrainModal: React.FC<AIBusinessBrainModalProps> = ({
  isOpen,
  onClose,
  contextData,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{ answer: string; sources?: string[] } | null>(null);

  if (!isOpen) return null;

  const quickPrompts = [
    'Show sales in Chittagong last month.',
    'Which employees may resign?',
    'Predict revenue next quarter.',
    'Which customers are likely to churn?',
  ];

  const handleQuery = async (queryText: string) => {
    if (!queryText.trim()) return;
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/ai/brain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText, contextData }),
      });
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setResponse({
        answer: 'Failed to communicate with AI Business Brain. Please verify server connection.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600/30 border border-indigo-500/40 rounded-xl text-indigo-400">
              <Sparkles className="w-5 h-5 text-indigo-300 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                AI Business Brain
                <span className="text-[10px] bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 px-2 py-0.5 rounded-full font-mono">
                  Gemini 3.6 Flash
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Cross-departmental executive intelligence across HR, CRM, Finance & Operations
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="px-6 py-3 bg-slate-950/60 border-b border-slate-800/80">
          <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
            <span>Executive Prompts:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => {
                  setQuery(prompt);
                  handleQuery(prompt);
                }}
                className="text-xs bg-slate-800/80 hover:bg-indigo-950 hover:text-indigo-200 border border-slate-700 hover:border-indigo-500/50 text-slate-300 px-3 py-1.5 rounded-lg transition text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-6 border-b border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuery(query);
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about sales, churn, payroll, inventory or forecasting..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-indigo-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-500 shadow-inner"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold px-5 py-3 rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition"
            >
              <Send className="w-4 h-4" />
              <span>Query Brain</span>
            </button>
          </form>
        </div>

        {/* Results Window */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {loading && (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400 gap-3">
              <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium animate-pulse">
                Querying BusinessOS Knowledge Graph & Real-Time Financial Telemetry...
              </p>
            </div>
          )}

          {!loading && !response && (
            <div className="text-center py-10 text-slate-500">
              <Bot className="w-12 h-12 mx-auto text-slate-600 mb-3" />
              <p className="text-sm font-medium">
                Ask any strategic question to generate real-time AI cross-module insights.
              </p>
            </div>
          )}

          {!loading && response && (
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                  <Database className="w-4 h-4" />
                  <span>AI Business Brain Output Generated</span>
                </div>
                {response.sources && (
                  <div className="flex gap-1.5">
                    {response.sources.map((src) => (
                      <span
                        key={src}
                        className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700"
                      >
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-line font-normal">
                {response.answer}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
