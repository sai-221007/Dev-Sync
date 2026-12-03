import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Users,
  Zap,
  Shield,
  Layers,
  ArrowRight,
  GitBranch,
  CheckCircle2,
  Sparkles,
  Play,
  ShieldCheck,
  Cpu,
  Boxes,
} from 'lucide-react';
import DevSyncLogo from '../components/common/DevSyncLogo';
import DevSync3DBackground from '../components/hero/DevSync3DBackground';
import FloatingCollaborativeEditor from '../components/hero/FloatingCollaborativeEditor';
import AssetAttributionModal from '../components/hero/AssetAttributionModal';

export const LandingPage: React.FC = () => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isAttributionOpen, setIsAttributionOpen] = useState(false);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseOffset({ x, y });
  };

  const handleHeroMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <div className="min-h-screen bg-[#080D1B] text-[#F4F7FF] selection:bg-[#39D9FF]/30 selection:text-[#39D9FF] overflow-x-hidden relative">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#080D1B]/85 border-b border-white/10 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo with 3D Emblem */}
          <Link to="/home" className="flex items-center gap-3">
            <DevSyncLogo
              size="md"
              showText={true}
              showTagline={false}
              animated={true}
              use3D={true}
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-300">
            <a
              href="#hero-showcase"
              className="hover:text-[#39D9FF] transition-colors"
            >
              3D Workspace
            </a>
            <a href="#features" className="hover:text-[#39D9FF] transition-colors">
              Capabilities
            </a>
            <button
              onClick={() => setIsAttributionOpen(true)}
              className="hover:text-[#5BFFC8] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#5BFFC8]" />
              <span>3D Attribution &amp; Licenses</span>
            </button>
            <Link
              to="/dashboard"
              className="hover:text-[#39D9FF] transition-colors"
            >
              Dashboard
            </Link>
          </nav>

          {/* Nav CTAs: Register & Sign In */}
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] hover:from-[#39D9FF]/90 hover:to-[#5575FF]/90 text-[#080D1B] font-bold text-xs shadow-lg shadow-[#39D9FF]/20 transition-all transform hover:-translate-y-0.5"
            >
              Register &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* Production-Quality 3D Animated Hero Section */}
      <section
        id="hero-showcase"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative pt-10 pb-20 sm:pt-16 sm:pb-32 px-4 sm:px-8 max-w-7xl mx-auto min-h-[85vh] flex items-center"
      >
        {/* Genuine Three.js 3D WebGL Animated Hero Background Canvas */}
        <DevSync3DBackground className="opacity-95" intensity={1.1} />

        {/* Subtle Atmospheric Gradient Layers for Deep Navy & Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D1B]/90 via-[#080D1B]/50 to-transparent pointer-events-none -z-10" />
        <div className="absolute -top-32 left-1/4 w-[650px] h-[450px] bg-gradient-to-b from-[#39D9FF]/15 via-[#8B5CF6]/10 to-transparent blur-[130px] pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
          {/* Left Third / Column: Headline, Clear Description, and Uiverse-adapted CTAs */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            {/* Interactive Badge Pill */}
            <button
              onClick={() => setIsAttributionOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-[#39D9FF]/30 text-xs text-[#39D9FF] shadow-inner font-mono transition-colors cursor-pointer group"
            >
              <span className="w-2 h-2 rounded-full bg-[#5BFFC8] animate-ping" />
              <span>DevSync 3D WebGL Matrix</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 group-hover:text-white transition-colors">
                ThreeUI / CGTrader / Uiverse
              </span>
            </button>

            {/* Main Accessible Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading leading-[1.1]">
              Your Team. One Workspace.{' '}
              <span className="text-gradient-cyan block sm:inline">
                Infinite Possibilities.
              </span>
            </h1>

            {/* Clear, High-Contrast Subheadline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              High-frequency real-time collaborative code editor powered by
              deterministic CRDT synchronization, WebRTC mesh presence, and
              hardware-accelerated 3D developer workspaces.
            </p>

            {/* Uiverse-Inspired Glassmorphism Animated Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              {/* Primary Glowing Action Button */}
              <Link
                to="/register"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#39D9FF] via-[#5575FF] to-[#5BFFC8] text-[#080D1B] font-extrabold text-sm shadow-[0_0_25px_rgba(57,217,255,0.35)] hover:shadow-[0_0_35px_rgba(57,217,255,0.55)] transition-all transform hover:-translate-y-0.5 overflow-hidden"
              >
                {/* Micro shimmer sweep animation */}
                <span className="absolute inset-0 w-1/2 h-full bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />
                <span className="relative z-10">Register &amp; Start Building</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Secondary Frosted Glass Button */}
              <Link
                to="/workspace/proj-sync-core"
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#0D1527]/80 hover:bg-[#111A33] border border-white/15 text-white font-semibold text-sm backdrop-blur-md transition-all flex items-center justify-center gap-2 hover:border-[#39D9FF]/50 shadow-lg"
              >
                <Play className="w-4 h-4 text-[#39D9FF] fill-current" />
                <span>Launch Live Monaco Editor</span>
              </Link>
            </div>

            {/* Trust Statement & Metrics */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5BFFC8]" />
                <span>Sub-1ms CRDT Sync</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#39D9FF]" />
                <span>WebRTC DataMesh</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5575FF]" />
                <span>Hardware Accelerated 3D</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Collaborative Code Editor */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center pt-4 lg:pt-0">
            <FloatingCollaborativeEditor
              mouseOffset={mouseOffset}
              className="w-full max-w-2xl"
            />
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section
        id="features"
        className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-white/10"
      >
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#5BFFC8]">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mt-2">
            Engineered for Precision Velocity
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Every keystroke, sprint task, and code review thread stays tightly
            bound in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#0D1527]/70 border border-white/10 hover:border-[#39D9FF]/40 transition-all hover:-translate-y-1 glass-panel group">
            <div className="w-10 h-10 rounded-xl bg-[#39D9FF]/10 text-[#39D9FF] flex items-center justify-center mb-4 border border-[#39D9FF]/20 group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">
              Sub-Millisecond Synchronization
            </h3>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Conflict-free replicated data structures guarantee that concurrent
              edits from 60+ developers resolve deterministically.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1527]/70 border border-white/10 hover:border-[#5BFFC8]/40 transition-all hover:-translate-y-1 glass-panel group">
            <div className="w-10 h-10 rounded-xl bg-[#5BFFC8]/10 text-[#5BFFC8] flex items-center justify-center mb-4 border border-[#5BFFC8]/20 group-hover:scale-110 transition-transform">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">
              Monaco Powered Editor
            </h3>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Full VS Code engine compatibility with syntax parsing, bracket
              colorization, inline diffs, and sandboxed runtimes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1527]/70 border border-white/10 hover:border-[#5575FF]/40 transition-all hover:-translate-y-1 glass-panel group">
            <div className="w-10 h-10 rounded-xl bg-[#5575FF]/10 text-[#5575FF] flex items-center justify-center mb-4 border border-[#5575FF]/20 group-hover:scale-110 transition-transform">
              <GitBranch className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">
              Line-Level Code Reviews
            </h3>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Leave contextual remarks right on file lines. Approve, request
              changes, and resolve threads with integrated activity tracking.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1527]/70 border border-white/10 hover:border-[#39D9FF]/40 transition-all hover:-translate-y-1 glass-panel group">
            <div className="w-10 h-10 rounded-xl bg-[#39D9FF]/10 text-[#39D9FF] flex items-center justify-center mb-4 border border-[#39D9FF]/20 group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">
              Integrated Sprint Kanban
            </h3>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Track features across To Do, In Progress, In Review, and Done with
              priorities, deadlines, and direct code associations.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1527]/70 border border-white/10 hover:border-[#5BFFC8]/40 transition-all hover:-translate-y-1 glass-panel group">
            <div className="w-10 h-10 rounded-xl bg-[#5BFFC8]/10 text-[#5BFFC8] flex items-center justify-center mb-4 border border-[#5BFFC8]/20 group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">
              Live Presence &amp; Peer Audio
            </h3>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              See who is viewing which file, watch real-time typing cursors with
              zero visual lag, and coordinate instantly.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D1527]/70 border border-white/10 hover:border-[#5575FF]/40 transition-all hover:-translate-y-1 glass-panel group">
            <div className="w-10 h-10 rounded-xl bg-[#5575FF]/10 text-[#5575FF] flex items-center justify-center mb-4 border border-[#5575FF]/20 group-hover:scale-110 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-heading">
              Enterprise Mesh Security
            </h3>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              End-to-end encrypted SCTP channels over DTLS 1.3 with granular
              workspace role-based permissions and audit logs.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 sm:px-8 max-w-5xl mx-auto text-center relative">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-tr from-[#111A33] via-[#0D1527] to-[#111A33] border border-[#39D9FF]/40 shadow-2xl relative overflow-hidden glass-panel-elevated">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white">
              Ready to code at the speed of thought?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Step into the future of developer collaboration. Create your
              developer account now.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] font-extrabold text-sm shadow-xl shadow-[#39D9FF]/30 hover:scale-105 transition-all"
              >
                <span>Register Your Account</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition-all"
              >
                <span>Existing User Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-4 sm:px-8 bg-[#060A14] text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <DevSyncLogo size="sm" showText={true} use3D={true} />
            <span className="text-slate-600">|</span>
            <span>Code Together. Build Beyond.</span>
          </div>

          <div className="flex items-center gap-6 text-slate-400">
            <button
              onClick={() => setIsAttributionOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Attribution &amp; Licenses
            </button>
            <Link to="/register" className="hover:text-white transition-colors">
              Register
            </Link>
            <Link to="/login" className="hover:text-white transition-colors">
              Sign In
            </Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link
              to="/workspace/proj-sync-core"
              className="hover:text-white transition-colors"
            >
              Editor
            </Link>
          </div>

          <div>
            &copy; 2026 DevSync Collaborative Systems. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Asset Attribution & Reference Modal */}
      <AssetAttributionModal
        isOpen={isAttributionOpen}
        onClose={() => setIsAttributionOpen(false)}
      />
    </div>
  );
};

export default LandingPage;
