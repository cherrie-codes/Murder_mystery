import {
  Artifact3DId,
  Artifact3DMetadata,
  CaseMetadata,
  CaseSolution,
  ClueItem,
  HintItem,
  MethodOption,
  StringConnection,
  SuspectOption,
} from '../types/investigation';

export const CASE_METADATA: CaseMetadata = {
  caseNumber: 'FILE 042',
  dailyBadge: 'CASE #042 • MEDIUM DIFFICULTY',
  title: 'The Bellwether Vespers',
  subtitle: 'St. Jude Bell Tower Murder',
  tagline: 'Every thread hides a lie. Every alibi leaves a crack.',
  jurisdiction: 'SPECIAL BRANCH // DIVISION IV',
  openedAt: '18 NOV 1894 · 23:42',
  classification: 'CRIMSON FILE',
  briefing:
    'Church keeper Alistair Finch was found dead under the bell rope at 23:42, just after the midnight bells stopped. The tower doors were locked from the inside, yet a broken watch and hidden poison point to a staged alibi.',
};

export const INITIAL_CLUES: ClueItem[] = [
  {
    id: 'clue-autopsy',
    code: 'EV-01',
    title: 'Finch Autopsy Report',
    category: 'AUTOPSY',
    timestamp: '19 NOV · 01:15',
    location: 'Bell Tower Floor',
    coordinates: '51.5642° N, 0.1469° W',
    summary:
      'Died around 23:25 from a heavy blow. Poison residue and green glass were found under his nails.',
    forensicNote:
      'Finch was drugged with belladonna before being struck. He died at least 12 minutes before the 23:42 bell rang.',
    isCritical: true,
    artifact3DId: 'vial',
    defaultPosition: { x: 84, y: 74 },
  },
  {
    id: 'clue-watch',
    code: 'EV-02',
    title: 'Broken Pocket Watch',
    category: 'PHYSICAL TRACE',
    timestamp: '18 NOV · 23:31',
    location: 'Tower Stairs',
    coordinates: '51.5643° N, 0.1468° W',
    summary:
      'Silver watch smashed in a struggle. Its hands stopped at 23:31—before the midnight bells.',
    forensicNote:
      'Someone tried to push the minute hand forward after it broke. Dark ink stains sit inside the back lid—scan in 3D UV.',
    isCritical: true,
    artifact3DId: 'watch',
    defaultPosition: { x: 452, y: 56 },
  },
  {
    id: 'clue-testimony',
    code: 'EV-03',
    title: 'Watchman’s Statement',
    category: 'TESTIMONY',
    timestamp: '19 NOV · 00:10',
    location: 'Church Gate',
    coordinates: '51.5640° N, 0.1471° W',
    summary:
      'Watchman Gideon Pike heard 13 muffled bell strokes at 23:42 while locking the street gate.',
    forensicNote:
      'Witnesses saw Pike outside at the gate at 23:40. Thick fog hid the tower—someone wanted him to hear a late bell.',
    defaultPosition: { x: 834, y: 78 },
  },
  {
    id: 'clue-folio',
    code: 'EV-04',
    title: 'Burned Choir Note',
    category: 'CORRESPONDENCE',
    timestamp: '18 NOV · 22:50',
    location: 'Choir Fireplace',
    coordinates: '51.5641° N, 0.1470° W',
    summary:
      'Half-burned sheet with red ink. Choir leader Isolde Thorne says she only burned old sheet music.',
    forensicNote:
      'A hidden note to "J.M." warns: "Finch will hand over the missing money books tonight." Same ink as on EV-02.',
    isCritical: true,
    defaultPosition: { x: 138, y: 368 },
  },
  {
    id: 'clue-ledger',
    code: 'EV-05',
    title: 'Missing Funds & Signet Ring',
    category: 'LEDGER',
    timestamp: '14 NOV · 17:40',
    location: 'Locked Desk',
    coordinates: '51.5639° N, 0.1467° W',
    summary:
      '1,400 gold coins missing from church funds. A heavy silver signet ring was dropped by the fireplace.',
    forensicNote:
      'The stolen money went to a fake repair fund. Scan the 3D signet ring under UV light to read the owner’s name.',
    isCritical: true,
    artifact3DId: 'ring',
    defaultPosition: { x: 520, y: 352 },
  },
  {
    id: 'clue-chronology',
    code: 'EV-06',
    title: 'Candle & Rope Timer',
    category: 'CHRONOLOGY',
    timestamp: '18 NOV · 23:42',
    location: 'Upper Roof Beam',
    coordinates: '51.5642° N, 0.1469° W',
    summary:
      'A melting candle burned through a rope at 23:42, pulling the bell 12 minutes after the killer left.',
    forensicNote:
      'This explains how the bell rang while the doors were locked inside. The killer walked away before the alarm sounded.',
    isCritical: true,
    defaultPosition: { x: 896, y: 364 },
  },
];

export const INITIAL_CONNECTIONS: StringConnection[] = [
  {
    id: 'conn-1',
    fromId: 'clue-autopsy',
    toId: 'clue-watch',
    label: 'Died Before 23:42',
    isCanonical: true,
  },
  {
    id: 'conn-2',
    fromId: 'clue-watch',
    toId: 'clue-folio',
    label: 'Matching Ink Stain',
    isCanonical: true,
  },
  {
    id: 'conn-3',
    fromId: 'clue-testimony',
    toId: 'clue-chronology',
    label: 'Fake Bell Alibi',
    isCanonical: true,
  },
];

export const ARTIFACTS_3D: Record<Artifact3DId, Artifact3DMetadata> = {
  watch: {
    id: 'watch',
    code: '3D-A',
    name: 'Broken Pocket Watch',
    subtitle: 'Found on Tower Stairs · Stopped 23:31',
    linkedClueId: 'clue-watch',
    linkedClueCode: 'EV-02',
    materialSummary: 'Silver Case · Brass Gears · Cracked Glass',
    normalObservation:
      'The minute hand stopped at 23:31 when the glass broke—proving the attack happened before the 23:42 bell.',
    uvDiscoveryTitle: 'UV Mark: "J.M. — 23:31" & Ink Print',
    uvDiscoveryDetail:
      'UV light reveals the initials "J.M." scratched inside the back lid plus a glowing ink thumbprint matching EV-04.',
    uvTargetHint: 'Toggle UV Light and rotate to inspect the back lid.',
  },
  ring: {
    id: 'ring',
    code: '3D-B',
    name: 'Silver Signet Ring',
    subtitle: 'Found Beside Fireplace Ash',
    linkedClueId: 'clue-ledger',
    linkedClueCode: 'EV-05',
    materialSummary: 'Dark Silver · Red Wax Crest',
    normalObservation:
      'A heavy silver ring stamped with an upside-down bell crest.',
    uvDiscoveryTitle: 'UV Mark: "DR. J. MERRICK"',
    uvDiscoveryDetail:
      'UV light reveals "J. MERRICK · APOTHECARY" inside the band and glowing poison dust trapped in the crest.',
    uvTargetHint: 'Toggle UV Light and tilt to read inside the band.',
  },
  vial: {
    id: 'vial',
    code: '3D-C',
    name: 'Crystal Poison Vial',
    subtitle: 'Found Behind Choir Fireplace',
    linkedClueId: 'clue-autopsy',
    linkedClueCode: 'EV-01',
    materialSummary: 'Green Glass · Red Wax Cork',
    normalObservation:
      'A small glass bottle missing a corner chip—the exact piece found under Finch’s nails.',
    uvDiscoveryTitle: 'UV Label: "BELLADONNA · BATCH 42-M"',
    uvDiscoveryDetail:
      'UV light reveals the glowing pharmacy label: "BELLADONNA · BATCH 42-M", tying it to Dr. Merrick’s shop.',
    uvTargetHint: 'Toggle UV Light to read the front glass label.',
  },
};

export const CASE_HINTS: HintItem[] = [
  {
    level: 1,
    roman: 'I',
    title: 'Check the Bell Timing',
    body: 'The watch (EV-02) stopped at 23:31, yet Pike heard the bell at 23:42. Look at EV-06 to see how the killer delayed the bell.',
  },
  {
    level: 2,
    roman: 'II',
    title: 'Scan the 3D Objects',
    body: 'Open 3D Inspect on EV-01 (Vial) and EV-05 (Ring), then turn on the UV Spotlight to uncover the killer’s name and poison batch.',
  },
  {
    level: 3,
    roman: 'III',
    title: 'The Final Solution',
    body: 'Dr. Julian Merrick used poison and a candle-rope timer to fake his alibi. Pick EV-02 (Broken Watch) and EV-06 (Candle Timer) as the contradictions.',
  },
];

export const SUSPECT_OPTIONS: SuspectOption[] = [
  {
    id: 'suspect-pike',
    name: 'Gideon Pike',
    role: 'Church Watchman',
    alibi: 'Locked the street gate at 23:40 and heard 13 bells.',
  },
  {
    id: 'suspect-merrick',
    name: 'Dr. Julian Merrick',
    role: 'Town Doctor & Trustee',
    alibi: 'Claims he stayed in his medicine shop until midnight.',
  },
  {
    id: 'suspect-thorne',
    name: 'Isolde Thorne',
    role: 'Choir Leader',
    alibi: 'Burned old music sheets at 22:50 and left by cab.',
  },
];

export const METHOD_OPTIONS: MethodOption[] = [
  {
    id: 'method-bell-rig',
    title: 'Poison + Candle-Rope Bell Timer',
    description:
      'Drugged Finch at 23:25, struck him down, and rigged a candle timer to ring the bell at 23:42.',
  },
  {
    id: 'method-parapet-ambush',
    title: 'Attacked After Midnight Bell',
    description:
      'Strangled Finch right at 23:42 and slipped out through the locked oak doors.',
  },
  {
    id: 'method-coal-gas',
    title: 'Smoke & Fumes Trap',
    description:
      'Locked Finch in the choir loft with burning paper until midnight.',
  },
];

export const CASE_SOLUTION: CaseSolution = {
  culpritId: 'suspect-merrick',
  methodId: 'method-bell-rig',
  contradictionClueIds: ['clue-watch', 'clue-chronology'],
  epilogueTitle: 'The Missing Gold Uncovered',
  epilogueNarrative:
    'At 23:25, Dr. Julian Merrick met Finch in the bell tower to stop him from reporting the stolen 1,400 gold coins. Merrick drugged Finch with belladonna, struck him—smashing Finch’s watch at 23:31—and locked the doors from inside. Before climbing across the roof, Merrick lit a candle under the bell rope so the tower would chime at 23:42 while he walked away in plain sight.',
};
