/**
 * String index convention: 0 = low E, 5 = high E (standard tuning E A D G B E).
 * This matches the physical low-to-high layout of the strings, not the
 * classical guitar-tab numbering (where string "1" is high E).
 */
export type StringIndex = 0 | 1 | 2 | 3 | 4 | 5;

/** A finger identity. 0 = open string, 1-4 = index..pinky, 'T' = thumb. */
export type Finger = 0 | 1 | 2 | 3 | 4 | 'T';

/** Fret position for one string: a fret number, or 'x' for muted/not played. */
export type FretPosition = number | 'x';

export interface Barre {
  fret: number;
  fromString: StringIndex;
  toString: StringIndex;
  /** Usually the index finger, but a partial barre (e.g. a ring or pinky mini-barre) uses another. */
  finger: 1 | 2 | 3 | 4 | 'T';
}

/**
 * A single playable shape for a chord. `frets[s]` and `fingers[s]` are
 * indexed by StringIndex and must agree: 'x' <-> null, 0 <-> 0, a fretted
 * number <-> a finger 1-4/'T'. Use `assertValidVoicing` to check this.
 */
export interface Voicing {
  /** The exact symbol this shape plays, e.g. "Cmaj7", "G7", "Dsus4". */
  symbol: string;
  /** Parsed chord quality, kept alongside the symbol for fast matching. */
  chord: ParsedChord;
  /** Fret per string, index 0 = low E .. index 5 = high E. */
  frets: [FretPosition, FretPosition, FretPosition, FretPosition, FretPosition, FretPosition];
  /** Finger per string; null for muted strings, 0 for open. */
  fingers: [Finger | null, Finger | null, Finger | null, Finger | null, Finger | null, Finger | null];
  barre?: Barre;
  /** Free-form shape family, e.g. "open", "barre", "shell", "CAGED-C". */
  family?: string;
}

export type ChordQuality =
  | 'maj' | 'min' | 'dim' | 'aug'
  | '6' | 'm6' | '6/9' | 'm6/9'
  | '7' | 'maj7' | 'm7' | 'mMaj7' | 'dim7' | 'm7b5'
  | '9' | 'maj9' | 'm9' | 'mMaj9'
  | '11' | '13' | 'maj11' | 'maj13' | 'm11' | 'm13' | 'mMaj11'
  | 'sus2' | 'sus4' | '7sus4'
  | 'add9' | 'mAdd9';

export interface ChordAlteration {
  /** Scale degree being altered, e.g. 5, 9, 11. */
  degree: number;
  /** '#' (raised) or 'b' (lowered). */
  accidental: '#' | 'b';
}

export interface ParsedChord {
  /** Original symbol as typed, e.g. "F#m7b5/C#". */
  symbol: string;
  /** Root note, e.g. "F#". */
  root: string;
  quality: ChordQuality;
  alterations: ChordAlteration[];
  /** Slash-chord bass note, if any, e.g. "C#" in "F#m7b5/C#". */
  bass?: string;
}

export interface AnchorInfo {
  finger: Finger;
  string: StringIndex;
  fret: number;
}

export interface SlideInfo {
  finger: Finger;
  string: StringIndex;
  fromFret: number;
  toFret: number;
}

export interface MoveInfo {
  finger: Finger;
  /** Where the finger was before (absent if it wasn't in use). */
  from?: { string: StringIndex; fret: number };
  /** Where the finger is now (absent if it's no longer in use). */
  to?: { string: StringIndex; fret: number };
}

export interface MovementDiff {
  anchors: AnchorInfo[];
  slides: SlideInfo[];
  moves: MoveInfo[];
}

export interface TransitionCost {
  /** Total cost; lower = smoother transition. Can be negative. */
  total: number;
  anchorReward: number;
  slideReward: number;
  travelPenalty: number;
  resetPenalty: number;
  diff: MovementDiff;
}

export interface FretWindow {
  min: number;
  max: number;
}

export interface LockedVoicing {
  /** Index into the progression's chord-symbol array. */
  index: number;
  voicing: Voicing;
}

export interface PathfindingConstraints {
  fretWindow?: FretWindow;
  locked?: LockedVoicing[];
}

export interface ProgressionStep {
  symbol: string;
  voicing: Voicing;
  /** Cost of the transition from the previous step; 0 for the first step. */
  costFromPrevious: number;
}

export interface ProgressionPath {
  steps: ProgressionStep[];
  totalCost: number;
}
