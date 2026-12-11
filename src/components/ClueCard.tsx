import { useRef } from 'react';
import { motion, MotionValue } from 'framer-motion';
import { Box, CheckCircle2, Clock, Eye, Link2, MapPin, ShieldAlert } from 'lucide-react';
import { Artifact3DId, ClueItem } from '../types/investigation';

export const CARD_WIDTH = 288;
export const PIN_OFFSET_X = CARD_WIDTH / 2;
export const PIN_OFFSET_Y = 14;

interface ClueCardProps {
  clue: ClueItem;
  x: MotionValue<number>;
  y: MotionValue<number>;
  boardRef: React.RefObject<HTMLDivElement | null>;
  isSelected: boolean;
  isThreadSource: boolean;
  isConnectMode: boolean;
  connectionCount: number;
  is3DLogged: boolean;
  zIndex: number;
  onFocus: (id: string) => void;
  onSelect: (id: string) => void;
  onInspect: (id: string) => void;
  onInspect3D: (artifactId: Artifact3DId) => void;
  onPinClick: (id: string) => void;
  onDragEndPersist: (id: string, nextX: number, nextY: number) => void;
}

const CATEGORY_BADGE_STYLES: Record<ClueItem['category'], string> = {
  AUTOPSY: 'border-[#DC2626]/45 bg-[#450A0A]/55 text-[#FCA5A5]',
  'PHYSICAL TRACE': 'border-white/15 bg-[#162038]/90 text-[#CBD5E1]',
  TESTIMONY: 'border-white/15 bg-[#162038]/90 text-[#94A3B8]',
  CORRESPONDENCE: 'border-[#991B1B]/50 bg-[#450A0A]/40 text-[#FECACA]',
  LEDGER: 'border-white/15 bg-[#162038]/90 text-[#CBD5E1]',
  CHRONOLOGY: 'border-[#DC2626]/35 bg-[#162038]/90 text-[#F8FAFC]',
};

export function ClueCard({
  clue,
  x,
  y,
  boardRef,
  isSelected,
  isThreadSource,
  isConnectMode,
  connectionCount,
  is3DLogged,
  zIndex,
  onFocus,
  onSelect,
  onInspect,
  onInspect3D,
  onPinClick,
  onDragEndPersist,
}: ClueCardProps) {
  const draggedRef = useRef(false);

  const canCompleteConnection = isConnectMode && !isThreadSource;

  return (
    <motion.article
      style={{ x, y, width: CARD_WIDTH, zIndex }}
      drag
      dragConstraints={boardRef}
      dragElastic={0.08}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 420, bounceDamping: 32 }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 340,
        damping: 28,
        mass: 0.9,
      }}
      whileHover={{
        borderColor: isThreadSource
          ? 'rgba(220, 38, 38, 0.85)'
          : 'rgba(248, 250, 252, 0.28)',
      }}
      whileDrag={{
        scale: 1.04,
        zIndex: 80,
        boxShadow:
          '0 28px 58px -12px rgba(0, 0, 0, 0.94), 0 0 30px rgba(153, 27, 27, 0.44), 0 0 0 1px rgba(220, 38, 38, 0.65)',
      }}
      onPointerDown={() => {
        draggedRef.current = false;
        onFocus(clue.id);
      }}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={() => {
        onDragEndPersist(clue.id, x.get(), y.get());
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 60);
      }}
      onClick={(e) => {
        if (draggedRef.current) return;
        if (canCompleteConnection) {
          e.stopPropagation();
          onPinClick(clue.id);
          return;
        }
        e.stopPropagation();
        onSelect(clue.id);
      }}
      onDoubleClick={(e) => {
        if (draggedRef.current) return;
        e.stopPropagation();
        onInspect(clue.id);
      }}
      className={[
        'group absolute left-0 top-0 select-none rounded-sm border bg-gradient-to-b from-[#162038]/95 via-[#111827]/96 to-[#0D0E14]/98 p-4 pt-6 backdrop-blur-md',
        'cursor-grab active:cursor-grabbing transition-colors duration-200',
        isThreadSource
          ? 'border-[#DC2626]/80 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.9),0_0_26px_rgba(220,38,38,0.4)]'
          : isSelected
            ? 'border-white/40 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.9),0_0_18px_rgba(153,27,27,0.25)]'
            : canCompleteConnection
              ? 'border-[#DC2626]/40 hover:border-[#DC2626]/80 shadow-card-rest'
              : 'border-white/15 shadow-card-rest',
      ].join(' ')}
    >
      {/* Subtle top hairline accent */}
      <div
        className={[
          'pointer-events-none absolute inset-x-0 top-0 h-[1px]',
          isThreadSource
            ? 'bg-gradient-to-r from-transparent via-[#DC2626] to-transparent'
            : clue.isCritical
              ? 'bg-gradient-to-r from-transparent via-[#991B1B]/90 to-transparent'
              : 'bg-gradient-to-r from-transparent via-white/25 to-transparent',
        ].join(' ')}
      />

      {/* Crimson Wax / Brass Investigation Pin */}
      <button
        type="button"
        aria-label={
          isThreadSource
            ? `Cancel red string from ${clue.title}`
            : canCompleteConnection
              ? `Connect red string to ${clue.title}`
              : `Draw red string from ${clue.title}`
        }
        title={
          isThreadSource
            ? 'Active origin pin (click to cancel)'
            : canCompleteConnection
              ? 'Click pin to anchor red string'
              : 'Click pin to draw red string'
        }
        onPointerDown={(e) => {
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onPinClick(clue.id);
        }}
        className="group/pin absolute left-1/2 top-[14px] z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
      >
        <span
          className={[
            'relative flex h-6 w-6 items-center justify-center rounded-full border transition-transform duration-150',
            isThreadSource
              ? 'scale-115 border-[#F8FAFC]/80 bg-[#DC2626] shadow-[0_0_18px_rgba(220,38,38,0.9)]'
              : canCompleteConnection
                ? 'border-[#F8FAFC]/50 bg-[#991B1B] shadow-[0_0_14px_rgba(220,38,38,0.65)] group-hover/pin:scale-115 group-hover/pin:bg-[#DC2626]'
                : 'border-white/30 bg-[#991B1B] shadow-[0_4px_10px_rgba(0,0,0,0.8)] group-hover/pin:scale-115 group-hover/pin:border-[#F8FAFC]/70 group-hover/pin:bg-[#DC2626]',
          ].join(' ')}
        >
          {/* Inner brass/crimson rivet highlight */}
          <span className="h-2 w-2 rounded-full border border-white/50 bg-[#450A0A] shadow-inner" />
          {isThreadSource && (
            <span className="absolute inset-0 animate-ping rounded-full border border-[#DC2626]/70" />
          )}
        </span>
      </button>

      {/* Card Header Metadata */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span
          className={[
            'inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em]',
            CATEGORY_BADGE_STYLES[clue.category],
          ].join(' ')}
        >
          {clue.isCritical && <ShieldAlert className="h-2.5 w-2.5 text-[#DC2626]" />}
          {clue.category}
        </span>

        <span className="font-mono text-[10px] tracking-[0.18em] text-[#94A3B8]">
          {clue.code}
        </span>
      </div>

      {/* Sharp Gothic Serif Title */}
      <h3 className="font-display text-[15px] font-semibold leading-snug tracking-wide text-[#F8FAFC]">
        {clue.title}
      </h3>

      {/* Muted Silver Evidence Summary */}
      <p className="mt-2 font-sans text-[12.5px] leading-relaxed text-[#94A3B8]">
        {clue.summary}
      </p>

      {/* Forensic Hairline Divider & Metadata Footer */}
      <div className="mt-3.5 border-t border-white/10 pt-2.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#94A3B8]">
          <span className="inline-flex items-center gap-1 truncate">
            <Clock className="h-3 w-3 shrink-0 text-[#DC2626]/80" />
            {clue.timestamp}
          </span>
          <span className="inline-flex items-center gap-1 truncate text-[#CBD5E1]/80">
            <MapPin className="h-3 w-3 shrink-0 text-[#94A3B8]" />
            {clue.location}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#94A3B8]/80">
            <Link2 className="h-3 w-3 text-[#DC2626]" />
            {connectionCount} {connectionCount === 1 ? 'THREAD' : 'THREADS'}
          </span>

          <div className="flex items-center gap-1.5">
            {clue.artifact3DId && (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  if (clue.artifact3DId) onInspect3D(clue.artifact3DId);
                }}
                className={[
                  'inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] transition',
                  is3DLogged
                    ? 'border-[#DC2626]/55 bg-[#450A0A]/55 text-[#FCA5A5] hover:bg-[#991B1B]/70'
                    : 'border-[#DC2626]/40 bg-[#162038]/90 text-[#F8FAFC] hover:border-[#DC2626] hover:bg-[#450A0A]/60',
                ].join(' ')}
              >
                {is3DLogged ? (
                  <CheckCircle2 className="h-2.5 w-2.5 text-[#DC2626]" />
                ) : (
                  <Box className="h-2.5 w-2.5 text-[#DC2626]" />
                )}
                {is3DLogged ? '3D UV' : '3D'}
              </button>
            )}

            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onInspect(clue.id);
              }}
              className="inline-flex items-center gap-1 rounded-[2px] border border-white/10 bg-[#0D0E14]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#CBD5E1] transition hover:border-[#DC2626]/60 hover:bg-[#450A0A]/40 hover:text-[#F8FAFC]"
            >
              <Eye className="h-2.5 w-2.5" />
              Inspect
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
