import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FolderGit2,
  Code2,
  Users,
  CheckSquare,
  GitPullRequest,
  Sparkles,
  ArrowRight,
  Plus,
  Radio,
  Star,
  Activity,
  Zap,
  Clock,
  Layers
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';

export const DashboardPage: React.FC = () => {
  const {
    currentUser,
    workspace,
    projects,
    tasks,
    reviews,
    members,
    activities,
    setActiveProjectId,
    toggleStarProject,
    peerCount,
    syncLatency,
  } = useDevSync();
  const navigate = useNavigate();

  const starredProjects = projects.filter((p) => p.isStarred);
  const recentProjects = projects.slice(0, 4);
  const pendingTasks = tasks.filter((t) => t.status !== 'done');
  const openReviews = reviews.filter((r) => r.status === 'open');

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Welcome & System Stats Banner */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#111A33] via-[#0D1527] to-[#111A33] border border-white/10 shadow-2xl overflow-hidden glass-panel-elevated">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#39D9FF]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-[#39D9FF]/20 text-xs text-[#39D9FF] font-mono">
              <span className="w-2 h-2 rounded-full bg-[#5BFFC8] animate-ping" />
              <span>Workspace Active: {workspace.name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Welcome back, {currentUser.name.split(' ')[0]} 👋
            </h1>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Your real-time mesh is synchronized across {peerCount} active peers with {syncLatency}ms peer-to-peer latency.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/workspace/${projects[0]?.id || 'proj-sync-core'}`}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all flex items-center gap-2"
            >
              <Code2 className="w-4 h-4" />
              <span>Resume Workspace</span>
            </Link>

            <Link
              to="/projects"
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs transition-colors flex items-center gap-2"
            >
              <FolderGit2 className="w-4 h-4 text-[#39D9FF]" />
              <span>All Projects</span>
            </Link>
          </div>
        </div>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10">
          <div className="p-3 rounded-2xl bg-black/30 border border-white/5">
            <div className="text-[11px] font-mono text-slate-400 uppercase">Active Projects</div>
            <div className="text-xl sm:text-2xl font-bold text-white mt-1 font-heading">{projects.length}</div>
            <div className="text-[10px] text-[#39D9FF] font-mono mt-0.5">All branches healthy</div>
          </div>

          <div className="p-3 rounded-2xl bg-black/30 border border-white/5">
            <div className="text-[11px] font-mono text-slate-400 uppercase">Peer Mesh Peers</div>
            <div className="text-xl sm:text-2xl font-bold text-[#5BFFC8] mt-1 font-heading">{peerCount + 1} Online</div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">{syncLatency}ms avg RTT</div>
          </div>

          <div className="p-3 rounded-2xl bg-black/30 border border-white/5">
            <div className="text-[11px] font-mono text-slate-400 uppercase">Pending Tasks</div>
            <div className="text-xl sm:text-2xl font-bold text-amber-400 mt-1 font-heading">{pendingTasks.length}</div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">2 urgent sprint items</div>
          </div>

          <div className="p-3 rounded-2xl bg-black/30 border border-white/5">
            <div className="text-[11px] font-mono text-slate-400 uppercase">Open Code Reviews</div>
            <div className="text-xl sm:text-2xl font-bold text-white mt-1 font-heading">{openReviews.length}</div>
            <div className="text-[10px] text-[#39D9FF] font-mono mt-0.5">Awaiting team merge</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Projects & Teammates + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Pinned & Recent Projects */}
        <div className="lg:col-span-8 space-y-6">
          {/* Starred / Pinned Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <h2 className="text-base font-bold text-white font-heading">Starred Workspaces</h2>
              </div>
              <Link to="/projects" className="text-xs text-[#39D9FF] hover:underline flex items-center gap-1">
                <span>View all</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {starredProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 hover:border-[#39D9FF]/40 transition-all shadow-lg hover:-translate-y-1 glass-panel flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-[#39D9FF] font-mono font-medium border border-[#39D9FF]/20">
                        {project.language}
                      </span>
                      <button
                        onClick={() => toggleStarProject(project.id)}
                        className="text-amber-400 hover:text-slate-400 transition-colors"
                        title="Toggle Star"
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    <h3 className="text-sm font-bold text-white group-hover:text-[#39D9FF] transition-colors font-heading">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="text-[11px] font-mono text-slate-500">
                      {project.filesCount} files • {project.branch}
                    </div>

                    <button
                      onClick={() => {
                        setActiveProjectId(project.id);
                        navigate(`/workspace/${project.id}`);
                      }}
                      className="px-3 py-1 rounded-lg bg-[#39D9FF]/10 hover:bg-[#39D9FF]/20 text-[#39D9FF] text-xs font-semibold border border-[#39D9FF]/30 transition-all flex items-center gap-1"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Projects List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[#39D9FF]" />
                <h2 className="text-base font-bold text-white font-heading">Recent Projects</h2>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0D1527] border border-white/10 overflow-hidden divide-y divide-white/5">
              {recentProjects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setActiveProjectId(p.id);
                    navigate(`/workspace/${p.id}`);
                  }}
                  className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-[#39D9FF] group-hover:border-[#39D9FF]/40 transition-colors shrink-0">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white group-hover:text-[#39D9FF] transition-colors truncate">
                        {p.name}
                      </div>
                      <div className="text-xs text-slate-400 font-mono truncate">
                        {p.language} • Updated {p.updatedAt}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline text-xs font-mono text-slate-500">{p.branch}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Active Teammates & Activity Timeline */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Teammates Card */}
          <div className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#5BFFC8]" />
                <h2 className="text-sm font-bold text-white font-heading">Active Teammates</h2>
              </div>
              <span className="text-[10px] font-mono text-[#5BFFC8] flex items-center gap-1">
                <Radio className="w-3 h-3 animate-pulse" />
                Live Mesh
              </span>
            </div>

            <div className="space-y-3">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-white/20"
                      />
                      <span
                        className={`absolute bottom-0 right-0 w-2 h-2 rounded-full ring-1 ring-[#080D1B] ${
                          m.status === 'online'
                            ? 'bg-[#5BFFC8]'
                            : m.status === 'busy'
                            ? 'bg-amber-400'
                            : 'bg-slate-500'
                        }`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{m.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate">
                        {m.currentFile ? m.currentFile.split('/').pop() : m.role}
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/workspace/${m.activeProject || 'proj-sync-core'}`}
                    className="text-[11px] text-[#39D9FF] hover:underline font-mono shrink-0 ml-2"
                  >
                    Pair &rarr;
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Stream */}
          <div className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#39D9FF]" />
                <h2 className="text-sm font-bold text-white font-heading">Workspace Activity</h2>
              </div>
            </div>

            <div className="space-y-3.5">
              {activities.slice(0, 5).map((act) => (
                <div key={act.id} className="flex items-start gap-2.5 text-xs">
                  <img
                    src={act.userAvatar}
                    alt={act.userName}
                    className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5"
                  />
                  <div className="min-w-0">
                    <p className="text-slate-300 leading-snug">
                      <span className="font-semibold text-white">{act.userName}</span>{' '}
                      <span className="text-slate-400">{act.action}</span>{' '}
                      <span className="text-[#39D9FF] font-mono">{act.target}</span>
                    </p>
                    <span className="text-[10px] text-slate-500 font-mono">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardPage;
