/**
 * User-facing tuning knobs for voicing selection. These sit on top of
 * transition smoothness (anchors/slides/fret-travel/reset), which always
 * dominates -- "least movement of finger shapes" is the primary goal, these
 * are secondary preferences that nudge ties and near-ties.
 */
export interface EngineConfig {
  /**
   * -1 = push toward plain triads, 0 = neutral, 1 = push toward colorful
   * extended voicings (maj7, 9, add9, sus, 6/9, ...). A UI slider's native
   * range.
   */
  richnessBias: number;
}

export const DEFAULT_CONFIG: EngineConfig = { richnessBias: 0 };

export const RICHNESS_BIAS_RANGE = { min: -1, max: 1, step: 0.1 } as const;

/** Internal scale applied to `richnessBias` so +-1 is meaningful next to transition costs (anchor=3, reset=6). */
export const RICHNESS_SCALE = 3;
