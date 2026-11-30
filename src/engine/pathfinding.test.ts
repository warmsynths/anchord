import { describe, expect, it } from 'vitest';
import { findSmoothestPath, findTopPaths, RICHNESS_BIAS } from './pathfinding.ts';
import { voicingsFor } from './dataset.ts';
import { scoreTransition } from './scoring.ts';
import { richness } from './voicing.ts';
import type { Voicing } from './types.ts';

const PROGRESSION = ['Cmaj7', 'Am7', 'Dm7', 'G7'];

/** The exact objective findSmoothestPath's DP minimizes: transitions minus a richness bonus per step. */
function combinedObjective(voicings: Voicing[]): number {
  let total = -RICHNESS_BIAS * richness(voicings[0]!);
  for (let i = 1; i < voicings.length; i++) {
    total += scoreTransition(voicings[i - 1]!, voicings[i]!).total - RICHNESS_BIAS * richness(voicings[i]!);
  }
  return total;
}

/** Brute-forces every candidate combination to find the true minimum of `combinedObjective`. */
function bruteForceMinimum(symbols: string[]): number {
  const candidateLists = symbols.map((s) => voicingsFor(s));
  let best = Infinity;
  function recurse(i: number, chosen: Voicing[]): void {
    if (i === candidateLists.length) {
      best = Math.min(best, combinedObjective(chosen));
      return;
    }
    for (const cand of candidateLists[i]!) recurse(i + 1, [...chosen, cand]);
  }
  recurse(0, []);
  return best;
}

describe('findSmoothestPath', () => {
  it('returns one step per input chord, in order, with matching symbols', () => {
    const path = findSmoothestPath(PROGRESSION);
    expect(path.steps.map((s) => s.symbol)).toEqual(PROGRESSION);
  });

  it('has zero cost-from-previous on the first step', () => {
    const path = findSmoothestPath(PROGRESSION);
    expect(path.steps[0]!.costFromPrevious).toBe(0);
  });

  it('totalCost equals the sum of the per-step costs', () => {
    const path = findSmoothestPath(PROGRESSION);
    const sum = path.steps.reduce((s, step) => s + step.costFromPrevious, 0);
    expect(path.totalCost).toBeCloseTo(sum);
  });

  it('finds the true minimum of its objective, verified by brute force over every candidate combination', () => {
    const best = findSmoothestPath(PROGRESSION);
    expect(combinedObjective(best.steps.map((s) => s.voicing))).toBeCloseTo(bruteForceMinimum(PROGRESSION));
  });

  it('honors a locked voicing at a given index', () => {
    const candidates = voicingsFor('Am7');
    const forced = candidates[candidates.length - 1]!;
    const path = findSmoothestPath(PROGRESSION, { locked: [{ index: 1, voicing: forced }] });
    expect(path.steps[1]!.voicing).toBe(forced);
  });

  it('honors a fret window when a shape fits inside it', () => {
    const path = findSmoothestPath(['Cmaj7'], { fretWindow: { min: 7, max: 10 } });
    const notesOutsideWindow = path.steps[0]!.voicing.frets.some((f) => typeof f === 'number' && f > 0 && (f < 7 || f > 10));
    expect(notesOutsideWindow).toBe(false);
  });

  it('throws a descriptive error for a chord symbol with no known voicing', () => {
    expect(() => findSmoothestPath(['Cmaj7', 'Xb13'])).toThrow(/Xb13/);
  });

  it('returns an empty path for an empty progression', () => {
    expect(findSmoothestPath([])).toEqual({ steps: [], totalCost: 0 });
  });
});

describe('findTopPaths', () => {
  it('returns the best path first', () => {
    const [first] = findTopPaths(PROGRESSION, 3);
    const best = findSmoothestPath(PROGRESSION);
    expect(first!.totalCost).toBeCloseTo(best.totalCost);
  });

  it('returns up to `count` genuinely distinct voicing sequences', () => {
    const paths = findTopPaths(PROGRESSION, 3);
    expect(paths.length).toBeGreaterThan(1);
    expect(paths.length).toBeLessThanOrEqual(3);
    const keys = paths.map((p) => p.steps.map((s) => s.voicing.frets.join(',')).join('|'));
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('keeps alternatives sorted by ascending total cost', () => {
    const paths = findTopPaths(PROGRESSION, 3);
    for (let i = 1; i < paths.length; i++) {
      expect(paths[i]!.totalCost).toBeGreaterThanOrEqual(paths[i - 1]!.totalCost - 1e-9);
    }
  });

  it('does not vary a position the caller already locked', () => {
    const candidates = voicingsFor('Am7');
    const forced = candidates[0]!;
    const paths = findTopPaths(PROGRESSION, 3, { locked: [{ index: 1, voicing: forced }] });
    for (const p of paths) {
      expect(p.steps[1]!.voicing).toBe(forced);
    }
  });
});
