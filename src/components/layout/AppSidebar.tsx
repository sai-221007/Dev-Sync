import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Code2,
  FolderGit2,
  CheckSquare,
  Users,
  GitPullRequest,
  BarChart3,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  Radio
} from 'lucide-react';
import { useDevSync } from '../../context/DevSyncContext';

interface AppSidebarProps {
  onOpenNewProjectModal?: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ onOpenNewProjectModal }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { activeProjectId, members } = useDevSync();

  const navItems = [
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { name: 'Code Workspace', to: `/workspace/${activeProjectId}`, icon: Code2 },
    { name: 'Projects', to: '/projects', icon: FolderGit2 },
    { name: 'Sprint Tasks', to: '/tasks', icon: CheckSquare },
    { name: 'Team Workspace', to: '/team', icon: Users },
    { name: 'Code Review', to: '/reviews', icon: GitPullRequest },
    { name: 'Analytics', to: '/analytics', icon: BarChart3 },
    { name: 'Achievements', to: '/profile', icon: Award },
    { name: 'Settings', to: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={`relative h-[calc(100vh-3.5rem)] sticky top-14 bg-[#080D1B]/95 border-r border-white/10 flex flex-col justify-between transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Top Section: Navigation Links */}
      <div className="flex-1 py-4 px-2.5 overflow-y-auto space-y-6">
        {/* Quick Action: New Project button */}
        {!collapsed ? (
          <button
            onClick={onOpenNewProjectModal}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-[#39D9FF]/20 to-[#5575FF]/20 hover:from-[#39D9FF]/30 hover:to-[#5575FF]/30 text-white border border-[#39D9FF]/40 text-xs font-semibold shadow-lg shadow-[#39D9FF]/10 transition-all group"
          >
            <Plus className="w-3.5 h-3.5 text-[#39D9FF] group-hover:rotate-90 transition-transform" />
            <span>New Project</span>
          </button>
        ) : (
          <button
            onClick={onOpenNewProjectModal}
            title="New Project"
            className="w-10 h-10 mx-auto flex items-center justify-center rounded-xl bg-[#39D9FF]/20 text-[#39D9FF] hover:bg-[#39D9FF]/30 transition-all border border-[#39D9FF]/40"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}

        {/* Navigation Item List */}
        <div className="space-y-1">
          {!collapsed && (
            <div className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
              Workspace Core
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-[#39D9FF]/15 text-[#39D9FF] border border-[#39D9FF]/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`
                }
                title={collapsed ? item.name : undefined}
              >
                <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </NavLink>
            );
          })}
        </div>

        {/* Live Active Teammates Section */}
        {!collapsed && (
          <div className="pt-2 border-t border-white/5">
            <div className="px-2.5 pb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
              <span>Active Peers</span>
              <span className="flex items-center gap-1 text-[#5BFFC8]">
                <Radio className="w-3 h-3 animate-pulse" />
                Live
              </span>
            </div>

            <div className="space-y-1.5">
              {members.slice(0, 4).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition-colors group cursor-pointer"
                  title={`${m.name} (${m.status}) - ${m.currentFile || 'Active'}`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={m.avatar}
                      alt={m.name}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full ${
                        m.status === 'online'
                          ? 'bg-[#5BFFC8]'
                          : m.status === 'busy'
                          ? 'bg-amber-400'
                          : 'bg-slate-500'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-300 truncate group-hover:text-white">
                      {m.name.split(' ')[0]}
                    </div>
                    {m.currentFile && (
                      <div className="text-[10px] text-slate-500 truncate font-mono">
                        {m.currentFile.split('/').pop()}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Section: Collapse toggle */}
      <div className="p-2 border-t border-white/10 flex items-center justify-between">
        {!collapsed && (
          <div className="px-2 text-[10px] font-mono text-slate-500">
            DevSync v2.4 <span className="text-[#39D9FF]">WASM</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors mx-auto"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
};
export default AppSidebar;
