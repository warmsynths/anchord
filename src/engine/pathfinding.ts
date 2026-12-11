import type { FretWindow, PathfindingConstraints, ProgressionPath, ProgressionStep, Voicing } from './types.ts';
import { voicingsFor } from './dataset.ts';
import { scoreTransition } from './scoring.ts';
import { difficulty, frettedNotes } from './voicing.ts';
import { DEFAULT_CONFIG, type EngineConfig } from './config.ts';

/** How strongly an individual shape's physical difficulty (barre, stretch, finger count) competes with ease-of-movement. Fixed, not user-configurable. */
export const DIFFICULTY_WEIGHT = 1;

/** A plain triad -- anything else (7ths, maj7, sus, add9, 6, ...) is a "colour" shape for colorLean purposes. */
const PLAIN_QUALITIES = new Set(['maj', 'min']);

export interface PathfindingOptions {
  constraints?: PathfindingConstraints;
  config?: Partial<EngineConfig>;
  candidateSource?: (symbol: string) => Voicing[];
}

export function withinFretWindow(v: Voicing, window: FretWindow): boolean {
  return frettedNotes(v).every((n) => n.fret >= window.min && n.fret <= window.max);
}

/**
 * All known voicings for `symbol`, optionally narrowed to a fret window
 * (e.g. a UI "neck zone"). Falls back to the unfiltered list rather than
 * stranding the caller with nothing, if every known shape lies outside the
 * window. Exported for UIs that want the same candidate set `findSmoothestPath`
 * would consider at a given position -- e.g. to build a voicing-swap menu.
 */
export function candidatesForSymbol(
  symbol: string,
  fretWindow?: FretWindow,
  candidateSource: (symbol: string) => Voicing[] = voicingsFor,
): Voicing[] {
  const cands = candidateSource(symbol);
  if (!fretWindow) return cands;
  const inWindow = cands.filter((c) => withinFretWindow(c, fretWindow));
  return inWindow.length ? inWindow : cands;
}

function candidatesForStep(
  symbol: string,
  index: number,
  constraints: PathfindingConstraints | undefined,
  candidateSource: (symbol: string) => Voicing[],
): Voicing[] {
  const locked = constraints?.locked?.find((l) => l.index === index);
  if (locked) return [locked.voicing];
  return candidatesForSymbol(symbol, constraints?.fretWindow, candidateSource);
}

/**
 * Per-chord selection bias: a positive number lowers a node's cost (makes it
 * more attractive), combining the user's plain-vs-colour lean with a fixed,
 * non-configurable preference for physically easier shapes.
 *
 * At colorLean 2 (default) the lean term is 0 for every shape -- no bias.
 * Below 2 a plain triad earns a bonus (and a colour shape an equal
 * penalty); above 2 it's reversed, more strongly the further from 2.
 *
 * The multiplier is 8, not a token nudge: a "colour" shape that's also
 * notably easier to play than the plain triad it replaces (an open add9/6th
 * shape standing in for a barre chord, say) can out-score that triad on
 * difficulty and transition smoothness alone by several points before lean
 * even enters it, per WEIGHTS and `difficulty()`. 8 is tuned to be the
 * smallest value that reliably lets colorLean 0/4 win that fight for
 * ordinary progressions, so "plain" and "all the colour" actually produce
 * plain and colourful results instead of being out-voted by a shape that
 * merely happens to be easy -- while 1 and 3 stay gentler nudges rather
 * than an instant swing to the extreme.
 */
export function selectionBonus(v: Voicing, config: EngineConfig): number {
  const isPlain = PLAIN_QUALITIES.has(v.chord.quality);
  const lean = config.colorLean;
  const colorBonus = (isPlain ? 2 - lean : lean - 2) * 8;
  return colorBonus - DIFFICULTY_WEIGHT * difficulty(v);
}

interface DpCell {
  cost: number;
  prev: number; // index into previous step's candidate array, -1 for the first step
}

/**
 * Finds the single lowest-cost voicing sequence for `symbols` via a
 * straightforward DP over (position, candidate voicing). Transition
 * smoothness (anchors, slides, fret travel, full-reset avoidance) is the
 * dominant term -- "least movement of finger shapes" is the goal. On top of
 * that, each node gets a small selection bonus: the user's plain-vs-colour
 * lean (config.colorLean, triads <-> colour chords) and a fixed
 * preference for easier-to-play shapes (fewer fingers, no barre, tighter
 * stretch), so ties and near-ties resolve toward a more natural, more
 * playable choice instead of an arbitrary one.
 */
export function findSmoothestPath(symbols: string[], options: PathfindingOptions = {}): ProgressionPath {
  const { constraints, config: configOverrides, candidateSource = voicingsFor } = options;
  const config: EngineConfig = { ...DEFAULT_CONFIG, ...configOverrides };

  if (!symbols.length) return { steps: [], totalCost: 0 };

  const candidates = symbols.map((symbol, i) => candidatesForStep(symbol, i, constraints, candidateSource));
  const missing = symbols.filter((_, i) => candidates[i]!.length === 0);
  if (missing.length) {
    throw new Error(`findSmoothestPath: no voicing available for: ${missing.join(', ')}`);
  }

  const dp: DpCell[][] = candidates.map((cands) => cands.map(() => ({ cost: 0, prev: -1 })));

  candidates[0]!.forEach((cand, j) => {
    dp[0]![j] = { cost: -selectionBonus(cand, config), prev: -1 };
  });

  for (let i = 1; i < candidates.length; i++) {
    candidates[i]!.forEach((cand, j) => {
      let best: DpCell = { cost: Infinity, prev: -1 };
      candidates[i - 1]!.forEach((prevCand, k) => {
        const transition = scoreTransition(prevCand, cand).total;
        const cost = dp[i - 1]![k]!.cost + transition - selectionBonus(cand, config);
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
 * Returns up to `count` distinct smoothest paths for the same progression,
 * ranked by `totalCost` (pure transition smoothness -- least finger
 * movement), independent of the colour-lean/difficulty selection bias.
 *
 * This isn't a true k-shortest-distinct-paths search; it's a pragmatic
 * approximation that reuses `findSmoothestPath` to generate a pool of
 * genuinely different candidates: the DP-optimal path, then for every
 * (position, alternative voicing) pair not already on it, the DP-optimal
 * path with that one position forced to the alternative. Because each
 * candidate is forced to differ at a specific position, they're guaranteed
 * to be distinct voicing sequences, not near-ties that share every shape.
 * The whole pool (including the unforced best) is then sorted by
 * `totalCost`, so the result is consistently ascending even though the DP
 * that generated each candidate optimizes a slightly different objective.
 */
export function findTopPaths(symbols: string[], count = 3, options: PathfindingOptions = {}): ProgressionPath[] {
  const { constraints, candidateSource = voicingsFor } = options;
  const best = findSmoothestPath(symbols, options);
  if (!symbols.length) return [best];

  const seen = new Set([pathKey(best)]);
  const pool: ProgressionPath[] = [best];

  symbols.forEach((symbol, i) => {
    const alreadyLocked = constraints?.locked?.some((l) => l.index === i);
    if (alreadyLocked) return; // nothing to vary at a position the caller pinned

    const used = best.steps[i]!.voicing;
    const cands = candidatesForStep(symbol, i, constraints, candidateSource);
    cands.forEach((cand) => {
      if (cand === used) return;
      const forcedConstraints: PathfindingConstraints = {
        ...constraints,
        locked: [...(constraints?.locked ?? []), { index: i, voicing: cand }],
      };
      const path = findSmoothestPath(symbols, { ...options, constraints: forcedConstraints });
      const key = pathKey(path);
      if (seen.has(key)) return;
      seen.add(key);
      pool.push(path);
    });
  });

  pool.sort((a, b) => a.totalCost - b.totalCost);
  return pool.slice(0, count);
}
