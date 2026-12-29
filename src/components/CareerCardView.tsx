import { motion, useReducedMotion } from 'framer-motion';
import { Check, Layers } from 'lucide-react';
import { CATEGORY_MAP, type CareerCard } from '../data/deck';
import { GrooveMark, TopoOverlay } from './Brand';

/** Deterministic small organic angle (-1.6deg to +1.6deg) so dealt cards feel hand-placed */
export function cardNaturalTilt(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  return ((hash % 33) - 16) / 10;
}

interface CareerCardViewProps {
  card: CareerCard;
  faceDown?: boolean;
  selected?: boolean;
  dimmed?: boolean;
  highlighted?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tilt?: number;
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
  badgeText?: string;
  showCategoryDot?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<CareerCardViewProps['size']>, string> = {
  xs: 'w-[104px] h-[142px] rounded-[12px]',
  sm: 'w-[132px] h-[180px] rounded-[14px]',
  md: 'w-[152px] sm:w-[166px] h-[196px] sm:h-[212px] rounded-[14px]',
  lg: 'w-[186px] sm:w-[214px] h-[256px] sm:h-[294px] rounded-[16px]',
};

const WORD_CLASSES: Record<NonNullable<CareerCardViewProps['size']>, string> = {
  xs: 'text-[13px] leading-tight px-2.5',
  sm: 'text-[15px] leading-tight px-3',
  md: 'text-[17px] sm:text-[19px] leading-tight px-3.5',
  lg: 'text-[21px] sm:text-[24px] leading-tight px-4',
};

export function CareerCardView({
  card,
  faceDown = false,
  selected = false,
  dimmed = false,
  highlighted = false,
  size = 'md',
  tilt,
  interactive = true,
  onClick,
  className = '',
  badgeText,
  showCategoryDot = false,
}: CareerCardViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const cat = CATEGORY_MAP[card.category];
  const restTilt = tilt ?? cardNaturalTilt(card.id);
  const hoverTilt = restTilt < 0 ? -1.2 : 1.2;
  const seed = card.id.length + card.word.charCodeAt(0);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={!interactive && !onClick}
      initial={false}
      animate={{
        rotate: prefersReducedMotion ? 0 : selected || highlighted ? 0 : restTilt,
        opacity: dimmed ? 0.36 : 1,
        scale: highlighted && !prefersReducedMotion ? 1.025 : 1,
      }}
      whileHover={
        interactive && !prefersReducedMotion
          ? {
              y: -6,
              rotate: hoverTilt,
              scale: 1.025,
              transition: { type: 'spring', stiffness: 380, damping: 26 },
            }
          : undefined
      }
      whileTap={
        interactive && !prefersReducedMotion ? { scale: 0.98, y: -1 } : undefined
      }
      className={`group relative select-none text-left perspective-1200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F08D27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081B2E] ${SIZE_CLASSES[size]} ${
        interactive ? 'cursor-pointer' : 'cursor-default'
      } ${className}`}
      aria-pressed={selected}
      aria-label={`${card.word}, ${cat.name}${selected ? ' (selected)' : ''}`}
    >
      <motion.div
        className="relative w-full h-full preserve-3d rounded-[inherit]"
        initial={false}
        animate={{ rotateY: faceDown ? 180 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : { type: 'spring', stiffness: 250, damping: 24 }
        }
      >
        {/* CARD FRONT: 350gsm warm cream stock, faint paper grain, topo lines, 1px category keyline, single bold word */}
        <div
          className={`absolute inset-0 backface-hidden overflow-hidden paper-texture rounded-[inherit] transition-shadow duration-200 border border-[#0D1F33]/10 ${
            selected || highlighted
              ? 'shadow-[0_2px_0_rgba(164,154,138,0.62),4px_16px_30px_-6px_rgba(5,14,24,0.48)]'
              : 'cardstock-depth group-hover:shadow-[0_3px_0_rgba(164,154,138,0.62),4px_18px_32px_-6px_rgba(5,14,24,0.5)]'
          }`}
          style={{
            boxShadow: selected
              ? `inset 0 1px 0 rgba(255,255,255,0.75), 0 0 0 2px ${cat.accent}, 0 3px 0 rgba(164,154,138,0.6), 4px 16px 30px -6px rgba(5,14,24,0.48)`
              : undefined,
          }}
        >
          {/* Subtle top bevel highlight + bottom 350gsm paper thickness lip */}
          <div
            className="absolute inset-x-0 top-0 h-px bg-white/80 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D8CFC0]/70 pointer-events-none"
            aria-hidden="true"
          />

          <TopoOverlay stroke="rgba(13, 31, 51, 0.062)" seed={seed} />

          {/* Crisp 1px colored keyline frame */}
          <div
            className="absolute inset-[8px] sm:inset-[9px] rounded-[9px] pointer-events-none"
            style={{ border: `1px solid ${cat.accent}` }}
          />

          {/* Top-right selection checkmark or custom badge */}
          {selected && (
            <motion.span
              initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute top-3 right-3 z-20 flex items-center justify-center w-5.5 h-5.5 rounded-full text-white shadow-xs"
              style={{ backgroundColor: cat.accent }}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </motion.span>
          )}

          {badgeText && !selected && (
            <span
              className="absolute top-3 right-3 z-20 px-1.5 py-0.5 rounded-full text-[10px] font-semibold font-mono text-white"
              style={{ backgroundColor: cat.accent }}
            >
              {badgeText}
            </span>
          )}

          {showCategoryDot && (
            <span
              className="absolute top-3.5 left-3.5 z-10 w-2 h-2 rounded-full opacity-80"
              style={{ backgroundColor: cat.accent }}
              title={cat.name}
            />
          )}

          {/* Centered single bold word (no definition on purpose) */}
          <div className="relative z-10 flex items-center justify-center w-full h-full text-center">
            <span
              className={`font-[var(--font-display)] font-bold tracking-[-0.02em] text-balance ${WORD_CLASSES[size]}`}
              style={{ color: cat.accent }}
            >
              {card.word}
            </span>
          </div>
        </div>

        {/* CARD BACK: Deep matte category stock with fine topographic contours and Groove mark */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180 overflow-hidden rounded-[inherit] border border-white/12 shadow-[0_2px_0_rgba(5,14,24,0.7),3px_14px_26px_-6px_rgba(3,10,18,0.52)]"
          style={{ backgroundColor: cat.backBg }}
        >
          <TopoOverlay stroke={cat.backTopo} seed={seed + 3} />
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full gap-2">
            <GrooveMark className="w-8 h-8 opacity-90" color={cat.accent} />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/60">
              Groove
            </span>
          </div>
        </div>
      </motion.div>
    </motion.button>
  );
}

/**
 * Renders a Top 5 card with tucked subordinate cards visibly peeking
 * underneath (with colored border + subordinate word), matching a physical desk stack.
 */
export function StackedDriverCard({
  topCard,
  stackedCards,
  size = 'sm',
  dimmed = false,
  highlighted = false,
  onClick,
  onInspectStack,
  className = '',
}: {
  topCard: CareerCard;
  stackedCards: CareerCard[];
  size?: 'xs' | 'sm' | 'md';
  dimmed?: boolean;
  highlighted?: boolean;
  onClick?: () => void;
  onInspectStack?: () => void;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const peekHeight = stackedCards.length > 0 ? Math.min(stackedCards.length, 3) * 20 : 0;

  return (
    <div
      className={`relative inline-flex flex-col items-center ${className}`}
      style={{ paddingBottom: peekHeight }}
    >
      {/* Tucked cards peeking visibly below the top card */}
      {stackedCards.slice(0, 3).map((sub, idx) => {
        const subCat = CATEGORY_MAP[sub.category];
        const offset = (idx + 1) * 19;
        const rot = prefersReducedMotion ? 0 : idx % 2 === 0 ? -1.2 : 1.1;
        return (
          <motion.button
            key={sub.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectStack?.();
            }}
            initial={prefersReducedMotion ? false : { y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: dimmed ? 0.25 : 0.96, rotate: rot }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="absolute left-1 right-1 bottom-0 rounded-[11px] paper-texture cardstock-depth border flex items-end justify-center pb-1 px-2 cursor-pointer hover:brightness-105"
            style={{
              height: 46,
              bottom: peekHeight - offset,
              zIndex: 5 - idx,
              borderColor: `${subCat.accent}88`,
            }}
            title={`Stacked under ${topCard.word}: ${sub.word} (click to inspect stack)`}
          >
            <span
              className="text-[11px] font-semibold truncate max-w-full"
              style={{ color: subCat.accent }}
            >
              {sub.word}
            </span>
          </motion.button>
        );
      })}

      {/* Top visible card */}
      <div className="relative z-10">
        <CareerCardView
          card={topCard}
          size={size}
          dimmed={dimmed}
          highlighted={highlighted}
          onClick={onClick}
          showCategoryDot
        />
        {stackedCards.length > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectStack?.();
            }}
            className="absolute -top-2 -right-2 z-30 inline-flex items-center gap-1 rounded-full bg-[#0D253D] border border-[#F08D27]/75 px-2 py-0.5 text-[10px] font-mono font-medium text-[#FFD09B] shadow-md hover:bg-[#173A5E] transition-colors cursor-pointer"
            title="Inspect or promote stacked cards"
          >
            <Layers className="w-3 h-3 text-[#F08D27]" />+{stackedCards.length}
          </button>
        )}
      </div>
    </div>
  );
}
