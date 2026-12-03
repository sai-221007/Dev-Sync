import React, { useState } from 'react';
import {
  CheckSquare,
  Plus,
  Search,
  Filter,
  Calendar,
  Tag,
  ArrowRight,
  ArrowLeft,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  X
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';
import { Task, TaskPriority, TaskStatus } from '../types';

export const TasksPage: React.FC = () => {
  const {
    tasks,
    createTask,
    updateTask,
    moveTask,
    deleteTask,
    members,
    currentUser,
    activeProjectId,
  } = useDevSync();

  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('medium');
  const [taskAssigneeId, setTaskAssigneeId] = useState(currentUser.id);
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskTagInput, setTaskTagInput] = useState('Core, Optimization');

  const columns: { id: TaskStatus; label: string; color: string }[] = [
    { id: 'todo', label: 'To Do', color: '#93A0B8' },
    { id: 'in_progress', label: 'In Progress', color: '#39D9FF' },
    { id: 'in_review', label: 'In Review', color: '#5575FF' },
    { id: 'done', label: 'Done', color: '#5BFFC8' },
  ];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    const assignedMember = members.find((m) => m.userId === taskAssigneeId) || {
      name: currentUser.name,
      avatar: currentUser.avatar,
    };

    createTask({
      projectId: activeProjectId,
      title: taskTitle.trim(),
      description: taskDescription.trim() || 'No description provided.',
      status: 'todo',
      priority: taskPriority,
      assigneeId: taskAssigneeId,
      assigneeName: assignedMember.name,
      assigneeAvatar: assignedMember.avatar,
      dueDate: taskDueDate || '2026-10-25',
      tags: taskTagInput.split(',').map((t) => t.trim()).filter(Boolean),
    });

    setTaskTitle('');
    setTaskDescription('');
    setIsCreateModalOpen(false);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filterPriority !== 'All' && t.priority !== filterPriority.toLowerCase()) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'high':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'medium':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getNextStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'todo') return 'in_progress';
    if (current === 'in_progress') return 'in_review';
    if (current === 'in_review') return 'done';
    return null;
  };

  const getPrevStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'done') return 'in_review';
    if (current === 'in_review') return 'in_progress';
    if (current === 'in_progress') return 'todo';
    return null;
  };

  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const progressPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Sprint Board & Tasks</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track engineering tickets, coordinate feature deliverables, and monitor sprint velocity.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Sprint Task</span>
        </button>
      </div>

      {/* Progress & Filters Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel items-center">
        {/* Progress Metric */}
        <div className="md:col-span-5 flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-300">Sprint Progress ({doneCount}/{tasks.length} Completed)</span>
              <span className="text-[#5BFFC8] font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#39D9FF] to-[#5BFFC8] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search & Priority Filter */}
        <div className="md:col-span-7 flex flex-col sm:flex-row items-center gap-3 justify-end">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tasks or tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['All', 'Urgent', 'High', 'Medium', 'Low'].map((p) => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all shrink-0 ${
                  filterPriority === p
                    ? 'bg-[#39D9FF]/20 text-[#39D9FF] border border-[#39D9FF]/30'
                    : 'text-slate-400 hover:text-white bg-white/5'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {columns.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);

          return (
            <div
              key={col.id}
              className="rounded-2xl bg-[#0A1020] border border-white/10 p-3 flex flex-col min-h-[480px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5 px-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                  <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                    {col.label}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-slate-400 border border-white/5">
                  {colTasks.length}
                </span>
              </div>

              {/* Task Cards */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {colTasks.length === 0 ? (
                  <div className="h-32 flex flex-col items-center justify-center text-slate-600 text-xs border border-dashed border-white/5 rounded-xl">
                    <span>No tasks in {col.label}</span>
                  </div>
                ) : (
                  colTasks.map((task) => {
                    const prev = getPrevStatus(task.status);
                    const next = getNextStatus(task.status);

                    return (
                      <div
                        key={task.id}
                        className="p-4 rounded-xl bg-[#0D1527] border border-white/10 hover:border-[#39D9FF]/30 transition-all shadow-md group space-y-3"
                      >
                        {/* Priority & Delete */}
                        <div className="flex items-center justify-between text-[10px]">
                          <span
                            className={`px-2 py-0.5 rounded-md font-mono uppercase tracking-wider border ${getPriorityBadge(
                              task.priority
                            )}`}
                          >
                            {task.priority}
                          </span>

                          <button
                            onClick={() => deleteTask(task.id)}
                            className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 transition-opacity"
                            title="Delete task"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h4 className="text-xs font-bold text-white leading-snug group-hover:text-[#39D9FF] transition-colors">
                            {task.title}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                            {task.description}
                          </p>
                        </div>

                        {/* Tags */}
                        {task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {task.tags.map((tg) => (
                              <span
                                key={tg}
                                className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-white/5 text-slate-400"
                              >
                                #{tg}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Assignee & Due Date */}
                        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                          <div className="flex items-center gap-1.5">
                            <img
                              src={task.assigneeAvatar}
                              alt={task.assigneeName}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="text-slate-300 truncate max-w-[80px]">
                              {task.assigneeName.split(' ')[0]}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-slate-500 font-mono text-[10px]">
                            <Clock className="w-3 h-3" />
                            <span>{task.dueDate}</span>
                          </div>
                        </div>

                        {/* Movement Controls (Accessible Arrow Controls) */}
                        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
                          {prev ? (
                            <button
                              onClick={() => moveTask(task.id, prev)}
                              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 hover:text-white flex items-center gap-1 transition-colors"
                              title={`Move back to ${prev.replace('_', ' ')}`}
                            >
                              <ArrowLeft className="w-3 h-3" />
                              <span>Back</span>
                            </button>
                          ) : (
                            <div />
                          )}

                          {next && (
                            <button
                              onClick={() => moveTask(task.id, next)}
                              className="px-2 py-1 rounded bg-[#39D9FF]/10 hover:bg-[#39D9FF]/20 text-[#39D9FF] flex items-center gap-1 transition-colors font-semibold"
                              title={`Advance to ${next.replace('_', ' ')}`}
                            >
                              <span>Advance</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Task Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div
            className="w-full max-w-lg bg-[#0D1527] border border-[#39D9FF]/30 rounded-2xl shadow-2xl p-6 glass-panel-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-[#39D9FF]" />
                <h3 className="font-heading font-bold text-white text-base">Create Sprint Task</h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Task Title <span className="text-[#39D9FF]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Implement SCTP binary buffer pooling"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs placeholder-slate-500 focus:outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Technical acceptance criteria and edge cases..."
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs placeholder-slate-500 focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as TaskPriority)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Assignee</label>
                  <select
                    value={taskAssigneeId}
                    onChange={(e) => setTaskAssigneeId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                  >
                    {members.map((m) => (
                      <option key={m.userId} value={m.userId}>
                        {m.name} ({m.role})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Due Date</label>
                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={taskTagInput}
                    onChange={(e) => setTaskTagInput(e.target.value)}
                    placeholder="WebRTC, Optimization"
                    className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] font-bold"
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
export default TasksPage;
