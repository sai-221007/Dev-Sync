import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderGit2,
  Plus,
  Search,
  Star,
  Archive,
  Trash2,
  Code2,
  ArrowRight,
  GitBranch,
  Layers,
  Filter
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';
import NewProjectModal from '../components/common/NewProjectModal';

export const ProjectsPage: React.FC = () => {
  const {
    projects,
    setActiveProjectId,
    toggleStarProject,
    archiveProject,
    deleteProject,
  } = useDevSync();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [viewTab, setViewTab] = useState<'all' | 'starred' | 'archived'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const languages = ['All', 'TypeScript', 'React', 'Rust', 'Python', 'Go'];

  const filteredProjects = projects.filter((p) => {
    // Tab filter
    if (viewTab === 'starred' && !p.isStarred) return false;
    if (viewTab === 'archived' && !p.isArchived) return false;
    if (viewTab !== 'archived' && p.isArchived) return false;

    // Language filter
    if (selectedLanguage !== 'All' && p.language !== selectedLanguage) return false;

    // Search query
    if (search) {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Project Workspaces</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your synchronized repositories, shared file trees, and team collaboration nodes.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
        {/* Tabs: All / Starred / Archived */}
        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/5 self-start">
          <button
            onClick={() => setViewTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewTab === 'all' ? 'bg-[#39D9FF]/20 text-[#39D9FF]' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({projects.filter((p) => !p.isArchived).length})
          </button>
          <button
            onClick={() => setViewTab('starred')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewTab === 'starred' ? 'bg-[#39D9FF]/20 text-[#39D9FF]' : 'text-slate-400 hover:text-white'
            }`}
          >
            Starred ({projects.filter((p) => p.isStarred && !p.isArchived).length})
          </button>
          <button
            onClick={() => setViewTab('archived')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewTab === 'archived' ? 'bg-[#39D9FF]/20 text-[#39D9FF]' : 'text-slate-400 hover:text-white'
            }`}
          >
            Archived ({projects.filter((p) => p.isArchived).length})
          </button>
        </div>

        {/* Search input & Language pills */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl glass-input text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all shrink-0 ${
                  selectedLanguage === lang
                    ? 'bg-[#5575FF] text-white font-semibold'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="p-16 rounded-3xl bg-[#0D1527] border border-white/10 text-center glass-panel">
          <FolderGit2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white">No projects found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search filters or initialize a new project workspace.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 px-4 py-2 rounded-xl bg-[#39D9FF]/20 text-[#39D9FF] hover:bg-[#39D9FF]/30 border border-[#39D9FF]/30 text-xs font-semibold"
          >
            Create New Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-3xl bg-[#0D1527] border border-white/10 hover:border-[#39D9FF]/40 transition-all shadow-xl hover:-translate-y-1 glass-panel flex flex-col justify-between group"
            >
              <div>
                {/* Header row: Language badge & Favorite button */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-lg font-mono font-medium border ${
                      project.language === 'TypeScript'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                        : project.language === 'Rust'
                        ? 'bg-orange-500/10 text-orange-400 border-orange-500/30'
                        : project.language === 'Python'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                    }`}
                  >
                    {project.language}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleStarProject(project.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        project.isStarred ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
                      }`}
                      title="Star Project"
                    >
                      <Star className={`w-4 h-4 ${project.isStarred ? 'fill-amber-400' : ''}`} />
                    </button>
                    <button
                      onClick={() => archiveProject(project.id)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 transition-colors"
                      title={project.isArchived ? 'Restore' : 'Archive'}
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Permanently delete project "${project.name}"?`)) {
                          deleteProject(project.id);
                        }
                      }}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-[#39D9FF] transition-colors font-heading">
                  {project.name}
                </h3>
                <p className="text-xs text-slate-300 mt-2 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Footer info & CTA */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-[#5575FF]" />
                    <span>{project.branch}</span>
                  </div>
                  <span>{project.filesCount} files</span>
                </div>

                <button
                  onClick={() => {
                    setActiveProjectId(project.id);
                    navigate(`/workspace/${project.id}`);
                  }}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-[#39D9FF]/20 text-white hover:text-[#39D9FF] border border-white/10 hover:border-[#39D9FF]/40 text-xs font-semibold transition-all flex items-center justify-center gap-2 group-hover:shadow-lg"
                >
                  <Code2 className="w-4 h-4" />
                  <span>Launch Workspace</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Project Modal */}
      <NewProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
export default ProjectsPage;
