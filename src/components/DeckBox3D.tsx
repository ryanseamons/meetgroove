import { useState } from 'react';
import { motion } from 'framer-motion';
import { GrooveMark, TopoOverlay } from './Brand';

/**
 * Interactive 3D recreation of the original matte navy Career Cards box
 * ("Your journey. Now with clarity." — Career Cards by Groove).
 */
export function DeckBox3D({
  onOpen,
  opening = false,
}: {
  onOpen: () => void;
  opening?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f08d27] rounded-3xl"
      aria-label="Open the Career Cards box to begin"
      whileTap={{ scale: 0.98 }}
    >
      {/* Ambient glow beneath box */}
      <div className="absolute -inset-6 rounded-full bg-[#f08d27]/12 blur-3xl opacity-60 group-hover:opacity-95 transition-opacity duration-500 pointer-events-none" />

      {/* Peeking cards sliding out slightly on hover or open */}
      <motion.div
        animate={{
          y: opening ? -44 : hovered ? -14 : 0,
          rotate: opening ? -6 : hovered ? -2.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="absolute inset-x-4 top-2 h-16 rounded-t-xl paper-texture border border-[#D8833B]/60 shadow-lg pointer-events-none flex items-start justify-center pt-2"
      >
        <span className="font-[var(--font-display)] text-xs font-bold text-[#D8833B] tracking-tight">
          Integrity · Purpose · Autonomy
        </span>
      </motion.div>

      {/* Main matte navy box */}
      <motion.div
        animate={{
          y: opening ? 12 : hovered ? -4 : 0,
          rotateX: hovered ? 5 : 0,
          rotateY: hovered ? -5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="relative w-[270px] sm:w-[320px] h-[340px] sm:h-[390px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#1d3954] via-[#152d44] to-[#0d2033] border border-white/15 shadow-[0_32px_70px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.16)] flex flex-col items-center justify-between p-8 text-center"
      >
        <TopoOverlay stroke="rgba(160, 204, 240, 0.14)" seed={2} />

        {/* Subtle matte edge thickness highlight */}
        <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/35 to-transparent pointer-events-none" />

        {/* Top Groove Mark */}
        <div className="relative z-10 mt-3 flex flex-col items-center gap-2">
          <GrooveMark className="w-10 h-10" color="#f08d27" />
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/55">
            50 Cards · 5 Categories
          </span>
        </div>

        {/* Center Box Headline (verbatim from original physical box!) */}
        <div className="relative z-10 my-auto px-2">
          <p className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white leading-snug">
            Your journey.
            <br />
            Now with clarity.
          </p>
        </div>

        {/* Bottom Spine Label + Click Cue */}
        <div className="relative z-10 flex flex-col items-center gap-2.5 w-full">
          <div className="h-px w-16 bg-white/15" />
          <p className="text-xs font-medium tracking-wide text-white/75">
            Career Cards <span className="text-[#f08d27]">by Groove</span>
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f08d27] px-4 py-1.5 text-xs font-semibold text-[#081b2e] shadow-md group-hover:bg-[#ff9f3c] transition-colors">
            Open the deck
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
}
