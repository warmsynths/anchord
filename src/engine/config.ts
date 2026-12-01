/**
 * User-facing tuning knobs for voicing selection. These sit on top of
 * transition smoothness (anchors/slides/fret-travel/reset), which always
 * dominates -- "least movement of finger shapes" is the primary goal, these
 * are secondary preferences that nudge ties and near-ties.
 */
export interface EngineConfig {
  /**
   * 0 = push toward plain triads, 2 = neutral/default, 4 = push toward
   * colorful extended voicings (7, maj7, sus, add9, 6, ...), more strongly
   * the further from 2. A 5-step dot selector's native range.
   */
  colorLean: number;
}

export const DEFAULT_CONFIG: EngineConfig = { colorLean: 2 };

export const COLOR_LEAN_RANGE = { min: 0, max: 4, step: 1 } as const;
