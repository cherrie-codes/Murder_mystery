import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Gavel,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CASE_SOLUTION,
  METHOD_OPTIONS,
  SUSPECT_OPTIONS,
} from '../data/caseBellwether';
import { Artifact3DId, ClueItem } from '../types/investigation';

interface AccuseModalProps {
  open: boolean;
  clues: ClueItem[];
  isSolved: boolean;
  elapsedSeconds: number;
  hintsUsed: number;
  discoveredArtifacts: Artifact3DId[];
  onClose: () => void;
  onAttemptSubmit: (solved: boolean) => void;
  onResetCase: () => void;
}

type VerdictState =
  | { status: 'idle' }
  | { status: 'solved' }
  | { status: 'insufficient'; matchedPillars: number; feedback: string };

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function AccuseModal({
  open,
  clues,
  isSolved,
  elapsedSeconds,
  hintsUsed,
  discoveredArtifacts,
  onClose,
  onAttemptSubmit,
  onResetCase,
}: AccuseModalProps) {
  const [selectedSuspect, setSelectedSuspect] = useState<string>(
    isSolved ? CASE_SOLUTION.culpritId : ''
  );
  const [selectedMethod, setSelectedMethod] = useState<string>(
    isSolved ? CASE_SOLUTION.methodId : ''
  );
  const [selectedClues, setSelectedClues] = useState<string[]>(
    isSolved ? [...CASE_SOLUTION.contradictionClueIds] : []
  );
  const [verdict, setVerdict] = useState<VerdictState>(
    isSolved ? { status: 'solved' } : { status: 'idle' }
  );

  const toggleClue = (id: string) => {
    setSelectedClues((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const canSubmit =
    selectedSuspect !== '' &&
    selectedMethod !== '' &&
    selectedClues.length === 2;

  const handleSubmit = () => {
    if (!canSubmit) return;

    const culpritCorrect = selectedSuspect === CASE_SOLUTION.culpritId;
    const methodCorrect = selectedMethod === CASE_SOLUTION.methodId;
    const contradictionsCorrect =
      CASE_SOLUTION.contradictionClueIds.every((id) =>
        selectedClues.includes(id)
      ) && selectedClues.length === 2;

    const matchedPillars =
      (culpritCorrect ? 1 : 0) +
      (methodCorrect ? 1 : 0) +
      (contradictionsCorrect ? 1 : 0);

    if (matchedPillars === 3) {
      setVerdict({ status: 'solved' });
      onAttemptSubmit(true);
      return;
    }

    const hints: string[] = [];
    if (!culpritCorrect) {
      hints.push('Check the names found under UV light on the 3D objects.');
    }
    if (!methodCorrect) {
      hints.push('Check how the victim was drugged and how the bell rang late.');
    }
    if (!contradictionsCorrect) {
      hints.push('Pick the two clues that break the 23:42 bell alibi.');
    }

    setVerdict({
      status: 'insufficient',
      matchedPillars,
      feedback: `${matchedPillars} of 3 parts correct. ${hints[0] ?? ''}`,
    });
    onAttemptSubmit(false);
  };

  const showingSolvedScreen = isSolved || verdict.status === 'solved';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070A]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-white/15 bg-gradient-to-b from-[#162038] to-[#111827] shadow-[0_36px_96px_rgba(0,0,0,0.96)]"
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#DC2626]">
                  <Gavel className="h-3.5 w-3.5" />
                  <span>Final Deduction &amp; Indictment</span>
                </div>
                <h2 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  Submit Case #042 Findings
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close accusation modal"
                className="rounded-sm border border-white/15 bg-[#0D0E14]/80 p-1.5 text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {showingSolvedScreen ? (
                <div className="space-y-6">
                  {/* Dramatic Gothic CASE SOLVED Stamp */}
                  <div className="flex flex-col items-center justify-center rounded-sm border border-[#DC2626]/40 bg-[#0D0E14]/85 px-6 py-8 text-center">
                    <motion.div
                      initial={{ scale: 2.3, opacity: 0, rotate: -14 }}
                      animate={{ scale: 1, opacity: 1, rotate: -4 }}
                      transition={{
                        type: 'spring',
                        stiffness: 480,
                        damping: 22,
                        mass: 1.1,
                      }}
                      className="inline-flex items-center gap-3 rounded-sm border-2 border-[#DC2626] bg-[#450A0A]/80 px-6 py-3 shadow-[0_0_40px_rgba(220,38,38,0.45)]"
                    >
                      <ShieldCheck className="h-6 w-6 text-[#F8FAFC]" />
                      <span className="font-display text-2xl font-bold tracking-[0.26em] text-[#F8FAFC]">
                        CASE SOLVED
                      </span>
                    </motion.div>

                    <h3 className="mt-6 font-display text-lg font-semibold text-[#F8FAFC]">
                      {CASE_SOLUTION.epilogueTitle}
                    </h3>
                    <p className="mt-2 max-w-xl font-editorial text-[14.5px] leading-relaxed text-[#CBD5E1]">
                      {CASE_SOLUTION.epilogueNarrative}
                    </p>

                    {/* Case Summary Stats */}
                    <div className="mt-6 grid w-full max-w-lg grid-cols-3 gap-3 font-mono text-[11px]">
                      <div className="rounded-sm border border-white/10 bg-[#111827] px-3 py-2.5">
                        <div className="text-[9.5px] text-[#94A3B8]">TIME ELAPSED</div>
                        <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                          {formatDuration(elapsedSeconds)}
                        </div>
                      </div>
                      <div className="rounded-sm border border-white/10 bg-[#111827] px-3 py-2.5">
                        <div className="text-[9.5px] text-[#94A3B8]">HINTS UNSEALED</div>
                        <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                          {hintsUsed} / 3
                        </div>
                      </div>
                      <div className="rounded-sm border border-white/10 bg-[#111827] px-3 py-2.5">
                        <div className="text-[9.5px] text-[#94A3B8]">3D UV TRACES</div>
                        <div className="mt-1 text-sm font-semibold text-[#DC2626]">
                          {discoveredArtifacts.length} / 3
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setVerdict({ status: 'idle' });
                        setSelectedSuspect('');
                        setSelectedMethod('');
                        setSelectedClues([]);
                        onResetCase();
                      }}
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#0D0E14] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Replay Mystery
                    </button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-sm border border-[#DC2626] bg-[#991B1B]/75 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F8FAFC] transition hover:bg-[#DC2626]"
                    >
                      Return to Board
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Insufficient Evidence Banner with Slam Stamp */}
                  <AnimatePresence>
                    {verdict.status === 'insufficient' && (
                      <motion.div
                        key={`fail-${verdict.matchedPillars}-${verdict.feedback}`}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="rounded-sm border border-[#DC2626]/70 bg-[#450A0A]/55 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <motion.div
                            initial={{ scale: 1.8, rotate: 6 }}
                            animate={{ scale: 1, rotate: -1 }}
                            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                            className="inline-flex items-center gap-2 rounded-sm border border-[#DC2626] bg-[#0D0E14]/90 px-3 py-1 font-display text-xs font-bold tracking-[0.2em] text-[#FCA5A5]"
                          >
                            <AlertTriangle className="h-3.5 w-3.5 text-[#DC2626]" />
                            INSUFFICIENT EVIDENCE
                          </motion.div>
                          <span className="font-mono text-[10.5px] text-[#FCA5A5]">
                            PILLARS CONFIRMED: {verdict.matchedPillars} / 3
                          </span>
                        </div>
                        <p className="mt-2 font-sans text-xs leading-relaxed text-[#CBD5E1]">
                          {verdict.feedback}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 1. Culprit Selection */}
                  <div>
                    <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#94A3B8]">
                      I. Pick the Killer
                    </h3>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {SUSPECT_OPTIONS.map((suspect) => {
                        const active = selectedSuspect === suspect.id;
                        return (
                          <button
                            key={suspect.id}
                            type="button"
                            onClick={() => {
                              setSelectedSuspect(suspect.id);
                              if (verdict.status === 'insufficient') {
                                setVerdict({ status: 'idle' });
                              }
                            }}
                            className={[
                              'rounded-sm border p-3.5 text-left transition',
                              active
                                ? 'border-[#DC2626] bg-[#450A0A]/45 shadow-[0_0_20px_rgba(153,27,27,0.3)]'
                                : 'border-white/15 bg-[#0D0E14]/75 hover:border-white/30',
                            ].join(' ')}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-semibold text-[#F8FAFC]">
                                {suspect.name}
                              </span>
                              {active && (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
                              )}
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] text-[#DC2626]/90">
                              {suspect.role}
                            </div>
                            <p className="mt-2 font-sans text-[11.5px] leading-snug text-[#94A3B8]">
                              {suspect.alibi}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Method / Weapon Selection */}
                  <div>
                    <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#94A3B8]">
                      II. Pick the Method
                    </h3>
                    <div className="mt-2.5 space-y-2">
                      {METHOD_OPTIONS.map((method) => {
                        const active = selectedMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => {
                              setSelectedMethod(method.id);
                              if (verdict.status === 'insufficient') {
                                setVerdict({ status: 'idle' });
                              }
                            }}
                            className={[
                              'flex w-full items-start justify-between gap-3 rounded-sm border p-3.5 text-left transition',
                              active
                                ? 'border-[#DC2626] bg-[#450A0A]/45 shadow-[0_0_20px_rgba(153,27,27,0.3)]'
                                : 'border-white/15 bg-[#0D0E14]/75 hover:border-white/30',
                            ].join(' ')}
                          >
                            <div>
                              <div className="font-display text-[13.5px] font-semibold text-[#F8FAFC]">
                                {method.title}
                              </div>
                              <p className="mt-1 font-sans text-xs text-[#94A3B8]">
                                {method.description}
                              </p>
                            </div>
                            {active && (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Key Contradiction Clues (Select 2) */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#94A3B8]">
                        III. Pick 2 Key Contradictions ({selectedClues.length}/2)
                      </h3>
                      <span className="font-mono text-[10px] text-[#94A3B8]">
                        Clues breaking the 23:42 alibi
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {clues.map((clue) => {
                        const active = selectedClues.includes(clue.id);
                        return (
                          <button
                            key={clue.id}
                            type="button"
                            onClick={() => {
                              toggleClue(clue.id);
                              if (verdict.status === 'insufficient') {
                                setVerdict({ status: 'idle' });
                              }
                            }}
                            className={[
                              'flex items-center justify-between gap-2 rounded-sm border px-3 py-2.5 text-left transition',
                              active
                                ? 'border-[#DC2626] bg-[#450A0A]/45 text-[#F8FAFC]'
                                : 'border-white/10 bg-[#0D0E14]/75 text-[#CBD5E1] hover:border-white/25',
                            ].join(' ')}
                          >
                            <div className="min-w-0">
                              <span className="font-mono text-[10px] text-[#DC2626]">
                                {clue.code}
                              </span>
                              <div className="truncate font-display text-[13px]">
                                {clue.title}
                              </div>
                            </div>
                            <span
                              className={[
                                'h-3.5 w-3.5 shrink-0 rounded-[2px] border transition',
                                active
                                  ? 'border-[#DC2626] bg-[#DC2626]'
                                  : 'border-white/25 bg-transparent',
                              ].join(' ')}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Submit */}
            {!showingSolvedScreen && (
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0D0E14]/90 px-6 py-4">
                <span className="font-mono text-[10.5px] text-[#94A3B8]">
                  {canSubmit
                    ? 'Ready to submit.'
                    : 'Choose 1 killer, 1 method, and 2 clues.'}
                </span>

                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#DC2626] bg-gradient-to-b from-[#DC2626] to-[#991B1B] px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8FAFC] shadow-[0_0_24px_rgba(220,38,38,0.45)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  <Gavel className="h-3.5 w-3.5" />
                  Issue Accusation
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
