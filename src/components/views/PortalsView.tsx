import React, { useState } from 'react';
import {
  Users2,
  Building2,
  Truck,
  Ticket,
  DollarSign,
  CheckCircle2,
  Plus,
  Send,
  MessageSquare,
} from 'lucide-react';

export const PortalsView: React.FC = () => {
  const [portalType, setPortalType] = useState<'customer' | 'vendor'>('customer');

  const [tickets, setTickets] = useState([
    { id: 't1', client: 'Chittagong Port Authority', subject: 'Edge AI Server IP Whitelist Request', status: 'Open', priority: 'High' },
    { id: 't2', client: 'Apex Capital International', subject: 'SSO SAML Integration Query', status: 'Resolved', priority: 'Medium' },
  ]);

  const [vendorOrders, setVendorOrders] = useState([
    { id: 'po-881', vendor: 'NVIDIA Hardware Supply', item: 'Jetson Orin AGX Server Chips x50', status: 'In Transit', total: '$145,000' },
    { id: 'po-882', vendor: 'Cisco Systems EMEA', item: '10G Optical Switch Racks x12', status: 'Delivered', total: '$88,000' },
  ]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Users2 className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Customer & Vendor Extranet Portals</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            External self-service extranet for clients and suppliers with ticketing, PO confirmation, and invoice settlement.
          </p>
        </div>

        {/* Portal Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setPortalType('customer')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition ${
              portalType === 'customer' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" /> Customer Portal
          </button>

          <button
            onClick={() => setPortalType('vendor')}
            className={`text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition ${
              portalType === 'vendor' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Truck className="w-3.5 h-3.5" /> Vendor Portal
          </button>
        </div>
      </div>

      {/* Customer Portal View */}
      {portalType === 'customer' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Ticket className="w-4 h-4 text-indigo-400" />
              <span>Customer Support & SLA Desk</span>
            </h3>
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-xl font-semibold">
              + Submit Support Ticket
            </button>
          </div>

          <div className="space-y-3">
            {tickets.map((t) => (
              <div key={t.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{t.subject}</div>
                  <div className="text-[11px] text-slate-400">Client: {t.client}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded font-bold">
                    {t.priority}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                      t.status === 'Open'
                        ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vendor Portal View */}
      {portalType === 'vendor' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Truck className="w-4 h-4 text-indigo-400" />
              <span>Supplier Purchase Orders & Shipment Tracking</span>
            </h3>
            <span className="text-xs text-emerald-400 font-bold">EDI Telemetry Connected</span>
          </div>

          <div className="space-y-3">
            {vendorOrders.map((po) => (
              <div key={po.id} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{po.item}</div>
                  <div className="text-[11px] text-slate-400">Vendor: {po.vendor} ({po.id})</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-emerald-400 font-bold text-sm">{po.total}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                      po.status === 'In Transit'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}
                  >
                    {po.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
