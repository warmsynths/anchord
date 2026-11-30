import type { Barre, Finger, FretPosition, Voicing } from './types.ts';
import { parseChordSymbol } from './chordSymbol.ts';
import { assertValidVoicing } from './voicing.ts';
import { IMPORTED_DATASET } from './importedDataset.ts';

type SixFrets = [FretPosition, FretPosition, FretPosition, FretPosition, FretPosition, FretPosition];
type SixFingers = [Finger | null, Finger | null, Finger | null, Finger | null, Finger | null, Finger | null];

function v(symbol: string, frets: SixFrets, fingers: SixFingers, opts?: { barre?: Barre; family?: string }): Voicing {
  const voicing: Voicing = {
    symbol,
    chord: parseChordSymbol(symbol),
    frets,
    fingers,
    barre: opts?.barre,
    family: opts?.family,
  };
  assertValidVoicing(voicing);
  return voicing;
}

const x = 'x' as const;

/**
 * Starter voicing library for testing the engine. Every shape below was
 * checked note-by-note against standard tuning (open string pitch classes
 * E A D G B E = 4 9 2 7 11 4) rather than copied from memory, and every
 * finger assignment is a real, commonly-taught fingering (no shapes that
 * would require crossing fingers over each other). It is intentionally
 * small -- just enough roots, qualities and shape families (open, barre,
 * shell/jazz, moved-up-the-neck) to exercise scoring and pathfinding.
 */
const CORE_DATASET: Voicing[] = [
  // --- C ---
  v('C', [x, 3, 2, 0, 1, 0], [null, 3, 2, 0, 1, 0], { family: 'open' }),
  v('Cadd9', [x, 3, 2, 0, 3, 3], [null, 3, 2, 0, 3, 4], { family: 'open' }),
  v('Cmaj7', [x, 3, 2, 0, 0, 0], [null, 3, 2, 0, 0, 0], { family: 'open' }),
  v('Cmaj7', [x, 3, x, 4, 5, x], [null, 1, null, 2, 3, null], { family: 'shell' }),
  v('Cmaj7', [x, x, 10, 9, 8, 7], [null, null, 4, 3, 2, 1], { family: 'CAGED-E' }),

  // --- D ---
  v('D', [x, x, 0, 2, 3, 2], [null, null, 0, 1, 3, 2], { family: 'open' }),
  v('Dm', [x, x, 0, 2, 3, 1], [null, null, 0, 2, 3, 1], { family: 'open' }),
  v('Dm7', [x, x, 0, 2, 1, 1], [null, null, 0, 2, 1, 1], {
    family: 'open', barre: { fret: 1, fromString: 4, toString: 5, finger: 1 },
  }),
  v('Dm7', [x, 5, x, 5, 6, x], [null, 1, null, 2, 3, null], { family: 'shell' }),
  v('Dm7', [x, x, 10, 10, 10, 10], [null, null, 1, 1, 1, 1], {
    family: 'barre', barre: { fret: 10, fromString: 2, toString: 5, finger: 1 },
  }),

  // --- E ---
  v('E', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0], { family: 'open' }),
  v('Em', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0], { family: 'open' }),
  v('E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], { family: 'open' }),

  // --- F ---
  v('F', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], {
    family: 'barre', barre: { fret: 1, fromString: 0, toString: 5, finger: 1 },
  }),
  v('Fmaj7', [x, x, 3, 2, 1, 0], [null, null, 3, 2, 1, 0], { family: 'open' }),

  // --- G ---
  v('G', [3, 2, 0, 0, 0, 3], [3, 2, 0, 0, 0, 4], { family: 'open' }),
  v('G7', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1], { family: 'open' }),
  v('G7', [3, x, 3, x, 0, x], [2, null, 3, null, 0, null], { family: 'shell' }),
  v('G7', [3, 5, 3, 4, 3, 3], [1, 3, 1, 2, 1, 1], {
    family: 'barre', barre: { fret: 3, fromString: 0, toString: 5, finger: 1 },
  }),

  // --- A ---
  v('A', [x, 0, 2, 2, 2, 0], [null, 0, 1, 2, 3, 0], { family: 'open' }),
  v('Am', [x, 0, 2, 2, 1, 0], [null, 0, 2, 3, 1, 0], { family: 'open' }),
  v('Am7', [x, 0, 2, 0, 1, 0], [null, 0, 2, 0, 1, 0], { family: 'open' }),
  v('Am7', [x, 0, 5, 5, 5, x], [null, 0, 1, 1, 1, null], {
    family: 'barre', barre: { fret: 5, fromString: 2, toString: 4, finger: 1 },
  }),
  v('Am7', [x, 0, 10, 9, 8, x], [null, 0, 4, 3, 2, null], { family: 'upper' }),
  v('A7', [x, 0, 2, 0, 2, 0], [null, 0, 1, 0, 3, 0], { family: 'open' }),

  // --- B ---
  v('B', [x, 2, 4, 4, 4, 2], [null, 1, 3, 3, 3, 1], {
    family: 'barre', barre: { fret: 2, fromString: 1, toString: 5, finger: 1 },
  }),
  v('Bm', [x, 2, 4, 4, 3, 2], [null, 1, 3, 3, 2, 1], {
    family: 'barre', barre: { fret: 2, fromString: 1, toString: 5, finger: 1 },
  }),
];

function shapeKey(voicing: Voicing): string {
  return `${voicing.symbol}:${voicing.frets.join(',')}`;
}

/**
 * The hand-verified core shapes (kept for their family labels like "shell"
 * and "CAGED-E", used in tests) plus a few thousand more imported from
 * @tombatossals/chords-db (see scripts/import-chords.ts), with any exact
 * duplicate of a core shape dropped so a chord doesn't list the same shape
 * twice.
 */
export const DATASET: Voicing[] = (() => {
  const coreKeys = new Set(CORE_DATASET.map(shapeKey));
  return [...CORE_DATASET, ...IMPORTED_DATASET.filter((v) => !coreKeys.has(shapeKey(v)))];
})();

export function voicingsFor(symbol: string): Voicing[] {
  const target = parseChordSymbol(symbol);
  return DATASET.filter((candidate) => {
    const c = candidate.chord;
    return (
      c.root === target.root &&
      c.quality === target.quality &&
      c.bass === target.bass &&
      c.alterations.length === target.alterations.length &&
      c.alterations.every((a, i) => a.degree === target.alterations[i]!.degree && a.accidental === target.alterations[i]!.accidental)
    );
  });
}
