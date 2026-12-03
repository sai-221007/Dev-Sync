import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  Mail,
  User as UserIcon,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Zap,
  Code2,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowLeft
} from 'lucide-react';
import DevSyncLogo from '../components/common/DevSyncLogo';
import { useDevSync } from '../context/DevSyncContext';

interface AuthPageProps {
  initialMode?: 'register' | 'login';
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'register' }) => {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Full-Stack Architect');
  const [selectedAvatar, setSelectedAvatar] = useState(
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  );
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const { updateUser } = useDevSync();
  const navigate = useNavigate();

  const avatarOptions = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (isRegister) {
      if (!name.trim()) {
        setErrorMsg('Please enter your full name');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setErrorMsg('Please enter a valid developer email');
        return;
      }
      if (password.length < 6) {
        setErrorMsg('Password should be at least 6 characters');
        return;
      }

      setLoading(true);
      setTimeout(() => {
        updateUser({
          name: name.trim(),
          email: email.trim(),
          title: role,
          avatar: selectedAvatar,
          status: 'online',
        });
        setLoading(false);
        setSuccessMsg('Account registered successfully! Launching DevSync Workspace...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 800);
      }, 500);
    } else {
      // Login
      if (!email.trim()) {
        setErrorMsg('Please enter your email');
        return;
      }
      setLoading(true);
      setTimeout(() => {
        updateUser({
          email: email.trim(),
          status: 'online',
        });
        setLoading(false);
        navigate('/dashboard');
      }, 400);
    }
  };

  const handleQuickDemo = (demoName: string, demoEmail: string, demoAvatar: string, demoTitle: string) => {
    updateUser({
      name: demoName,
      email: demoEmail,
      avatar: demoAvatar,
      title: demoTitle,
      status: 'online',
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#080D1B] text-[#F4F7FF] flex items-center justify-center p-4 relative overflow-hidden selection:bg-[#39D9FF]/30 selection:text-[#39D9FF]">
      {/* ThreeUI / CGTrader 3D Geometric Atmospheric Background */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-30 scale-105 pointer-events-none transition-all duration-1000"
        style={{ backgroundImage: `url('/assets/threeui_3d_bg.jpg')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#080D1B]/80 via-[#080D1B]/85 to-[#080D1B] pointer-events-none" />
      <div className="fixed inset-0 bg-grid-pattern opacity-25 pointer-events-none" />


      {/* Radial Glows */}
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#39D9FF]/15 blur-[140px] pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#5575FF]/15 blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-xl space-y-6 my-8">
        {/* Top Header with 3D Logo */}
        <div className="text-center space-y-2">
          <div className="inline-block transform hover:scale-105 transition-transform duration-300">
            <DevSyncLogo size="lg" showText={true} showTagline={true} animated={true} use3D={true} />
          </div>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            {isRegister
              ? 'Join the high-speed collaborative coding mesh'
              : 'Sign in to resume your active developer session'}
          </p>
        </div>

        {/* Auth Glassmorphism Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1527]/85 border border-[#39D9FF]/30 shadow-2xl glass-panel-elevated space-y-6 backdrop-blur-xl">
          {/* Mode Switcher Tabs: Register vs Sign In */}
          <div className="flex items-center p-1 bg-black/40 rounded-2xl border border-white/10">
            <button
              type="button"
              onClick={() => {
                setIsRegister(true);
                setErrorMsg('');
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                isRegister
                  ? 'bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] shadow-md shadow-[#39D9FF]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Account (Register)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsRegister(false);
                setErrorMsg('');
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                !isRegister
                  ? 'bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] shadow-md shadow-[#39D9FF]/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          </div>

          {/* Quick 1-Click Demo Logins */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#111A33] to-[#080D1B] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white flex items-center gap-1.5 font-heading">
                <Zap className="w-3.5 h-3.5 text-[#5BFFC8]" />
                Instant 1-Click Demo Profiles
              </span>
              <span className="text-[10px] font-mono text-[#39D9FF]">No Password Needed</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  handleQuickDemo(
                    'Alex Vance (Architect)',
                    'alex.vance@devsync.io',
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                    'Principal Systems Architect'
                  )
                }
                className="p-2.5 rounded-xl bg-white/5 hover:bg-[#39D9FF]/20 border border-white/10 text-left text-slate-300 hover:text-white transition-all group"
              >
                <div className="font-semibold text-[11px] truncate text-[#39D9FF] group-hover:translate-x-0.5 transition-transform">
                  Alex Vance &rarr;
                </div>
                <div className="text-[9px] text-slate-400 truncate">Lead Architect • Online</div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleQuickDemo(
                    'Elena Rostova',
                    'elena.r@devsync.io',
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
                    'Staff Systems Engineer'
                  )
                }
                className="p-2.5 rounded-xl bg-white/5 hover:bg-[#5BFFC8]/20 border border-white/10 text-left text-slate-300 hover:text-white transition-all group"
              >
                <div className="font-semibold text-[11px] truncate text-[#5BFFC8] group-hover:translate-x-0.5 transition-transform">
                  Elena Rostova &rarr;
                </div>
                <div className="text-[9px] text-slate-400 truncate">Staff Systems • CRDT Core</div>
              </button>
            </div>
          </div>

          {/* Feedback Alerts */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {isRegister && (
              <>
                {/* Full Name */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Full Name <span className="text-[#39D9FF]">*</span>
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl glass-input text-white focus:outline-none"
                      placeholder="e.g. Satoshi Nakamoto"
                    />
                  </div>
                </div>

                {/* Primary Role / Track */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Engineering Discipline</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl glass-input text-white focus:outline-none"
                  >
                    <option value="Full-Stack Architect">Full-Stack Architect</option>
                    <option value="Distributed Systems Lead">Distributed Systems Lead</option>
                    <option value="Frontend & 3D UI Designer">Frontend & 3D UI Designer</option>
                    <option value="Rust / WASM Engineer">Rust / WASM Engineer</option>
                    <option value="AI / ML Core Developer">AI / ML Core Developer</option>
                  </select>
                </div>

                {/* Avatar Picker */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1.5">Choose Developer Avatar</label>
                  <div className="flex items-center gap-3">
                    {avatarOptions.map((av, idx) => (
                      <img
                        key={idx}
                        src={av}
                        alt="Avatar Option"
                        onClick={() => setSelectedAvatar(av)}
                        className={`w-10 h-10 rounded-full object-cover cursor-pointer transition-all ${
                          selectedAvatar === av
                            ? 'ring-2 ring-[#39D9FF] scale-110 shadow-lg shadow-[#39D9FF]/40'
                            : 'opacity-60 hover:opacity-100 hover:scale-105'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Developer Email <span className="text-[#39D9FF]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl glass-input text-white focus:outline-none"
                  placeholder="engineer@devsync.io"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Password <span className="text-[#39D9FF]">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl glass-input text-white focus:outline-none font-mono"
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#39D9FF] via-[#5575FF] to-[#5BFFC8] text-[#080D1B] font-extrabold text-xs shadow-lg shadow-[#39D9FF]/25 hover:shadow-[#39D9FF]/40 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
            >
              <span>
                {loading
                  ? 'Connecting to Mesh...'
                  : isRegister
                  ? 'Complete Registration & Launch Workspace'
                  : 'Sign In to Workspace'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Bottom Navigation: Explore Home / Landing page */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <Link
              to="/home"
              className="flex items-center gap-1.5 text-[#39D9FF] hover:text-[#5BFFC8] transition-colors font-medium"
            >
              <span>Explore Home & 3D Showcase</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <span className="text-[11px] font-mono text-slate-500">
              DevSync v2.4 • Client Demo Mode
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AuthPage;
