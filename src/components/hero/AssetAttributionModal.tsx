import React from 'react';
import { X, ExternalLink, ShieldCheck, Box, Palette, Code2 } from 'lucide-react';

interface AssetAttributionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AssetAttributionModal: React.FC<AssetAttributionModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#0B132B] border border-[#39D9FF]/30 p-6 sm:p-8 shadow-2xl glass-panel-elevated">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#39D9FF]/10 text-[#39D9FF] flex items-center justify-center border border-[#39D9FF]/20">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-heading">
                3D Asset Attribution &amp; Design Licenses
              </h3>
              <p className="text-xs text-slate-400">
                Procedural architecture &amp; reference inspirations for DevSync
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close attribution modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Attribution Cards */}
        <div className="space-y-4 py-5 text-xs text-slate-300">
          {/* ThreeUI Reference */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#39D9FF]/10 text-[#39D9FF] flex items-center justify-center shrink-0 mt-0.5">
                <Box className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">
                  ThreeUI (https://threeui.com/)
                </h4>
                <p className="text-slate-400 mt-0.5 leading-relaxed">
                  Referenced for procedural WebGL particle matrix architecture,
                  real-time orbital torus gimballs, pointer parallax dampening,
                  and additive blending shaders.
                </p>
                <span className="inline-block mt-1 text-[10px] font-mono text-[#5BFFC8]">
                  Procedurally synthesized in Three.js • MIT Compliant
                </span>
              </div>
            </div>
          </div>

          {/* CGTrader Reference */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/10 text-[#8B5CF6] flex items-center justify-center shrink-0 mt-0.5">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">
                  CGTrader (https://www.cgtrader.com/)
                </h4>
                <p className="text-slate-400 mt-0.5 leading-relaxed">
                  Design cues adapted from sci-fi holographic developer monitors,
                  polyhedral mesh vertices, and floating crystalline props.
                  Implemented strictly using procedural Three.js primitives to
                  avoid external asset dependency &amp; copyright encumbrance.
                </p>
                <span className="inline-block mt-1 text-[10px] font-mono text-[#8B5CF6]">
                  Procedural Geometry • Zero Proprietary Meshes Injected
                </span>
              </div>
            </div>
          </div>

          {/* Uiverse Reference */}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#5BFFC8]/10 text-[#5BFFC8] flex items-center justify-center shrink-0 mt-0.5">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">
                  Uiverse (https://uiverse.io/)
                </h4>
                <p className="text-slate-400 mt-0.5 leading-relaxed">
                  Inspired the glassmorphism backdrop-blur UI card layout,
                  multi-tone neon borders, interactive micro-hover effects, and
                  luminous call-to-action buttons.
                </p>
                <span className="inline-block mt-1 text-[10px] font-mono text-[#39D9FF]">
                  Open Community CSS Specifications • Tailwind Native
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400">
            DevSync Engineering • Production 3D Engine
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#39D9FF]/20 hover:bg-[#39D9FF]/30 text-[#39D9FF] font-semibold text-xs border border-[#39D9FF]/40 transition-colors"
          >
            Acknowledge &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetAttributionModal;
