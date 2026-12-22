import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  FileSpreadsheet,
  Building,
  TrendingUp,
} from 'lucide-react';
import { Employee } from '../../types';

interface HRViewProps {
  employees: Employee[];
  branch: string;
  onAddEmployee: (emp: Employee) => void;
}

export const HRView: React.FC<HRViewProps> = ({ employees, branch, onAddEmployee }) => {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [dept, setDept] = useState('Engineering');
  const [salary, setSalary] = useState(120000);

  const filteredEmployees = employees.filter(
    (e) => (selectedDept === 'All' || e.department === selectedDept)
  );

  const totalPayroll = employees.reduce((acc, e) => acc + e.salary, 0);

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      name,
      email: `${name.toLowerCase().replace(' ', '.')}@acmeglobal.com`,
      role,
      department: dept,
      branch: branch || 'HQ - San Francisco',
      status: 'active',
      salary,
      joinDate: new Date().toISOString().split('T')[0],
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      performanceScore: 90,
      riskOfResignation: 'Low',
    };

    onAddEmployee(newEmp);
    setName('');
    setRole('');
    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">HR & Payroll Operating Center</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Employee lifecycle management, resignation risk analytics, attendance logs, and payroll calculations.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <UserPlus className="w-4 h-4" />
          <span>Onboard New Employee</span>
        </button>
      </div>

      {/* HR Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Total Active Headcount</div>
          <div className="text-2xl font-black text-white">{employees.length} Personnel</div>
          <div className="text-[11px] text-slate-400">Across 4 global branches</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Monthly Payroll Commitment</div>
          <div className="text-2xl font-black text-emerald-400">${Math.round(totalPayroll / 12).toLocaleString()}/mo</div>
          <div className="text-[11px] text-emerald-500 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Direct Deposit Active
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">Average Performance Score</div>
          <div className="text-2xl font-black text-indigo-400">93.4 / 100</div>
          <div className="text-[11px] text-indigo-300">Top Team: Chittagong Hub (98/100)</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
          <div className="text-xs text-slate-400 font-medium">High Resignation Risk Alert</div>
          <div className="text-2xl font-black text-amber-400">
            {employees.filter((e) => e.riskOfResignation === 'High').length} Staff
          </div>
          <div className="text-[11px] text-amber-300 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> AI Retention Action Suggested
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        {['All', 'Human Resources', 'Operations', 'Finance', 'Sales', 'Engineering'].map((deptName) => (
          <button
            key={deptName}
            onClick={() => setSelectedDept(deptName)}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition ${
              selectedDept === deptName
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-800/80 text-slate-400 hover:text-white'
            }`}
          >
            {deptName}
          </button>
        ))}
      </div>

      {/* Employee Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="text-sm font-bold text-white">Employee Roster</div>
          <span className="text-xs text-slate-400">{filteredEmployees.length} Displayed</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Employee</th>
                <th className="p-3">Role & Dept</th>
                <th className="p-3">Branch Hub</th>
                <th className="p-3">Annual Salary</th>
                <th className="p-3">Performance</th>
                <th className="p-3">Resignation Risk</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredEmployees.map((e) => (
                <tr key={e.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-3 font-bold text-white flex items-center gap-2.5">
                    <img src={e.avatar} alt={e.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div>{e.name}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{e.email}</div>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="font-medium text-slate-200">{e.role}</div>
                    <div className="text-[10px] text-slate-400">{e.department}</div>
                  </td>
                  <td className="p-3 text-slate-300">{e.branch}</td>
                  <td className="p-3 font-semibold text-emerald-400">${e.salary.toLocaleString()}/yr</td>
                  <td className="p-3">
                    <div className="w-24 bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-indigo-500 h-full rounded-full"
                        style={{ width: `${e.performanceScore}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400">{e.performanceScore}/100</span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        e.riskOfResignation === 'Low'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : e.riskOfResignation === 'Medium'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                      }`}
                    >
                      {e.riskOfResignation} Risk
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded text-[11px] border border-slate-700 transition">
                      View File
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Onboard Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              Onboard Employee to BusinessOS
            </h3>
            <form onSubmit={handleCreateEmployee} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anowar Hossain"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Job Title / Role</label>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Logistics Engineer"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                <select
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Human Resources">Human Resources</option>
                  <option value="Operations">Operations</option>
                  <option value="Finance">Finance</option>
                  <option value="Sales">Sales</option>
                  <option value="Engineering">Engineering</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Annual Salary ($)</label>
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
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
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
