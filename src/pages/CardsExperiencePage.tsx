import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  PlayCircle,
  RotateCcw,
  Users,
  User,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import type { RoutePath } from '../components/Navbar';
import { CATEGORIES, type CategoryId } from '../data/deck';
import {
  buildPartnerPayload,
  clearSession,
  createDemoSession,
  createInitialSession,
  generateRoomCode,
  getUnlockedTier,
  loadSession,
  saveSession,
  setUnlockedTier,
  type GrooveSessionState,
  type RoadmapExperiment,
} from '../lib/shareState';
import {
  connectLiveTable,
  type LiveConnectionStatus,
  type LiveTableClient,
} from '../lib/liveSync';
import { sfx } from '../lib/sfx';
import { DeckBox3D } from '../components/DeckBox3D';
import type { ModalTopic } from '../components/InquiryModal';
import { StageTasteDemo } from '../components/exercise/StageTasteDemo';
import { StageSelectDrivers } from '../components/exercise/StageSelectDrivers';
import { StageNarrowTopFive } from '../components/exercise/StageNarrowTopFive';
import { StageNeedsMap } from '../components/exercise/StageNeedsMap';
import { StageConversation } from '../components/exercise/StageConversation';
import { StageRoadmap } from '../components/exercise/StageRoadmap';

function shuffleIds(ids: string[]): string[] {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const STAGES: { id: GrooveSessionState['stage']; label: string; short: string }[] = [
  { id: 'select', label: '1. Pick 15', short: '1' },
  { id: 'narrow', label: '2. Stack to Top 5', short: '2' },
  { id: 'needs', label: '3. Needs Map', short: '3' },
  { id: 'conversation', label: '4. Conversation', short: '4' },
  { id: 'roadmap', label: '5. Career Roadmap', short: '5' },
];

export function CardsExperiencePage({
  onOpenModal,
  onNavigate,
}: {
  onOpenModal: (topic: ModalTopic) => void;
  onNavigate?: (path: RoutePath) => void;
}) {
  const [session, setSession] = useState<GrooveSessionState>(() => loadSession() ?? createInitialSession());
  const [fullDeckActive, setFullDeckActive] = useState<boolean>(
    () => getUnlockedTier() !== 'free' || (loadSession()?.stage ?? 'box') !== 'box',
  );
  const [narrowHistory, setNarrowHistory] = useState<
    Pick<GrooveSessionState, 'topFive' | 'drawPile' | 'currentDrawId' | 'discardedIds'>[]
  >([]);
  const [openingBox, setOpeningBox] = useState(false);
  const [soundOn, setSoundOn] = useState(() => sfx.isEnabled());
  const [liveStatus, setLiveStatus] = useState<LiveConnectionStatus>('disconnected');
  const [livePeers, setLivePeers] = useState(0);
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [unlockNotice, setUnlockNotice] = useState<string | null>(null);
  const liveClientRef = useRef<LiveTableClient | null>(null);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  // Detect post-Stripe-checkout redirect (?unlocked=toolkit or ?unlocked=team)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const unlocked = params.get('unlocked');
    if (unlocked === 'toolkit' || unlocked === 'team') {
      setUnlockedTier(unlocked);
      setFullDeckActive(true);
      setUnlockNotice(
        unlocked === 'team'
          ? 'Manager & Team Kit access is active on this browser. No sign-in needed.'
          : 'Full Digital access is active on this browser. No sign-in needed.',
      );
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Maintain live Cloudflare Durable Object table sync when host starts a room
  useEffect(() => {
    if (!session.liveRoomCode) {
      liveClientRef.current?.close();
      liveClientRef.current = null;
      setLiveStatus('disconnected');
      setLivePeers(0);
      return;
    }
    const client = connectLiveTable({
      roomCode: session.liveRoomCode,
      role: 'host',
      onPeers: setLivePeers,
      onStatus: setLiveStatus,
    });
    liveClientRef.current = client;
    return () => {
      client.close();
      liveClientRef.current = null;
    };
  }, [session.liveRoomCode]);

  // Push live Top 5 / Needs Map / Spotlight updates whenever host changes them
  useEffect(() => {
    if (!session.liveRoomCode || session.topFive.length === 0) return;
    liveClientRef.current?.sendState(buildPartnerPayload(session, { spotlight: spotlightIdx }));
  }, [session.liveRoomCode, session.topFive, session.whySentence, session.customCards, spotlightIdx]);

  const handleStartLiveRoom = (): string => {
    if (session.liveRoomCode) return session.liveRoomCode;
    const code = generateRoomCode();
    setSession((prev) => ({ ...prev, liveRoomCode: code }));
    return code;
  };

  const handleAddCustomCard = (categoryId: CategoryId, word: string) => {
    const clean = word.trim().slice(0, 24);
    if (!clean) return;
    const id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
    setSession((prev) => {
      const existing = prev.selectedByCategory[categoryId] ?? [];
      const canAutoSelect = existing.length < 4;
      return {
        ...prev,
        customCards: {
          ...prev.customCards,
          [id]: { id, word: clean, category: categoryId, verifiedFromOriginal: false },
        },
        selectedByCategory: {
          ...prev.selectedByCategory,
          [categoryId]: canAutoSelect ? [...existing, id] : existing,
        },
      };
    });
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    sfx.setEnabled(next);
    if (next) sfx.play('slide');
  };

  const openDeck = (mode: 'solo' | 'partner') => {
    sfx.play('boxOpen');
    setOpeningBox(true);
    window.setTimeout(() => {
      setOpeningBox(false);
      setSession((prev) => ({
        ...prev,
        mode,
        stage: 'select',
        roundIndex: 0,
      }));
    }, 340);
  };

  const handleToggleCard = (categoryId: string, cardId: string, maxAllowed: number) => {
    setSession((prev) => {
      const current = prev.selectedByCategory[categoryId] ?? [];
      const exists = current.includes(cardId);
      let nextCat: string[];
      if (exists) {
        nextCat = current.filter((id) => id !== cardId);
      } else {
        if (current.length >= maxAllowed) return prev;
        nextCat = [...current, cardId];
      }
      return {
        ...prev,
        selectedByCategory: {
          ...prev.selectedByCategory,
          [categoryId]: nextCat,
        },
      };
    });
  };

  const handleFinishSelection = () => {
    const allPicked = CATEGORIES.flatMap((c) => session.selectedByCategory[c.id] ?? []);
    const shuffled = shuffleIds(allPicked);
    const firstFive = shuffled.slice(0, 5).map((id) => ({
      topId: id,
      stackedIds: [],
      metScore: 52,
    }));
    const rest = shuffled.slice(5);
    setSession((prev) => ({
      ...prev,
      stage: 'narrow',
      topFive: firstFive,
      drawPile: rest.slice(1),
      currentDrawId: rest[0] ?? null,
      discardedIds: [],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDrawNext = () => {
    setSession((prev) => {
      if (prev.currentDrawId || prev.drawPile.length === 0) return prev;
      return {
        ...prev,
        currentDrawId: prev.drawPile[0],
        drawPile: prev.drawPile.slice(1),
      };
    });
  };

  const pushNarrowHistory = (prev: GrooveSessionState) => {
    setNarrowHistory((h) => [
      ...h.slice(-24),
      {
        topFive: prev.topFive.map((s) => ({ ...s, stackedIds: [...s.stackedIds] })),
        drawPile: [...prev.drawPile],
        currentDrawId: prev.currentDrawId,
        discardedIds: [...prev.discardedIds],
      },
    ]);
  };

  const handleUndoNarrow = () => {
    setNarrowHistory((h) => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setSession((prev) => ({ ...prev, ...last }));
      return h.slice(0, -1);
    });
  };

  const handleSwap = (slotIndex: number) => {
    setSession((prev) => {
      if (!prev.currentDrawId) return prev;
      pushNarrowHistory(prev);
      const incoming = prev.currentDrawId;
      const displaced = prev.topFive[slotIndex];
      if (!displaced) return prev;
      const nextTop = prev.topFive.map((s, idx) =>
        idx === slotIndex ? { ...s, topId: incoming } : s,
      );
      const nextDraw = prev.drawPile[0] ?? null;
      return {
        ...prev,
        topFive: nextTop,
        discardedIds: [displaced.topId, ...prev.discardedIds],
        currentDrawId: nextDraw,
        drawPile: nextDraw ? prev.drawPile.slice(1) : [],
      };
    });
  };

  const handleStackUnder = (slotIndex: number) => {
    setSession((prev) => {
      if (!prev.currentDrawId) return prev;
      pushNarrowHistory(prev);
      const incoming = prev.currentDrawId;
      const nextTop = prev.topFive.map((s, idx) =>
        idx === slotIndex ? { ...s, stackedIds: [...s.stackedIds, incoming] } : s,
      );
      const nextDraw = prev.drawPile[0] ?? null;
      return {
        ...prev,
        topFive: nextTop,
        currentDrawId: nextDraw,
        drawPile: nextDraw ? prev.drawPile.slice(1) : [],
      };
    });
  };

  const handleDiscardCurrent = () => {
    setSession((prev) => {
      if (!prev.currentDrawId) return prev;
      pushNarrowHistory(prev);
      const nextDraw = prev.drawPile[0] ?? null;
      return {
        ...prev,
        discardedIds: [prev.currentDrawId, ...prev.discardedIds],
        currentDrawId: nextDraw,
        drawPile: nextDraw ? prev.drawPile.slice(1) : [],
      };
    });
  };

  const handlePromoteFromStack = (slotIndex: number, stackedId: string) => {
    setSession((prev) => {
      const target = prev.topFive[slotIndex];
      if (!target) return prev;
      const remaining = target.stackedIds.filter((id) => id !== stackedId);
      const nextTop = prev.topFive.map((s, idx) =>
        idx === slotIndex ? { ...s, topId: stackedId, stackedIds: [target.topId, ...remaining] } : s,
      );
      return { ...prev, topFive: nextTop };
    });
  };

  const handleUnstackCard = (slotIndex: number, stackedId: string) => {
    setSession((prev) => {
      const nextTop = prev.topFive.map((s, idx) =>
        idx === slotIndex ? { ...s, stackedIds: s.stackedIds.filter((id) => id !== stackedId) } : s,
      );
      return {
        ...prev,
        topFive: nextTop,
        discardedIds: [stackedId, ...prev.discardedIds],
      };
    });
  };

  const handleRescueDiscard = (cardId: string) => {
    setSession((prev) => {
      const nextDiscards = prev.discardedIds.filter((id) => id !== cardId);
      if (prev.currentDrawId) {
        return {
          ...prev,
          discardedIds: nextDiscards,
          drawPile: [prev.currentDrawId, ...prev.drawPile],
          currentDrawId: cardId,
        };
      }
      return {
        ...prev,
        discardedIds: nextDiscards,
        currentDrawId: cardId,
      };
    });
  };

  const handleUpdateScore = (slotIndex: number, score: number) => {
    setSession((prev) => ({
      ...prev,
      topFive: prev.topFive.map((s, idx) => (idx === slotIndex ? { ...s, metScore: score } : s)),
    }));
  };

  const handleUpdateNote = (cardId: string, field: 'meaning' | 'moveUp', value: string) => {
    setSession((prev) => ({
      ...prev,
      driverNotes: {
        ...prev.driverNotes,
        [cardId]: {
          meaning: prev.driverNotes[cardId]?.meaning ?? '',
          moveUp: prev.driverNotes[cardId]?.moveUp ?? '',
          [field]: value,
        },
      },
    }));
  };

  const handleAddBrainstorm = (text: string) => {
    const id = `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSession((prev) => ({
      ...prev,
      brainstormItems: [...prev.brainstormItems, { id, text, circled: false }],
    }));
  };

  const handleToggleCircle = (id: string) => {
    setSession((prev) => {
      const target = prev.brainstormItems.find((b) => b.id === id);
      if (!target) return prev;
      const circledCount = prev.brainstormItems.filter((b) => b.circled).length;
      if (!target.circled && circledCount >= 5) return prev;

      const nextCircled = !target.circled;
      const nextItems = prev.brainstormItems.map((b) =>
        b.id === id ? { ...b, circled: nextCircled } : b,
      );

      let nextExps = prev.experiments;
      if (nextCircled && !prev.experiments.some((e) => e.id === id)) {
        nextExps = [
          ...prev.experiments,
          {
            id,
            outcome: target.text,
            checks: {
              fulfillment: false,
              feasible: false,
              validation: false,
              enabled: false,
              equipped: false,
            },
            now: '',
            next: '',
            later: '',
          },
        ];
      } else if (!nextCircled) {
        nextExps = prev.experiments.filter((e) => e.id !== id);
      }

      return { ...prev, brainstormItems: nextItems, experiments: nextExps };
    });
  };

  const handleDeleteBrainstorm = (id: string) => {
    setSession((prev) => ({
      ...prev,
      brainstormItems: prev.brainstormItems.filter((b) => b.id !== id),
      experiments: prev.experiments.filter((e) => e.id !== id),
    }));
  };

  const handleUpdateExperiment = (id: string, patch: Partial<RoadmapExperiment>) => {
    setSession((prev) => ({
      ...prev,
      experiments: prev.experiments.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const handleToggleVetting = (id: string, key: keyof RoadmapExperiment['checks']) => {
    setSession((prev) => ({
      ...prev,
      experiments: prev.experiments.map((e) =>
        e.id === id ? { ...e, checks: { ...e.checks, [key]: !e.checks[key] } } : e,
      ),
    }));
  };

  const handleReset = () => {
    clearSession();
    setSession(createInitialSession());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadDemo = () => {
    sfx.play('fan');
    setSession(createDemoSession());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTools = () => {
    if (onNavigate) {
      onNavigate('/tools' as RoutePath);
    } else {
      window.history.pushState({}, '', '/tools');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const hasTopFive = session.topFive.length === 5;
  const stageIdx = STAGES.findIndex((s) => s.id === session.stage);
  const hasPaidAccess = getUnlockedTier() !== 'free';

  if (!fullDeckActive) {
    return (
      <div className="min-h-[calc(100vh-4rem)] table-surface">
        <StageTasteDemo
          onOpenModal={onOpenModal}
          onUnlockPreview={() => {
            sfx.play('boxOpen');
            setFullDeckActive(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] table-surface">
      {/* Stripe Post-Checkout Unlock Banner */}
      {unlockNotice && (
        <div className="no-print border-b border-[#85B82F]/35 bg-[#85B82F]/15 px-4 py-2.5">
          <div className="mx-auto max-w-6xl flex items-center justify-between gap-3 text-xs sm:text-sm text-[#dcf5b3]">
            <span className="inline-flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#85B82F] shrink-0" />
              {unlockNotice}
            </span>
            <button
              type="button"
              onClick={() => setUnlockNotice(null)}
              className="text-slate-300 hover:text-white cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Top Exercise Bar (Stepper + Sound + Demo + Reset) */}
      {session.stage !== 'box' && (
        <div className="no-print border-b border-white/8 bg-[#071626]/75 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto">
              {STAGES.map((st, idx) => {
                const active = st.id === session.stage;
                const reachable = idx === 0 || (idx >= 1 && hasTopFive);
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={!reachable}
                    onClick={() => {
                      setSession((prev) => ({ ...prev, stage: st.id }));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors shrink-0 ${
                      active
                        ? 'bg-[#f08d27] text-[#081b2e] font-semibold'
                        : reachable
                          ? idx < stageIdx
                            ? 'text-slate-200 hover:bg-white/10 cursor-pointer'
                            : 'text-slate-300 hover:bg-white/10 cursor-pointer'
                          : 'text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <span className="hidden sm:inline">{st.label}</span>
                    <span className="sm:hidden">{st.short}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleOpenTools}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:text-white hover:border-[#f08d27]/50 hover:bg-white/10 cursor-pointer"
                title="Open the Tools workspace with your Top 5"
              >
                <Wrench className="w-3 h-3 text-[#f08d27]" />
                <span>Tools</span>
              </button>
              <button
                type="button"
                onClick={() => setFullDeckActive(false)}
                className="hidden md:inline-flex items-center gap-1 rounded-full border border-white/12 px-2.5 py-1 text-[11px] font-mono text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                title="Switch back to the free 10-card sample"
              >
                10-Card Sample
              </button>
              <button
                type="button"
                onClick={toggleSound}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:bg-white/10 cursor-pointer"
                title="Toggle card sound effects"
              >
                {soundOn ? <Volume2 className="w-3.5 h-3.5 text-[#f08d27]" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{soundOn ? 'Sound' : 'Muted'}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 px-2.5 py-1 text-[11px] font-mono text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                title="Start over from the box"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 0: OPEN THE BOX */}
      {session.stage === 'box' && (
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-6 flex justify-center"
            >
              <DeckBox3D onOpen={() => openDeck(session.mode)} opening={openingBox} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="lg:col-span-6 space-y-6 text-center lg:text-left"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f08d27]">
                  {hasPaidAccess
                    ? 'Full 50-Card Deck · ~15 Minutes · Saved on This Device'
                    : 'Full 50-Card Deck Preview · ~15 Minutes · No Sign-In'}
                </span>
                <h1 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  What matters most in your career right now?
                </h1>
                <p className="mt-3 text-base text-slate-300 leading-relaxed">
                  Sort 50 cards across 5 categories, stack your Top 5 drivers, map what&apos;s met
                  and unmet today, and put together a 1-page Career Roadmap. Everything stays
                  private on your device.
                </p>
              </div>

              {/* Mode Selector */}
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0">
                <button
                  type="button"
                  onClick={() => setSession((prev) => ({ ...prev, mode: 'solo' }))}
                  className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    session.mode === 'solo'
                      ? 'border-[#f08d27] bg-[#f08d27]/12 text-white'
                      : 'border-white/12 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <User className="w-4 h-4 text-[#f08d27] mb-1.5" />
                  <div className="text-sm font-semibold">Solo reflection</div>
                  <div className="text-[11px] text-slate-400">Sort at your own pace</div>
                </button>
                <button
                  type="button"
                  onClick={() => setSession((prev) => ({ ...prev, mode: 'partner' }))}
                  className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    session.mode === 'partner'
                      ? 'border-[#f08d27] bg-[#f08d27]/12 text-white'
                      : 'border-white/12 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <Users className="w-4 h-4 text-[#f08d27] mb-1.5" />
                  <div className="text-sm font-semibold">With a partner</div>
                  <div className="text-[11px] text-slate-400">30 to 45 min 1:1, mentor, or Zoom</div>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => openDeck(session.mode)}
                  className="rounded-full bg-[#f08d27] px-7 py-3.5 text-sm font-semibold text-[#081b2e] shadow-lg hover:bg-[#ff9f3c] transition-colors cursor-pointer"
                >
                  Open the 50-card deck
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-[#64d9ff]" />
                  Preview completed map
                </button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-4 text-xs font-mono text-slate-400">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer"
                >
                  {soundOn ? <Volume2 className="w-3.5 h-3.5 text-[#f08d27]" /> : <VolumeX className="w-3.5 h-3.5" />}
                  Card sounds: {soundOn ? 'on' : 'muted'}
                </button>
                <span>·</span>
                <span>Saved locally, no sign-in needed</span>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* STAGE 1: PICK 3 PER CATEGORY */}
      {session.stage === 'select' && (
        <StageSelectDrivers
          roundIndex={session.roundIndex}
          selectedByCategory={session.selectedByCategory}
          customCards={session.customCards}
          onAddCustomCard={handleAddCustomCard}
          onToggleCard={handleToggleCard}
          onChangeRound={(nextRound) => {
            setSession((prev) => ({ ...prev, roundIndex: nextRound }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onFinishSelection={handleFinishSelection}
        />
      )}

      {/* STAGE 2: NARROW & STACK TO TOP 5 */}
      {session.stage === 'narrow' && (
        <StageNarrowTopFive
          topFive={session.topFive}
          customCards={session.customCards}
          drawPile={session.drawPile}
          currentDrawId={session.currentDrawId}
          discardedIds={session.discardedIds}
          onDrawNext={handleDrawNext}
          onSwap={handleSwap}
          onStackUnder={handleStackUnder}
          onDiscardCurrent={handleDiscardCurrent}
          onPromoteFromStack={handlePromoteFromStack}
          onUnstackCard={handleUnstackCard}
          onRescueDiscard={handleRescueDiscard}
          onUndoNarrow={handleUndoNarrow}
          canUndoNarrow={narrowHistory.length > 0}
          onBackToSelect={() => setSession((prev) => ({ ...prev, stage: 'select' }))}
          onContinueToNeeds={() => {
            setSession((prev) => ({ ...prev, stage: 'needs' }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* STAGE 3: NEEDS MET <-> NEEDS NOT MET */}
      {session.stage === 'needs' && (
        <StageNeedsMap
          session={session}
          onUpdateScore={handleUpdateScore}
          onStartLiveRoom={handleStartLiveRoom}
          liveStatus={liveStatus}
          livePeers={livePeers}
          onBackToNarrow={() => setSession((prev) => ({ ...prev, stage: 'narrow' }))}
          onContinueToConversation={() => {
            setSession((prev) => ({ ...prev, stage: 'conversation' }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* STAGE 4: PAST • FUTURE • PRESENT CONVERSATION */}
      {session.stage === 'conversation' && (
        <StageConversation
          session={session}
          onUpdateNote={handleUpdateNote}
          onSpotlightChange={setSpotlightIdx}
          onBackToNeeds={() => setSession((prev) => ({ ...prev, stage: 'needs' }))}
          onContinueToRoadmap={() => {
            setSession((prev) => ({ ...prev, stage: 'roadmap' }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* STAGE 5: 1-PAGE CAREER ROADMAP */}
      {session.stage === 'roadmap' && (
        <StageRoadmap
          session={session}
          onUpdateWhy={(whySentence) => setSession((prev) => ({ ...prev, whySentence }))}
          onAddBrainstorm={handleAddBrainstorm}
          onToggleCircle={handleToggleCircle}
          onDeleteBrainstorm={handleDeleteBrainstorm}
          onUpdateExperiment={handleUpdateExperiment}
          onToggleVetting={handleToggleVetting}
          onBackToConversation={() => setSession((prev) => ({ ...prev, stage: 'conversation' }))}
          onOpenTools={handleOpenTools}
        />
      )}
    </div>
  );
}
