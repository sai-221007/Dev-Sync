import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  GitPullRequest,
  CheckCircle2,
  AlertTriangle,
  GitMerge,
  Clock,
  MessageSquare,
  FileCode,
  Plus,
  X,
  Check,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';
import { CodeReview } from '../types';

export const ReviewsPage: React.FC = () => {
  const {
    reviews,
    createReview,
    updateReviewStatus,
    activeProjectId,
    currentUser,
    comments,
    resolveComment,
  } = useDevSync();

  const [selectedReviewId, setSelectedReviewId] = useState<string>(reviews[0]?.id || '');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isNewReviewModalOpen, setIsNewReviewModalOpen] = useState(false);

  // New review form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [branch, setBranch] = useState('feat/distributed-crdt-v3');

  const selectedReview = reviews.find((r) => r.id === selectedReviewId) || reviews[0];

  const handleApprove = (id: string) => {
    updateReviewStatus(id, 'approved');
  };

  const handleRequestChanges = (id: string) => {
    updateReviewStatus(id, 'changes_requested');
  };

  const handleMerge = (id: string) => {
    updateReviewStatus(id, 'merged');
    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // Fallback
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    createReview({
      projectId: activeProjectId,
      title: title.trim(),
      description: description.trim() || 'Review of changes for DevSync mesh update.',
      branch,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      status: 'open',
      filesChanged: 2,
      additions: 94,
      deletions: 12,
      reviewers: [
        {
          name: 'Elena Rostova',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
          status: 'pending',
        },
      ],
    });

    setTitle('');
    setDescription('');
    setIsNewReviewModalOpen(false);
  };

  const filteredReviews = reviews.filter((r) => {
    if (filterStatus === 'all') return true;
    return r.status === filterStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Code Review & Pull Requests</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Audit diffs, discuss architectural decisions inline, and merge peer-reviewed feature branches.
          </p>
        </div>

        <button
          onClick={() => setIsNewReviewModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Review Request</span>
        </button>
      </div>

      {/* Main Review Layout: List on Left (4 cols), Diff on Right (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Review List */}
        <div className="lg:col-span-5 space-y-4">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#0D1527] rounded-xl border border-white/10 glass-panel">
            {['all', 'open', 'approved', 'merged'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  filterStatus === st
                    ? 'bg-[#39D9FF]/20 text-[#39D9FF]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                onClick={() => setSelectedReviewId(rev.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedReview?.id === rev.id
                    ? 'bg-[#111A33] border-[#39D9FF]/50 shadow-lg shadow-[#39D9FF]/10'
                    : 'bg-[#0D1527] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border ${
                      rev.status === 'approved'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : rev.status === 'merged'
                        ? 'bg-purple-500/10 text-purple-400 border-purple-500/30'
                        : rev.status === 'changes_requested'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                    }`}
                  >
                    {rev.status.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{rev.createdAt}</span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">
                  {rev.title}
                </h3>

                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={rev.authorAvatar}
                      alt={rev.authorName}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                    <span>{rev.authorName.split(' ')[0]}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">+{rev.additions}</span>
                    <span className="text-red-400">-{rev.deletions}</span>
                    <span>{rev.branch}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Selected Review Details & Visual Code Diff */}
        <div className="lg:col-span-7 space-y-4">
          {selectedReview ? (
            <div className="p-6 rounded-3xl bg-[#0D1527] border border-white/10 glass-panel-elevated space-y-6">
              {/* Review Header & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <GitPullRequest className="w-3.5 h-3.5 text-[#39D9FF]" />
                    <span>#{selectedReview.id}</span>
                    <span>•</span>
                    <span className="text-white">{selectedReview.branch}</span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-white font-heading">
                    {selectedReview.title}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedReview.description}</p>
                </div>

                {/* Review State Buttons */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {selectedReview.status !== 'merged' && (
                    <>
                      <button
                        onClick={() => handleApprove(selectedReview.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>

                      <button
                        onClick={() => handleRequestChanges(selectedReview.id)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Changes</span>
                      </button>

                      <button
                        onClick={() => handleMerge(selectedReview.id)}
                        className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#39D9FF]/20 hover:scale-105 transition-all"
                      >
                        <GitMerge className="w-3.5 h-3.5" />
                        <span>Merge Pull Request</span>
                      </button>
                    </>
                  )}

                  {selectedReview.status === 'merged' && (
                    <div className="px-3 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-semibold flex items-center gap-1.5">
                      <GitMerge className="w-3.5 h-3.5" />
                      <span>Merged into main</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Diff Viewer Representation */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-white">
                    <FileCode className="w-4 h-4 text-[#39D9FF]" />
                    <span>src/engine/syncManager.ts</span>
                  </div>
                  <div className="text-slate-400">
                    <span className="text-emerald-400 font-bold">+{selectedReview.additions}</span>{' '}
                    <span className="text-red-400 font-bold">-{selectedReview.deletions}</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#080D1B] border border-white/10 font-mono text-xs overflow-x-auto p-3 space-y-1">
                  <div className="text-slate-500">@@ -28,8 +28,14 @@ export class DevSyncManager {'{'}</div>
                  <div className="text-slate-400 pl-4">   private crdtTree: CRDTTree;</div>
                  <div className="text-red-400 bg-red-950/30 pl-4 py-0.5 border-l-2 border-red-500">
                    -  private lamportClock: number = 0;
                  </div>
                  <div className="text-emerald-300 bg-emerald-950/30 pl-4 py-0.5 border-l-2 border-emerald-500">
                    +  private vectorClock: Map&lt;string, number&gt; = new Map();
                  </div>
                  <div className="text-emerald-300 bg-emerald-950/30 pl-4 py-0.5 border-l-2 border-emerald-500">
                    +  private monotonicCounter: bigint = 0n;
                  </div>
                  <div className="text-slate-400 pl-4">   private peers: Map&lt;string, WebRTCPeer&gt; = new Map();</div>
                  <div className="text-slate-500">@@ -44,6 +50,11 @@ public applyLocalChange(op: Operation) {'{'}</div>
                  <div className="text-emerald-300 bg-emerald-950/30 pl-4 py-0.5 border-l-2 border-emerald-500">
                    +    // Monotonic Lamport clock vector expansion
                  </div>
                  <div className="text-emerald-300 bg-emerald-950/30 pl-4 py-0.5 border-l-2 border-emerald-500">
                    +    this.monotonicCounter++;
                  </div>
                  <div className="text-emerald-300 bg-emerald-950/30 pl-4 py-0.5 border-l-2 border-emerald-500">
                    +    op.timestamp = Number(this.monotonicCounter);
                  </div>
                  <div className="text-slate-400 pl-4">       this.crdtTree.apply(op);</div>
                </div>
              </div>

              {/* Inline Review Discussions */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <MessageSquare className="w-4 h-4 text-[#39D9FF]" />
                  <span>Inline Review Remarks ({comments.length})</span>
                </div>

                <div className="space-y-2">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <img
                            src={c.authorAvatar}
                            alt={c.authorName}
                            className="w-4 h-4 rounded-full object-cover"
                          />
                          <span className="font-semibold text-white">{c.authorName}</span>
                          <span className="text-[10px] font-mono text-[#39D9FF]">
                            {c.fileName} • Line {c.lineNumber}
                          </span>
                        </div>
                        <p className="text-slate-300">{c.content}</p>
                      </div>

                      <button
                        onClick={() => resolveComment(c.id)}
                        className={`text-[10px] px-2 py-1 rounded font-mono transition-colors shrink-0 ${
                          c.isResolved
                            ? 'bg-white/10 text-slate-400'
                            : 'bg-[#5BFFC8]/10 text-[#5BFFC8] border border-[#5BFFC8]/30'
                        }`}
                      >
                        {c.isResolved ? 'Resolved' : 'Mark Resolved'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-16 rounded-3xl bg-[#0D1527] border border-white/10 text-center text-slate-400 text-xs">
              Select a review on the left to view details and code diff.
            </div>
          )}
        </div>
      </div>

      {/* New Review Request Modal */}
      {isNewReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div
            className="w-full max-w-lg bg-[#0D1527] border border-[#39D9FF]/30 rounded-2xl shadow-2xl p-6 glass-panel-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <GitPullRequest className="w-4 h-4 text-[#39D9FF]" />
                <h3 className="font-heading font-bold text-white text-base">Open Code Review</h3>
              </div>
              <button
                onClick={() => setIsNewReviewModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Title & Scope <span className="text-[#39D9FF]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. feat(mesh): Add automatic TURN relay failover"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs placeholder-slate-500 focus:outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Explain the architectural changes and testing performed..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs placeholder-slate-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Feature Branch</label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none font-mono"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewReviewModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] font-bold"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default ReviewsPage;
