import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserPlus,
  Mail,
  Shield,
  Radio,
  CheckCircle2,
  Trash2,
  MoreVertical,
  X,
  Code2
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';
import { Role } from '../types';

export const TeamPage: React.FC = () => {
  const {
    workspace,
    members,
    inviteMember,
    removeMember,
    currentUser,
  } = useDevSync();

  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Admin' | 'Member'>('Member');
  const [inviteSuccess, setInviteSuccess] = useState(false);

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    inviteMember(inviteEmail.trim(), inviteRole);
    setInviteEmail('');
    setInviteSuccess(true);
    setTimeout(() => {
      setInviteSuccess(false);
      setIsInviteOpen(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Team Workspace</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage collaborators, assign workspace access roles, and monitor live pair sessions.
          </p>
        </div>

        <button
          onClick={() => setIsInviteOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Collaborator</span>
        </button>
      </div>

      {/* Workspace Plan Summary Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0D1527] via-[#111A33] to-[#0D1527] border border-white/10 glass-panel-elevated flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-wider text-[#39D9FF] flex items-center gap-2">
            <span>{workspace.tier} Workspace</span>
            <span className="text-slate-500">•</span>
            <span className="text-[#5BFFC8]">{workspace.currentSyncRegion}</span>
          </div>
          <h2 className="text-xl font-bold text-white font-heading">{workspace.name}</h2>
          <p className="text-xs text-slate-300 max-w-lg">{workspace.description}</p>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs">
          <div className="p-3 rounded-2xl bg-black/40 border border-white/5">
            <div className="text-slate-400 text-[10px] uppercase">Total Members</div>
            <div className="text-xl font-bold text-white font-heading mt-0.5">{members.length} Active</div>
          </div>
          <div className="p-3 rounded-2xl bg-black/40 border border-white/5">
            <div className="text-slate-400 text-[10px] uppercase">Real-time Mesh</div>
            <div className="text-xl font-bold text-[#5BFFC8] font-heading mt-0.5">Encrypted</div>
          </div>
        </div>
      </div>

      {/* Members Table */}
      <div className="rounded-3xl bg-[#0D1527] border border-white/10 overflow-hidden glass-panel shadow-xl">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#39D9FF]" />
            <h3 className="text-sm font-bold text-white font-heading">Workspace Members ({members.length})</h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#080D1B] text-slate-400 uppercase text-[10px] font-mono tracking-wider border-b border-white/5">
              <tr>
                <th className="py-3 px-4">Collaborator</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Current Focus</th>
                <th className="py-3 px-4">Last Activity</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-8 h-8 rounded-full object-cover ring-1 ring-white/10"
                        />
                        <span
                          className={`absolute bottom-0 right-0 w-2 h-2 rounded-full ring-1 ring-[#080D1B] ${
                            member.status === 'online'
                              ? 'bg-[#5BFFC8]'
                              : member.status === 'busy'
                              ? 'bg-amber-400'
                              : 'bg-slate-500'
                          }`}
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-white flex items-center gap-1.5">
                          {member.name}
                          {member.userId === currentUser.id && (
                            <span className="text-[10px] text-[#39D9FF] font-mono">(You)</span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400">{member.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                        member.role === 'Owner'
                          ? 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                          : member.role === 'Admin'
                          ? 'bg-[#39D9FF]/10 text-[#39D9FF] border-[#39D9FF]/30'
                          : 'bg-white/5 text-slate-300 border-white/10'
                      }`}
                    >
                      {member.role}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-mono capitalize text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          member.status === 'online'
                            ? 'bg-[#5BFFC8]'
                            : member.status === 'busy'
                            ? 'bg-amber-400'
                            : 'bg-slate-500'
                        }`}
                      />
                      {member.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-mono text-[11px]">
                    {member.currentFile ? (
                      <span className="text-[#39D9FF] flex items-center gap-1">
                        <Code2 className="w-3 h-3" />
                        {member.currentFile.split('/').pop()}
                      </span>
                    ) : (
                      <span className="text-slate-500">Idle</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{member.lastActive}</td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/workspace/${member.activeProject || 'proj-sync-core'}`}
                        className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-[#39D9FF]/20 text-slate-300 hover:text-[#39D9FF] border border-white/10 text-[11px] transition-colors"
                      >
                        Pair Session
                      </Link>

                      {member.userId !== currentUser.id && member.role !== 'Owner' && (
                        <button
                          onClick={() => {
                            if (confirm(`Remove ${member.name} from workspace?`)) {
                              removeMember(member.id);
                            }
                          }}
                          className="p-1 rounded-lg hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-colors"
                          title="Remove Member"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Member Modal */}
      {isInviteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div
            className="w-full max-w-md bg-[#0D1527] border border-[#39D9FF]/30 rounded-2xl shadow-2xl p-6 glass-panel-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[#39D9FF]" />
                <h3 className="font-heading font-bold text-white text-base">Invite Teammate</h3>
              </div>
              <button
                onClick={() => setIsInviteOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {inviteSuccess ? (
              <div className="py-8 text-center text-emerald-400 space-y-2">
                <CheckCircle2 className="w-10 h-10 mx-auto" />
                <p className="font-semibold text-sm">Invitation Dispatched!</p>
                <p className="text-xs text-slate-400">Added to workspace with assigned role.</p>
              </div>
            ) : (
              <form onSubmit={handleInviteSubmit} className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Teammate Email <span className="text-[#39D9FF]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="engineer@company.io"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs placeholder-slate-500 focus:outline-none"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Workspace Role</label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as 'Admin' | 'Member')}
                    className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                  >
                    <option value="Member">Member (Read, write, edit files & tasks)</option>
                    <option value="Admin">Admin (Full project management & invites)</option>
                  </select>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsInviteOpen(false)}
                    className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] font-bold"
                  >
                    Send Invitation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default TeamPage;
