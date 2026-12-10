/**
 * Cross-checks a voicing's actual sounding pitch classes against a chord
 * symbol's theoretical tones (via tonal.js), to catch data-entry errors --
 * chords-db has shipped voicings that are mistranscribed copies of a
 * different chord's shape with a fret or two nudged, which this catches by
 * noticing they sound a pitch tonal doesn't expect, or omit the only tone
 * that would make them that chord rather than a plain triad.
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
 * A few of our chord symbols spell a quality tonal.js's parser doesn't
 * recognize by that exact spelling, even though it has the quality itself
 * under a different name -- rewrite the suffix to the spelling tonal
 * expects before querying it. Checked at a glance against the whole
 * chords-db suffix list (61 suffixes); only these 3 needed it.
 */
const TONAL_SUFFIX_REWRITE: [suffix: string, tonalSuffix: string][] = [
  ['m6/9', 'm69'],
  ['mmaj11', 'mM11'],
  ['mmaj9', 'mM9'],
];

function tonalQuery(symbol: string) {
  for (const [ours, tonals] of TONAL_SUFFIX_REWRITE) {
    if (symbol.endsWith(ours)) return chordTones(symbol.slice(0, -ours.length) + tonals);
  }
  return chordTones(symbol);
}

/** Intervals present in a plain major/minor/diminished/augmented triad -- anything else is what makes a chord more than a triad. */
const TRIAD_INTERVALS = new Set(['1P', '3M', '3m', '5P', '5d', '5A']);

function soundingPitchClasses(frets: readonly FretPosition[]): Set<number> {
  const pcs = new Set<number>();
  for (let s = 0; s < frets.length; s++) {
    const fret = frets[s];
    if (fret !== 'x') pcs.add((OPEN_STRING_MIDI[s]! + fret) % 12);
  }
  return pcs;
}

/**
 * A real guitar-voicing convention tonal's strict chord-tone theory doesn't
 * encode: dominant-11 chords are routinely voiced with the 3rd kept in
 * (clashing with the "pure" 11 chord's dropped 3rd), and 13/maj13 chords
 * routinely keep the 11. Checked against the whole chords-db dataset:
 * together these two account for every voicing of these 3 qualities that
 * doesn't match tonal's stricter definition -- not scattered transcription
 * slips, every single "11" voicing across all 12 roots does this. Anything
 * else in these qualities, or any other quality, is still flagged.
 */
function extraAllowedPitchClass(root: string, quality: string): number | null {
  const rootPc = noteNameToPitchClass(root);
  if (quality === '11') return (rootPc + 4) % 12; // major 3rd
  if (quality === '13' || quality === 'maj13') return (rootPc + 5) % 12; // perfect 11th (the 4th)
  return null;
}

/**
 * Returns the first pitch class `frets` sounds that isn't one of `symbol`'s
 * theoretical chord tones (plus the one extra degree real-world voicings of
 * `quality` are known to add -- see `extraAllowedPitchClass`), or null if
 * every sounding note belongs (or tonal doesn't parse `symbol` the same way
 * our own parser does, in which case there's nothing to check against).
 */
export function unexpectedPitchClass(symbol: string, root: string, quality: string, frets: readonly FretPosition[]): number | null {
  const theoretical = tonalQuery(symbol);
  if (theoretical.empty) return null;
  const allowed = new Set(theoretical.notes.map(noteNameToPitchClass));
  const extra = extraAllowedPitchClass(root, quality);
  if (extra !== null) allowed.add(extra);
  for (const pc of soundingPitchClasses(frets)) {
    if (!allowed.has(pc)) return pc;
  }
  return null;
}

/**
 * True if `symbol` names something beyond a plain triad (a 7th, a sus, an
 * add9, an altered 5th, ...) but `frets` doesn't sound ANY of the tone(s)
 * that distinguish it from that plain triad -- i.e. it's really just the
 * triad, mislabeled. (Omitting SOME but not all extension tones is normal
 * and fine on a 6-string instrument; omitting all of them isn't that chord
 * at all.) False for a plain triad itself, and for the same untestable
 * suffixes `unexpectedPitchClass` skips.
 */
export function missingDefiningTone(symbol: string, frets: readonly FretPosition[]): boolean {
  const theoretical = tonalQuery(symbol);
  if (theoretical.empty) return false;
  const definingIdx = theoretical.intervals.map((iv, i) => (TRIAD_INTERVALS.has(iv) ? -1 : i)).filter((i) => i >= 0);
  if (!definingIdx.length) return false;
  const definingPcs = definingIdx.map((i) => noteNameToPitchClass(theoretical.notes[i]!));
  const sounding = soundingPitchClasses(frets);
  return !definingPcs.some((pc) => sounding.has(pc));
}
