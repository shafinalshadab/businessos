import React, { useState } from 'react';
import {
  Kanban,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  User,
  Sparkles,
  BarChart2,
} from 'lucide-react';
import { ProjectTask } from '../../types';

interface ProjectsTasksViewProps {
  tasks: ProjectTask[];
  onAddTask: (task: ProjectTask) => void;
  onUpdateTaskStatus: (taskId: string, status: ProjectTask['status']) => void;
}

export const ProjectsTasksView: React.FC<ProjectsTasksViewProps> = ({
  tasks,
  onAddTask,
  onUpdateTaskStatus,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [projectName, setProjectName] = useState('BusinessOS PaaS Architecture');
  const [assignee, setAssignee] = useState('Priya Sharma');
  const [priority, setPriority] = useState<ProjectTask['priority']>('High');

  const columns: ProjectTask['status'][] = ['To Do', 'In Progress', 'Review', 'Completed'];

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: ProjectTask = {
      id: `tsk-${Date.now()}`,
      title,
      projectName,
      assignee,
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      priority,
      status: 'To Do',
      loggedHours: 0,
      estimatedHours: 20,
    };

    onAddTask(newTask);
    setTitle('');
    setShowAddModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Kanban className="w-5 h-5 text-indigo-400" />
            <h1 className="text-xl font-bold text-white tracking-tight">Project Management & Task Execution</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Kanban boards, sprint backlogs, Gantt timelines, priority queues, and time tracking logs.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Task Item</span>
        </button>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto">
        {columns.map((colStatus) => {
          const colTasks = tasks.filter((t) => t.status === colStatus);

          return (
            <div
              key={colStatus}
              className="bg-slate-950 border border-slate-800/90 rounded-2xl p-3 flex flex-col min-w-[240px] min-h-[480px]"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <span className="text-xs font-bold text-white">{colStatus}</span>
                <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-3 rounded-xl shadow-md space-y-2 transition"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-xs font-bold text-white">{task.title}</span>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-bold border ${
                          task.priority === 'Urgent'
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                            : task.priority === 'High'
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                            : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400">{task.projectName}</div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                      <div className="flex items-center gap-1 text-slate-300">
                        <User className="w-3 h-3 text-indigo-400" />
                        <span>{task.assignee}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <span>{task.loggedHours}/{task.estimatedHours}h</span>
                      </div>
                    </div>

                    {/* Status Mover Buttons */}
                    <div className="flex items-center justify-end gap-1 pt-1">
                      {columns.map((c) => (
                        <button
                          key={c}
                          disabled={c === colStatus}
                          onClick={() => onUpdateTaskStatus(task.id, c)}
                          className={`text-[9px] px-1.5 py-0.5 rounded border transition ${
                            c === colStatus
                              ? 'bg-indigo-600 text-white border-indigo-500'
                              : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white'
                          }`}
                        >
                          {c[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              Create Project Task
            </h3>
            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Audit Chittagong Edge Node Telemetry"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Assignee</label>
                  <input
                    type="text"
                    value={assignee}
                    onChange={(e) => setAssignee(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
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
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
