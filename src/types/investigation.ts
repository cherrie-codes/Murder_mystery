export type ClueCategory =
  | 'AUTOPSY'
  | 'TESTIMONY'
  | 'PHYSICAL TRACE'
  | 'CHRONOLOGY'
  | 'CORRESPONDENCE'
  | 'LEDGER';

export type Artifact3DId = 'watch' | 'ring' | 'vial';

export interface ClueItem {
  id: string;
  code: string;
  title: string;
  category: ClueCategory;
  timestamp: string;
  location: string;
  coordinates: string;
  summary: string;
  forensicNote: string;
  isCritical?: boolean;
  artifact3DId?: Artifact3DId;
  defaultPosition: {
    x: number;
    y: number;
  };
}

export interface Artifact3DMetadata {
  id: Artifact3DId;
  code: string;
  name: string;
  subtitle: string;
  linkedClueId: string;
  linkedClueCode: string;
  materialSummary: string;
  normalObservation: string;
  uvDiscoveryTitle: string;
  uvDiscoveryDetail: string;
  uvTargetHint: string;
}

export interface HintItem {
  level: 1 | 2 | 3;
  roman: 'I' | 'II' | 'III';
  title: string;
  body: string;
}

export interface SuspectOption {
  id: string;
  name: string;
  role: string;
  alibi: string;
}

export interface MethodOption {
  id: string;
  title: string;
  description: string;
}

export interface CaseSolution {
  culpritId: string;
  methodId: string;
  contradictionClueIds: [string, string];
  epilogueTitle: string;
  epilogueNarrative: string;
}

export interface StringConnection {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  isCanonical?: boolean;
}

export interface CaseMetadata {
  caseNumber: string;
  dailyBadge: string;
  title: string;
  subtitle: string;
  tagline: string;
  jurisdiction: string;
  openedAt: string;
  classification: string;
  briefing: string;
}

export interface SavedInvestigationState {
  version: number;
  cluePositions: Record<string, { x: number; y: number }>;
  connections: StringConnection[];
  elapsedSeconds: number;
  unlockedHints: number[];
  discoveredArtifacts: Artifact3DId[];
  isSolved: boolean;
  accusationAttempts: number;
  solvedAtElapsed?: number;
}
