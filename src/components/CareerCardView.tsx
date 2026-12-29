import { motion } from 'framer-motion';
import { Check, Layers } from 'lucide-react';
import { CATEGORY_MAP, type CareerCard } from '../data/deck';
import { GrooveMark, TopoOverlay } from './Brand';

/** Deterministic small organic angle (-1.6° to +1.6°) so dealt cards feel hand-placed */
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
  md: 'w-[152px] sm:w-[166px] h-[196px] sm:h-[212px] rounded-[15px]',
  lg: 'w-[186px] sm:w-[214px] h-[256px] sm:h-[294px] rounded-[18px]',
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
  const cat = CATEGORY_MAP[card.category];
  const restTilt = tilt ?? cardNaturalTilt(card.id);
  const seed = card.id.length + card.word.charCodeAt(0);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={!interactive && !onClick}
      initial={false}
      animate={{
        rotate: selected || highlighted ? 0 : restTilt,
        opacity: dimmed ? 0.34 : 1,
        scale: highlighted ? 1.03 : 1,
      }}
      whileHover={
        interactive
          ? {
              y: -7,
              rotate: 0,
              scale: 1.03,
              transition: { type: 'spring', stiffness: 420, damping: 26 },
            }
          : undefined
      }
      whileTap={interactive ? { scale: 0.975, y: -2 } : undefined}
      className={`group relative select-none text-left perspective-1200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f08d27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081b2e] ${SIZE_CLASSES[size]} ${
        interactive ? 'cursor-pointer' : 'cursor-default'
      } ${className}`}
      aria-pressed={selected}
      aria-label={`${card.word} — ${cat.name}${selected ? ' (selected)' : ''}`}
    >
      <motion.div
        className="relative w-full h-full preserve-3d rounded-[inherit]"
        initial={false}
        animate={{ rotateY: faceDown ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        {/* CARD FRONT: Warm-white tactile stock, subtle gray topo, 1px category hairline frame, single bold word */}
        <div
          className={`absolute inset-0 backface-hidden overflow-hidden paper-texture rounded-[14px] transition-shadow duration-200 ${
            selected || highlighted
              ? 'shadow-[0_18px_38px_rgba(0,0,0,0.42)]'
              : 'shadow-[0_10px_24px_rgba(0,0,0,0.30)] group-hover:shadow-[0_20px_42px_rgba(0,0,0,0.42)]'
          }`}
          style={{
            boxShadow: selected
              ? `0 0 0 2.5px ${cat.accent}, 0 18px 36px rgba(0,0,0,0.42)`
              : undefined,
          }}
        >
          <TopoOverlay stroke="rgba(17, 34, 51, 0.068)" seed={seed} />

          {/* Crisp 1px inset hairline frame in exact category ink */}
          <div
            className="absolute inset-[8px] sm:inset-[9px] rounded-[9px] pointer-events-none"
            style={{ border: `1.25px solid ${cat.accent}` }}
          />

          {/* Top-right selection checkmark or custom badge */}
          {selected && (
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute top-3 right-3 z-20 flex items-center justify-center w-6 h-6 rounded-full text-white shadow-sm"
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
              className="absolute top-3.5 left-3.5 z-10 w-2 h-2 rounded-full opacity-75"
              style={{ backgroundColor: cat.accent }}
              title={cat.name}
            />
          )}

          {/* Centered single bold word — intentionally no definition */}
          <div className="relative z-10 flex items-center justify-center w-full h-full text-center">
            <span
              className={`font-[var(--font-display)] font-bold tracking-[-0.02em] text-balance ${WORD_CLASSES[size]}`}
              style={{ color: cat.accent }}
            >
              {card.word}
            </span>
          </div>
        </div>

        {/* CARD BACK: Deep rich category tone with luminous topographic contour lines + tiny Groove mark */}
        <div
          className="absolute inset-0 backface-hidden rotate-y-180 overflow-hidden rounded-[14px] border border-white/10 shadow-[0_12px_28px_rgba(0,0,0,0.38)]"
          style={{ backgroundColor: cat.backBg }}
        >
          <TopoOverlay stroke={cat.backTopo} seed={seed + 3} />
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full gap-2">
            <GrooveMark className="w-8 h-8 opacity-85" color={cat.accent} />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
              Groove
            </span>
          </div>
        </div>
      </motion.div>
    </motion.button>
  );
}

/**
 * Renders a Top 5 card with real tucked subordinate cards visibly peeking
 * underneath (with colored border + subordinate word), matching the physical desk stack.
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
        const rot = idx % 2 === 0 ? -1.4 : 1.3;
        return (
          <motion.button
            key={sub.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectStack?.();
            }}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: dimmed ? 0.25 : 0.96, rotate: rot }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="absolute left-1 right-1 bottom-0 rounded-[11px] paper-texture border border-black/10 shadow-[0_6px_16px_rgba(0,0,0,0.28)] flex items-end justify-center pb-1 px-2 cursor-pointer hover:brightness-105"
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
            className="absolute -top-2 -right-2 z-30 inline-flex items-center gap-1 rounded-full bg-[#0d253d] border border-[#f08d27]/70 px-2 py-0.5 text-[10px] font-mono font-medium text-[#ffd09b] shadow-md hover:bg-[#173a5e] transition-colors cursor-pointer"
            title="Inspect or promote stacked cards"
          >
            <Layers className="w-3 h-3 text-[#f08d27]" />
            +{stackedCards.length}
          </button>
        )}
      </div>
    </div>
  );
}
