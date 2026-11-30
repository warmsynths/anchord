import { describe, expect, it } from 'vitest';
import { computeMovementDiff } from './diff.ts';
import { parseChordSymbol } from './chordSymbol.ts';
import type { Voicing } from './types.ts';

function v(symbol: string, frets: Voicing['frets'], fingers: Voicing['fingers'], barre?: Voicing['barre']): Voicing {
  return { symbol, chord: parseChordSymbol(symbol), frets, fingers, barre };
}

describe('computeMovementDiff', () => {
  it('finds an anchor when a finger stays on the same string and fret', () => {
    // Am open -> Am7 open: the index finger on the B string at fret 1 doesn't move.
    const am = v('Am', ['x', 0, 2, 2, 1, 0], [null, 0, 2, 3, 1, 0]);
    const am7 = v('Am7', ['x', 0, 2, 0, 1, 0], [null, 0, 2, 0, 1, 0]);
    const diff = computeMovementDiff(am, am7);
    expect(diff.anchors).toEqual(expect.arrayContaining([{ finger: 1, string: 4, fret: 1 }]));
  });

  it('finds a slide when a finger stays on the same string but changes fret', () => {
    const a = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const b = v('C', ['x', 'x', 'x', 7, 'x', 'x'], [null, null, null, 2, null, null]);
    const diff = computeMovementDiff(a, b);
    expect(diff.slides).toEqual([{ finger: 2, string: 3, fromFret: 5, toFret: 7 }]);
    expect(diff.anchors).toEqual([]);
  });

  it('treats a finger moving to a different string as a move, not a slide', () => {
    const a = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const b = v('C', ['x', 'x', 5, 'x', 'x', 'x'], [null, null, 2, null, null, null]);
    const diff = computeMovementDiff(a, b);
    expect(diff.moves).toEqual([{ finger: 2, from: { string: 3, fret: 5 }, to: { string: 2, fret: 5 } }]);
  });

  it('records a lift (finger used before, unused now) as a move with no `to`', () => {
    const a = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const b = v('C', ['x', 'x', 'x', 'x', 'x', 'x'], [null, null, null, null, null, null]);
    const diff = computeMovementDiff(a, b);
    expect(diff.moves).toEqual([{ finger: 2, from: { string: 3, fret: 5 } }]);
  });

  it('records a landing (finger unused before, used now) as a move with no `from`', () => {
    const a = v('C', ['x', 'x', 'x', 'x', 'x', 'x'], [null, null, null, null, null, null]);
    const b = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const diff = computeMovementDiff(a, b);
    expect(diff.moves).toEqual([{ finger: 2, to: { string: 3, fret: 5 } }]);
  });

  it('keeps a barre finger anchored across the whole span when the barre is unchanged', () => {
    const f = v('F', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], { fret: 1, fromString: 0, toString: 5, finger: 1 });
    const fAgain = v('F', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], { fret: 1, fromString: 0, toString: 5, finger: 1 });
    const diff = computeMovementDiff(f, fAgain);
    // Anchored on every string the barre (finger 1) actually covers: 0, 4, 5.
    expect(diff.anchors).toEqual(
      expect.arrayContaining([
        { finger: 1, string: 0, fret: 1 },
        { finger: 1, string: 4, fret: 1 },
        { finger: 1, string: 5, fret: 1 },
      ]),
    );
  });

  it('produces no anchors or slides between two voicings that share no (finger, string) pair', () => {
    const cOpen = v('C', ['x', 3, 2, 0, 1, 0], [null, 3, 2, 0, 1, 0]);
    const g7Shell = v('G7', [3, 'x', 3, 'x', 0, 'x'], [2, null, 3, null, 0, null]);
    const diff = computeMovementDiff(cOpen, g7Shell);
    expect(diff.anchors).toEqual([]);
    expect(diff.slides).toEqual([]);
    expect(diff.moves.length).toBeGreaterThan(0);
  });
});
