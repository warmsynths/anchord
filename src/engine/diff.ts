import type { MovementDiff, StringIndex, Voicing } from './types.ts';
import { frettedNotes } from './voicing.ts';

type FrettedFinger = 1 | 2 | 3 | 4 | 'T';
const FRETTED_FINGERS: readonly FrettedFinger[] = [1, 2, 3, 4, 'T'];

interface FingerPosition {
  fret: number;
  fromString: StringIndex;
  toString: StringIndex;
}

/**
 * Where one finger physically is in a voicing. A barre is the one case
 * where a single finger spans several strings at once; anything else is a
 * single string, so fromString === toString.
 */
function getFingerPosition(v: Voicing, finger: FrettedFinger): FingerPosition | undefined {
  if (v.barre && v.barre.finger === finger) {
    return { fret: v.barre.fret, fromString: v.barre.fromString, toString: v.barre.toString };
  }
  const note = frettedNotes(v).find((n) => n.finger === finger);
  if (!note) return undefined;
  return { fret: note.fret, fromString: note.string, toString: note.string };
}

/**
 * Describes the physical change between two voicings, keyed by finger
 * identity (not by string): for each finger, did it stay put (anchor),
 * slide along the same string (slide), or lift/relocate/land (move). This
 * is deliberately the simple 3-bucket model -- it does not distinguish a
 * finger that was newly placed from one that was lifted off entirely; both
 * show up as a `move` with only `to` or only `from` set, respectively.
 */
export function computeMovementDiff(a: Voicing, b: Voicing): MovementDiff {
  const diff: MovementDiff = { anchors: [], slides: [], moves: [] };

  for (const finger of FRETTED_FINGERS) {
    const posA = getFingerPosition(a, finger);
    const posB = getFingerPosition(b, finger);
    if (!posA && !posB) continue;

    if (posA && posB) {
      if (posA.fromString === posB.fromString && posA.toString === posB.toString) {
        for (let s = posA.fromString; s <= posA.toString; s++) {
          const string = s as StringIndex;
          if (posA.fret === posB.fret) {
            diff.anchors.push({ finger, string, fret: posA.fret });
          } else {
            diff.slides.push({ finger, string, fromFret: posA.fret, toFret: posB.fret });
          }
        }
      } else {
        diff.moves.push({
          finger,
          from: { string: posA.fromString, fret: posA.fret },
          to: { string: posB.fromString, fret: posB.fret },
        });
      }
    } else if (posA) {
      diff.moves.push({ finger, from: { string: posA.fromString, fret: posA.fret } });
    } else if (posB) {
      diff.moves.push({ finger, to: { string: posB.fromString, fret: posB.fret } });
    }
  }

  return diff;
}

export type { FrettedFinger };
export { FRETTED_FINGERS };
