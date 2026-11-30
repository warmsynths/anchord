import { describe, expect, it } from 'vitest';
import { parseChordSymbol } from './chordSymbol.ts';
import { scoreTransition, WEIGHTS } from './scoring.ts';
import type { Voicing } from './types.ts';

function v(symbol: string, frets: Voicing['frets'], fingers: Voicing['fingers'], barre?: Voicing['barre']): Voicing {
  return { symbol, chord: parseChordSymbol(symbol), frets, fingers, barre };
}

describe('scoreTransition', () => {
  it('scores the identity transition as a full-anchor reward with no travel or reset', () => {
    const c = v('C', ['x', 3, 2, 0, 1, 0], [null, 3, 2, 0, 1, 0]);
    const cost = scoreTransition(c, c);
    expect(cost.travelPenalty).toBe(0);
    expect(cost.resetPenalty).toBe(0);
    expect(cost.anchorReward).toBeGreaterThan(0);
    expect(cost.total).toBeLessThan(0); // pure reward, no penalty
  });

  it('charges the full reset penalty when the hand has to completely reposition', () => {
    const open = v('C', ['x', 3, 2, 0, 1, 0], [null, 3, 2, 0, 1, 0]);
    const farBarre = v('B', ['x', 2, 4, 4, 4, 2], [null, 1, 3, 3, 3, 1], { fret: 2, fromString: 1, toString: 5, finger: 1 });
    const cost = scoreTransition(open, farBarre);
    expect(cost.resetPenalty).toBe(WEIGHTS.fullReset);
    expect(cost.anchorReward).toBe(0);
    expect(cost.slideReward).toBe(0);
  });

  it('never charges a reset penalty when neither voicing frets anything', () => {
    const openE = v('E', [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]);
    const cost = scoreTransition(openE, openE);
    expect(cost.resetPenalty).toBe(0);
    expect(cost.total).toBe(0);
  });

  it('rewards a slide less than an anchor, all else equal', () => {
    const a = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const anchored = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const slid = v('C', ['x', 'x', 'x', 7, 'x', 'x'], [null, null, null, 2, null, null]);
    expect(scoreTransition(a, anchored).total).toBeLessThan(scoreTransition(a, slid).total);
  });

  it('penalizes more fret travel more heavily (same finger, same string, bigger slide)', () => {
    const start = v('C', ['x', 'x', 'x', 5, 'x', 'x'], [null, null, null, 2, null, null]);
    const near = v('C', ['x', 'x', 'x', 7, 'x', 'x'], [null, null, null, 2, null, null]);
    const far = v('C', ['x', 'x', 'x', 12, 'x', 'x'], [null, null, null, 2, null, null]);
    expect(scoreTransition(start, near).total).toBeLessThan(scoreTransition(start, far).total);
  });

  it('is symmetric: cost(a, b) equals cost(b, a)', () => {
    const am = v('Am', ['x', 0, 2, 2, 1, 0], [null, 0, 2, 3, 1, 0]);
    const am7 = v('Am7', ['x', 0, 2, 0, 1, 0], [null, 0, 2, 0, 1, 0]);
    expect(scoreTransition(am, am7).total).toBeCloseTo(scoreTransition(am7, am).total);
  });
});
