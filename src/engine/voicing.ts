import type { Finger, StringIndex, Voicing } from './types.ts';

export const STRINGS: readonly StringIndex[] = [0, 1, 2, 3, 4, 5];

/** A finger actually in use on a string: not muted, and not an unfretted open string. */
export interface FrettedNote {
  string: StringIndex;
  fret: number;
  finger: 1 | 2 | 3 | 4 | 'T';
}

/**
 * Checks that `frets` and `fingers` agree on every string: muted <-> no
 * finger, open <-> finger 0, fretted <-> finger 1-4/'T'. Throws with a
 * specific reason on the first mismatch found.
 */
export function assertValidVoicing(v: Voicing): void {
  for (const s of STRINGS) {
    const fret = v.frets[s];
    const finger = v.fingers[s];
    if (fret === 'x') {
      if (finger !== null) {
        throw new Error(`${v.symbol}: string ${s} is muted but has a finger (${finger}).`);
      }
    } else if (fret === 0) {
      if (finger !== 0) {
        throw new Error(`${v.symbol}: string ${s} is open but finger is ${String(finger)}, expected 0.`);
      }
    } else if (fret > 0) {
      if (finger === null || finger === 0) {
        throw new Error(`${v.symbol}: string ${s} is fretted at ${fret} but has no finger assigned.`);
      }
    } else {
      throw new Error(`${v.symbol}: string ${s} has an invalid fret value ${String(fret)}.`);
    }
  }
  if (v.barre) {
    const { fret, fromString, toString, finger } = v.barre;
    if (fromString >= toString) {
      throw new Error(`${v.symbol}: barre fromString must be lower than toString.`);
    }
    // A barre finger lies flat across [fromString, toString], but other
    // fingers commonly fret some of those strings higher up the neck
    // (e.g. a standard F: index barres fret 1 while the ring/middle/pinky
    // fret higher notes on strings within that same span). So we only
    // require consistency for the strings the barre finger itself plays.
    for (let s = fromString; s <= toString; s++) {
      const si = s as StringIndex;
      if (v.fingers[si] !== finger) continue;
      if (v.frets[si] !== fret) {
        throw new Error(`${v.symbol}: barre claims finger ${finger} on string ${si} at fret ${fret}, but the shape has it at ${String(v.frets[si])}.`);
      }
    }
  }
}

/** All strings actually fretted (not muted, not open), in string order. */
export function frettedNotes(v: Voicing): FrettedNote[] {
  const notes: FrettedNote[] = [];
  for (const s of STRINGS) {
    const fret = v.frets[s];
    const finger = v.fingers[s];
    if (typeof fret === 'number' && fret > 0 && finger !== null && finger !== 0) {
      notes.push({ string: s, fret, finger });
    }
  }
  return notes;
}

/**
 * The mean fret of all fretted notes, weighted once per string (a barre
 * counts once per string it covers, matching how much of the hand actually
 * occupies that fret). Returns 0 for an all-open/muted shape (e.g. an open E).
 */
export function centerOfGravity(v: Voicing): number {
  const notes = frettedNotes(v);
  if (!notes.length) return 0;
  return notes.reduce((sum, n) => sum + n.fret, 0) / notes.length;
}

/** Distinct fingers (1-4/'T') in use, each listed once regardless of a barre spanning several strings. */
export function usedFingers(v: Voicing): Set<1 | 2 | 3 | 4 | 'T'> {
  const set = new Set<1 | 2 | 3 | 4 | 'T'>();
  for (const n of frettedNotes(v)) set.add(n.finger);
  return set;
}

const COLORFUL_QUALITIES = new Set([
  '6', 'm6', '6/9', 'm6/9', '9', 'maj9', 'm9', 'mMaj9', '11', '13', 'maj11', 'maj13', 'm11', 'm13', 'mMaj11',
  'add9', 'mAdd9', 'sus2', 'sus4', '7sus4', 'mMaj7',
]);

/**
 * A rough "how colorful is this voicing" score, used to break ties toward
 * richer extended/color chords (maj7, 9, add9, sus, 6/9, ...) over plain
 * triads when nothing about ease of movement already decides it. Not a
 * music-theory judgment of quality -- just a bias knob.
 */
export function richness(v: Voicing): number {
  const { quality, alterations } = v.chord;
  let score = 0;
  if (quality === 'maj7' || quality === 'm7' || quality === '7' || quality === 'dim7' || quality === 'm7b5') score += 1;
  if (COLORFUL_QUALITIES.has(quality)) score += 2;
  score += alterations.length;
  return score;
}

export function fingerAt(v: Voicing, string: StringIndex): Finger | null {
  return v.fingers[string];
}

/**
 * How hard this one shape is to physically play, independent of whatever
 * came before or after it: barre chords are harder than open ones, a wide
 * stretch is harder than a tight one, more fingers in use is harder than
 * fewer. This is deliberately not about the chord's sound (see `richness`)
 * -- a plain open barre chord can easily out-score a compact color chord
 * here. Not user-configurable; it's a fixed, modest nudge, same for everyone.
 */
export function difficulty(v: Voicing): number {
  const notes = frettedNotes(v);
  if (!notes.length) return 0;

  const barreCost = v.barre ? 2 : 0;
  const frets = notes.map((n) => n.fret);
  const span = Math.max(...frets) - Math.min(...frets);
  const fingerCount = usedFingers(v).size;

  return barreCost + span + Math.max(0, fingerCount - 1) * 0.5;
}
