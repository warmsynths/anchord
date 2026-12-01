import { describe, expect, it } from 'vitest';
import { findSmoothestPath, findTopPaths, selectionBonus } from './pathfinding.ts';
import { voicingsFor } from './dataset.ts';
import { scoreTransition } from './scoring.ts';
import { DEFAULT_CONFIG, type EngineConfig } from './config.ts';
import type { Voicing } from './types.ts';

const PROGRESSION = ['Cmaj7', 'Am7', 'Dm7', 'G7'];

/** The exact objective findSmoothestPath's DP minimizes for a given config. */
function combinedObjective(voicings: Voicing[], config: EngineConfig = DEFAULT_CONFIG): number {
  let total = -selectionBonus(voicings[0]!, config);
  for (let i = 1; i < voicings.length; i++) {
    total += scoreTransition(voicings[i - 1]!, voicings[i]!).total - selectionBonus(voicings[i]!, config);
  }
  return total;
}

/** Brute-forces every candidate combination to find the true minimum of `combinedObjective`. */
function bruteForceMinimum(symbols: string[], config: EngineConfig = DEFAULT_CONFIG): number {
  const candidateLists = symbols.map((s) => voicingsFor(s));
  let best = Infinity;
  function recurse(i: number, chosen: Voicing[]): void {
    if (i === candidateLists.length) {
      best = Math.min(best, combinedObjective(chosen, config));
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

  it('finds the true minimum of its objective at the default (neutral) config, verified by brute force', () => {
    const best = findSmoothestPath(PROGRESSION);
    expect(combinedObjective(best.steps.map((s) => s.voicing))).toBeCloseTo(bruteForceMinimum(PROGRESSION));
  });

  it('finds the true minimum of its objective with a non-default colorLean, verified by brute force', () => {
    const config = { colorLean: 4 };
    const best = findSmoothestPath(PROGRESSION, { config });
    const fullConfig = { ...DEFAULT_CONFIG, ...config };
    expect(combinedObjective(best.steps.map((s) => s.voicing), fullConfig)).toBeCloseTo(bruteForceMinimum(PROGRESSION, fullConfig));
  });

  it('colorLean 0 picks a plain triad and colorLean 4 picks a colour shape, for the same chord', () => {
    const mixed = [...voicingsFor('C'), ...voicingsFor('Cadd9')];
    const source = () => mixed;

    const towardPlain = findSmoothestPath(['C'], { config: { colorLean: 0 }, candidateSource: source });
    const towardColour = findSmoothestPath(['C'], { config: { colorLean: 4 }, candidateSource: source });

    expect(towardPlain.steps[0]!.voicing.chord.quality).toBe('maj');
    expect(towardColour.steps[0]!.voicing.chord.quality).toBe('add9');
  });

  it('honors a locked voicing at a given index', () => {
    const candidates = voicingsFor('Am7');
    const forced = candidates[candidates.length - 1]!;
    const path = findSmoothestPath(PROGRESSION, { constraints: { locked: [{ index: 1, voicing: forced }] } });
    expect(path.steps[1]!.voicing).toBe(forced);
  });

  it('honors a fret window when a shape fits inside it', () => {
    const path = findSmoothestPath(['Cmaj7'], { constraints: { fretWindow: { min: 7, max: 10 } } });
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
  it('returns the smoothest (lowest totalCost) path first, at least as good as the DP-optimal pick', () => {
    const [first] = findTopPaths(PROGRESSION, 3);
    const best = findSmoothestPath(PROGRESSION);
    expect(first!.totalCost).toBeLessThanOrEqual(best.totalCost + 1e-9);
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
    const paths = findTopPaths(PROGRESSION, 3, { constraints: { locked: [{ index: 1, voicing: forced }] } });
    for (const p of paths) {
      expect(p.steps[1]!.voicing).toBe(forced);
    }
  });
});
