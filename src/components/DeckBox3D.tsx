import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GrooveMark, TopoOverlay } from './Brand';

/**
 * Interactive 3D matte-navy Career Cards box lit in soft natural window light.
 */
export function DeckBox3D({
  onOpen,
  opening = false,
}: {
  onOpen: () => void;
  opening?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F08D27] rounded-3xl"
      aria-label="Open the Career Cards box to begin"
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
    >
      {/* Grounded directional tabletop contact shadow (lit softly from top-left) */}
      <div
        className="absolute -bottom-5 left-5 right-0 h-12 rounded-full bg-[#020810]/70 blur-xl transition-opacity duration-300 pointer-events-none"
        aria-hidden="true"
      />

      {/* Peeking warm cream cardstock sliding out gently on hover or open */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { y: 0, rotate: 0 }
            : {
                y: opening ? -42 : hovered ? -13 : 0,
                rotate: opening ? -5 : hovered ? -2 : 0,
              }
        }
        transition={{ type: 'spring', stiffness: 250, damping: 23 }}
        className="absolute inset-x-4 top-2 h-16 rounded-t-xl paper-texture cardstock-depth border border-[#D8833B]/55 pointer-events-none flex items-start justify-center pt-2"
      >
        <span className="font-[var(--font-display)] text-xs font-bold text-[#D8833B] tracking-tight">
          Integrity · Purpose · Autonomy
        </span>
      </motion.div>

      {/* Matte navy rigid paperboard box */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { y: 0, rotateX: 0, rotateY: 0 }
            : {
                y: opening ? 10 : hovered ? -3 : 0,
                rotateX: hovered ? 3.5 : 0,
                rotateY: hovered ? -3.5 : 0,
              }
        }
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-[270px] sm:w-[320px] h-[340px] sm:h-[390px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#1F3A54] via-[#152C42] to-[#0D1E30] border border-white/12 shadow-[12px_26px_46px_-10px_rgba(2,8,16,0.72),inset_0_1px_0_rgba(255,255,255,0.16),inset_1px_0_0_rgba(255,255,255,0.08)] flex flex-col items-center justify-between p-8 text-center"
      >
        {/* Subtle debossed contour lines */}
        <TopoOverlay stroke="rgba(186, 214, 240, 0.1)" seed={2} />

        {/* Soft natural window light falloff from top-left */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-black/25 pointer-events-none"
          aria-hidden="true"
        />

        {/* Wrapped paperboard bottom & right shadow thickness */}
        <div
          className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Groove Mark */}
        <div className="relative z-10 mt-3 flex flex-col items-center gap-2">
          <GrooveMark className="w-10 h-10" color="#F08D27" />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FAF7F0]/60">
            50 Cards · 5 Categories
          </span>
        </div>

        {/* Center Box Headline */}
        <div className="relative z-10 my-auto px-2">
          <p className="font-[var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#FAF7F0] leading-tight">
            Career Cards
          </p>
          <p className="mt-2 font-[var(--font-serif)] italic text-sm sm:text-[15px] text-[#FAF7F0]/75">
            Sort what matters most right now.
          </p>
        </div>

        {/* Bottom Spine Label + Click Cue */}
        <div className="relative z-10 flex flex-col items-center gap-2.5 w-full">
          <div className="h-px w-16 bg-white/15" />
          <p className="text-xs font-medium tracking-wide text-[#FAF7F0]/75">
            by <span className="text-[#F08D27]">Groove</span>
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F08D27] px-4 py-1.5 text-xs font-semibold text-[#0D1F33] shadow-sm group-hover:bg-[#e5801b] transition-colors">
            Open the deck
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
}
