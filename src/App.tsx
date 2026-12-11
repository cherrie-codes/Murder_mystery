import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, motionValue, MotionValue } from 'framer-motion';
import { AccuseModal } from './components/AccuseModal';
import { AtmosphereLayer } from './components/AtmosphereLayer';
import { CaseBriefModal } from './components/CaseBriefModal';
import { ClueCard } from './components/ClueCard';
import { CoverPage } from './components/CoverPage';
import { DossierDrawer } from './components/DossierDrawer';
import { Evidence3DModal } from './components/Evidence3DModal';
import { FieldManualModal } from './components/FieldManualModal';
import { HintDrawer } from './components/HintDrawer';
import { MotionPoint, RedStringLayer } from './components/RedStringLayer';
import { TopBar } from './components/TopBar';
import {
  CASE_METADATA,
  INITIAL_CLUES,
  INITIAL_CONNECTIONS,
} from './data/caseBellwether';
import {
  Artifact3DId,
  ClueItem,
  StringConnection,
} from './types/investigation';
import {
  clearInvestigationState,
  loadInvestigationState,
  saveInvestigationState,
} from './utils/storage';

function computeResponsivePositions(
  clues: ClueItem[],
  width: number,
  height: number
): Record<string, { x: number; y: number }> {
  const safeW = Math.max(width, 960);
  const safeH = Math.max(height, 640);
  const scaleX = Math.min(1.08, Math.max(0.76, (safeW - 80) / 1180));
  const scaleY = Math.min(1.08, Math.max(0.78, (safeH - 120) / 620));

  const out: Record<string, { x: number; y: number }> = {};
  for (const clue of clues) {
    out[clue.id] = {
      x: Math.round(clue.defaultPosition.x * scaleX),
      y: Math.round(clue.defaultPosition.y * scaleY),
    };
  }
  return out;
}

export function App() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const savedInitial = useMemo(() => loadInvestigationState(), []);

  const [clues] = useState<ClueItem[]>(INITIAL_CLUES);
  const [showCover, setShowCover] = useState(true);
  const [cluePositions, setCluePositions] = useState<
    Record<string, { x: number; y: number }>
  >(() => {
    if (savedInitial?.cluePositions) return savedInitial.cluePositions;
    return computeResponsivePositions(
      INITIAL_CLUES,
      typeof window !== 'undefined' ? window.innerWidth : 1280,
      typeof window !== 'undefined' ? window.innerHeight - 64 : 740
    );
  });

  const [connections, setConnections] = useState<StringConnection[]>(
    () => savedInitial?.connections ?? INITIAL_CONNECTIONS
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    () => savedInitial?.elapsedSeconds ?? 0
  );
  const [unlockedHints, setUnlockedHints] = useState<number[]>(
    () => savedInitial?.unlockedHints ?? []
  );
  const [discoveredArtifacts, setDiscoveredArtifacts] = useState<
    Artifact3DId[]
  >(() => savedInitial?.discoveredArtifacts ?? []);
  const [isSolved, setIsSolved] = useState<boolean>(
    () => savedInitial?.isSolved ?? false
  );
  const [accusationAttempts, setAccusationAttempts] = useState<number>(
    () => savedInitial?.accusationAttempts ?? 0
  );

  const [selectedClueId, setSelectedClueId] = useState<string | null>(null);
  const [inspectedClueId, setInspectedClueId] = useState<string | null>(null);
  const [active3DArtifactId, setActive3DArtifactId] =
    useState<Artifact3DId | null>(null);
  const [isConnectMode, setIsConnectMode] = useState(false);
  const [threadSourceId, setThreadSourceId] = useState<string | null>(null);
  const [showBriefing, setShowBriefing] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showAccuse, setShowAccuse] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [zOrder, setZOrder] = useState<string[]>(() =>
    INITIAL_CLUES.map((c) => c.id)
  );

  // Persistent MotionValue registry so clue cards and red strings stay locked at 60fps
  const pointMapRef = useRef<Map<string, MotionPoint> | null>(null);
  if (!pointMapRef.current) {
    const map = new Map<string, MotionPoint>();
    for (const clue of INITIAL_CLUES) {
      const pos = cluePositions[clue.id] ?? clue.defaultPosition;
      map.set(clue.id, {
        x: motionValue(pos.x),
        y: motionValue(pos.y),
      });
    }
    pointMapRef.current = map;
  }

  const cursorXRef = useRef<MotionValue<number>>(motionValue(640));
  const cursorYRef = useRef<MotionValue<number>>(motionValue(360));

  const showToast = useCallback((message: string) => {
    setStatusNotice(message);
  }, []);

  useEffect(() => {
    if (!statusNotice) return;
    const timer = window.setTimeout(() => setStatusNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  // Live Case Timer: ticks while investigating on the board and not yet solved
  useEffect(() => {
    if (showCover || isSolved) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isSolved, showCover]);

  // Persist investigation progress to localStorage
  useEffect(() => {
    saveInvestigationState({
      version: 1,
      cluePositions,
      connections,
      elapsedSeconds,
      unlockedHints,
      discoveredArtifacts,
      isSolved,
      accusationAttempts,
      solvedAtElapsed: isSolved ? elapsedSeconds : undefined,
    });
  }, [
    accusationAttempts,
    cluePositions,
    connections,
    discoveredArtifacts,
    elapsedSeconds,
    isSolved,
    unlockedHints,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (active3DArtifactId) {
          setActive3DArtifactId(null);
        } else if (showManual) {
          setShowManual(false);
        } else if (showAccuse) {
          setShowAccuse(false);
        } else if (showBriefing) {
          setShowBriefing(false);
        } else if (showHints) {
          setShowHints(false);
        } else if (threadSourceId) {
          setThreadSourceId(null);
          showToast('Thread cancelled');
        } else if (isConnectMode) {
          setIsConnectMode(false);
        } else if (inspectedClueId) {
          setInspectedClueId(null);
        } else if (selectedClueId) {
          setSelectedClueId(null);
        }
      } else if (
        !showCover &&
        !active3DArtifactId &&
        !showAccuse &&
        !showManual &&
        (e.key === 'c' || e.key === 'C') &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        setIsConnectMode((prev) => {
          const next = !prev;
          if (!next) setThreadSourceId(null);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    active3DArtifactId,
    inspectedClueId,
    isConnectMode,
    selectedClueId,
    showAccuse,
    showBriefing,
    showCover,
    showHints,
    showManual,
    showToast,
    threadSourceId,
  ]);

  const bringToFront = useCallback((id: string) => {
    setZOrder((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((item) => item !== id), id];
    });
  }, []);

  const handleDragEndPersist = useCallback(
    (id: string, nextX: number, nextY: number) => {
      setCluePositions((prev) => ({
        ...prev,
        [id]: { x: Math.round(nextX), y: Math.round(nextY) },
      }));
    },
    []
  );

  const handlePinClick = useCallback(
    (clueId: string) => {
      if (!threadSourceId) {
        setIsConnectMode(true);
        setThreadSourceId(clueId);
        const source = clues.find((c) => c.id === clueId);
        if (source) {
          cursorXRef.current.set(
            (pointMapRef.current?.get(clueId)?.x.get() ?? 0) + 144
          );
          cursorYRef.current.set(
            (pointMapRef.current?.get(clueId)?.y.get() ?? 0) + 14
          );
          showToast(`Thread anchored at ${source.code} — select target pin`);
        }
        return;
      }

      if (threadSourceId === clueId) {
        setThreadSourceId(null);
        showToast('Origin pin released');
        return;
      }

      const alreadyLinked = connections.some(
        (conn) =>
          (conn.fromId === threadSourceId && conn.toId === clueId) ||
          (conn.fromId === clueId && conn.toId === threadSourceId)
      );

      if (alreadyLinked) {
        setThreadSourceId(null);
        showToast('Exhibits already linked by crimson thread');
        return;
      }

      const fromClue = clues.find((c) => c.id === threadSourceId);
      const toClue = clues.find((c) => c.id === clueId);

      const newConnection: StringConnection = {
        id: `conn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        fromId: threadSourceId,
        toId: clueId,
        label:
          fromClue && toClue
            ? `${fromClue.code} ↔ ${toClue.code}`
            : 'Investigator Link',
      };

      setConnections((prev) => [...prev, newConnection]);
      setThreadSourceId(null);
      setIsConnectMode(false);
      if (fromClue && toClue) {
        showToast(`Linked ${fromClue.code} to ${toClue.code}`);
      }
    },
    [clues, connections, showToast, threadSourceId]
  );

  const handleSeverConnection = useCallback(
    (connectionId: string) => {
      setConnections((prev) => prev.filter((c) => c.id !== connectionId));
      showToast('Crimson thread severed');
    },
    [showToast]
  );

  const handleClearConnections = useCallback(() => {
    setConnections([]);
    setThreadSourceId(null);
    showToast('All board threads severed');
  }, [showToast]);

  const handleResetBoard = useCallback(() => {
    const rect = boardRef.current?.getBoundingClientRect();
    const coords = computeResponsivePositions(
      clues,
      rect?.width ?? window.innerWidth,
      rect?.height ?? window.innerHeight - 64
    );

    for (const clue of clues) {
      const point = pointMapRef.current?.get(clue.id);
      const target = coords[clue.id] ?? clue.defaultPosition;
      if (point) {
        point.x.set(target.x);
        point.y.set(target.y);
      }
    }

    setCluePositions(coords);
    setConnections(INITIAL_CONNECTIONS);
    setSelectedClueId(null);
    setInspectedClueId(null);
    setThreadSourceId(null);
    setIsConnectMode(false);
    showToast('Board layout & canonical threads restored');
  }, [clues, showToast]);

  const handleResetFullCase = useCallback(() => {
    clearInvestigationState();
    handleResetBoard();
    setElapsedSeconds(0);
    setUnlockedHints([]);
    setDiscoveredArtifacts([]);
    setIsSolved(false);
    setAccusationAttempts(0);
    showToast('Fresh inquiry initialized');
  }, [handleResetBoard, showToast]);

  const handleDiscoverArtifact = useCallback(
    (artifactId: Artifact3DId) => {
      setDiscoveredArtifacts((prev) => {
        if (prev.includes(artifactId)) return prev;
        showToast('UV Forensic Trace logged to Dossier');
        return [...prev, artifactId];
      });
    },
    [showToast]
  );

  const handleUnlockHint = useCallback(
    (level: number) => {
      setUnlockedHints((prev) => {
        if (prev.includes(level)) return prev;
        showToast(`Wax Seal ${level === 1 ? 'I' : level === 2 ? 'II' : 'III'} broken`);
        return [...prev, level];
      });
    },
    [showToast]
  );

  const handleBoardPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const board = boardRef.current;
      if (!board) return;
      const rect = board.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      cursorXRef.current.set(relX);
      cursorYRef.current.set(relY);

      board.style.setProperty('--spotlight-x', `${relX.toFixed(0)}px`);
      board.style.setProperty('--spotlight-y', `${relY.toFixed(0)}px`);
    },
    []
  );

  const connectionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of clues) counts[c.id] = 0;
    for (const conn of connections) {
      counts[conn.fromId] = (counts[conn.fromId] ?? 0) + 1;
      counts[conn.toId] = (counts[conn.toId] ?? 0) + 1;
    }
    return counts;
  }, [clues, connections]);

  const inspectedClue = useMemo(
    () => clues.find((c) => c.id === inspectedClueId) ?? null,
    [clues, inspectedClueId]
  );

  const sourceClue = useMemo(
    () => clues.find((c) => c.id === threadSourceId) ?? null,
    [clues, threadSourceId]
  );

  const hasSavedProgress =
    elapsedSeconds > 0 ||
    unlockedHints.length > 0 ||
    discoveredArtifacts.length > 0 ||
    isSolved;

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#07070A] text-[#CBD5E1]">
      {/* Theatrical Gothic Cover Page Curtain */}
      <AnimatePresence>
        {showCover && (
          <CoverPage
            caseMeta={CASE_METADATA}
            hasSavedProgress={hasSavedProgress}
            elapsedSeconds={elapsedSeconds}
            isSolved={isSolved}
            onStartMystery={() => setShowCover(false)}
            onResetProgress={handleResetFullCase}
            onOpenManual={() => setShowManual(true)}
          />
        )}
      </AnimatePresence>

      {/* Main Investigation Workspace with subtle zoom-in reveal */}
      <motion.div
        animate={{
          scale: showCover ? 0.97 : 1,
          opacity: showCover ? 0.25 : 1,
        }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full w-full flex-col overflow-hidden"
      >
        <TopBar
          caseMeta={CASE_METADATA}
          connectionCount={connections.length}
          elapsedSeconds={elapsedSeconds}
          discovered3DCount={discoveredArtifacts.length}
          unlockedHintsCount={unlockedHints.length}
          isSolved={isSolved}
          isConnectMode={isConnectMode || threadSourceId !== null}
          sourceClueCode={sourceClue?.code}
          showBriefing={showBriefing}
          showHints={showHints}
          onReturnToCover={() => {
            setInspectedClueId(null);
            setShowHints(false);
            setShowCover(true);
          }}
          onToggleConnectMode={() => {
            setIsConnectMode((prev) => {
              const next = !prev;
              if (!next) setThreadSourceId(null);
              return next;
            });
          }}
          onOpen3DModal={() => setActive3DArtifactId('watch')}
          onToggleHints={() => {
            setInspectedClueId(null);
            setShowHints((prev) => !prev);
          }}
          onOpenAccuse={() => setShowAccuse(true)}
          onOpenManual={() => setShowManual(true)}
          onToggleBriefing={() => setShowBriefing((prev) => !prev)}
          onClearConnections={handleClearConnections}
          onResetBoard={handleResetBoard}
        />

        {/* Main Investigation Obsidian Board */}
        <main
          ref={boardRef}
          onPointerMove={handleBoardPointerMove}
          onClick={() => {
            if (threadSourceId) {
              setThreadSourceId(null);
              showToast('Thread cancelled');
              return;
            }
            setSelectedClueId(null);
          }}
          className={[
            'obsidian-board-surface relative flex-1 overflow-hidden',
            isConnectMode || threadSourceId ? 'cursor-crosshair' : 'cursor-default',
          ].join(' ')}
        >
          <AtmosphereLayer />

          {pointMapRef.current && (
            <RedStringLayer
              connections={connections}
              pointMap={pointMapRef.current}
              selectedClueId={selectedClueId}
              threadSourceId={threadSourceId}
              cursorX={cursorXRef.current}
              cursorY={cursorYRef.current}
              onSeverConnection={handleSeverConnection}
            />
          )}

          {/* Draggable Evidence Clue Cards */}
          <div className="relative z-30 h-full w-full">
            {clues.map((clue) => {
              const point = pointMapRef.current?.get(clue.id);
              if (!point) return null;

              const zIdx = 30 + Math.max(0, zOrder.indexOf(clue.id));
              const is3DLogged = Boolean(
                clue.artifact3DId &&
                  discoveredArtifacts.includes(clue.artifact3DId)
              );

              return (
                <ClueCard
                  key={clue.id}
                  clue={clue}
                  x={point.x}
                  y={point.y}
                  boardRef={boardRef}
                  isSelected={selectedClueId === clue.id}
                  isThreadSource={threadSourceId === clue.id}
                  isConnectMode={isConnectMode || threadSourceId !== null}
                  connectionCount={connectionCounts[clue.id] ?? 0}
                  is3DLogged={is3DLogged}
                  zIndex={zIdx}
                  onFocus={bringToFront}
                  onSelect={(id) => setSelectedClueId(id)}
                  onInspect={(id) => {
                    setShowHints(false);
                    setSelectedClueId(id);
                    setInspectedClueId(id);
                  }}
                  onInspect3D={(artifactId) => setActive3DArtifactId(artifactId)}
                  onPinClick={handlePinClick}
                  onDragEndPersist={handleDragEndPersist}
                />
              );
            })}
          </div>

          {/* Bottom Forensic Legend & Active Status Pill */}
          <div className="pointer-events-none fixed bottom-4 left-4 z-40 flex flex-wrap items-center gap-3">
            <div className="rounded-sm border border-white/10 bg-[#0D0E14]/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#94A3B8] backdrop-blur-md">
              <span className="text-[#F8FAFC]">DRAG</span> CARDS{' '}
              <span className="mx-1.5 text-white/20">·</span>
              <span className="text-[#DC2626]">PINS</span> LINK{' '}
              <span className="mx-1.5 text-white/20">·</span>
              <span className="text-[#F8FAFC]">3D</span> UV SCAN
            </div>

            {statusNotice && (
              <div className="rounded-sm border border-[#DC2626]/55 bg-[#162038]/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8FAFC] shadow-[0_0_20px_rgba(153,27,27,0.45)] backdrop-blur-md">
                {statusNotice}
              </div>
            )}
          </div>
        </main>
      </motion.div>

      {/* Slide-Over Evidence Dossier Inspector */}
      <DossierDrawer
        clue={inspectedClue}
        allClues={clues}
        connections={connections}
        discoveredArtifacts={discoveredArtifacts}
        onClose={() => setInspectedClueId(null)}
        onStartThreadFrom={(id) => {
          setInspectedClueId(null);
          setIsConnectMode(true);
          setThreadSourceId(id);
          const source = clues.find((c) => c.id === id);
          if (source) {
            showToast(`Thread anchored at ${source.code} — select target pin`);
          }
        }}
        onSeverConnection={handleSeverConnection}
        onSelectClue={(id) => {
          setSelectedClueId(id);
          setInspectedClueId(id);
          bringToFront(id);
        }}
        onInspect3D={(artifactId) => setActive3DArtifactId(artifactId)}
      />

      {/* 3-Hint Progressive Wax-Seal Drawer */}
      <HintDrawer
        open={showHints}
        unlockedHints={unlockedHints}
        onClose={() => setShowHints(false)}
        onUnlockHint={handleUnlockHint}
      />

      {/* Interactive 3D Evidence Inspection Modal */}
      <Evidence3DModal
        activeArtifactId={active3DArtifactId}
        discoveredArtifacts={discoveredArtifacts}
        onClose={() => setActive3DArtifactId(null)}
        onSelectArtifact={(id) => setActive3DArtifactId(id)}
        onDiscoverArtifact={handleDiscoverArtifact}
      />

      {/* Final Deduction / Accuse Modal */}
      <AccuseModal
        open={showAccuse}
        clues={clues}
        isSolved={isSolved}
        elapsedSeconds={elapsedSeconds}
        hintsUsed={unlockedHints.length}
        discoveredArtifacts={discoveredArtifacts}
        onClose={() => setShowAccuse(false)}
        onAttemptSubmit={(solved) => {
          setAccusationAttempts((prev) => prev + 1);
          if (solved) {
            setIsSolved(true);
            showToast('Case #042 Solved — Warrant Issued');
          }
        }}
        onResetCase={handleResetFullCase}
      />

      {/* How to Play Detective Field Manual */}
      <FieldManualModal
        open={showManual}
        onClose={() => setShowManual(false)}
      />

      {/* Case Briefing Modal */}
      <CaseBriefModal
        open={showBriefing}
        caseMeta={CASE_METADATA}
        onClose={() => setShowBriefing(false)}
      />
    </div>
  );
}

export default App;
