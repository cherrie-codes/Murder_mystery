import {
  BookOpen,
  Box,
  Clock,
  Flame,
  Gavel,
  GitCommitHorizontal,
  HelpCircle,
  Home,
  RotateCcw,
  Scissors,
  ShieldCheck,
} from 'lucide-react';
import { CaseMetadata } from '../types/investigation';

interface TopBarProps {
  caseMeta: CaseMetadata;
  connectionCount: number;
  elapsedSeconds: number;
  discovered3DCount: number;
  unlockedHintsCount: number;
  isSolved: boolean;
  isConnectMode: boolean;
  sourceClueCode?: string;
  showBriefing: boolean;
  showHints: boolean;
  onReturnToCover: () => void;
  onToggleConnectMode: () => void;
  onOpen3DModal: () => void;
  onToggleHints: () => void;
  onOpenAccuse: () => void;
  onOpenManual: () => void;
  onToggleBriefing: () => void;
  onClearConnections: () => void;
  onResetBoard: () => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TopBar({
  caseMeta,
  connectionCount,
  elapsedSeconds,
  discovered3DCount,
  unlockedHintsCount,
  isSolved,
  isConnectMode,
  sourceClueCode,
  showBriefing,
  showHints,
  onReturnToCover,
  onToggleConnectMode,
  onOpen3DModal,
  onToggleHints,
  onOpenAccuse,
  onOpenManual,
  onToggleBriefing,
  onClearConnections,
  onResetBoard,
}: TopBarProps) {
  return (
    <header className="relative z-40 flex flex-wrap items-center justify-between gap-2.5 border-b border-white/15 bg-[#0D0E14]/94 px-4 py-2.5 backdrop-blur-md">
      {/* Left: Cover Return, Case Emblem & Gothic Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onReturnToCover}
          title="Return to Cover Page"
          className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-white/15 bg-[#111827]/90 px-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#CBD5E1] transition hover:border-[#DC2626]/60 hover:text-[#F8FAFC]"
        >
          <Home className="h-3.5 w-3.5 text-[#DC2626]" />
          <span className="hidden md:inline">Cover</span>
        </button>

        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#94A3B8]">
              <span className="text-[#DC2626]">{caseMeta.caseNumber}</span>
              <span className="text-white/20">//</span>
              <span className="hidden sm:inline">{caseMeta.dailyBadge}</span>
              {isSolved && (
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#DC2626]/65 bg-[#450A0A]/75 px-1.5 py-0.5 text-[9px] text-[#F8FAFC]">
                  <ShieldCheck className="h-2.5 w-2.5 text-[#DC2626]" />
                  SOLVED
                </span>
              )}
            </div>
            <h1 className="font-display text-base font-semibold tracking-wider text-[#F8FAFC] sm:text-lg">
              {caseMeta.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Right: Timer, 3D Optics, Hints, Thread Controls, Manual & Accuse */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {/* Live Case Timer */}
        <div className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-[#111827]/90 px-2.5 py-1.5 font-mono text-[11px] text-[#CBD5E1]">
          <Clock className="h-3.5 w-3.5 text-[#DC2626]" />
          <span>{formatTimer(elapsedSeconds)}</span>
          <span className="hidden text-white/15 xl:inline">|</span>
          <span className="hidden text-[#94A3B8] xl:inline">
            THREADS <strong className="text-[#DC2626]">{connectionCount}</strong>
          </span>
        </div>

        {/* Thread Mode Toggle */}
        <button
          type="button"
          onClick={onToggleConnectMode}
          className={[
            'inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition',
            isConnectMode
              ? 'border-[#DC2626] bg-[#991B1B]/55 text-[#F8FAFC] shadow-[0_0_18px_rgba(220,38,38,0.45)]'
              : 'border-white/15 bg-[#111827]/90 text-[#CBD5E1] hover:border-[#DC2626]/60 hover:text-[#F8FAFC]',
          ].join(' ')}
        >
          <GitCommitHorizontal className="h-3.5 w-3.5 text-[#DC2626]" />
          <span>
            {sourceClueCode
              ? `${sourceClueCode} → Pin`
              : isConnectMode
                ? 'Linking'
                : 'Thread (C)'}
          </span>
        </button>

        {/* 3D Exhibits Modal Button */}
        <button
          type="button"
          onClick={onOpen3DModal}
          className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#111827]/90 px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#CBD5E1] transition hover:border-[#DC2626]/65 hover:text-[#F8FAFC]"
        >
          <Box className="h-3.5 w-3.5 text-[#DC2626]" />
          <span>3D Exhibits</span>
          <span className="rounded-[2px] bg-[#162038] px-1 text-[9.5px] text-[#F8FAFC]">
            {discovered3DCount}/3
          </span>
        </button>

        {/* 3-Hint Drawer Button */}
        <button
          type="button"
          onClick={onToggleHints}
          className={[
            'inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition',
            showHints
              ? 'border-[#DC2626] bg-[#450A0A]/70 text-[#F8FAFC]'
              : 'border-white/15 bg-[#111827]/90 text-[#CBD5E1] hover:border-[#DC2626]/60 hover:text-[#F8FAFC]',
          ].join(' ')}
        >
          <Flame className="h-3.5 w-3.5 text-[#DC2626]" />
          <span>Hints</span>
          <span className="rounded-[2px] bg-[#162038] px-1 text-[9.5px] text-[#F8FAFC]">
            {unlockedHintsCount}/3
          </span>
        </button>

        {/* Case Brief */}
        <button
          type="button"
          onClick={onToggleBriefing}
          className={[
            'inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition',
            showBriefing
              ? 'border-white/35 bg-[#162038] text-[#F8FAFC]'
              : 'border-white/15 bg-[#111827]/90 text-[#CBD5E1] hover:border-white/30 hover:text-[#F8FAFC]',
          ].join(' ')}
        >
          <BookOpen className="h-3.5 w-3.5 text-[#94A3B8]" />
          <span className="hidden lg:inline">Brief</span>
        </button>

        {/* How to Play / Field Manual */}
        <button
          type="button"
          onClick={onOpenManual}
          title="How to Play — Detective Field Manual"
          className="inline-flex items-center gap-1 rounded-sm border border-white/15 bg-[#111827]/90 px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#CBD5E1] transition hover:border-white/35 hover:text-[#F8FAFC]"
        >
          <HelpCircle className="h-3.5 w-3.5 text-[#DC2626]" />
          <span className="hidden md:inline">How to Play</span>
        </button>

        {/* Sever All & Reset */}
        <button
          type="button"
          onClick={onClearConnections}
          disabled={connectionCount === 0}
          title="Sever all threads on board"
          className="inline-flex items-center gap-1 rounded-sm border border-white/15 bg-[#111827]/90 p-1.5 font-mono text-[10.5px] text-[#94A3B8] transition hover:border-[#DC2626]/60 hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Scissors className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onResetBoard}
          title="Reset board layout & threads"
          className="inline-flex items-center gap-1 rounded-sm border border-white/15 bg-[#111827]/90 p-1.5 font-mono text-[10.5px] text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        {/* Primary Accuse / Solve CTA */}
        <button
          type="button"
          onClick={onOpenAccuse}
          className="inline-flex items-center gap-1.5 rounded-sm border border-[#DC2626] bg-gradient-to-b from-[#DC2626] to-[#991B1B] px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F8FAFC] shadow-[0_0_20px_rgba(220,38,38,0.4)] transition hover:brightness-110"
        >
          <Gavel className="h-3.5 w-3.5" />
          <span>{isSolved ? 'Verdict' : 'Accuse'}</span>
        </button>
      </div>
    </header>
  );
}
