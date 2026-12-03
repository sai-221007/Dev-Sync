import React, { useState, useEffect } from 'react';
import {
  GitBranch,
  Wifi,
  Sparkles,
  MessageSquare,
  Mic,
  Volume2,
  CheckCircle2,
  CircleDot,
  FileCode,
  Terminal,
} from 'lucide-react';

interface FloatingCollaborativeEditorProps {
  className?: string;
  mouseOffset?: { x: number; y: number };
}

export const FloatingCollaborativeEditor: React.FC<
  FloatingCollaborativeEditorProps
> = ({ className = '', mouseOffset = { x: 0, y: 0 } }) => {
  const [activeTab, setActiveTab] = useState<'sync' | 'mesh' | 'crdt'>('sync');
  const [pulseCount, setPulseCount] = useState(0);

  // Subtle simulated typing / sync pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseCount((prev) => (prev + 1) % 100);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  // Parallax tilt calculation based on mouse coordinates
  const tiltX = (mouseOffset.y * -8).toFixed(2);
  const tiltY = (mouseOffset.x * 10).toFixed(2);

  return (
    <div
      className={`relative select-none transition-transform duration-300 ease-out ${className}`}
      style={{
        transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Background Volumetric Neon Glow Layer */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#39D9FF]/20 via-[#8B5CF6]/20 to-[#5BFFC8]/20 blur-xl opacity-75 -z-10 animate-pulse-subtle" />

      {/* Main Glassmorphism Window Container (Uiverse-inspired glass aesthetics) */}
      <div className="relative rounded-2xl bg-[#0B132B]/90 backdrop-blur-2xl border border-white/15 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_35px_-5px_rgba(57,217,255,0.15)] overflow-hidden">
        {/* Top Window Chrome / Titlebar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#080D1B]/95 border-b border-white/10">
          {/* macOS style control dots */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56]/90 border border-[#E0443E]/50 shadow-sm shadow-[#FF5F56]/40" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/90 border border-[#DEA123]/50 shadow-sm shadow-[#FFBD2E]/40" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F]/90 border border-[#1AAB29]/50 shadow-sm shadow-[#27C93F]/40" />

            <div className="hidden sm:flex items-center gap-1.5 ml-3 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
              <GitBranch className="w-3 h-3 text-[#39D9FF]" />
              <span>feature/crdt-v2</span>
            </div>
          </div>

          {/* Window Title & Active CRDT Session Info */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-[#5BFFC8] animate-ping" />
            <span className="text-[#F4F7FF] font-medium hidden sm:inline">
              DevSync Core Engine
            </span>
            <span className="text-slate-500 hidden sm:inline">•</span>
            <span className="text-[#39D9FF] text-[11px]">3 Peers Connected</span>
          </div>

          {/* Live Ping & Peer Voice Indicator */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#5BFFC8]/10 border border-[#5BFFC8]/30 text-[11px] font-mono text-[#5BFFC8]">
              <Wifi className="w-3 h-3" />
              <span>0.4ms</span>
            </div>
          </div>
        </div>

        {/* Tab Header Strip */}
        <div className="flex items-center justify-between px-2 pt-2 bg-[#090F21]/80 border-b border-white/5 text-xs font-mono">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('sync')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg transition-all border-t border-x ${
                activeTab === 'sync'
                  ? 'bg-[#0B132B] border-white/10 text-[#39D9FF] font-semibold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-3.5 h-3.5 text-[#39D9FF]" />
              <span>CRDTEngine.ts</span>
            </button>
            <button
              onClick={() => setActiveTab('mesh')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg transition-all border-t border-x ${
                activeTab === 'mesh'
                  ? 'bg-[#0B132B] border-white/10 text-[#5BFFC8] font-semibold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-[#5BFFC8]" />
              <span>WebRTCMesh.ts</span>
            </button>
            <button
              onClick={() => setActiveTab('crdt')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg transition-all border-t border-x ${
                activeTab === 'crdt'
                  ? 'bg-[#0B132B] border-white/10 text-[#8B5CF6] font-semibold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <CircleDot className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>Presence.ts</span>
            </button>
          </div>

          {/* Active Collaborator Avatars in Toolbar */}
          <div className="flex items-center -space-x-1.5 pb-1 px-2">
            <div
              className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#39D9FF] to-[#5575FF] border-2 border-[#0B132B] flex items-center justify-center text-[10px] font-bold text-[#080D1B] shadow-md"
              title="Alex (Staff Eng)"
            >
              AL
            </div>
            <div
              className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#5BFFC8] to-[#39D9FF] border-2 border-[#0B132B] flex items-center justify-center text-[10px] font-bold text-[#080D1B] shadow-md"
              title="Elena (CRDT Lead)"
            >
              EL
            </div>
            <div
              className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] border-2 border-[#0B132B] flex items-center justify-center text-[10px] font-bold text-white shadow-md"
              title="Marcus (Architect)"
            >
              MA
            </div>
          </div>
        </div>

        {/* Code Workspace with Real-Time Abstract Syntax Highlighting & Remote Cursors */}
        <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300 relative">
          {/* Subtle Ambient Code Glow Accent */}
          <div className="absolute top-1/4 right-8 w-40 h-40 bg-[#39D9FF]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Line 1: Imports */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              1
            </span>
            <span className="text-[#8B5CF6] font-semibold">import</span>
            <span className="text-slate-300 ml-1.5">
              &#123; CRDTEngine, WebRTCMesh &#125;
            </span>
            <span className="text-[#8B5CF6] font-semibold ml-1.5">from</span>
            <span className="text-[#5BFFC8] ml-1.5">'@devsync/mesh'</span>
            <span className="text-slate-400">;</span>
          </div>

          {/* Line 2: Empty */}
          <div className="flex items-center py-0.5 px-1">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              2
            </span>
          </div>

          {/* Line 3: Interface Definition */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              3
            </span>
            <span className="text-[#5575FF] font-semibold">interface</span>
            <span className="text-[#39D9FF] ml-1.5 font-semibold">SyncState</span>
            <span className="text-slate-300 ml-1.5">&#123;</span>
          </div>

          {/* Line 4: Interface prop with Elena's Presence Marker */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded relative">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              4
            </span>
            <span className="text-slate-400 pl-4">vectorClock:</span>
            <span className="text-[#39D9FF] ml-1.5">LamportClock</span>
            <span className="text-slate-400">;</span>

            {/* Elena's active remote cursor */}
            <div className="ml-2 inline-flex items-center gap-1">
              <span className="w-0.5 h-4 bg-[#5BFFC8] animate-pulse" />
              <span className="px-1.5 py-0.2 rounded bg-[#5BFFC8] text-[#080D1B] text-[9px] font-bold shadow-sm">
                Elena
              </span>
            </div>
          </div>

          {/* Line 5: Interface close */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              5
            </span>
            <span className="text-slate-300">&#125;</span>
          </div>

          {/* Line 6: Empty */}
          <div className="flex items-center py-0.5 px-1">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              6
            </span>
          </div>

          {/* Line 7: Function Export */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              7
            </span>
            <span className="text-[#8B5CF6] font-semibold">export const</span>
            <span className="text-[#5BFFC8] ml-1.5 font-semibold">
              broadcastDelta
            </span>
            <span className="text-slate-300 ml-1">=</span>
            <span className="text-[#8B5CF6] font-semibold ml-1.5">async</span>
            <span className="text-slate-300 ml-1">(peerId, update) =&gt; &#123;</span>
          </div>

          {/* Line 8: CRDT computation with Alex's live editing cursor */}
          <div className="flex items-center bg-[#39D9FF]/[0.08] border-l-2 border-[#39D9FF] py-0.5 px-1 rounded-r relative">
            <span className="w-7 text-right pr-3 text-[#39D9FF] select-none text-[11px] font-bold">
              8
            </span>
            <span className="text-[#5575FF] font-semibold pl-4">const</span>
            <span className="text-slate-200 ml-1.5">delta</span>
            <span className="text-slate-300 ml-1.5">=</span>
            <span className="text-[#39D9FF] ml-1.5 font-semibold">
              CRDTEngine
            </span>
            <span className="text-slate-400">.</span>
            <span className="text-[#5BFFC8]">mergeConflictFree</span>
            <span className="text-slate-300">(update)</span>
            <span className="text-slate-400">;</span>

            {/* Alex's live remote cursor */}
            <div className="ml-1 inline-flex items-center gap-1">
              <span className="w-0.5 h-4 bg-[#39D9FF] animate-pulse" />
              <span className="px-1.5 py-0.2 rounded bg-[#39D9FF] text-[#080D1B] text-[9px] font-bold shadow-md shadow-[#39D9FF]/40">
                Alex (Typing...)
              </span>
            </div>
          </div>

          {/* Line 9: WebRTC send */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              9
            </span>
            <span className="text-[#8B5CF6] font-semibold pl-4">await</span>
            <span className="text-slate-200 ml-1.5">WebRTCMesh</span>
            <span className="text-slate-400">.</span>
            <span className="text-[#5BFFC8]">transmit</span>
            <span className="text-slate-300">(peerId, delta)</span>
            <span className="text-slate-400">;</span>
          </div>

          {/* Line 10: Empty */}
          <div className="flex items-center py-0.5 px-1">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              10
            </span>
          </div>

          {/* Line 11: Return acknowledgement with Marcus's cursor */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded relative">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              11
            </span>
            <span className="text-[#8B5CF6] font-semibold pl-4">return</span>
            <span className="text-[#5BFFC8] ml-1.5">&#123;</span>
            <span className="text-slate-300 ml-1">synced:</span>
            <span className="text-[#5575FF] ml-1 font-semibold">true</span>
            <span className="text-slate-300 ml-1">, rtt:</span>
            <span className="text-[#FFB800] ml-1">'0.4ms'</span>
            <span className="text-[#5BFFC8] ml-1">&#125;</span>
            <span className="text-slate-400">;</span>

            {/* Marcus presence */}
            <div className="ml-2 inline-flex items-center gap-1">
              <span className="w-0.5 h-4 bg-[#8B5CF6] animate-pulse" />
              <span className="px-1.5 py-0.2 rounded bg-[#8B5CF6] text-white text-[9px] font-bold shadow-sm">
                Marcus
              </span>
            </div>
          </div>

          {/* Line 12: Function closing bracket */}
          <div className="flex items-center hover:bg-white/[0.02] py-0.5 px-1 rounded">
            <span className="w-7 text-right pr-3 text-slate-600 select-none text-[11px]">
              12
            </span>
            <span className="text-slate-300">&#125;;</span>
          </div>
        </div>

        {/* Floating Contextual Inline Review / Chat Indicator (Connecting to Line 8) */}
        <div className="absolute top-[48%] -right-2 sm:-right-4 transform translate-y-[-50%] z-20 max-w-[270px] sm:max-w-[300px]">
          <div className="glass-panel-elevated p-3 rounded-xl border border-[#5BFFC8]/40 shadow-2xl bg-[#0D1838]/95 backdrop-blur-xl animate-float">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#5BFFC8] animate-ping" />
                <span className="text-[11px] font-bold text-white">
                  Elena (CRDT Lead)
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#5BFFC8]">Just now</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              "Vector clocks verified: zero conflict across all 60 active nodes.
              Latency is sub-1ms! ⚡"
            </p>
            <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
              <span className="text-[#39D9FF] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-[#5BFFC8]" />
                Approved &amp; Synced
              </span>
              <span className="font-mono">Thread #42</span>
            </div>
          </div>
        </div>

        {/* Floating Audio Mesh Indicator (Bottom-left of window) */}
        <div className="absolute -bottom-3 left-4 sm:left-6 z-20">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#080D1B]/90 backdrop-blur-md border border-[#39D9FF]/40 text-xs font-mono text-white shadow-xl">
            <Mic className="w-3.5 h-3.5 text-[#39D9FF] animate-pulse" />
            <span className="text-slate-300 text-[11px]">Spatial Audio:</span>
            <span className="text-[#5BFFC8] font-bold text-[11px]">
              3 Peers Active
            </span>
          </div>
        </div>

        {/* Window Bottom Status Bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#080D1B] border-t border-white/10 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[#5BFFC8]">
              <Sparkles className="w-3 h-3" />
              <span>CRDT State: Consistent</span>
            </span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="hidden sm:inline">Ln 8, Col 24</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#39D9FF]">TypeScript 5.8</span>
            <span className="text-slate-600">|</span>
            <span>UTF-8</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCollaborativeEditor;
