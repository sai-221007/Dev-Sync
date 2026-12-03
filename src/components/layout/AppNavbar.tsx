import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Bell,
  Wifi,
  WifiOff,
  ChevronDown,
  User as UserIcon,
  Settings,
  LogOut,
  Sparkles,
  ExternalLink,
  Layers
} from 'lucide-react';
import { useDevSync } from '../../context/DevSyncContext';
import DevSyncLogo from '../common/DevSyncLogo';

export const AppNavbar: React.FC = () => {
  const {
    currentUser,
    updateUser,
    workspace,
    activeProject,
    isLiveSyncing,
    toggleLiveSync,
    peerCount,
    syncLatency,
    simulateColleagueEdit,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setIsSearchOpen,
  } = useDevSync();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate('/auth/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full h-14 bg-[#080D1B]/90 backdrop-blur-md border-b border-white/10 px-4 flex items-center justify-between gap-4">
      {/* Left: Brand Logo & Workspace Switcher */}
      <div className="flex items-center gap-4 shrink-0">
        <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <DevSyncLogo size="sm" showText={true} />
        </Link>

        <div className="h-4 w-px bg-white/10 hidden sm:block" />

        {/* Workspace Switcher */}
        <div className="relative hidden sm:block">
          <button
            onClick={() => setShowWorkspaceMenu(!showWorkspaceMenu)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all"
          >
            <Layers className="w-3.5 h-3.5 text-[#39D9FF]" />
            <span>{workspace.name}</span>
            <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#39D9FF]/10 text-[#39D9FF] font-mono border border-[#39D9FF]/20">
              {workspace.tier}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showWorkspaceMenu && (
            <div
              className="absolute left-0 mt-2 w-56 rounded-xl bg-[#0D1527] border border-white/10 shadow-2xl p-2 z-50 glass-panel-elevated"
              onClick={() => setShowWorkspaceMenu(false)}
            >
              <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Workspaces
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-[#39D9FF]/20 text-xs text-white">
                <div>
                  <div className="font-semibold text-[#39D9FF]">{workspace.name}</div>
                  <div className="text-[10px] text-slate-400">{workspace.currentSyncRegion}</div>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#5BFFC8]" />
              </div>
              <div className="mt-2 pt-2 border-t border-white/10">
                <button
                  onClick={() => navigate('/settings')}
                  className="w-full text-left px-2 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-white/5 rounded-lg flex items-center justify-between"
                >
                  <span>Workspace Settings</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Active Project Breadcrumb if on Workspace */}
        {location.pathname.startsWith('/workspace') && activeProject && (
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400">
            <span>/</span>
            <span className="text-white font-medium truncate max-w-[150px]">{activeProject.name}</span>
            <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px] text-slate-400 font-mono">
              {activeProject.branch}
            </span>
          </div>
        )}
      </div>

      {/* Center: Global Search Bar trigger */}
      <div className="flex-1 max-w-md mx-2">
        <button
          onClick={() => setIsSearchOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-[#111A33]/70 border border-white/10 text-xs text-slate-400 hover:border-[#39D9FF]/40 hover:text-slate-200 transition-all shadow-inner group"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#39D9FF] transition-colors" />
            <span className="truncate">Search projects, files, tasks, members...</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white/5 rounded border border-white/10">
            <span>⌘</span>K
          </kbd>
        </button>
      </div>

      {/* Right: Real-time Live Sync, Notifications & Profile */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Live Sync Status Indicator Button */}
        <div className="flex items-center">
          <button
            onClick={toggleLiveSync}
            title={isLiveSyncing ? 'Real-time Live Sync Active (Click to toggle)' : 'Live Sync Paused'}
            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-mono transition-all ${
              isLiveSyncing
                ? 'bg-[#111A33]/80 border-[#39D9FF]/30 text-[#39D9FF] hover:border-[#39D9FF]'
                : 'bg-red-950/30 border-red-800/40 text-red-400'
            }`}
          >
            {isLiveSyncing ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5BFFC8] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5BFFC8]" />
                </span>
                <Wifi className="w-3 h-3 text-[#5BFFC8]" />
                <span className="hidden lg:inline">{syncLatency}ms</span>
                <span className="hidden xl:inline text-slate-400">({peerCount} peers)</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3 h-3 text-red-400" />
                <span className="hidden sm:inline">Offline</span>
              </>
            )}
          </button>

          {/* Quick Simulate Live Edit trigger */}
          {isLiveSyncing && (
            <button
              onClick={simulateColleagueEdit}
              title="Simulate incoming peer edit (Elena Rostova sync tick)"
              className="ml-1.5 p-1.5 rounded-lg text-slate-400 hover:text-[#5BFFC8] hover:bg-white/5 transition-all text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#39D9FF] ring-2 ring-[#080D1B]" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0D1527] border border-white/10 shadow-2xl overflow-hidden z-50 glass-panel-elevated animate-fadeIn">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-semibold text-sm text-white">Notifications</span>
                  {unreadNotificationCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-[#39D9FF]/20 text-[#39D9FF] font-mono">
                      {unreadNotificationCount} new
                    </span>
                  )}
                </div>
                {unreadNotificationCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-[11px] text-[#39D9FF] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">No new notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-3 text-xs cursor-pointer hover:bg-white/5 transition-colors ${
                        !n.isRead ? 'bg-[#39D9FF]/5' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-white">{n.title}</span>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">{n.time}</span>
                      </div>
                      <p className="text-slate-300 mt-1 line-clamp-2">{n.message}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="p-2 border-t border-white/10 text-center">
                <Link
                  to="/notifications"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-[#39D9FF] hover:text-[#5BFFC8] font-medium"
                >
                  View all in Notification Center &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1 pl-1.5 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
          >
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full object-cover ring-1 ring-[#39D9FF]/50"
              />
              <span
                className={`absolute bottom-0 right-0 w-2 h-2 rounded-full ring-1 ring-[#080D1B] ${
                  currentUser.status === 'online'
                    ? 'bg-[#5BFFC8]'
                    : currentUser.status === 'busy'
                    ? 'bg-amber-400'
                    : 'bg-slate-400'
                }`}
              />
            </div>
            <span className="text-xs font-medium text-slate-200 hidden md:inline max-w-[100px] truncate">
              {currentUser.name.split(' ')[0]}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 hidden sm:inline" />
          </button>

          {showUserMenu && (
            <div
              className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#0D1527] border border-white/10 shadow-2xl p-2 z-50 glass-panel-elevated animate-fadeIn"
              onClick={() => setShowUserMenu(false)}
            >
              <div className="p-3 border-b border-white/10">
                <div className="text-sm font-semibold text-white">{currentUser.name}</div>
                <div className="text-xs text-slate-400 truncate">{currentUser.email}</div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Status:</span>
                  {(['online', 'busy', 'away'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateUser({ status: st });
                      }}
                      className={`text-[10px] px-2 py-0.5 rounded capitalize transition-all ${
                        currentUser.status === st
                          ? 'bg-[#39D9FF]/20 text-[#39D9FF] font-semibold border border-[#39D9FF]/30'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-1 space-y-0.5 text-xs text-slate-300">
                <button
                  onClick={() => navigate('/profile')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/5 hover:text-white text-left"
                >
                  <UserIcon className="w-3.5 h-3.5 text-[#39D9FF]" />
                  <span>Developer Profile & Achievements</span>
                </button>
                <button
                  onClick={() => navigate('/settings')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/5 hover:text-white text-left"
                >
                  <Settings className="w-3.5 h-3.5 text-slate-400" />
                  <span>Preferences & Settings</span>
                </button>
              </div>

              <div className="pt-1 mt-1 border-t border-white/10">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-red-500/10 text-red-400 text-xs text-left"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default AppNavbar;
