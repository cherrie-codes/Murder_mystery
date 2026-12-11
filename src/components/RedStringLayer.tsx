import { useEffect, useState } from 'react';
import { animate, motion, MotionValue, useMotionValue, useTransform } from 'framer-motion';
import { Scissors } from 'lucide-react';
import { StringConnection } from '../types/investigation';
import { buildSaggingStringPath, getSaggingMidpoint } from '../utils/bezier';
import { PIN_OFFSET_X, PIN_OFFSET_Y } from './ClueCard';

export interface MotionPoint {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

interface RedStringEdgeProps {
  connection: StringConnection;
  fromPoint: MotionPoint;
  toPoint: MotionPoint;
  isHighlighted: boolean;
  isDimmed: boolean;
  onSever: (id: string) => void;
}

function RedStringEdge({
  connection,
  fromPoint,
  toPoint,
  isHighlighted,
  isDimmed,
  onSever,
}: RedStringEdgeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const drawProgress = useMotionValue(0);

  useEffect(() => {
    const controls = animate(drawProgress, 1, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [drawProgress]);

  const pathD = useTransform<number, string>(
    [fromPoint.x, fromPoint.y, toPoint.x, toPoint.y],
    ([x1, y1, x2, y2]) =>
      buildSaggingStringPath(
        { x: x1 + PIN_OFFSET_X, y: y1 + PIN_OFFSET_Y },
        { x: x2 + PIN_OFFSET_X, y: y2 + PIN_OFFSET_Y }
      )
  );

  const midX = useTransform<number, number>(
    [fromPoint.x, fromPoint.y, toPoint.x, toPoint.y],
    ([x1, y1, x2, y2]) =>
      getSaggingMidpoint(
        { x: x1 + PIN_OFFSET_X, y: y1 + PIN_OFFSET_Y },
        { x: x2 + PIN_OFFSET_X, y: y2 + PIN_OFFSET_Y }
      ).x
  );

  const midY = useTransform<number, number>(
    [fromPoint.x, fromPoint.y, toPoint.x, toPoint.y],
    ([x1, y1, x2, y2]) =>
      getSaggingMidpoint(
        { x: x1 + PIN_OFFSET_X, y: y1 + PIN_OFFSET_Y },
        { x: x2 + PIN_OFFSET_X, y: y2 + PIN_OFFSET_Y }
      ).y
  );

  const active = isHighlighted || isHovered;

  return (
    <g
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient dark crimson under-shadow for depth against obsidian board */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="#450A0A"
        strokeWidth={active ? 8 : 5}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isDimmed && !isHovered ? 0.16 : active ? 0.72 : 0.42,
        }}
        transition={{ duration: 0.25 }}
        style={{ pathLength: drawProgress, filter: 'blur(2.5px)' }}
      />

      {/* Primary crimson red-string thread */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="#DC2626"
        strokeWidth={active ? 2.5 : 1.8}
        strokeLinecap="round"
        initial={{ opacity: 0.4 }}
        animate={{
          opacity: isDimmed && !isHovered ? 0.25 : active ? 1 : 0.9,
        }}
        transition={{ duration: 0.2 }}
        style={{ pathLength: drawProgress }}
      />

      {/* Subtle specular filament highlight */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="#F8FAFC"
        strokeWidth={0.5}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{
          opacity: active ? 0.32 : isDimmed ? 0.04 : 0.14,
        }}
        transition={{ duration: 0.2 }}
        style={{ pathLength: drawProgress }}
      />

      {/* Wide invisible hit target for easy hover & click-to-sever */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="transparent"
        strokeWidth={20}
        className="pointer-events-auto cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onSever(connection.id);
        }}
      />

      {/* Midpoint crimson knot / hover sever badge */}
      <motion.g
        style={{ x: midX, y: midY }}
        className="pointer-events-auto cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onSever(connection.id);
        }}
      >
        <circle
          r={isHovered ? 12 : 4}
          fill={isHovered ? '#111827' : '#991B1B'}
          stroke={isHovered ? '#DC2626' : 'rgba(248, 250, 252, 0.45)'}
          strokeWidth={isHovered ? 1.25 : 0.8}
          opacity={isDimmed && !isHovered ? 0.25 : 0.95}
          style={{ transition: 'all 150ms ease' }}
        />

        {isHovered && (
          <g transform="translate(-6, -6)">
            <Scissors width={12} height={12} className="text-[#F8FAFC]" />
          </g>
        )}

        {isHovered && connection.label && (
          <g transform="translate(0, -22)">
            <rect
              x={-88}
              y={-12}
              width={176}
              height={20}
              rx={2}
              fill="#0D0E14"
              fillOpacity={0.94}
              stroke="rgba(248, 250, 252, 0.2)"
              strokeWidth={1}
            />
            <text
              textAnchor="middle"
              y={1}
              fill="#F8FAFC"
              fontSize={10}
              fontFamily="JetBrains Mono, monospace"
            >
              {connection.label} · Click to Sever
            </text>
          </g>
        )}
      </motion.g>
    </g>
  );
}

interface PendingThreadProps {
  sourcePoint: MotionPoint;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
}

function PendingThread({ sourcePoint, cursorX, cursorY }: PendingThreadProps) {
  const pathD = useTransform<number, string>(
    [sourcePoint.x, sourcePoint.y, cursorX, cursorY],
    ([x1, y1, cx, cy]) =>
      buildSaggingStringPath(
        { x: x1 + PIN_OFFSET_X, y: y1 + PIN_OFFSET_Y },
        { x: cx, y: cy }
      )
  );

  return (
    <g className="pointer-events-none">
      <motion.path
        d={pathD}
        fill="none"
        stroke="#450A0A"
        strokeWidth={6}
        strokeLinecap="round"
        opacity={0.65}
        style={{ filter: 'blur(3px)' }}
      />
      <motion.path
        d={pathD}
        fill="none"
        stroke="#DC2626"
        strokeWidth={2}
        strokeDasharray="6 4"
        strokeLinecap="round"
      />
      <motion.circle
        cx={cursorX}
        cy={cursorY}
        r={4.5}
        fill="#DC2626"
        stroke="#F8FAFC"
        strokeWidth={1}
      />
    </g>
  );
}

interface RedStringLayerProps {
  connections: StringConnection[];
  pointMap: Map<string, MotionPoint>;
  selectedClueId: string | null;
  threadSourceId: string | null;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  onSeverConnection: (id: string) => void;
}

export function RedStringLayer({
  connections,
  pointMap,
  selectedClueId,
  threadSourceId,
  cursorX,
  cursorY,
  onSeverConnection,
}: RedStringLayerProps) {
  const sourcePoint = threadSourceId ? pointMap.get(threadSourceId) : undefined;

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      aria-label="Evidence red string connections"
    >
      {connections.map((connection) => {
        const fromPoint = pointMap.get(connection.fromId);
        const toPoint = pointMap.get(connection.toId);
        if (!fromPoint || !toPoint) return null;

        const isConnectedToSelected =
          selectedClueId !== null &&
          (connection.fromId === selectedClueId || connection.toId === selectedClueId);

        const isDimmed = selectedClueId !== null && !isConnectedToSelected;

        return (
          <RedStringEdge
            key={connection.id}
            connection={connection}
            fromPoint={fromPoint}
            toPoint={toPoint}
            isHighlighted={isConnectedToSelected}
            isDimmed={isDimmed}
            onSever={onSeverConnection}
          />
        );
      })}

      {sourcePoint && (
        <PendingThread
          sourcePoint={sourcePoint}
          cursorX={cursorX}
          cursorY={cursorY}
        />
      )}
    </svg>
  );
}
