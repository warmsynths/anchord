import type { FretWindow, Voicing } from '../engine/types.ts';
import { parseChordSymbol } from '../engine/chordSymbol.ts';
import { DATASET, voicingsFor } from '../engine/dataset.ts';
import { withinFretWindow } from '../engine/pathfinding.ts';
import { difficulty } from '../engine/voicing.ts';

/**
 * At most this many shapes per *quality* survive into the candidate pool
 * (ties broken by physical ease). The imported chords-db data can offer
 * dozens of positions for a single quality, and a bare triad's pool spans
 * several qualities on top of that -- left uncapped, both the DP (run on
 * every render) and the swap tray (meant for a human to scan) blow up.
 * Capping per quality, not overall, keeps every quality in a chord family
 * represented, so the colour-lean selector still has real choices to make.
 *
 * The cap is tighter when multiple qualities are in play (a bare "C"
 * spanning its whole major family) than when the user named one exact
 * quality ("Cmaj7"): an exact lookup has only one quality group to begin
 * with, so a more generous cap there costs nothing performance-wise but
 * gives the swap tray more real alternatives to show.
 */
const MAX_PER_QUALITY_SINGLE = 5;
const MAX_PER_QUALITY_FAMILY = 2;

function capPerQuality(pool: Voicing[]): Voicing[] {
  const byQuality = new Map<string, Voicing[]>();
  for (const v of pool) {
    const list = byQuality.get(v.chord.quality) ?? [];
    list.push(v);
    byQuality.set(v.chord.quality, list);
  }
  const max = byQuality.size > 1 ? MAX_PER_QUALITY_FAMILY : MAX_PER_QUALITY_SINGLE;
  const capped: Voicing[] = [];
  for (const list of byQuality.values()) {
    list.sort((a, b) => difficulty(a) - difficulty(b));
    capped.push(...list.slice(0, max));
  }
  return capped;
}

/**
 * Qualities a bare major/minor token is open to being "upgraded" into, so
 * the colour-lean selector has something to actually choose between for the
 * common case of typing plain chords (e.g. "C Am F G"). A token that
 * already names a specific quality (e.g. "Cmaj7", "G7") is never upgraded
 * -- it matches that quality exactly, the same as the engine's `voicingsFor`.
 */
const MAJ_FAMILY = new Set(['maj', '6', 'maj7', 'add9', '6/9', 'sus2', 'sus4']);
const MIN_FAMILY = new Set(['min', 'm6', 'm7', 'm9', 'mMaj7']);

/**
 * All known voicings for a user-typed token, optionally narrowed to a fret
 * window. A bare root ("C") or bare minor ("Am") -- nothing more specific
 * typed -- is matched against every quality in its chord family, not just
 * "maj"/"min" exactly, so the colour-lean selector can move it toward a plainer
 * triad or a more colorful extended voicing. Anything more specific than
 * that (e.g. "Cmaj7", "G7", "Dsus2") matches only that exact quality.
 * Returns [] for a token that isn't a parseable chord at all.
 */
export function candidatesForToken(token: string, fretWindow: FretWindow): Voicing[] {
  let pool: Voicing[];
  try {
    const parsed = parseChordSymbol(token);
    const isPlainMajor = parsed.quality === 'maj' && !parsed.bass && token === parsed.root;
    const isPlainMinor = parsed.quality === 'min' && !parsed.bass && token === `${parsed.root}m`;
    if (isPlainMajor || isPlainMinor) {
      const family = isPlainMajor ? MAJ_FAMILY : MIN_FAMILY;
      pool = DATASET.filter((v) => v.chord.root === parsed.root && !v.chord.bass && family.has(v.chord.quality));
    } else {
      pool = voicingsFor(token);
    }
  } catch {
    return [];
  }
  if (!pool.length) return [];
  const inWindow = pool.filter((v) => withinFretWindow(v, fretWindow));
  return capPerQuality(inWindow.length ? inWindow : pool);
}
