import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { CARD_MAP, HERO_SAMPLE_CARDS } from '../data/deck';
import { sfx } from '../lib/sfx';
import { CareerCardView } from './CareerCardView';

/**
 * Playable mini-fan right in the landing page hero so visitors feel the
 * topographic card stock, 3D flip, and weighted spring motion within 2 seconds.
 */
export function HeroCardStage({ onStartFullDeck }: { onStartFullDeck: () => void }) {
  const sampleCards = HERO_SAMPLE_CARDS.map((id) => CARD_MAP[id]).filter(Boolean);
  const mobileCards = [sampleCards[0], sampleCards[2], sampleCards[4]].filter(Boolean);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({
    'feeling-empowered': true,
  });
  const [pickedId, setPickedId] = useState<string | null>('collaboration');

  const toggleCard = (id: string) => {
    sfx.play('slide');
    if (flippedIds[id]) {
      setFlippedIds((prev) => ({ ...prev, [id]: false }));
      setPickedId(id);
    } else if (pickedId === id) {
      setFlippedIds((prev) => ({ ...prev, [id]: true }));
      setPickedId(null);
    } else {
      setPickedId(id);
    }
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

  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle table spotlight */}
      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(240,141,39,0.14)_0%,rgba(43,108,163,0.10)_42%,transparent_72%)] pointer-events-none" />

      {/* Desktop 5-card wide spread (every word cleanly visible) */}
      <div className="hidden sm:flex relative items-center justify-center pt-6 pb-8 min-h-[320px] w-full max-w-[660px]">
        {sampleCards.map((card, i) => {
          const offsetFromCenter = i - 2;
          const baseRotate = offsetFromCenter * 6.5;
          const baseX = offsetFromCenter * 96;
          const baseY = Math.abs(offsetFromCenter) * 14;
          const isPicked = pickedId === card.id && !flippedIds[card.id];

          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 36, rotate: 0, x: 0 }}
              animate={{
                opacity: 1,
                x: baseX,
                y: isPicked ? baseY - 22 : baseY,
                rotate: isPicked ? baseRotate * 0.25 : baseRotate,
                zIndex: isPicked ? 30 : 10 + i,
              }}
              whileHover={{
                y: baseY - 26,
                rotate: baseRotate * 0.2,
                zIndex: 40,
                transition: { type: 'spring', stiffness: 380, damping: 24 },
              }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 22,
                delay: 0.06 * i,
              }}
              className="absolute origin-bottom"
            >
              <CareerCardView
                card={card}
                size="sm"
                tilt={0}
                faceDown={Boolean(flippedIds[card.id])}
                selected={isPicked}
                onClick={() => toggleCard(card.id)}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Mobile crisp 3-card fan */}
      <div className="flex sm:hidden relative items-center justify-center pt-4 pb-6 min-h-[210px] w-full">
        {mobileCards.map((card, i) => {
          const offset = i - 1;
          const isPicked = pickedId === card.id && !flippedIds[card.id];
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                x: offset * 92,
                y: isPicked ? -12 : Math.abs(offset) * 10,
                rotate: offset * 7,
                zIndex: isPicked ? 25 : 10 + i,
              }}
              className="absolute origin-bottom"
            >
              <CareerCardView
                card={card}
                size="xs"
                tilt={0}
                faceDown={Boolean(flippedIds[card.id])}
                selected={isPicked}
                onClick={() => toggleCard(card.id)}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Tactile micro-caption + flip button */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300/80">
        <span className="font-mono text-[11px] text-slate-400">
          Tap any card to lift or flip · 50 cards in the full deck
        </span>
        <button
          type="button"
          onClick={flipAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          <RotateCw className="w-3 h-3 text-[#f08d27]" />
          Flip spread
        </button>
        <button
          type="button"
          onClick={onStartFullDeck}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#f08d27] hover:text-[#ffab52] transition-colors cursor-pointer"
        >
          Sort all 50 →
        </button>
      </div>
    </div>
  );
}
