import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Trash2,
  GitPullRequest,
  CheckSquare,
  MessageSquare,
  Zap,
  Radio
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';

export const NotificationsPage: React.FC = () => {
  const {
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    unreadNotificationCount,
  } = useDevSync();

  const [filterType, setFilterType] = useState<string>('all');

  const filtered = notifications.filter((n) => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'review':
        return <GitPullRequest className="w-4 h-4 text-[#39D9FF]" />;
      case 'task':
        return <CheckSquare className="w-4 h-4 text-[#5575FF]" />;
      case 'comment':
        return <MessageSquare className="w-4 h-4 text-amber-400" />;
      case 'sync':
        return <Zap className="w-4 h-4 text-[#5BFFC8]" />;
      default:
        return <Bell className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Notification Center</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time feed of task assignments, peer code review approvals, and synchronization events.
          </p>
        </div>

        {unreadNotificationCount > 0 && (
          <button
            onClick={markAllNotificationsAsRead}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold flex items-center gap-2 self-start sm:self-auto transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#5BFFC8]" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#0D1527] rounded-xl border border-white/10 glass-panel overflow-x-auto">
        {['all', 'sync', 'review', 'task', 'comment'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all shrink-0 ${
              filterType === type
                ? 'bg-[#39D9FF]/20 text-[#39D9FF]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {type === 'all' ? `All (${notifications.length})` : type}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="rounded-3xl bg-[#0D1527] border border-white/10 overflow-hidden divide-y divide-white/5 shadow-xl glass-panel">
        {filtered.length === 0 ? (
          <div className="p-16 text-center text-slate-500 text-xs">
            <Bell className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            No notifications in this category.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => markNotificationAsRead(item.id)}
              className={`p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors ${
                !item.isRead ? 'bg-[#39D9FF]/5' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(item.type)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-white">{item.title}</span>
                    {!item.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#39D9FF]" />
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.message}</p>
                  <span className="text-[10px] text-slate-500 font-mono block">{item.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                  {item.type}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default NotificationsPage;
