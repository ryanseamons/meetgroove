import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  ImageDown,
  Monitor,
  Radio,
  Share2,
} from 'lucide-react';
import { CATEGORY_MAP, type CareerCard } from '../../data/deck';
import {
  encodePartnerShare,
  resolveCard,
  type DriverStack,
  type GrooveSessionState,
} from '../../lib/shareState';
import type { LiveConnectionStatus } from '../../lib/liveSync';
import { downloadNeedsMapPng } from '../../lib/snapshotCanvas';
import { sfx } from '../../lib/sfx';
import { AnchorCard } from '../Brand';
import { StackedDriverCard } from '../CareerCardView';

interface StageNeedsMapProps {
  session: GrooveSessionState;
  onUpdateScore: (slotIndex: number, score: number) => void;
  onBackToNarrow: () => void;
  onContinueToConversation: () => void;
  onStartLiveRoom?: () => string;
  liveStatus?: LiveConnectionStatus;
  livePeers?: number;
  readOnly?: boolean;
  onSelectCard?: (slotIndex: number) => void;
  selectedSlot?: number | null;
}

/**
 * Step 3: Continuous spatial "Needs Met" <-> "Needs Not Met" topographic elevation field.
 * Dragging any of the 5 driver stacks up or down smoothly shifts both the physical card
 * and the underlying topographic elevation curve.
 */
export function StageNeedsMap({
  session,
  onUpdateScore,
  onBackToNarrow,
  onContinueToConversation,
  onStartLiveRoom,
  liveStatus = 'disconnected',
  livePeers = 0,
  readOnly = false,
  onSelectCard,
  selectedSlot = null,
}: StageNeedsMapProps) {
  const [screenShareClean, setScreenShareClean] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedLiveLink, setCopiedLiveLink] = useState(false);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const laneRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handlePointerMove = (slotIdx: number, clientY: number) => {
    const lane = laneRefs.current[slotIdx];
    if (!lane) return;
    const rect = lane.getBoundingClientRect();
    const pad = 74;
    const usable = Math.max(1, rect.height - pad * 2);
    const rel = (clientY - (rect.top + pad)) / usable;
    const clamped = Math.max(0, Math.min(1, rel));
    const score = Math.round((1 - clamped) * 100);
    onUpdateScore(slotIdx, score);
  };

  const startDrag = (slotIdx: number, e: React.PointerEvent) => {
    if (readOnly) {
      onSelectCard?.(slotIdx);
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingIdx(slotIdx);
    sfx.play('slide');
  };

  const moveDrag = (slotIdx: number, e: React.PointerEvent) => {
    if (draggingIdx !== slotIdx || readOnly) return;
    handlePointerMove(slotIdx, e.clientY);
  };

  const endDrag = (slotIdx: number) => {
    if (draggingIdx !== slotIdx) return;
    setDraggingIdx(null);
    sfx.play('place');
  };

  const copyPartnerLink = async () => {
    const token = encodePartnerShare(session);
    const url = `${window.location.origin}/partner?d=${token}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      window.prompt('Copy Partner View link:', url);
    }
  };

  const handleStartLive = async () => {
    if (!onStartLiveRoom) return;
    const code = onStartLiveRoom();
    const url = `${window.location.origin}/partner?room=${code}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLiveLink(true);
      window.setTimeout(() => setCopiedLiveLink(false), 2800);
    } catch {
      window.prompt('Copy Live Table link for your partner:', url);
    }
  };

  // Build dynamic SVG topographic elevation curve connecting the 5 drivers
  const scores = session.topFive.map((s) => s.metScore);
  const buildTerrainPath = (verticalOffset: number) => {
    if (scores.length === 0) return '';
    const pts = scores.map((sc, i) => {
      const x = 10 + i * 20; // 10, 30, 50, 70, 90 in 0..100 viewBox
      const y = 16 + ((100 - sc) / 100) * 68 + verticalOffset;
      return { x, y };
    });
    let d = `M 0 ${pts[0].y}`;
    pts.forEach((p, idx) => {
      if (idx === 0) {
        d += ` L ${p.x} ${p.y}`;
      } else {
        const prev = pts[idx - 1];
        const midX = (prev.x + p.x) / 2;
        d += ` C ${midX} ${prev.y}, ${midX} ${p.y}, ${p.x} ${p.y}`;
      }
    });
    d += ` L 100 ${pts[pts.length - 1].y}`;
    return d;
  };

  const lowestDriver: DriverStack | undefined = [...session.topFive].sort(
    (a, b) => a.metScore - b.metScore,
  )[0];
  const lowestWord = lowestDriver
    ? resolveCard(lowestDriver.topId, session.customCards)?.word ?? ''
    : '';

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16 pt-4">
      {/* Header */}
      {!screenShareClean && !readOnly && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f08d27]">
              Step 3 · How are these going right now?
            </span>
            <h2 className="mt-1 font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Slide each driver between Needs Met and Needs Not Met
            </h2>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl">
              Drag each stack up toward the summit if it feels well met today, or down toward the
              valley if it is missing. Notice the gap; it is the start of your conversation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToNarrow}
              className="rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
            >
              ← Edit Top 5
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.play('place');
                downloadNeedsMapPng(session);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/12 transition-colors cursor-pointer"
              title="Download a 1200x675 shareable PNG of your Top 5 elevation map"
            >
              <ImageDown className="w-3.5 h-3.5 text-[#85B82F]" />
              Save PNG
            </button>
            {onStartLiveRoom && (
              <button
                type="button"
                onClick={handleStartLive}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  liveStatus === 'live'
                    ? 'border-[#85B82F]/60 bg-[#85B82F]/15 text-[#c8f089]'
                    : 'border-[#f08d27]/45 bg-[#f08d27]/12 text-[#ffd09b] hover:bg-[#f08d27]/22'
                }`}
                title="Creates a real-time synced room link so your manager or partner sees every card move live next to Zoom"
              >
                <Radio className={`w-3.5 h-3.5 ${liveStatus === 'live' ? 'animate-pulse text-[#85B82F]' : 'text-[#f08d27]'}`} />
                {copiedLiveLink
                  ? 'Live link copied'
                  : liveStatus === 'live'
                    ? `Live · ${Math.max(1, livePeers)} at table (copy link)`
                    : 'Start Live Table'}
              </button>
            )}
            <button
              type="button"
              onClick={copyPartnerLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/12 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#85B82F]" />
                  Partner link copied
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#f08d27]" />
                  Share Partner View
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setScreenShareClean(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/12 transition-colors cursor-pointer"
              title="Clean Zoom screen-share view"
            >
              <Monitor className="w-3.5 h-3.5 text-[#64d9ff]" />
              Zoom view
            </button>
          </div>
        </div>
      )}

      {screenShareClean && (
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs text-slate-400">
            Zoom Screen-Share View · Top 5 Career Drivers
          </span>
          <button
            type="button"
            onClick={() => setScreenShareClean(false)}
            className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/15 cursor-pointer"
          >
            Exit Zoom view
          </button>
        </div>
      )}

      {/* LIVING TOPOGRAPHIC SPECTRUM BOARD */}
      <div className="relative rounded-3xl border border-white/12 bg-gradient-to-b from-[#102b44]/85 via-[#0b1f35]/95 to-[#161e2e]/95 px-3 sm:px-6 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* Dynamic living elevation contour lines that bend with the 5 cards */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="terrainLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D8833B" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#64d9ff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#85B82F" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {[-18, -11, -5, 0, 6, 13, 21].map((offset, idx) => (
            <path
              key={offset}
              d={buildTerrainPath(offset)}
              fill="none"
              stroke={offset === 0 ? 'url(#terrainLine)' : 'rgba(155, 198, 232, 0.12)'}
              strokeWidth={offset === 0 ? 0.55 : 0.28}
              strokeDasharray={idx % 2 === 0 ? undefined : '1.4 1.2'}
              style={{ transition: 'd 180ms ease-out' }}
            />
          ))}
        </svg>

        {/* Top Anchor Card: NEEDS MET */}
        <div className="relative z-20 flex justify-center mb-4">
          <AnchorCard label="Needs Met" tone="met" />
        </div>

        {/* 5 Vertical Spatial Lanes */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-3">
          {session.topFive.map((stack, slotIdx) => {
            const topCard = resolveCard(stack.topId, session.customCards);
            if (!topCard) return null;
            const subCards = stack.stackedIds
              .map((id) => resolveCard(id, session.customCards))
              .filter((c): c is CareerCard => Boolean(c));
            const cat = CATEGORY_MAP[topCard.category];
            const topPercent = 100 - stack.metScore; // 0% = Needs Met, 100% = Needs Not Met
            const isSelected = selectedSlot === slotIdx;
            const isDimmed = selectedSlot !== null && selectedSlot !== slotIdx;

            return (
              <div key={stack.topId} className="flex flex-col items-center">
                {/* Desktop vertical spatial track */}
                <div
                  ref={(el) => {
                    laneRefs.current[slotIdx] = el;
                  }}
                  className="hidden md:flex relative w-full h-[430px] justify-center"
                >
                  {/* Subtle vertical rail */}
                  <div className="absolute inset-y-4 w-px bg-gradient-to-b from-[#6CA13B]/40 via-white/15 to-[#C94A3D]/40 pointer-events-none" />

                  <motion.div
                    onPointerDown={(e) => startDrag(slotIdx, e)}
                    onPointerMove={(e) => moveDrag(slotIdx, e)}
                    onPointerUp={() => endDrag(slotIdx)}
                    onPointerCancel={() => endDrag(slotIdx)}
                    animate={{
                      top: `calc(${topPercent}% * 0.66)`,
                    }}
                    transition={
                      draggingIdx === slotIdx
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 320, damping: 28 }
                    }
                    className={`absolute flex flex-col items-center touch-none ${
                      readOnly
                        ? 'cursor-pointer'
                        : draggingIdx === slotIdx
                          ? 'cursor-grabbing z-30'
                          : 'cursor-grab z-20'
                    }`}
                  >
                    <StackedDriverCard
                      topCard={topCard}
                      stackedCards={subCards}
                      size="xs"
                      dimmed={isDimmed}
                      highlighted={isSelected || draggingIdx === slotIdx}
                      onClick={() => onSelectCard?.(slotIdx)}
                    />
                    {!readOnly && !screenShareClean && (
                      <div className="mt-1.5 flex items-center gap-1 rounded-full bg-[#081b2e]/90 border border-white/12 px-1.5 py-0.5 shadow">
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => {
                            sfx.play('slide');
                            onUpdateScore(slotIdx, Math.min(100, stack.metScore + 12));
                          }}
                          className="p-0.5 text-slate-300 hover:text-[#85B82F] cursor-pointer"
                          aria-label={`Move ${topCard.word} closer to Needs Met`}
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-[9px] text-slate-400 px-0.5">
                          {stack.metScore >= 68
                            ? 'Met'
                            : stack.metScore >= 38
                              ? 'Mid'
                              : 'Low'}
                        </span>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => {
                            sfx.play('slide');
                            onUpdateScore(slotIdx, Math.max(0, stack.metScore - 12));
                          }}
                          className="p-0.5 text-slate-300 hover:text-[#C94A3D] cursor-pointer"
                          aria-label={`Move ${topCard.word} closer to Needs Not Met`}
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Mobile tactile horizontal slider card */}
                <div className="md:hidden w-full rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: cat.accent }}
                      />
                      <span className="font-[var(--font-display)] font-bold text-white text-base">
                        {topCard.word}
                      </span>
                    </div>
                    {subCards.length > 0 && (
                      <p className="mt-0.5 text-xs text-slate-400 truncate">
                        Stacked: {subCards.map((c) => c.word).join(', ')}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 w-40 shrink-0">
                    <span className="font-mono text-[10px] text-[#f08c82]">Low</span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      disabled={readOnly}
                      value={stack.metScore}
                      onChange={(e) => onUpdateScore(slotIdx, Number(e.target.value))}
                      className="w-full accent-[#f08d27]"
                      aria-label={`${topCard.word} needs met level`}
                    />
                    <span className="font-mono text-[10px] text-[#9bd465]">Met</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Anchor Card: NEEDS NOT MET */}
        <div className="relative z-20 flex justify-center mt-5">
          <AnchorCard label="Needs Not Met" tone="unmet" />
        </div>
      </div>

      {/* Insight Callout & Next Step CTA */}
      {!readOnly && !screenShareClean && (
        <div className="mt-7 rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#f08d27]">
              Ready for the conversation
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {lowestWord ? (
                <>
                  Right now, <strong className="text-white">{lowestWord}</strong> sits lowest on your
                  map. Let&apos;s walk through <strong className="text-white">Past • Future • Present</strong>{' '}
                  and turn this into a 1-page Career Roadmap.
                </>
              ) : (
                <>Walk through Past • Future • Present and build your 1-page Career Roadmap.</>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onContinueToConversation}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#f08d27] px-6 py-3 text-sm font-semibold text-[#081b2e] shadow-lg hover:bg-[#ff9f3c] transition-colors cursor-pointer"
          >
            Open Conversation Guide
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
