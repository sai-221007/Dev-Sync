import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Activity,
  Zap,
  Clock,
  Users,
  CheckCircle2,
  GitCommit,
  Cpu
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';

export const AnalyticsPage: React.FC = () => {
  const { workspace, peerCount, syncLatency, tasks, projects } = useDevSync();

  const commitData = [
    { day: 'Mon', count: 18, height: '55%' },
    { day: 'Tue', count: 24, height: '75%' },
    { day: 'Wed', count: 32, height: '95%' },
    { day: 'Thu', count: 28, height: '85%' },
    { day: 'Fri', count: 30, height: '90%' },
    { day: 'Sat', count: 12, height: '35%' },
    { day: 'Sun', count: 8, height: '25%' },
  ];

  const languageStats = [
    { name: 'TypeScript', percent: 48, color: '#39D9FF' },
    { name: 'Rust', percent: 24, color: '#DEA584' },
    { name: 'Python', percent: 18, color: '#5BFFC8' },
    { name: 'React UI', percent: 10, color: '#5575FF' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Workspace Analytics</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Real-time engineering metrics, deterministic sync throughput, and team sprint velocity.
        </p>
      </div>

      {/* Top 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>Mesh Peer Latency</span>
            <Zap className="w-4 h-4 text-[#5BFFC8]" />
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-2">{syncLatency}ms</div>
          <div className="text-[11px] text-[#5BFFC8] font-mono mt-1">Sub-millisecond WebRTC</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>Sprint Completion</span>
            <TrendingUp className="w-4 h-4 text-[#39D9FF]" />
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-2">88.4%</div>
          <div className="text-[11px] text-[#39D9FF] font-mono mt-1">+12% vs last cycle</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>Active CRDT Nodes</span>
            <Users className="w-4 h-4 text-[#5575FF]" />
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-2">{peerCount + 1} Nodes</div>
          <div className="text-[11px] text-slate-400 font-mono mt-1">0 conflict rate</div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
            <span>Weekly Commits</span>
            <GitCommit className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-2">152 Pushes</div>
          <div className="text-[11px] text-purple-400 font-mono mt-1">Across 4 repositories</div>
        </div>
      </div>

      {/* Main Charts: Commit Activity & Language Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Activity Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-[#0D1527] border border-white/10 glass-panel-elevated space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white font-heading">Weekly Collaborative Sync Cadence</h3>
              <p className="text-xs text-slate-400">Total document operations & peer broadcasts per day</p>
            </div>
            <span className="text-xs font-mono text-[#39D9FF] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
              Last 7 Days
            </span>
          </div>

          {/* SVG Bar Chart Visualization */}
          <div className="h-60 flex items-end justify-between gap-2 sm:gap-4 pt-8 pb-2 px-2">
            {commitData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-mono text-slate-400 group-hover:text-[#39D9FF] transition-colors">
                  {d.count}
                </span>
                <div className="w-full bg-white/5 rounded-t-lg h-44 flex items-end p-1">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-[#5575FF] to-[#39D9FF] group-hover:from-[#39D9FF] group-hover:to-[#5BFFC8] transition-all duration-300"
                    style={{ height: d.height }}
                  />
                </div>
                <span className="text-xs font-mono text-slate-400 font-semibold">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Language Breakdown */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-[#0D1527] border border-white/10 glass-panel space-y-6">
          <div>
            <h3 className="text-base font-bold text-white font-heading">Language Breakdown</h3>
            <p className="text-xs text-slate-400">Code volume distribution in active workspace</p>
          </div>

          <div className="space-y-4">
            {languageStats.map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <span className="text-slate-400">{item.percent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-black/30 border border-white/5 text-xs text-slate-300 space-y-1 font-mono">
            <div className="text-[10px] uppercase text-slate-500">AST Index Health</div>
            <div className="text-white font-bold">14,280 Nodes Indexed</div>
            <div className="text-[#5BFFC8] text-[11px]">Instant omni-file symbols active</div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AnalyticsPage;
