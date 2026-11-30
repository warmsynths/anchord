import { describe, expect, it } from 'vitest';
import { parseChordSymbol } from './chordSymbol.ts';
import type { Voicing } from './types.ts';
import { assertValidVoicing, centerOfGravity, frettedNotes, richness, usedFingers } from './voicing.ts';

function makeVoicing(overrides: Partial<Voicing>): Voicing {
  return {
    symbol: 'C',
    chord: parseChordSymbol('C'),
    frets: ['x', 3, 2, 0, 1, 0],
    fingers: [null, 3, 2, 0, 1, 0],
    ...overrides,
  };
}

describe('assertValidVoicing', () => {
  it('accepts a well-formed open voicing', () => {
    expect(() => assertValidVoicing(makeVoicing({}))).not.toThrow();
  });

  it('rejects a muted string that still has a finger', () => {
    const v = makeVoicing({ frets: ['x', 3, 2, 0, 1, 0], fingers: [1, 3, 2, 0, 1, 0] });
    expect(() => assertValidVoicing(v)).toThrow();
  });

  it('rejects an open string with a nonzero finger', () => {
    const v = makeVoicing({ frets: ['x', 3, 2, 0, 1, 0], fingers: [null, 3, 2, 1, 1, 0] });
    expect(() => assertValidVoicing(v)).toThrow();
  });

  it('rejects a fretted string with no finger', () => {
    const v = makeVoicing({ frets: ['x', 3, 2, 0, 1, 0], fingers: [null, null, 2, 0, 1, 0] });
    expect(() => assertValidVoicing(v)).toThrow();
  });

  it('accepts a barre where other fingers fret higher on the same strings', () => {
    // Standard F: index barres fret 1, other fingers fret higher on 3 of those strings.
    const v = makeVoicing({
      symbol: 'F',
      chord: parseChordSymbol('F'),
      frets: [1, 3, 3, 2, 1, 1],
      fingers: [1, 3, 4, 2, 1, 1],
      barre: { fret: 1, fromString: 0, toString: 5, finger: 1 },
    });
    expect(() => assertValidVoicing(v)).not.toThrow();
  });

  it('rejects a barre whose own finger contradicts the declared fret', () => {
    const v = makeVoicing({
      symbol: 'F',
      chord: parseChordSymbol('F'),
      frets: [1, 3, 3, 2, 1, 1],
      fingers: [1, 3, 4, 2, 1, 1],
      barre: { fret: 2, fromString: 0, toString: 5, finger: 1 }, // wrong fret
    });
    expect(() => assertValidVoicing(v)).toThrow();
  });
});

describe('frettedNotes / centerOfGravity / usedFingers', () => {
  it('ignores open and muted strings', () => {
    const v = makeVoicing({});
    const notes = frettedNotes(v);
    expect(notes).toEqual([
      { string: 1, fret: 3, finger: 3 },
      { string: 2, fret: 2, finger: 2 },
      { string: 4, fret: 1, finger: 1 },
    ]);
  });

  it('computes an unweighted mean fret', () => {
    const v = makeVoicing({});
    expect(centerOfGravity(v)).toBeCloseTo((3 + 2 + 1) / 3);
  });

  it('returns 0 for an all-open shape', () => {
    const openE = makeVoicing({ symbol: 'E', chord: parseChordSymbol('E'), frets: [0, 0, 0, 0, 0, 0], fingers: [0, 0, 0, 0, 0, 0] });
    expect(centerOfGravity(openE)).toBe(0);
  });

  it('counts a barre finger once per string it covers', () => {
    const v = makeVoicing({
      symbol: 'F',
      chord: parseChordSymbol('F'),
      frets: [1, 3, 3, 2, 1, 1],
      fingers: [1, 3, 4, 2, 1, 1],
      barre: { fret: 1, fromString: 0, toString: 5, finger: 1 },
    });
    expect(usedFingers(v)).toEqual(new Set([1, 3, 4, 2]));
  });
});

describe('richness', () => {
  it('scores a plain triad lower than a colorful extended voicing', () => {
    const plainC = makeVoicing({});
    const cadd9 = makeVoicing({ symbol: 'Cadd9', chord: parseChordSymbol('Cadd9') });
    expect(richness(cadd9)).toBeGreaterThan(richness(plainC));
  });
});
