import { useEffect, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Flashlight,
  Gavel,
  GitCommitHorizontal,
  Move,
  X,
} from 'lucide-react';

interface FieldManualModalProps {
  open: boolean;
  onClose: () => void;
}

const CHAPTERS = [
  {
    id: 0,
    roman: 'I',
    title: 'Board & Clues',
    icon: Move,
    heading: 'Arrange Clue Cards',
    summary: 'Move cards around the board to group matching details.',
    bullets: [
      'Drag any card to move it around the board.',
      'Click Inspect to read full notes.',
      'Your layout saves automatically.',
    ],
  },
  {
    id: 1,
    roman: 'II',
    title: 'Red Strings',
    icon: GitCommitHorizontal,
    heading: 'Connect & Cut Strings',
    summary: 'Link related clues with red strings.',
    bullets: [
      'Click a red pin on one card, then click a second pin to link them.',
      'Click any red string to cut it.',
    ],
  },
  {
    id: 2,
    roman: 'III',
    title: '3D Objects',
    icon: Flashlight,
    heading: 'Inspect 3D Evidence',
    summary: 'Rotate 3D items and scan them with UV light.',
    bullets: [
      'Click 3D on marked cards (EV-01, EV-02, EV-05).',
      'Drag to spin 360° and scroll to zoom.',
      'Turn on UV Light to reveal hidden marks.',
    ],
  },
  {
    id: 3,
    roman: 'IV',
    title: 'Hints & Solve',
    icon: Gavel,
    heading: 'Use Hints & Solve',
    summary: 'Unlock hints if stuck, then submit your answer.',
    bullets: [
      'Open Hints to break up to 3 wax seals.',
      'Click Accuse to pick the killer, method, and 2 key clues.',
    ],
  },
];

function RedStringPreviewSvg() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const controls = animate(progress, [0, 1, 1, 0], {
      duration: 3.6,
      repeat: Infinity,
      ease: 'easeInOut',
    });
    return () => controls.stop();
  }, [progress]);

  return (
    <svg
      viewBox="0 0 360 150"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <motion.path
        d="M 74 44 Q 180 112 286 44"
        fill="none"
        stroke="#DC2626"
        strokeWidth="2.2"
        strokeLinecap="round"
        style={{ pathLength: progress }}
      />
    </svg>
  );
}

function ChapterVisualPreview({ chapterIndex }: { chapterIndex: number }) {
  if (chapterIndex === 0) {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-[#07070A]">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(248,250,252,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,250,252,0.05) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <motion.div
          animate={{
            x: [-46, 46, -46],
            y: [-10, 8, -10],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-48 rounded-sm border border-[#DC2626]/65 bg-gradient-to-b from-[#162038] to-[#111827] p-3 shadow-[0_18px_38px_rgba(0,0,0,0.9),0_0_20px_rgba(153,27,27,0.4)]"
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50 bg-[#DC2626]" />
          <div className="font-mono text-[9px] text-[#DC2626]">EV-02 · DRAGGABLE</div>
          <div className="mt-1 font-display text-xs font-semibold text-[#F8FAFC]">
            Breguet Pocket Watch
          </div>
          <div className="mt-1 h-1.5 w-28 rounded bg-white/15" />
          <div className="mt-1 h-1.5 w-20 rounded bg-white/10" />
        </motion.div>
      </div>
    );
  }

  if (chapterIndex === 1) {
    return (
      <div className="relative flex h-44 w-full items-center justify-between overflow-hidden rounded-sm border border-white/10 bg-[#07070A] px-8">
        <RedStringPreviewSvg />

        <div className="relative z-10 w-28 rounded-sm border border-white/20 bg-[#111827] p-2.5 text-center">
          <span className="mx-auto mb-1.5 block h-3 w-3 rounded-full border border-white/50 bg-[#DC2626]" />
          <div className="font-mono text-[9px] text-[#94A3B8]">PIN A</div>
          <div className="font-display text-[11px] text-[#F8FAFC]">EV-01</div>
        </div>

        <div className="relative z-10 w-28 rounded-sm border border-white/20 bg-[#111827] p-2.5 text-center">
          <span className="mx-auto mb-1.5 block h-3 w-3 rounded-full border border-white/50 bg-[#DC2626]" />
          <div className="font-mono text-[9px] text-[#94A3B8]">PIN B</div>
          <div className="font-display text-[11px] text-[#F8FAFC]">EV-02</div>
        </div>
      </div>
    );
  }

  if (chapterIndex === 2) {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-[#07070A]">
        <motion.div
          animate={{ opacity: [0.2, 0.85, 0.2] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(168, 85, 247, 0.32), rgba(220, 38, 38, 0.16) 45%, transparent 72%)',
          }}
        />
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#CBD5E1]/50 bg-[#162038]/80 shadow-[0_0_28px_rgba(168,85,247,0.35)]"
        >
          <div className="h-14 w-14 rounded-full border border-[#DC2626]/70" />
          <span className="absolute font-mono text-[9px] font-bold tracking-widest text-[#F472B6]">
            UV: M.C.
          </span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center gap-6 overflow-hidden rounded-sm border border-white/10 bg-[#07070A] px-6">
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F8FAFC]/50 bg-gradient-to-br from-[#DC2626] to-[#450A0A] font-display text-sm font-bold text-[#F8FAFC] shadow-[0_0_22px_rgba(220,38,38,0.6)]"
      >
        I · II · III
      </motion.div>

      <motion.div
        animate={{ rotate: [-6, -2, -6] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-sm border-2 border-[#DC2626] bg-[#450A0A]/75 px-4 py-2 font-display text-sm font-bold tracking-[0.2em] text-[#F8FAFC] shadow-[0_0_24px_rgba(220,38,38,0.4)]"
      >
        CASE SOLVED
      </motion.div>
    </div>
  );
}

export function FieldManualModal({ open, onClose }: FieldManualModalProps) {
  const [page, setPage] = useState(0);
  const chapter = CHAPTERS[page];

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
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-sm border border-white/15 bg-gradient-to-b from-[#162038] to-[#111827] shadow-[0_32px_88px_rgba(0,0,0,0.96)]"
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#DC2626]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Detective Field Manual · Edition IV</span>
                </div>
                <h2 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                  How to Play Nocturne Casefiles
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close field manual"
                className="rounded-sm border border-white/15 bg-[#0D0E14]/80 p-1.5 text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chapter Tabs */}
            <div className="grid grid-cols-2 border-b border-white/10 bg-[#0D0E14]/70 sm:grid-cols-4">
              {CHAPTERS.map((item, idx) => {
                const Icon = item.icon;
                const active = idx === page;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPage(idx)}
                    className={[
                      'flex items-center justify-center gap-1.5 border-b-2 px-3 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] transition',
                      active
                        ? 'border-[#DC2626] bg-[#162038]/80 text-[#F8FAFC]'
                        : 'border-transparent text-[#94A3B8] hover:text-[#CBD5E1]',
                    ].join(' ')}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#DC2626]" />
                    <span>
                      {item.roman}. {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Chapter Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  <ChapterVisualPreview chapterIndex={page} />

                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                      {chapter.heading}
                    </h3>
                    <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#CBD5E1]">
                      {chapter.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 rounded-sm border border-white/10 bg-[#0D0E14]/75 p-4">
                    {chapter.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 font-sans text-[12.5px] leading-relaxed text-[#94A3B8]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DC2626]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#0D0E14]/90 px-6 py-3.5 font-mono text-[11px]">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                className="inline-flex items-center gap-1 rounded-sm border border-white/15 px-3 py-1.5 text-[#CBD5E1] transition hover:border-white/35 hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Page {chapter.roman} of IV
              </span>

              {page < CHAPTERS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(CHAPTERS.length - 1, p + 1))}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#DC2626]/65 bg-[#450A0A]/55 px-3 py-1.5 text-[#F8FAFC] transition hover:bg-[#991B1B]/75"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-sm border border-[#DC2626] bg-[#991B1B]/80 px-4 py-1.5 text-[#F8FAFC] transition hover:bg-[#DC2626]"
                >
                  Begin Investigation
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
