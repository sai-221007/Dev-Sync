import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FolderGit2, FileCode, CheckSquare, Users, X, ArrowRight } from 'lucide-react';
import { useDevSync } from '../../context/DevSyncContext';

export const GlobalSearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    searchResults,
    setActiveProjectId,
    setActiveFileId,
  } = useDevSync();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const totalResults =
    searchResults.projects.length +
    searchResults.files.length +
    searchResults.tasks.length +
    searchResults.members.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-[#0D1527] border border-[#39D9FF]/30 rounded-2xl shadow-2xl overflow-hidden glass-panel-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
          <Search className="w-5 h-5 text-[#39D9FF]" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search projects, files, tasks, team members... (Type anything)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-white/5 rounded border border-white/10">
            ESC
          </kbd>
        </div>

        {/* Search Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {!searchQuery ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              <Search className="w-8 h-8 text-[#39D9FF]/40 mx-auto mb-2 animate-bounce" />
              <p>Type keywords to search across your workspace.</p>
              <div className="flex justify-center gap-2 mt-4 text-xs">
                <span className="px-2 py-1 bg-white/5 rounded text-slate-300">#syncManager</span>
                <span className="px-2 py-1 bg-white/5 rounded text-slate-300">#CRDT</span>
                <span className="px-2 py-1 bg-white/5 rounded text-slate-300">#Elena</span>
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              <p>No results found for "{searchQuery}".</p>
              <p className="text-xs text-slate-500 mt-1">Try another keyword or filter.</p>
            </div>
          ) : (
            <>
              {/* Projects */}
              {searchResults.projects.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1 flex items-center gap-1.5">
                    <FolderGit2 className="w-3.5 h-3.5 text-[#39D9FF]" />
                    Projects ({searchResults.projects.length})
                  </div>
                  <div className="space-y-1">
                    {searchResults.projects.map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => {
                          setActiveProjectId(proj.id);
                          setIsSearchOpen(false);
                          navigate(`/workspace/${proj.id}`);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#39D9FF]" />
                          <div>
                            <div className="text-sm font-medium text-white group-hover:text-[#39D9FF] flex items-center gap-2">
                              {proj.name}
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                                {proj.language}
                              </span>
                            </div>
                            <div className="text-xs text-slate-400 line-clamp-1">{proj.description}</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Files */}
              {searchResults.files.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1 flex items-center gap-1.5">
                    <FileCode className="w-3.5 h-3.5 text-[#5BFFC8]" />
                    Files ({searchResults.files.length})
                  </div>
                  <div className="space-y-1">
                    {searchResults.files.map((file) => (
                      <button
                        key={file.id}
                        onClick={() => {
                          setActiveFileId(file.id);
                          setIsSearchOpen(false);
                          navigate(`/workspace/${file.projectId}`);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-mono text-[#5BFFC8]">{file.name}</span>
                          <span className="text-xs text-slate-500 font-mono">{file.path}</span>
                        </div>
                        <span className="text-[11px] text-slate-400 group-hover:text-[#5BFFC8]">Open File &rarr;</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tasks */}
              {searchResults.tasks.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1 flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-[#5575FF]" />
                    Tasks ({searchResults.tasks.length})
                  </div>
                  <div className="space-y-1">
                    {searchResults.tasks.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          navigate('/tasks');
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              task.priority === 'urgent'
                                ? 'bg-red-400'
                                : task.priority === 'high'
                                ? 'bg-amber-400'
                                : 'bg-blue-400'
                            }`}
                          />
                          <span className="text-sm text-white group-hover:text-[#5575FF]">{task.title}</span>
                        </div>
                        <span className="text-xs uppercase px-2 py-0.5 rounded bg-white/5 text-slate-300">
                          {task.status.replace('_', ' ')}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Teammates */}
              {searchResults.members.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#39D9FF]" />
                    Teammates ({searchResults.members.length})
                  </div>
                  <div className="space-y-1">
                    {searchResults.members.map((member) => (
                      <button
                        key={member.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          navigate('/team');
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-white/5 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <div>
                            <span className="text-sm text-white group-hover:text-[#39D9FF]">{member.name}</span>
                            <span className="text-xs text-slate-400 ml-2">{member.email}</span>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400">{member.role}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-black/30 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span>Navigation: <kbd className="px-1.5 py-0.5 bg-white/5 rounded">↑↓</kbd></span>
            <span>Select: <kbd className="px-1.5 py-0.5 bg-white/5 rounded">↵</kbd></span>
            <span>Close: <kbd className="px-1.5 py-0.5 bg-white/5 rounded">ESC</kbd></span>
          </div>
          <span className="text-[#39D9FF]">DevSync OmniSearch</span>
        </div>
      </div>
    </div>
  );
};
export default GlobalSearchModal;
