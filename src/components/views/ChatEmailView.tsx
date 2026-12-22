import React, { useState } from 'react';
import {
  MessageSquare,
  Mail,
  Calendar,
  Send,
  Sparkles,
  PhoneCall,
  Video,
  Hash,
  User,
  Inbox,
  Clock,
} from 'lucide-react';
import { ChatMessage } from '../../types';

export const ChatEmailView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'email' | 'calendar'>('chat');
  const [activeChannel, setActiveChannel] = useState('#general');
  const [chatInput, setChatInput] = useState('');

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Sarah Jenkins', avatar: '👩‍💼', text: 'Team, please review the Q3 board deck in the Documents Vault.', timestamp: '10:15 AM' },
    { id: '2', sender: 'Tariq Rahman', avatar: '👨‍💼', text: 'Chittagong hardware shipment of Edge AI servers has arrived at port depot.', timestamp: '10:18 AM' },
    { id: '3', sender: 'Elena Rostova', avatar: '👩‍🔬', text: 'Reconciliation for Chittagong terminal invoice is completed.', timestamp: '10:22 AM' },
  ]);

  const [emails, setEmails] = useState([
    { id: 'e1', sender: 'Apex Capital International', subject: 'Re: Enterprise PaaS Agreement', snippet: 'We have reviewed the quotation and approved the deployment timeline.', date: 'Today, 9:30 AM' },
    { id: 'e2', sender: 'Chittagong Port Authority', subject: 'Hardware Delivery Confirmation', snippet: 'All 142 Edge AI Server nodes passed barcode inspection.', date: 'Yesterday' },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ChatMessage = {
      id: `${Date.now()}`,
      sender: 'You',
      avatar: '👤',
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput('');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Communication & Collaboration Suite</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Slack alternative chat, Gmail alternative shared inbox, and Google Calendar meeting scheduler in one place.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('chat')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" /> Internal Chat
          </button>

          <button
            onClick={() => setActiveTab('email')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'email' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" /> Shared Inbox
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition ${
              activeTab === 'calendar' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" /> Calendar
          </button>
        </div>
      </div>

      {/* Internal Chat (Slack Alternative) */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[550px] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
          {/* Channels Sidebar */}
          <div className="p-4 bg-slate-950 border-r border-slate-800 space-y-4">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Channels</div>
            <div className="space-y-1 text-xs font-medium">
              {['#general', '#executive-team', '#chittagong-hub', '#sales-win-room', '#engineering'].map(
                (ch) => (
                  <button
                    key={ch}
                    onClick={() => setActiveChannel(ch)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl transition ${
                      activeChannel === ch ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Hash className="w-3.5 h-3.5" />
                    <span>{ch.replace('#', '')}</span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Main Chat Stream */}
          <div className="lg:col-span-3 flex flex-col justify-between p-4 bg-slate-900">
            {/* Stream Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-bold text-white">{activeChannel}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700">
                  <Video className="w-4 h-4" />
                </button>
                <button className="p-1.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700">
                  <PhoneCall className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {chatMessages.map((m) => (
                <div key={m.id} className="flex items-start gap-2.5 text-xs">
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm">
                    {m.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{m.sender}</span>
                      <span className="text-[10px] text-slate-500">{m.timestamp}</span>
                    </div>
                    <p className="text-slate-300 mt-0.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800 inline-block">
                      {m.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2 border-t border-slate-800">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={`Message ${activeChannel}...`}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Shared Inbox (Gmail Alternative) */}
      {activeTab === 'email' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Inbox className="w-4 h-4 text-indigo-400" />
              <span>Company Shared Inbox (executive@acmeglobal.com)</span>
            </h3>
            <span className="text-xs text-slate-400">{emails.length} Unread Threads</span>
          </div>

          <div className="space-y-3">
            {emails.map((email) => (
              <div key={email.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-1 text-xs">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{email.sender}</span>
                  <span className="text-slate-400 font-mono text-[10px]">{email.date}</span>
                </div>
                <div className="text-indigo-300 font-semibold">{email.subject}</div>
                <p className="text-slate-400 text-[11px]">{email.snippet}</p>
                <div className="pt-2">
                  <button className="bg-indigo-600/80 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg text-[10px] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300" /> AI Auto-Reply Draft
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Calendar */}
      {activeTab === 'calendar' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white">August 2026 Executive Schedule</h3>
            <button className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-xl font-semibold">
              + Schedule Meeting
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-2 text-indigo-400 font-bold">
                <Clock className="w-4 h-4" /> 02:00 PM - 03:00 PM
              </div>
              <div className="font-bold text-white">Chittagong Port Terminal Deployment Sync</div>
              <p className="text-slate-400 text-[11px]">Attendees: Tariq Rahman, Sarah Jenkins, Port Director</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Clock className="w-4 h-4" /> 04:30 PM - 05:30 PM
              </div>
              <div className="font-bold text-white">Apex Capital PaaS Contract Review</div>
              <p className="text-slate-400 text-[11px]">Attendees: Michael Vance, Elena Rostova, Legal AE</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
