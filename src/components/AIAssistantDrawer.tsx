import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../types';

interface AIAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeDepartment: string;
}

export const AIAssistantDrawer: React.FC<AIAssistantDrawerProps> = ({
  isOpen,
  onClose,
  activeDepartment,
}) => {
  const [department, setDepartment] = useState(activeDepartment || 'Executive AI');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: `${department} AI Copilot`,
      avatar: '🤖',
      text: `Hello! I am your specialized ${department} AI Assistant. Ask me to draft emails, analyze performance, write code, calculate formulas, or generate reports.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAi: true,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You',
      avatar: '👤',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAi: false,
    };

    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          department,
          prompt: currentInput,
        }),
      });
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: `${department} AI`,
        avatar: '🤖',
        text: data.reply || 'No response returned.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAi: true,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'System',
        avatar: '⚠️',
        text: 'Error generating AI reply. Please verify server connection.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isAi: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-amber-500/20 text-amber-300 rounded-lg border border-amber-500/30">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              Department AI Assistant
            </h3>
            <p className="text-[11px] text-slate-400">Contextual Copilot for BusinessOS</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Specialist Selector */}
      <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center gap-2">
        <span className="text-xs font-medium text-slate-400">Specialist:</span>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="flex-1 bg-slate-800 text-slate-200 border border-slate-700 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none"
        >
          <option value="Executive AI">Executive CEO AI</option>
          <option value="HR AI">HR & Recruitment AI</option>
          <option value="Sales & CRM AI">Sales & CRM AI</option>
          <option value="Finance AI">Finance & Tax AI</option>
          <option value="Legal AI">Legal & Contract AI</option>
          <option value="Coding AI">Engineering & Coding AI</option>
        </select>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/40">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 ${m.isAi ? '' : 'flex-row-reverse'}`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                m.isAi ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-indigo-600 text-white'
              }`}
            >
              {m.isAi ? '🤖' : '👤'}
            </div>

            <div
              className={`max-w-[82%] rounded-2xl p-3 text-xs leading-relaxed ${
                m.isAi
                  ? 'bg-slate-800/90 text-slate-200 border border-slate-700/80'
                  : 'bg-indigo-600 text-white shadow-md'
              }`}
            >
              <div className="font-semibold text-[10px] opacity-75 mb-1 flex items-center justify-between gap-2">
                <span>{m.sender}</span>
                <span>{m.timestamp}</span>
              </div>
              <div className="whitespace-pre-line">{m.text}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
            <span>{department} is formulating analysis...</span>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 bg-slate-900 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${department}...`}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
