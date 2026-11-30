import type { FretWindow, PathfindingConstraints, ProgressionPath, ProgressionStep, Voicing } from './types.ts';
import { voicingsFor } from './dataset.ts';
import { scoreTransition } from './scoring.ts';
import { frettedNotes, richness } from './voicing.ts';

/** How strongly a per-chord preference for colorful/extended voicings competes with ease-of-movement. */
export const RICHNESS_BIAS = 1;

function withinFretWindow(v: Voicing, window: FretWindow): boolean {
  return frettedNotes(v).every((n) => n.fret >= window.min && n.fret <= window.max);
}

function candidatesForStep(
  symbol: string,
  index: number,
  constraints: PathfindingConstraints | undefined,
  candidateSource: (symbol: string) => Voicing[],
): Voicing[] {
  const locked = constraints?.locked?.find((l) => l.index === index);
  if (locked) return [locked.voicing];

  let cands = candidateSource(symbol);
  if (constraints?.fretWindow) {
    const inWindow = cands.filter((c) => withinFretWindow(c, constraints.fretWindow!));
    // Prefer shapes that honor the window, but don't strand the caller with
    // no voicing at all just because every known shape for this chord lies
    // outside it.
    if (inWindow.length) cands = inWindow;
  }
  return cands;
}

interface DpCell {
  cost: number;
  prev: number; // index into previous step's candidate array, -1 for the first step
}

/**
 * Finds the single lowest-cost voicing sequence for `symbols` via a
 * straightforward DP over (position, candidate voicing). Node cost
 * subtracts a small bonus for richer/more colorful voicings so that, all
 * else equal, a maj7/add9/9th/sus shape is preferred over a plain triad;
 * transition smoothness (anchors, slides, fret travel) still dominates.
 */
export function findSmoothestPath(
  symbols: string[],
  constraints?: PathfindingConstraints,
  candidateSource: (symbol: string) => Voicing[] = voicingsFor,
): ProgressionPath {
  if (!symbols.length) return { steps: [], totalCost: 0 };

  const candidates = symbols.map((symbol, i) => candidatesForStep(symbol, i, constraints, candidateSource));
  const missing = symbols.filter((_, i) => candidates[i]!.length === 0);
  if (missing.length) {
    throw new Error(`findSmoothestPath: no voicing available for: ${missing.join(', ')}`);
  }

  const dp: DpCell[][] = candidates.map((cands) => cands.map(() => ({ cost: 0, prev: -1 })));

  candidates[0]!.forEach((cand, j) => {
    dp[0]![j] = { cost: -RICHNESS_BIAS * richness(cand), prev: -1 };
  });

  for (let i = 1; i < candidates.length; i++) {
    candidates[i]!.forEach((cand, j) => {
      let best: DpCell = { cost: Infinity, prev: -1 };
      candidates[i - 1]!.forEach((prevCand, k) => {
        const transition = scoreTransition(prevCand, cand).total;
        const cost = dp[i - 1]![k]!.cost + transition - RICHNESS_BIAS * richness(cand);
        if (cost < best.cost) best = { cost, prev: k };
      });
      dp[i]![j] = best;
    });
  }

  const last = dp[dp.length - 1]!;
  let bestJ = 0;
  last.forEach((cell, j) => {
    if (cell.cost < last[bestJ]!.cost) bestJ = j;
  });

  const steps: ProgressionStep[] = [];
  let j = bestJ;
  for (let i = candidates.length - 1; i >= 0; i--) {
    const voicing = candidates[i]![j]!;
    const costFromPrevious = i === 0 ? 0 : scoreTransition(candidates[i - 1]![dp[i]![j]!.prev]!, voicing).total;
    steps.unshift({ symbol: symbols[i]!, voicing, costFromPrevious });
    j = dp[i]![j]!.prev;
  }

  const totalCost = steps.reduce((sum, s) => sum + s.costFromPrevious, 0);
  return { steps, totalCost };
}

function pathKey(path: ProgressionPath): string {
  return path.steps.map((s) => `${s.voicing.symbol}:${s.voicing.frets.join(',')}:${s.voicing.family ?? ''}`).join('>');
}

/**
 * Returns up to `count` distinct smoothest paths for the same progression.
 * This isn't a true k-shortest-distinct-paths search; it's a pragmatic
 * approximation that reuses `findSmoothestPath`: take the best path, then
 * for every (position, alternative voicing) pair not already on the best
 * path, re-run the DP with that one position locked to the alternative and
 * keep the resulting full path. Because each alternative is forced to
 * differ from the best path at a specific position, the results are
 * guaranteed to be genuinely different voicing sequences, not near-ties
 * that happen to share every chord shape.
 */
export function findTopPaths(
  symbols: string[],
  count = 3,
  constraints?: PathfindingConstraints,
  candidateSource: (symbol: string) => Voicing[] = voicingsFor,
): ProgressionPath[] {
  const best = findSmoothestPath(symbols, constraints, candidateSource);
  if (!symbols.length) return [best];

  const seen = new Set([pathKey(best)]);
  const alternatives: ProgressionPath[] = [];

  symbols.forEach((symbol, i) => {
    const alreadyLocked = constraints?.locked?.some((l) => l.index === i);
    if (alreadyLocked) return; // nothing to vary at a position the caller pinned

    const used = best.steps[i]!.voicing;
    const cands = candidatesForStep(symbol, i, constraints, candidateSource);
    cands.forEach((cand) => {
      if (cand === used) return;
      const forced: PathfindingConstraints = {
        ...constraints,
        locked: [...(constraints?.locked ?? []), { index: i, voicing: cand }],
      };
      const path = findSmoothestPath(symbols, forced, candidateSource);
      const key = pathKey(path);
      if (seen.has(key)) return;
      seen.add(key);
      alternatives.push(path);
    });
  });

  alternatives.sort((a, b) => a.totalCost - b.totalCost);
  return [best, ...alternatives.slice(0, Math.max(0, count - 1))];
}
