import type { TransitionCost, Voicing } from './types.ts';
import { computeMovementDiff } from './diff.ts';
import { centerOfGravity, frettedNotes } from './voicing.ts';

/**
 * Tuning knobs for transition cost. Comfort of hand movement is the
 * dominant signal (per product direction: ease of repositioning matters
 * far more than, say, keeping open strings ringing -- which is deliberately
 * not scored here at all).
 */
export const WEIGHTS = {
  /** Reward per string where a finger stays on the exact same fret. */
  anchor: 3,
  /** Reward per string where a finger stays put and only slides fret. */
  slide: 1.5,
  /** Penalty per fret the hand's center of gravity travels. */
  travelPerFret: 2,
  /** Flat penalty when the hand has to fully reset (no anchors or slides at all). */
  fullReset: 6,
} as const;

/**
 * Cost of moving from `a` to `b`. Lower is smoother/more comfortable;
 * the result can be negative when a transition is mostly anchors/slides
 * with little travel. Plain-vs-colour lean (a plain triad vs. a colorful
 * extended chord) is intentionally not part of this -- that's a per-chord
 * preference applied during voicing selection, not a property of a
 * transition between two shapes.
 */
export function scoreTransition(a: Voicing, b: Voicing): TransitionCost {
  const diff = computeMovementDiff(a, b);

  const anchorReward = diff.anchors.length * WEIGHTS.anchor;
  const slideReward = diff.slides.length * WEIGHTS.slide;

  const travelPenalty = Math.abs(centerOfGravity(b) - centerOfGravity(a)) * WEIGHTS.travelPerFret;

  const nothingStaysPlanted = diff.anchors.length === 0 && diff.slides.length === 0;
  const eitherHandHasFrettedNotes = frettedNotes(a).length > 0 || frettedNotes(b).length > 0;
  const resetPenalty = nothingStaysPlanted && eitherHandHasFrettedNotes ? WEIGHTS.fullReset : 0;

  const total = travelPenalty + resetPenalty - anchorReward - slideReward;

  return { total, anchorReward, slideReward, travelPenalty, resetPenalty, diff };
}
