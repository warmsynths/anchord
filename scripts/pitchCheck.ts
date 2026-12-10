/**
 * Cross-checks a voicing's actual sounding pitch classes against a chord
 * symbol's theoretical tones (via tonal.js), to catch data-entry errors --
 * chords-db has shipped at least one voicing that's a mistranscribed copy
 * of a different chord's shape with a single fret nudged, which this
 * catches by noticing it sounds a pitch tonal doesn't expect.
 *
 * Dev-only (imports @tonaljs/chord, a devDependency): used by
 * import-chords.ts at generation time, and by dataset.test.ts as a
 * regression guard over the generated+hand-authored dataset together.
 * Neither a script nor a test ships in the production bundle, so this
 * never needs to be reachable from runtime code.
 */
import { get as chordTones } from '@tonaljs/chord';
import { OPEN_STRING_MIDI } from '../src/engine/voicing.ts';
import type { FretPosition } from '../src/engine/types.ts';

const NATURAL_PITCH_CLASS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** Pitch class (0-11) of a note name with any number of sharps/flats, e.g. "Bbb" or "F##". */
function noteNameToPitchClass(name: string): number {
  let pc = NATURAL_PITCH_CLASS[name[0]!]!;
  for (const accidental of name.slice(1)) pc += accidental === '#' ? 1 : accidental === 'b' ? -1 : 0;
  return ((pc % 12) + 12) % 12;
}

/**
 * Returns the first pitch class `frets` sounds that isn't one of `symbol`'s
 * theoretical chord tones, or null if every sounding note belongs (or
 * tonal doesn't parse `symbol` the same way our own parser does, in which
 * case there's nothing to check against).
 */
export function unexpectedPitchClass(symbol: string, frets: readonly FretPosition[]): number | null {
  const theoretical = chordTones(symbol);
  if (theoretical.empty) return null;
  const allowed = new Set(theoretical.notes.map(noteNameToPitchClass));
  for (let s = 0; s < frets.length; s++) {
    const fret = frets[s];
    if (fret === 'x') continue;
    const pc = (OPEN_STRING_MIDI[s]! + fret) % 12;
    if (!allowed.has(pc)) return pc;
  }
  return null;
}
