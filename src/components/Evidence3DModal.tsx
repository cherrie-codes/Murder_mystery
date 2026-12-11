import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Flashlight, Lock, RotateCw, Sparkles, X } from 'lucide-react';
import { ARTIFACTS_3D } from '../data/caseBellwether';
import { Artifact3DId } from '../types/investigation';
import { ProceduralArtifact } from './three/ProceduralArtifacts';

interface Evidence3DModalProps {
  activeArtifactId: Artifact3DId | null;
  discoveredArtifacts: Artifact3DId[];
  onClose: () => void;
  onSelectArtifact: (id: Artifact3DId) => void;
  onDiscoverArtifact: (id: Artifact3DId) => void;
}

const ARTIFACT_ORDER: Artifact3DId[] = ['watch', 'ring', 'vial'];

export function Evidence3DModal({
  activeArtifactId,
  discoveredArtifacts,
  onClose,
  onSelectArtifact,
  onDiscoverArtifact,
}: Evidence3DModalProps) {
  const [uvActive, setUvActive] = useState(false);

  useEffect(() => {
    setUvActive(false);
  }, [activeArtifactId]);

  useEffect(() => {
    if (!activeArtifactId || !uvActive) return;
    if (discoveredArtifacts.includes(activeArtifactId)) return;

    const timer = window.setTimeout(() => {
      onDiscoverArtifact(activeArtifactId);
    }, 550);

    return () => window.clearTimeout(timer);
  }, [activeArtifactId, discoveredArtifacts, onDiscoverArtifact, uvActive]);

  const artifact = activeArtifactId ? ARTIFACTS_3D[activeArtifactId] : null;
  const isDiscovered = activeArtifactId
    ? discoveredArtifacts.includes(activeArtifactId)
    : false;

  return (
    <AnimatePresence>
      {artifact && (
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
            className="relative flex h-[min(660px,90vh)] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-white/15 bg-[#111827] shadow-[0_32px_90px_rgba(0,0,0,0.96)] lg:flex-row"
          >
            {/* Top crimson hairline */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#DC2626] to-transparent" />

            {/* Left: Interactive Three.js Viewport */}
            <div className="relative flex-1 overflow-hidden border-b border-white/10 bg-[#07070A] lg:border-b-0 lg:border-r">
              {/* Subtle radial UV/Crimson studio glow */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: uvActive
                    ? 'radial-gradient(circle at 50% 45%, rgba(168, 85, 247, 0.22), rgba(153, 27, 27, 0.18) 45%, rgba(7, 7, 10, 0.96) 80%)'
                    : 'radial-gradient(circle at 50% 45%, rgba(22, 32, 56, 0.4), rgba(7, 7, 10, 0.96) 80%)',
                }}
              />

              {/* Top-left 3D HUD */}
              <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#0D0E14]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#CBD5E1]">
                  <RotateCw className="h-3 w-3 text-[#DC2626]" />
                  360° Orbit · Scroll Zoom
                </span>
                {uvActive && (
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#DC2626]/65 bg-[#450A0A]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F8FAFC] shadow-[0_0_16px_rgba(220,38,38,0.45)]">
                    <Sparkles className="h-3 w-3 text-[#F472B6]" />
                    UV / Crimson Optics Active
                  </span>
                )}
              </div>

              {/* Three.js Canvas */}
              <div className="h-[320px] w-full cursor-grab active:cursor-grabbing lg:h-full">
                <Canvas camera={{ position: [0, 0.7, 4.4], fov: 40 }} dpr={[1, 2]}>
                  <color attach="background" args={['#07070A']} />
                  <ambientLight intensity={uvActive ? 0.35 : 0.6} />
                  <directionalLight
                    position={[4, 6, 5]}
                    intensity={uvActive ? 0.55 : 1.5}
                    color={uvActive ? '#E9D5FF' : '#F8FAFC'}
                  />
                  <pointLight
                    position={[-4, -2, -3]}
                    intensity={uvActive ? 1.8 : 0.8}
                    color={uvActive ? '#DC2626' : '#38BDF8'}
                  />
                  {uvActive && (
                    <spotLight
                      position={[0, 3.2, 3.4]}
                      angle={0.55}
                      penumbra={0.6}
                      intensity={4.2}
                      color="#C084FC"
                    />
                  )}
                  <Suspense fallback={null}>
                    <ProceduralArtifact
                      artifactId={artifact.id}
                      uvActive={uvActive}
                    />
                  </Suspense>
                  <OrbitControls
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.07}
                    minDistance={2.6}
                    maxDistance={7.2}
                  />
                </Canvas>
              </div>

              {/* Bottom Spotlight Toggle Bar */}
              <div className="absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#94A3B8]">
                  {artifact.uvTargetHint}
                </span>

                <button
                  type="button"
                  onClick={() => setUvActive((prev) => !prev)}
                  className={[
                    'inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition',
                    uvActive
                      ? 'border-[#DC2626] bg-[#991B1B]/75 text-[#F8FAFC] shadow-[0_0_24px_rgba(220,38,38,0.55)]'
                      : 'border-white/20 bg-[#111827]/95 text-[#CBD5E1] hover:border-[#DC2626]/70 hover:text-[#F8FAFC]',
                  ].join(' ')}
                >
                  <Flashlight className="h-3.5 w-3.5 text-[#DC2626]" />
                  {uvActive ? 'Disable UV / Crimson Light' : 'UV / Crimson Spotlight'}
                </button>
              </div>
            </div>

            {/* Right: Forensic Dossier Panel */}
            <div className="flex w-full flex-col justify-between overflow-y-auto bg-gradient-to-b from-[#162038]/95 to-[#111827] p-6 lg:w-[390px]">
              <div>
                {/* Header & Close */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#DC2626]">
                      <span>{artifact.code}</span>
                      <span className="text-white/20">//</span>
                      <span className="text-[#94A3B8]">
                        LINKED TO {artifact.linkedClueCode}
                      </span>
                    </div>
                    <h2 className="mt-1 font-display text-xl font-semibold text-[#F8FAFC]">
                      {artifact.name}
                    </h2>
                    <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8]">
                      {artifact.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close 3D Inspector"
                    className="rounded-sm border border-white/15 bg-[#0D0E14]/80 p-1.5 text-[#94A3B8] transition hover:border-white/35 hover:text-[#F8FAFC]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Artifact Selector Tabs */}
                <div className="mt-4 grid grid-cols-3 gap-1.5">
                  {ARTIFACT_ORDER.map((id) => {
                    const item = ARTIFACTS_3D[id];
                    const selected = id === artifact.id;
                    const logged = discoveredArtifacts.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectArtifact(id)}
                        className={[
                          'rounded-sm border px-2 py-1.5 text-left font-mono text-[10px] transition',
                          selected
                            ? 'border-[#DC2626] bg-[#450A0A]/55 text-[#F8FAFC]'
                            : 'border-white/10 bg-[#0D0E14]/70 text-[#94A3B8] hover:border-white/25 hover:text-[#CBD5E1]',
                        ].join(' ')}
                      >
                        <div className="flex items-center justify-between">
                          <span>{item.linkedClueCode}</span>
                          {logged && <CheckCircle2 className="h-3 w-3 text-[#DC2626]" />}
                        </div>
                        <div className="truncate text-[9.5px] opacity-80">
                          {id === 'watch' ? 'Watch' : id === 'ring' ? 'Signet' : 'Vial'}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Material Composition */}
                <div className="mt-4 rounded-sm border border-white/10 bg-[#0D0E14]/75 px-3 py-2 font-mono text-[10.5px] text-[#94A3B8]">
                  {artifact.materialSummary}
                </div>

                {/* Standard Observation */}
                <div className="mt-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                    Visual Examination
                  </h3>
                  <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-[#CBD5E1]">
                    {artifact.normalObservation}
                  </p>
                </div>

                {/* Forensic UV Discovery Card */}
                <div
                  className={[
                    'mt-5 rounded-sm border p-4 transition-all duration-300',
                    isDiscovered || uvActive
                      ? 'border-[#DC2626]/65 bg-[#450A0A]/35 shadow-[0_0_24px_rgba(153,27,27,0.3)]'
                      : 'border-dashed border-white/15 bg-[#0D0E14]/65',
                  ].join(' ')}
                >
                  {isDiscovered || uvActive ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FCA5A5]">
                          {artifact.uvDiscoveryTitle}
                        </span>
                        {isDiscovered && (
                          <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#DC2626]/50 bg-[#991B1B]/50 px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#F8FAFC]">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            Logged
                          </span>
                        )}
                      </div>
                      <p className="mt-2 font-editorial text-[13.5px] italic leading-relaxed text-[#F8FAFC]/90">
                        “{artifact.uvDiscoveryDetail}”
                      </p>
                    </motion.div>
                  ) : (
                    <div className="flex items-start gap-2.5">
                      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#94A3B8]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#CBD5E1]">
                          Hidden UV Trace Locked
                        </div>
                        <p className="mt-1 font-sans text-xs text-[#94A3B8]">
                          Turn on the <strong className="text-[#F8FAFC]">UV Spotlight</strong> to
                          scan hidden marks and save them to your notes.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-[#94A3B8]">
                <span>TRACES LOGGED: {discoveredArtifacts.length} / 3</span>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[#CBD5E1] underline-offset-4 hover:text-[#F8FAFC] hover:underline"
                >
                  Return to Board
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
