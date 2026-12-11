import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Lock, Sparkles, X } from 'lucide-react';
import { CASE_HINTS } from '../data/caseBellwether';

interface HintDrawerProps {
  open: boolean;
  unlockedHints: number[];
  onClose: () => void;
  onUnlockHint: (level: number) => void;
}

export function HintDrawer({
  open,
  unlockedHints,
  onClose,
  onUnlockHint,
}: HintDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          key="hint-drawer"
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          className="fixed bottom-4 right-4 top-[76px] z-40 flex w-[380px] max-w-[calc(100vw-2rem)] flex-col rounded-sm border border-white/15 bg-[#111827]/96 shadow-[0_24px_64px_rgba(0,0,0,0.94)] backdrop-blur-xl"
        >
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-3 border-b border-white/10 p-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#DC2626]">
                <Flame className="h-3.5 w-3.5" />
                <span>Hints · {unlockedHints.length} / 3 Open</span>
              </div>
              <h2 className="mt-1 font-display text-lg font-semibold text-[#F8FAFC]">
                Case Hints
              </h2>
              <p className="mt-0.5 font-sans text-xs text-[#94A3B8]">
                Break each wax seal in order if you get stuck.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close hints drawer"
              className="rounded-sm border border-white/15 bg-[#0D0E14]/80 p-1.5 text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 3 Progressive Hint Cards */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {CASE_HINTS.map((hint) => {
              const isUnlocked = unlockedHints.includes(hint.level);
              const canUnlock =
                hint.level === 1 || unlockedHints.includes(hint.level - 1);

              return (
                <div
                  key={hint.level}
                  className={[
                    'relative overflow-hidden rounded-sm border p-4 transition-colors duration-300',
                    isUnlocked
                      ? 'border-[#DC2626]/55 bg-gradient-to-b from-[#162038]/90 to-[#0D0E14]/95 shadow-[0_10px_28px_rgba(0,0,0,0.75)]'
                      : 'border-white/10 bg-[#0D0E14]/80',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#DC2626]">
                      Hint {hint.roman} · {hint.title}
                    </span>
                    {isUnlocked ? (
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#94A3B8]">
                        Unsealed
                      </span>
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-[#94A3B8]" />
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {isUnlocked ? (
                      <motion.div
                        key={`unlocked-${hint.level}`}
                        initial={{ opacity: 0, filter: 'blur(6px)', y: 4 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-3"
                      >
                        <p className="font-editorial text-[13.5px] leading-relaxed text-[#CBD5E1]">
                          {hint.body}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`locked-${hint.level}`}
                        exit={{ opacity: 0, scale: 0.94 }}
                        className="mt-3 flex flex-col items-center justify-center rounded-sm border border-dashed border-white/10 bg-[#111827]/50 px-4 py-5 text-center"
                      >
                        {/* Tactile Crimson Wax Seal */}
                        <motion.button
                          type="button"
                          disabled={!canUnlock}
                          whileHover={canUnlock ? { scale: 1.08, rotate: -4 } : undefined}
                          whileTap={canUnlock ? { scale: 0.92 } : undefined}
                          onClick={() => onUnlockHint(hint.level)}
                          className={[
                            'group relative flex h-12 w-12 items-center justify-center rounded-full border transition',
                            canUnlock
                              ? 'cursor-pointer border-[#F8FAFC]/50 bg-gradient-to-br from-[#DC2626] via-[#991B1B] to-[#450A0A] shadow-[0_0_22px_rgba(220,38,38,0.55)] hover:shadow-[0_0_30px_rgba(220,38,38,0.85)]'
                              : 'cursor-not-allowed border-white/15 bg-[#1E293B]/60 opacity-50',
                          ].join(' ')}
                        >
                          <span className="font-display text-sm font-bold text-[#F8FAFC]">
                            {hint.roman}
                          </span>
                          {canUnlock && (
                            <span className="absolute inset-0 animate-ping rounded-full border border-[#DC2626]/50 opacity-35" />
                          )}
                        </motion.button>

                        <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#CBD5E1]">
                          {canUnlock
                            ? 'Break Wax Seal to Reveal'
                            : `Unseal Hint ${hint.level === 2 ? 'I' : 'II'} First`}
                        </p>
                        {canUnlock && (
                          <button
                            type="button"
                            onClick={() => onUnlockHint(hint.level)}
                            className="mt-2 inline-flex items-center gap-1.5 rounded-sm border border-[#DC2626]/55 bg-[#450A0A]/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8FAFC] transition hover:bg-[#991B1B]/75"
                          >
                            <Sparkles className="h-3 w-3 text-[#DC2626]" />
                            Break Seal {hint.roman}
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
