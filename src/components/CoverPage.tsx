import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, RotateCcw, Sparkles } from 'lucide-react';
import { CaseMetadata } from '../types/investigation';
import { AtmosphereLayer } from './AtmosphereLayer';

interface CoverPageProps {
  caseMeta: CaseMetadata;
  hasSavedProgress: boolean;
  elapsedSeconds: number;
  isSolved: boolean;
  onStartMystery: () => void;
  onResetProgress: () => void;
  onOpenManual: () => void;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CoverPage({
  caseMeta,
  hasSavedProgress,
  elapsedSeconds,
  isSolved,
  onStartMystery,
  onResetProgress,
  onOpenManual,
}: CoverPageProps) {
  return (
    <motion.section
      key="gothic-cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(6px)',
        transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#07070A] px-6 py-10"
    >
      {/* Atmospheric backdrop: midnight navy glow + subtle obsidian grid + dust motes */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(850px circle at 50% 42%, rgba(22, 32, 56, 0.42), rgba(13, 14, 20, 0.72) 52%, rgba(7, 7, 10, 0.98) 100%),
            radial-gradient(500px circle at 50% 56%, rgba(153, 27, 27, 0.14), transparent 70%),
            linear-gradient(to right, rgba(248, 250, 252, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(248, 250, 252, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 52px 52px, 52px 52px',
        }}
      />

      <AtmosphereLayer />

      {/* Outer crisp hairline architectural frame */}
      <div className="pointer-events-none absolute inset-5 border border-white/10 sm:inset-8">
        <span className="absolute -left-[1px] -top-[1px] h-3.5 w-3.5 border-l border-t border-[#DC2626]/70" />
        <span className="absolute -right-[1px] -top-[1px] h-3.5 w-3.5 border-r border-t border-[#DC2626]/70" />
        <span className="absolute -bottom-[1px] -left-[1px] h-3.5 w-3.5 border-b border-l border-[#DC2626]/70" />
        <span className="absolute -bottom-[1px] -right-[1px] h-3.5 w-3.5 border-b border-r border-[#DC2626]/70" />
      </div>

      {/* Center Editorial Dossier Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center"
      >
        {/* Daily Case Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#DC2626]/45 bg-[#111827]/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#F8FAFC] shadow-[0_0_24px_rgba(153,27,27,0.3)] backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#DC2626]" />
          </span>
          <span>{caseMeta.dailyBadge}</span>
        </div>

        {/* Jurisdiction Header */}
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#94A3B8]">
          {caseMeta.jurisdiction}
        </p>

        {/* Main Gothic Serif Title */}
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[0.14em] text-[#F8FAFC] drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)] sm:text-6xl">
          NOCTURNE
          <span className="mt-1 block text-2xl font-medium tracking-[0.34em] text-[#CBD5E1] sm:text-3xl">
            CASEFILES
          </span>
        </h1>

        {/* Hairline Crimson Divider */}
        <div className="my-6 flex w-64 items-center gap-3">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/25" />
          <span className="h-2 w-2 rotate-45 border border-[#F8FAFC]/60 bg-[#DC2626] shadow-[0_0_12px_rgba(220,38,38,0.8)]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/25" />
        </div>

        {/* Active Case Headline & Mood Tagline */}
        <div className="space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DC2626]">
            {caseMeta.caseNumber} · {caseMeta.title}
          </div>
          <p className="mx-auto max-w-md font-editorial text-lg italic leading-relaxed text-[#CBD5E1] sm:text-xl">
            “{caseMeta.tagline}”
          </p>
        </div>

        {/* Saved Progress Indicator */}
        {hasSavedProgress && (
          <div className="mt-5 inline-flex items-center gap-3 rounded-sm border border-white/15 bg-[#111827]/85 px-3.5 py-1.5 font-mono text-[11px] text-[#CBD5E1]">
            <Clock className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>
              {isSolved ? 'CASE SOLVED' : 'INQUIRY PAUSED'} · ELAPSED{' '}
              <strong className="text-[#F8FAFC]">{formatDuration(elapsedSeconds)}</strong>
            </span>
          </div>
        )}

        {/* Primary Tactile CTA & Field Manual */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <motion.button
            type="button"
            onClick={onStartMystery}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3.5 overflow-hidden rounded-sm border border-[#DC2626]/80 bg-gradient-to-b from-[#162038] via-[#111827] to-[#0D0E14] px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#F8FAFC] shadow-[0_14px_38px_rgba(0,0,0,0.9),0_0_24px_rgba(153,27,27,0.35)] transition-shadow duration-300 hover:border-[#DC2626] hover:shadow-[0_18px_46px_rgba(0,0,0,0.95),0_0_38px_rgba(220,38,38,0.6)]"
          >
            {/* Subtle crimson shimmer overlay */}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#991B1B]/0 via-[#DC2626]/20 to-[#991B1B]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Tactile Crimson Wax-Seal Crest */}
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[#F8FAFC]/45 bg-gradient-to-br from-[#DC2626] via-[#991B1B] to-[#450A0A] shadow-[0_0_16px_rgba(220,38,38,0.65)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
              <Sparkles className="h-3.5 w-3.5 text-[#F8FAFC]" />
            </span>

            <span className="relative">
              {hasSavedProgress ? 'Resume Mystery' : 'Start Mystery'}
            </span>
            <ArrowRight className="relative h-4 w-4 text-[#DC2626] transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>

          <button
            type="button"
            onClick={onOpenManual}
            className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#111827]/80 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#CBD5E1] backdrop-blur-md transition hover:border-white/35 hover:bg-[#162038] hover:text-[#F8FAFC]"
          >
            <BookOpen className="h-4 w-4 text-[#DC2626]" />
            How to Play
          </button>
        </div>

        {hasSavedProgress && (
          <button
            type="button"
            onClick={onResetProgress}
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8] transition hover:text-[#DC2626]"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Case
          </button>
        )}
      </motion.div>

      {/* Bottom Classification Footer */}
      <footer className="pointer-events-none absolute bottom-10 z-20 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-[#94A3B8]/80">
        <span>{caseMeta.openedAt}</span>
        <span className="text-white/20">·</span>
        <span className="text-[#DC2626]/90">{caseMeta.classification}</span>
      </footer>
    </motion.section>
  );
}
