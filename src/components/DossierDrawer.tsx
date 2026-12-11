import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  CheckCircle2,
  Clock,
  Compass,
  GitBranch,
  MapPin,
  Scissors,
  X,
} from 'lucide-react';
import { ARTIFACTS_3D } from '../data/caseBellwether';
import { Artifact3DId, ClueItem, StringConnection } from '../types/investigation';

interface DossierDrawerProps {
  clue: ClueItem | null;
  allClues: ClueItem[];
  connections: StringConnection[];
  discoveredArtifacts: Artifact3DId[];
  onClose: () => void;
  onStartThreadFrom: (clueId: string) => void;
  onSeverConnection: (connectionId: string) => void;
  onSelectClue: (clueId: string) => void;
  onInspect3D: (artifactId: Artifact3DId) => void;
}

export function DossierDrawer({
  clue,
  allClues,
  connections,
  discoveredArtifacts,
  onClose,
  onStartThreadFrom,
  onSeverConnection,
  onSelectClue,
  onInspect3D,
}: DossierDrawerProps) {
  const relatedConnections = clue
    ? connections.filter((c) => c.fromId === clue.id || c.toId === clue.id)
    : [];
  const linkedArtifact = clue?.artifact3DId
    ? ARTIFACTS_3D[clue.artifact3DId]
    : null;
  const isArtifactLogged =
    linkedArtifact !== null && discoveredArtifacts.includes(linkedArtifact.id);

  return (
    <AnimatePresence>
      {clue && (
        <motion.aside
          key={clue.id}
          initial={{ x: 380, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 380, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          className="fixed bottom-4 right-4 top-[76px] z-40 flex w-[360px] max-w-[calc(100vw-2rem)] flex-col rounded-sm border border-white/15 bg-[#111827]/96 shadow-[0_24px_60px_rgba(0,0,0,0.92)] backdrop-blur-xl"
        >
          {/* Top crimson hairline */}
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-white/10 p-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#DC2626]">
                <span>{clue.code}</span>
                <span className="text-white/20">//</span>
                <span className="text-[#94A3B8]">{clue.category}</span>
              </div>
              <h2 className="mt-1 font-display text-lg font-semibold leading-snug text-[#F8FAFC]">
                {clue.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier"
              className="rounded-sm border border-white/10 bg-[#0D0E14]/80 p-1.5 text-[#94A3B8] transition hover:border-white/30 hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 space-y-5 overflow-y-auto p-5">
            {/* Forensic Telemetry Grid */}
            <div className="grid grid-cols-1 gap-2 rounded-sm border border-white/10 bg-[#0D0E14]/75 p-3 font-mono text-[11px] text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#DC2626]" />
                <span className="text-[#CBD5E1]">{clue.timestamp}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" />
                <span>{clue.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-[#94A3B8]" />
                <span>{clue.coordinates}</span>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                Summary
              </h3>
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-[#CBD5E1]">
                {clue.summary}
              </p>
            </div>

            <div className="rounded-sm border border-[#991B1B]/45 bg-[#162038]/65 p-3.5">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FCA5A5]">
                Field Note
              </h3>
              <p className="mt-2 font-editorial text-[13.5px] italic leading-relaxed text-[#CBD5E1]">
                “{clue.forensicNote}”
              </p>
            </div>

            {/* Linked 3D Physical Artifact & UV Log */}
            {linkedArtifact && (
              <div className="rounded-sm border border-white/15 bg-[#0D0E14]/80 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DC2626]">
                    3D Object · {linkedArtifact.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspect3D(linkedArtifact.id)}
                    className="inline-flex items-center gap-1 rounded-sm border border-[#DC2626]/55 bg-[#450A0A]/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F8FAFC] transition hover:bg-[#991B1B]/75"
                  >
                    <Box className="h-3 w-3 text-[#DC2626]" />
                    Open 3D
                  </button>
                </div>
                <div className="mt-1.5 font-display text-sm text-[#F8FAFC]">
                  {linkedArtifact.name}
                </div>
                {isArtifactLogged ? (
                  <div className="mt-2.5 rounded-sm border border-[#DC2626]/50 bg-[#450A0A]/35 p-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FCA5A5]">
                      <CheckCircle2 className="h-3 w-3 text-[#DC2626]" />
                      {linkedArtifact.uvDiscoveryTitle}
                    </div>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-[#CBD5E1]">
                      {linkedArtifact.uvDiscoveryDetail}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1.5 font-mono text-[10.5px] text-[#94A3B8]">
                    Open 3D and turn on UV light to scan hidden marks.
                  </p>
                )}
              </div>
            )}

            {/* Linked Threads */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Linked Clues ({relatedConnections.length})
                </h3>
                <button
                  type="button"
                  onClick={() => onStartThreadFrom(clue.id)}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#DC2626]/50 bg-[#450A0A]/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F8FAFC] transition hover:bg-[#991B1B]/70"
                >
                  <GitBranch className="h-3 w-3 text-[#DC2626]" />
                  Add Thread
                </button>
              </div>

              {relatedConnections.length === 0 ? (
                <p className="mt-2.5 rounded-sm border border-dashed border-white/10 p-3 font-mono text-[11px] text-[#94A3B8]">
                  No crimson threads anchored to this exhibit yet.
                </p>
              ) : (
                <ul className="mt-2.5 space-y-2">
                  {relatedConnections.map((conn) => {
                    const peerId = conn.fromId === clue.id ? conn.toId : conn.fromId;
                    const peer = allClues.find((c) => c.id === peerId);
                    if (!peer) return null;

                    return (
                      <li
                        key={conn.id}
                        className="flex items-center justify-between gap-2 rounded-sm border border-white/10 bg-[#162038]/55 px-3 py-2"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectClue(peer.id)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <div className="font-mono text-[10px] text-[#DC2626]">
                            {peer.code} · {conn.label || 'Investigator Link'}
                          </div>
                          <div className="truncate font-display text-[13px] text-[#F8FAFC] hover:underline">
                            {peer.title}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSeverConnection(conn.id)}
                          title="Sever thread"
                          className="rounded-sm border border-white/10 p-1.5 text-[#94A3B8] transition hover:border-[#DC2626]/60 hover:bg-[#450A0A]/50 hover:text-[#F8FAFC]"
                        >
                          <Scissors className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
