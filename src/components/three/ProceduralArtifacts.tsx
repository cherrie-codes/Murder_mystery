import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Artifact3DId } from '../../types/investigation';

interface ArtifactModelProps {
  artifactId: Artifact3DId;
  uvActive: boolean;
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function PocketWatchMesh({ uvActive }: { uvActive: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);

  const dialTexture = useMemo(
    () =>
      makeCanvasTexture(512, 512, (ctx, w, h) => {
        ctx.fillStyle = '#0f1422';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        // Concentric silver rings
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 226, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(203, 213, 225, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 180, 0, Math.PI * 2);
        ctx.stroke();

        // Minute ticks
        for (let i = 0; i < 60; i++) {
          const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const r1 = i % 5 === 0 ? 204 : 214;
          const r2 = 224;
          ctx.strokeStyle =
            i % 5 === 0 ? 'rgba(248, 250, 252, 0.8)' : 'rgba(148, 163, 184, 0.4)';
          ctx.lineWidth = i % 5 === 0 ? 2.5 : 1;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
          ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
          ctx.stroke();
        }

        // Roman numerals
        const romans = [
          'XII',
          'I',
          'II',
          'III',
          'IV',
          'V',
          'VI',
          'VII',
          'VIII',
          'IX',
          'X',
          'XI',
        ];
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '600 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        romans.forEach((num, idx) => {
          const angle = (idx / 12) * Math.PI * 2 - Math.PI / 2;
          ctx.fillText(num, cx + Math.cos(angle) * 155, cy + Math.sin(angle) * 155);
        });

        // Sub-seconds ring at 6 o'clock
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy + 78, 42, 0, Math.PI * 2);
        ctx.stroke();

        // Brand engraving
        ctx.fillStyle = 'rgba(148, 163, 184, 0.85)';
        ctx.font = '600 16px Georgia, serif';
        ctx.fillText('BREGUET · LONDON', cx, cy - 58);

        // Shatter cracks radiating near 31-minute mark
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
        ctx.lineWidth = 1.6;
        const impactX = cx + 40;
        const impactY = cy + 120;
        const cracks = [
          [-95, -140],
          [85, -170],
          [-145, 35],
          [110, 45],
          [-25, -230],
        ];
        cracks.forEach(([dx, dy]) => {
          ctx.beginPath();
          ctx.moveTo(impactX, impactY);
          ctx.lineTo(impactX + dx * 0.45, impactY + dy * 0.55 + 10);
          ctx.lineTo(impactX + dx, impactY + dy);
          ctx.stroke();
        });
      }),
    []
  );

  const engravingTexture = useMemo(
    () =>
      makeCanvasTexture(512, 512, (ctx, w, h) => {
        ctx.fillStyle = '#090b10';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        ctx.strokeStyle = 'rgba(220, 38, 38, 0.6)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 200, 0, Math.PI * 2);
        ctx.stroke();

        // Ferric-gall thumbprint smudge
        for (let r = 18; r <= 76; r += 9) {
          ctx.strokeStyle = 'rgba(244, 63, 94, 0.48)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(cx + 58, cy + 44, r * 0.72, r, 0.35, 0.3, Math.PI * 1.65);
          ctx.stroke();
        }

        // Acid-etched syndicate mark
        ctx.fillStyle = '#F43F5E';
        ctx.font = 'bold 38px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('J.M. — 23:31', cx, cy - 30);

        ctx.fillStyle = '#FB7185';
        ctx.font = '600 18px monospace';
        ctx.fillText('INK PRINT TRACE', cx, cy + 12);
        ctx.fillText('WATCH JAMMED 23:31', cx, cy + 126);
      }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  // 23:31 hand angles
  const hourAngle = -((11 + 31 / 60) / 12) * Math.PI * 2;
  const minuteAngle = -(31 / 60) * Math.PI * 2;

  return (
    <group ref={groupRef} rotation={[0.35, -0.25, 0]}>
      {/* Main Gunmetal Case */}
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.45, 1.45, 0.34, 64]} />
        <meshStandardMaterial color="#273043" metalness={0.88} roughness={0.28} />
      </mesh>

      {/* Outer Bezel Rim */}
      <mesh castShadow>
        <torusGeometry args={[1.43, 0.09, 24, 64]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Dial Face */}
      <mesh position={[0, 0, 0.175]}>
        <circleGeometry args={[1.34, 64]} />
        <meshStandardMaterial
          map={dialTexture}
          metalness={0.25}
          roughness={0.45}
          emissive={uvActive ? '#450A0A' : '#000000'}
          emissiveIntensity={uvActive ? 0.5 : 0}
        />
      </mesh>

      {/* Hour Hand (11:31) */}
      <group position={[0, 0, 0.2]} rotation={[0, 0, hourAngle]}>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.05, 0.72, 0.02]} />
          <meshStandardMaterial color="#D97706" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* Bent Minute Hand (jammed at 31) */}
      <group position={[0, 0, 0.22]} rotation={[0, 0, minuteAngle]}>
        <mesh position={[0, 0.48, 0.015]} rotation={[0.09, 0, 0.06]}>
          <boxGeometry args={[0.032, 1.02, 0.018]} />
          <meshStandardMaterial color="#F59E0B" metalness={0.88} roughness={0.22} />
        </mesh>
      </group>

      {/* Center Pinion Cap */}
      <mesh position={[0, 0, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 24]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Shattered Crystal Glass Cover */}
      <mesh position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.34, 1.34, 0.02, 48]} />
        <meshPhysicalMaterial
          color="#cbd5e1"
          transparent
          opacity={0.18}
          roughness={0.12}
          metalness={0.1}
          clearcoat={1}
        />
      </mesh>

      {/* Brass Winding Crown + Stem + Bow Ring */}
      <mesh position={[0, 1.56, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.24, 24]} />
        <meshStandardMaterial color="#D97706" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, 1.72, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.1, 24]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.88, 0]}>
        <torusGeometry args={[0.24, 0.038, 16, 36]} />
        <meshStandardMaterial color="#D97706" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Rear Engraved Dust-Cap (reveals UV Syndicate Mark & Thumbprint) */}
      <mesh position={[0, 0, -0.178]} rotation={[0, Math.PI, 0]}>
        <circleGeometry args={[1.34, 64]} />
        <meshStandardMaterial
          map={engravingTexture}
          metalness={0.75}
          roughness={0.32}
          emissiveMap={engravingTexture}
          emissive={uvActive ? '#EF4444' : '#000000'}
          emissiveIntensity={uvActive ? 1.85 : 0}
        />
      </mesh>
    </group>
  );
}

function SignetRingMesh({ uvActive }: { uvActive: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);

  const innerEngravingTex = useMemo(
    () =>
      makeCanvasTexture(1024, 256, (ctx, w, h) => {
        ctx.fillStyle = '#0d111a';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(248, 250, 252, 0.18)';
        ctx.lineWidth = 4;
        ctx.strokeRect(0, 18, w, h - 36);

        ctx.fillStyle = '#FB7185';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DR. J. MERRICK · APOTHECARY', w / 2, h / 2);
      }),
    []
  );

  const crestTex = useMemo(
    () =>
      makeCanvasTexture(512, 512, (ctx, w, h) => {
        ctx.fillStyle = '#1b070a';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        // Octagonal crest border
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, 190, 0, Math.PI * 2);
        ctx.stroke();

        // Inverted bell silhouette
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx - 86, cy - 60);
        ctx.lineTo(cx + 86, cy - 60);
        ctx.quadraticCurveTo(cx + 68, cy + 55, cx + 38, cy + 85);
        ctx.lineTo(cx - 38, cy + 85);
        ctx.quadraticCurveTo(cx - 68, cy + 55, cx - 86, cy - 60);
        ctx.stroke();

        // Bell clapper
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx, cy - 86, 16, 0, Math.PI * 2);
        ctx.fill();

        // UV Belladonna residue specks
        ctx.fillStyle = '#C084FC';
        for (let i = 0; i < 18; i++) {
          const angle = i * 0.8;
          const dist = 100 + (i % 4) * 20;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.42, 0.3, 0.1]}>
      {/* Main Blackened Sterling Shank */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1.08, 0.24, 32, 72]} />
        <meshStandardMaterial color="#1E293B" metalness={0.92} roughness={0.24} />
      </mesh>

      {/* Inner Shank UV Inscription Cylinder */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 0.34, 48, 1, true]} />
        <meshStandardMaterial
          map={innerEngravingTex}
          side={THREE.BackSide}
          metalness={0.6}
          roughness={0.35}
          emissiveMap={innerEngravingTex}
          emissive={uvActive ? '#EC4899' : '#000000'}
          emissiveIntensity={uvActive ? 1.9 : 0}
        />
      </mesh>

      {/* Raised Octagonal Signet Bezel */}
      <mesh position={[0, 1.24, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.52, 0.34, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Crimson Intaglio Crest Face */}
      <mesh position={[0, 1.415, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.54, 8]} />
        <meshStandardMaterial
          map={crestTex}
          metalness={0.35}
          roughness={0.4}
          emissiveMap={crestTex}
          emissive={uvActive ? '#A855F7' : '#450A0A'}
          emissiveIntensity={uvActive ? 1.55 : 0.25}
        />
      </mesh>
    </group>
  );
}

function PoisonVialMesh({ uvActive }: { uvActive: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);

  const labelTexture = useMemo(
    () =>
      makeCanvasTexture(512, 256, (ctx, w, h) => {
        ctx.fillStyle = 'rgba(10, 18, 16, 0.85)';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('BELLADONNA', w / 2, 92);

        ctx.fillStyle = '#F43F5E';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('BATCH 42-M · MERRICK', w / 2, 152);

        ctx.fillStyle = '#A855F7';
        ctx.font = '600 18px monospace';
        ctx.fillText('30 ML · TOWN PHARMACY', w / 2, 202);
      }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.18, -0.3, 0.08]}>
      {/* Octagonal Emerald Crystal Body */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[0.72, 0.72, 1.85, 8]} />
        <meshPhysicalMaterial
          color={uvActive ? '#1e1b4b' : '#064e3b'}
          transparent
          opacity={0.74}
          roughness={0.12}
          metalness={0.1}
          clearcoat={1}
          reflectivity={0.95}
        />
      </mesh>

      {/* Inner Toxic Belladonna Meniscus */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.95, 8]} />
        <meshStandardMaterial
          color={uvActive ? '#9333EA' : '#7F1D1D'}
          emissive={uvActive ? '#C026D3' : '#450A0A'}
          emissiveIntensity={uvActive ? 1.45 : 0.35}
          roughness={0.2}
        />
      </mesh>

      {/* Tapered Crystal Shoulder */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.28, 0.72, 0.38, 8]} />
        <meshPhysicalMaterial
          color={uvActive ? '#1e1b4b' : '#064e3b'}
          transparent
          opacity={0.76}
          roughness={0.12}
          clearcoat={1}
        />
      </mesh>

      {/* Bottle Neck & Flared Lip */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.38, 16]} />
        <meshPhysicalMaterial
          color="#0f3f34"
          transparent
          opacity={0.8}
          roughness={0.14}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <torusGeometry args={[0.28, 0.06, 16, 32]} />
        <meshPhysicalMaterial color="#115e59" roughness={0.15} clearcoat={1} />
      </mesh>

      {/* Crimson Wax-Dipped Cork Stopper */}
      <mesh position={[0, 1.54, 0]}>
        <cylinderGeometry args={[0.22, 0.19, 0.36, 20]} />
        <meshStandardMaterial
          color="#991B1B"
          roughness={0.45}
          metalness={0.1}
          emissive={uvActive ? '#DC2626' : '#000000'}
          emissiveIntensity={uvActive ? 0.45 : 0}
        />
      </mesh>

      {/* Etched Apothecary Label Plaque (Front Facet) */}
      <mesh position={[0, -0.18, 0.68]}>
        <planeGeometry args={[0.78, 0.42]} />
        <meshStandardMaterial
          map={labelTexture}
          transparent
          opacity={uvActive ? 0.98 : 0.55}
          emissiveMap={labelTexture}
          emissive={uvActive ? '#E879F9' : '#000000'}
          emissiveIntensity={uvActive ? 1.85 : 0}
        />
      </mesh>
    </group>
  );
}

export function ProceduralArtifact({ artifactId, uvActive }: ArtifactModelProps) {
  switch (artifactId) {
    case 'watch':
      return <PocketWatchMesh uvActive={uvActive} />;
    case 'ring':
      return <SignetRingMesh uvActive={uvActive} />;
    case 'vial':
      return <PoisonVialMesh uvActive={uvActive} />;
  }
}
