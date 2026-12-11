import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Shield, X } from 'lucide-react';
import { CaseMetadata } from '../types/investigation';

interface CaseBriefModalProps {
  open: boolean;
  caseMeta: CaseMetadata;
  onClose: () => void;
}

export function CaseBriefModal({ open, caseMeta, onClose }: CaseBriefModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070A]/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-sm border border-white/15 bg-gradient-to-b from-[#162038] to-[#111827] p-6 shadow-[0_32px_72px_rgba(0,0,0,0.95)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#DC2626]">
                  <Shield className="h-3.5 w-3.5" />
                  <span>{caseMeta.classification}</span>
                  <span className="text-white/20">//</span>
                  <span className="text-[#94A3B8]">{caseMeta.caseNumber}</span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-wide text-[#F8FAFC]">
                  {caseMeta.title}
                </h2>
                <p className="mt-0.5 font-editorial text-sm italic text-[#94A3B8]">
                  {caseMeta.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close briefing"
                className="rounded-sm border border-white/15 bg-[#0D0E14]/80 p-1.5 text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-sm border border-white/10 bg-[#0D0E14]/75 p-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                <FileText className="h-3.5 w-3.5 text-[#DC2626]" />
                Case Summary · {caseMeta.openedAt}
              </div>
              <p className="font-sans text-[13.5px] leading-relaxed text-[#CBD5E1]">
                {caseMeta.briefing}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 font-mono text-[11px] text-[#94A3B8] sm:grid-cols-2">
              <div className="rounded-sm border border-white/10 bg-[#0D0E14]/55 px-3 py-2">
                <span className="text-[#F8FAFC]">DRAG CARDS</span> to group clues.
              </div>
              <div className="rounded-sm border border-white/10 bg-[#0D0E14]/55 px-3 py-2">
                <span className="text-[#DC2626]">CLICK PINS</span> to connect strings.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
