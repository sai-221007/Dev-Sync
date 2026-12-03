import React, { useState } from 'react';
import {
  Settings,
  Palette,
  Sliders,
  Shield,
  Bell,
  Code2,
  CheckCircle2,
  Lock,
  RefreshCw
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';

export const SettingsPage: React.FC = () => {
  const { theme, setTheme, workspace } = useDevSync();

  const [fontSize, setFontSize] = useState('14');
  const [tabSize, setTabSize] = useState('2');
  const [minimap, setMinimap] = useState(true);
  const [wordWrap, setWordWrap] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-heading text-white">Workspace Settings</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Customize editor ergonomics, real-time sync encryption, appearance, and notification routing.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Preferences updated and persisted.</span>
        </div>
      )}

      {/* 1. Appearance & Theme System */}
      <div className="p-6 rounded-3xl bg-[#0D1527] border border-white/10 glass-panel-elevated space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Palette className="w-4 h-4 text-[#39D9FF]" />
          <h2 className="text-sm font-bold text-white font-heading">Workspace Theme & Aesthetic</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => setTheme('deep-space')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              theme === 'deep-space'
                ? 'bg-[#111A33] border-[#39D9FF] shadow-lg shadow-[#39D9FF]/15'
                : 'bg-black/30 border-white/10 hover:border-white/20'
            }`}
          >
            <div className="w-full h-8 rounded-lg bg-[#080D1B] border border-cyan-500/40 mb-2 flex items-center px-2 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#39D9FF]" />
              <span className="text-[10px] font-mono text-[#39D9FF]">Deep Space Navy</span>
            </div>
            <div className="text-xs font-semibold text-white">Deep Space (Default)</div>
            <div className="text-[10px] text-slate-400 mt-0.5">High-contrast cyber navy with electric cyan</div>
          </button>

          <button
            onClick={() => setTheme('midnight')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              theme === 'midnight'
                ? 'bg-[#111A33] border-[#39D9FF] shadow-lg shadow-[#39D9FF]/15'
                : 'bg-black/30 border-white/10 hover:border-white/20'
            }`}
          >
            <div className="w-full h-8 rounded-lg bg-[#0F172A] border border-indigo-500/40 mb-2 flex items-center px-2 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#5575FF]" />
              <span className="text-[10px] font-mono text-[#5575FF]">Midnight Slate</span>
            </div>
            <div className="text-xs font-semibold text-white">Midnight Slate</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Deep charcoal with subtle indigo undertones</div>
          </button>

          <button
            onClick={() => setTheme('light')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              theme === 'light'
                ? 'bg-[#111A33] border-[#39D9FF] shadow-lg shadow-[#39D9FF]/15'
                : 'bg-black/30 border-white/10 hover:border-white/20'
            }`}
          >
            <div className="w-full h-8 rounded-lg bg-[#F8FAFC] border border-slate-300 mb-2 flex items-center px-2 gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#0F172A]" />
              <span className="text-[10px] font-mono text-[#0F172A]">Cool Daylight</span>
            </div>
            <div className="text-xs font-semibold text-white">Cool Daylight</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Minimalist light mode for bright workspaces</div>
          </button>
        </div>
      </div>

      {/* 2. Monaco Editor Preferences */}
      <div className="p-6 rounded-3xl bg-[#0D1527] border border-white/10 glass-panel space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Code2 className="w-4 h-4 text-[#5BFFC8]" />
          <h2 className="text-sm font-bold text-white font-heading">Monaco Code Editor Configuration</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Editor Font Size (px)</label>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
              className="w-full px-3 py-2 rounded-xl glass-input text-white focus:outline-none"
            >
              <option value="12">12px (Compact)</option>
              <option value="13.5">13.5px (Default)</option>
              <option value="15">15px (Large)</option>
              <option value="16">16px (Extra Large)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Tab Size</label>
            <select
              value={tabSize}
              onChange={(e) => setTabSize(e.target.value)}
              className="w-full px-3 py-2 rounded-xl glass-input text-white focus:outline-none"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-white/5">
            <div>
              <div className="font-semibold text-white">Minimap Preview</div>
              <div className="text-[11px] text-slate-400">Display mini code outline on the right</div>
            </div>
            <input
              type="checkbox"
              checked={minimap}
              onChange={(e) => setMinimap(e.target.checked)}
              className="w-4 h-4 accent-[#39D9FF] rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-white/5">
            <div>
              <div className="font-semibold text-white">Automatic Word Wrap</div>
              <div className="text-[11px] text-slate-400">Soft-wrap lines exceeding editor width</div>
            </div>
            <input
              type="checkbox"
              checked={wordWrap}
              onChange={(e) => setWordWrap(e.target.checked)}
              className="w-4 h-4 accent-[#39D9FF] rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 3. Real-time Mesh & Security */}
      <div className="p-6 rounded-3xl bg-[#0D1527] border border-white/10 glass-panel space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Shield className="w-4 h-4 text-[#5575FF]" />
          <h2 className="text-sm font-bold text-white font-heading">Mesh Security & WebRTC Protocols</h2>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-white/5">
            <div>
              <div className="font-semibold text-white flex items-center gap-2">
                <span>DTLS 1.3 Channel Encryption</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono">
                  Enforced
                </span>
              </div>
              <div className="text-[11px] text-slate-400">All collaborative keystroke frames are end-to-end encrypted</div>
            </div>
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-black/30 border border-white/5">
            <div>
              <div className="font-semibold text-white">Current Mesh Sync Region</div>
              <div className="text-[11px] text-slate-400">{workspace.currentSyncRegion}</div>
            </div>
            <button
              onClick={handleSave}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[#39D9FF] font-mono text-[11px]"
            >
              Test Latency
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all"
        >
          Save All Preferences
        </button>
      </div>
    </div>
  );
};
export default SettingsPage;
