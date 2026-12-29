import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { CARD_MAP, HERO_SAMPLE_CARDS } from '../data/deck';
import { sfx } from '../lib/sfx';
import { CareerCardView } from './CareerCardView';

const HAND_DEALT_OFFSETS = [
  { rot: -11.5, y: 24 },
  { rot: -5.2, y: 8 },
  { rot: 0.8, y: 0 },
  { rot: 5.8, y: 10 },
  { rot: 12.2, y: 26 },
];

/**
 * Tactile mini-spread on the matte-navy tabletop so visitors can pick up to 3 cards
 * or flip the spread to see the topographic backs right away.
 */
export function HeroCardStage({ onStartFullDeck }: { onStartFullDeck: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const sampleCards = HERO_SAMPLE_CARDS.map((id) => CARD_MAP[id]).filter(Boolean);
  const mobileCards = [sampleCards[0], sampleCards[2], sampleCards[4]].filter(Boolean);

  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({
    'feeling-empowered': true,
  });
  const [pickedIds, setPickedIds] = useState<string[]>(['collaboration']);

  const handleCardClick = (id: string) => {
    if (flippedIds[id]) {
      sfx.play('slide');
      setFlippedIds((prev) => ({ ...prev, [id]: false }));
      return;
    }

    if (pickedIds.includes(id)) {
      sfx.play('slide');
      setPickedIds((prev) => prev.filter((item) => item !== id));
      return;
    }

    sfx.play('select');
    setPickedIds((prev) => (prev.length >= 3 ? [...prev.slice(1), id] : [...prev, id]));
  };

  const flipAll = () => {
    sfx.play('fan');
    const anyFaceDown = sampleCards.some((c) => flippedIds[c.id]);
    const next: Record<string, boolean> = {};
    sampleCards.forEach((c) => {
      next[c.id] = !anyFaceDown;
    });
    setFlippedIds(next);
  };

  const allFaceDown = sampleCards.every((c) => flippedIds[c.id]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Grounded directional tabletop contact shadow beneath the dealt spread */}
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[82%] max-w-[520px] h-16 rounded-full bg-[#030A12]/55 blur-xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Desktop 5-card hand-dealt spread */}
      <div className="hidden sm:flex relative items-center justify-center pt-7 pb-8 min-h-[316px] w-full max-w-[660px]">
        {sampleCards.map((card, i) => {
          const offsetFromCenter = i - 2;
          const hand = HAND_DEALT_OFFSETS[i] ?? { rot: offsetFromCenter * 6, y: 12 };
          const baseX = offsetFromCenter * 98;
          const isFaceDown = Boolean(flippedIds[card.id]);
          const isPicked = pickedIds.includes(card.id) && !isFaceDown;

          return (
            <motion.div
              key={card.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28, rotate: 0, x: 0 }}
              animate={{
                opacity: 1,
                x: baseX,
                y: isPicked ? hand.y - 22 : hand.y,
                rotate: prefersReducedMotion
                  ? 0
                  : isPicked
                    ? hand.rot * 0.22
                    : hand.rot,
                zIndex: isPicked ? 30 + i : 10 + i,
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: isPicked ? hand.y - 26 : hand.y - 18,
                      rotate: hand.rot * 0.25,
                      zIndex: 42,
                      transition: { type: 'spring', stiffness: 360, damping: 25 },
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : {
                      type: 'spring',
                      stiffness: 230,
                      damping: 23,
                      delay: 0.05 * i,
                    }
              }
              className="absolute origin-bottom"
            >
              <CareerCardView
                card={card}
                size="sm"
                tilt={0}
                faceDown={isFaceDown}
                selected={isPicked}
                onClick={() => handleCardClick(card.id)}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Mobile 3-card fan */}
      <div className="flex sm:hidden relative items-center justify-center pt-5 pb-6 min-h-[212px] w-full">
        {mobileCards.map((card, i) => {
          const offset = i - 1;
          const isFaceDown = Boolean(flippedIds[card.id]);
          const isPicked = pickedIds.includes(card.id) && !isFaceDown;
          return (
            <motion.div
              key={card.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{
                opacity: 1,
                x: offset * 92,
                y: isPicked ? -14 : Math.abs(offset) * 10,
                rotate: prefersReducedMotion ? 0 : offset * 6.5,
                zIndex: isPicked ? 25 + i : 10 + i,
              }}
              className="absolute origin-bottom"
            >
              <CareerCardView
                card={card}
                size="xs"
                tilt={0}
                faceDown={isFaceDown}
                selected={isPicked}
                onClick={() => handleCardClick(card.id)}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Quiet tactile status bar + flip control + accurate free sample CTA */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-xs text-slate-300/85">
        <span className="font-mono text-[11px] text-slate-300/75">
          {allFaceDown
            ? 'Tap any card to turn it over'
            : `${pickedIds.length} of 3 picked · tap to toggle`}
        </span>
        <button
          type="button"
          onClick={flipAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          <RotateCw className="w-3 h-3 text-[#F08D27]" />
          {allFaceDown ? 'Turn face up' : 'Flip spread'}
        </button>
        <button
          type="button"
          onClick={onStartFullDeck}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F08D27] hover:text-[#ffab52] transition-colors cursor-pointer"
        >
          Try 10 cards free →
        </button>
      </div>
    </div>
  );
}
