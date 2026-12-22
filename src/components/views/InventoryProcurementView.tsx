import React, { useState } from 'react';
import {
  Package,
  Barcode,
  AlertTriangle,
  Plus,
  Warehouse,
  Truck,
  CheckCircle2,
  QrCode,
  Search,
} from 'lucide-react';
import { InventoryItem } from '../../types';

interface InventoryProcurementViewProps {
  inventory: InventoryItem[];
  branch: string;
  onAddItem: (item: InventoryItem) => void;
}

export const InventoryProcurementView: React.FC<InventoryProcurementViewProps> = ({
  inventory,
  branch,
  onAddItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [warehouse, setWarehouse] = useState('Chittagong Distribution Hub');
  const [stockLevel, setStockLevel] = useState(100);
  const [unitPrice, setUnitPrice] = useState(500);

  const filteredInventory = inventory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku.trim() || !name.trim()) return;

    const newItem: InventoryItem = {
      id: `inv-${Date.now()}`,
      sku,
      name,
      category: 'Hardware',
      warehouse,
      stockLevel,
      reorderPoint: 20,
      unitPrice,
      barcode: `880${Math.floor(Math.random() * 100000000)}`,
      status: stockLevel > 20 ? 'In Stock' : 'Low Stock',
    };

    onAddItem(newItem);
    setSku('');
    setName('');
    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Inventory & Procurement Operations</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Warehouse stock tracking, barcode QR telemetry, supplier PO approvals, and inventory audits.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Stock SKU</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Total SKUs in Warehouses</div>
          <div className="text-2xl font-black text-white">{inventory.length} SKUs</div>
          <div className="text-[11px] text-slate-400">Chittagong, SF & London Depots</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Low Stock Triggered</div>
          <div className="text-2xl font-black text-amber-400">
            {inventory.filter((i) => i.status === 'Low Stock').length} Items
          </div>
          <div className="text-[11px] text-amber-300 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Auto PO Reorder Triggered
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Inventory Valuation</div>
          <div className="text-2xl font-black text-emerald-400">
            ${inventory.reduce((acc, i) => acc + i.stockLevel * i.unitPrice, 0).toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-500 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Audited Barcode Records
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search SKU code or product name..."
            className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <Warehouse className="w-4 h-4 text-indigo-400" />
            <span>Master Stock Registry</span>
          </div>
          <span className="text-xs text-slate-400">{filteredInventory.length} Items Listed</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">SKU Code</th>
                <th className="p-3">Item Name</th>
                <th className="p-3">Warehouse Hub</th>
                <th className="p-3">Stock Level</th>
                <th className="p-3">Unit Price</th>
                <th className="p-3">Barcode / QR</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-mono text-indigo-300 font-bold">{item.sku}</td>
                  <td className="p-3 font-bold text-white">{item.name}</td>
                  <td className="p-3 text-slate-300">{item.warehouse}</td>
                  <td className="p-3 font-semibold text-slate-200">{item.stockLevel} units</td>
                  <td className="p-3 font-semibold text-emerald-400">${item.unitPrice.toLocaleString()}</td>
                  <td className="p-3">
                    <span className="bg-slate-950 border border-slate-700 text-slate-300 font-mono text-[10px] px-2 py-0.5 rounded inline-flex items-center gap-1">
                      <Barcode className="w-3 h-3 text-indigo-400" />
                      {item.barcode}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        item.status === 'In Stock'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button className="bg-indigo-600/80 hover:bg-indigo-600 text-white px-2.5 py-1 rounded text-xs transition">
                      Issue Reorder PO
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Stock Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              Add Inventory Stock SKU
            </h3>
            <form onSubmit={handleCreateItem} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">SKU Code</label>
                <input
                  type="text"
                  required
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g. BOS-SRV-V2"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Item Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Edge Gateway Sensor Hub"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Warehouse Location</label>
                <select
                  value={warehouse}
                  onChange={(e) => setWarehouse(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Chittagong Distribution Hub">Chittagong Distribution Hub</option>
                  <option value="San Francisco Main Depot">San Francisco Main Depot</option>
                  <option value="London Central Warehouse">London Central Warehouse</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Quantity</label>
                  <input
                    type="number"
                    value={stockLevel}
                    onChange={(e) => setStockLevel(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Unit Price ($)</label>
                  <input
                    type="number"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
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
                  Save Stock Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
