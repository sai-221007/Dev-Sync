import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, FolderPlus, Terminal, Check } from 'lucide-react';
import { useDevSync } from '../../context/DevSyncContext';
import { Project } from '../../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose }) => {
  const { createProject } = useDevSync();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState<Project['language']>('TypeScript');
  const [branch, setBranch] = useState('main');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const languages: { label: Project['language']; color: string; desc: string }[] = [
    { label: 'TypeScript', color: '#3178C6', desc: 'Type-safe distributed services' },
    { label: 'React', color: '#61DAFB', desc: 'Hardware accelerated UI apps' },
    { label: 'Rust', color: '#DEA584', desc: 'High-throughput WASM & native' },
    { label: 'Python', color: '#3572A5', desc: 'Neural graphs and data pipelines' },
    { label: 'JavaScript', color: '#F7DF1E', desc: 'Fast Node.js & browser modules' },
    { label: 'Go', color: '#00ADD8', desc: 'Microservices & peer daemons' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Project name is required');
      return;
    }

    const newProj = createProject({
      name: name.trim(),
      description: description.trim() || 'A modern collaborative project on DevSync.',
      language,
      isStarred: false,
      isArchived: false,
      branch: branch || 'main',
      activeCollaborators: ['DevSync Architect'],
      filesCount: 1,
    });

    onClose();
    setName('');
    setDescription('');
    navigate(`/workspace/${newProj.id}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-xl bg-[#0D1527] border border-[#39D9FF]/30 rounded-2xl shadow-2xl p-6 glass-panel-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#39D9FF]/10 border border-[#39D9FF]/30 flex items-center justify-center text-[#39D9FF]">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-heading">Initialize New Project</h2>
              <p className="text-xs text-slate-400">Launch a multi-user collaborative workspace in seconds</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-900/30 border border-red-500/40 text-xs text-red-300">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Project Identifier / Name <span className="text-[#39D9FF]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. distributed-crdt-relay"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Description & Scope
            </label>
            <textarea
              rows={2}
              placeholder="Brief overview of project architecture and collaboration objectives..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Primary Language & Runtime
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {languages.map((item) => (
                <button
                  type="button"
                  key={item.label}
                  onClick={() => setLanguage(item.label)}
                  className={`p-2.5 rounded-xl border text-left transition-all relative ${
                    language === item.label
                      ? 'bg-[#39D9FF]/15 border-[#39D9FF] text-white shadow-sm shadow-[#39D9FF]/20'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.label}
                    </span>
                    {language === item.label && <Check className="w-3.5 h-3.5 text-[#39D9FF]" />}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-slate-400" />
              Default Git Branch
            </label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/25 transition-all"
            >
              Initialize Workspace
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default NewProjectModal;
