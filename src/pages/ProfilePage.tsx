import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  User,
  Award,
  Zap,
  Flame,
  MapPin,
  Calendar,
  Code2,
  CheckCircle2,
  Sparkles,
  Edit3,
  X
} from 'lucide-react';
import { useDevSync } from '../context/DevSyncContext';

export const ProfilePage: React.FC = () => {
  const { currentUser, updateUser, achievements } = useDevSync();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [title, setTitle] = useState(currentUser.title);
  const [bio, setBio] = useState(currentUser.bio);
  const [location, setLocation] = useState(currentUser.location);
  const [skillInput, setSkillInput] = useState(currentUser.skills.join(', '));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name,
      title,
      bio,
      location,
      skills: skillInput.split(',').map((s) => s.trim()).filter(Boolean),
    });
    setIsEditing(false);
  };

  const triggerBadgeCelebration = (badgeTitle: string) => {
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {
      // Fallback
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-fadeIn">
      {/* Profile Header Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#111A33] via-[#0D1527] to-[#111A33] border border-white/10 shadow-2xl glass-panel-elevated relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-24 h-24 rounded-3xl object-cover ring-2 ring-[#39D9FF] shadow-2xl shadow-[#39D9FF]/20"
              />
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#5BFFC8] ring-2 ring-[#080D1B]" />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-bold font-heading text-white">{currentUser.name}</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#39D9FF]/20 text-[#39D9FF] border border-[#39D9FF]/30">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">{currentUser.title}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 font-mono pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#39D9FF]" />
                  {currentUser.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#5575FF]" />
                  Member since {currentUser.joinedAt}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="self-center sm:self-start px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#39D9FF]" />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Bio */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">{currentUser.bio}</p>
        </div>

        {/* Skills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {currentUser.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-xl text-xs font-mono bg-black/40 border border-[#39D9FF]/30 text-[#39D9FF] font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Developer Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Coding Streak</span>
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-1">{currentUser.streak} Days</div>
          <div className="text-[10px] text-amber-400 font-mono mt-0.5">Continuous sync activity</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Code2 className="w-4 h-4 text-[#39D9FF]" />
            <span>Total Sync Edits</span>
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-1">1,420+</div>
          <div className="text-[10px] text-[#39D9FF] font-mono mt-0.5">CRDT operations merged</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Award className="w-4 h-4 text-[#5BFFC8]" />
            <span>Achievements</span>
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-1">{achievements.length} Unlocked</div>
          <div className="text-[10px] text-[#5BFFC8] font-mono mt-0.5">1 Legendary rank</div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0D1527] border border-white/10 glass-panel">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>Pair Reviews</span>
          </div>
          <div className="text-2xl font-bold font-heading text-white mt-1">38 Merged</div>
          <div className="text-[10px] text-purple-400 font-mono mt-0.5">100% review turnaround</div>
        </div>
      </div>

      {/* Holographic Dimensional Achievements */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold font-heading text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-[#39D9FF]" />
            <span>Holographic Engineering Badges</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Collect milestone badges by collaborating, reviewing pull requests, and maintaining high sync uptime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              onClick={() => triggerBadgeCelebration(ach.title)}
              className="p-6 rounded-3xl bg-gradient-to-b from-[#111A33] to-[#0D1527] border border-white/10 hover:border-[#39D9FF]/50 transition-all hover:-translate-y-1.5 shadow-xl glass-panel group cursor-pointer text-center relative overflow-hidden"
            >
              {/* Badge Icon Squircle */}
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-[#39D9FF]/20 to-[#5575FF]/20 border border-[#39D9FF]/40 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform">
                {ach.icon}
              </div>

              <div className="mt-4">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                    ach.rarity === 'Legendary'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : ach.rarity === 'Epic'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  }`}
                >
                  {ach.rarity}
                </span>

                <h3 className="text-sm font-bold text-white font-heading mt-2 group-hover:text-[#39D9FF] transition-colors">
                  {ach.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ach.description}</p>
                <div className="text-[10px] font-mono text-slate-500 mt-3">{ach.unlockedAt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div
            className="w-full max-w-lg bg-[#0D1527] border border-[#39D9FF]/30 rounded-2xl shadow-2xl p-6 glass-panel-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-heading font-bold text-white text-base">Edit Developer Profile</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Display Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Technical Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Bio</label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-white text-xs focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#39D9FF] to-[#5575FF] text-[#080D1B] font-bold"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default ProfilePage;
