import { find, fromPattern, patterns } from '@tonaljs/progression';

/** tonal.js's catalogue of named jazz/pop/blues progressions (roman numerals + family), not real-song data. */
const ALL_PATTERNS = patterns();

/**
 * tonal.js names a pattern two ways: `name` (its roman-numeral shorthand,
 * e.g. "I–V–vi–IV") and `aliases` (alternate names, which for most entries
 * includes a plain-English one like "turnaround" or "doo-wop" -- but not
 * consistently in the same slot, so this picks whichever candidate doesn't
 * contain the numeral-joining en-dash, falling back to `name` itself for
 * the few entries with no plain-English alias at all.
 */
function friendlyLabel(p: { name: string; aliases: string[] }): string {
  const candidates = [p.name, ...p.aliases];
  return candidates.find((c) => !c.includes('–')) ?? p.name;
}

export interface ExampleProgression {
  label: string;
  tokens: string;
}

/** One pattern + key per example, picked for genre variety (pop, doo-wop, blues, jazz) rather than jazz-catalogue coverage. */
const EXAMPLE_SPECS: { pattern: string; tonic: string }[] = [
  { pattern: 'I–V–vi–IV', tonic: 'G' },
  { pattern: 'I–vi–IV–V', tonic: 'C' },
  { pattern: 'I–IV–V', tonic: 'D' },
  { pattern: 'I7–IV7–I7', tonic: 'A' },
  { pattern: 'ii–V–I', tonic: 'F' },
  { pattern: 'I–vi–ii–V', tonic: 'C' },
];

export const EXAMPLE_PROGRESSIONS: ExampleProgression[] = EXAMPLE_SPECS.map(({ pattern, tonic }) => {
  const meta = ALL_PATTERNS.find((p) => p.name === pattern)!;
  return { label: friendlyLabel(meta), tokens: fromPattern(pattern, tonic).join(' ') };
});

export interface DetectedPattern {
  label: string;
  tonic: string;
}

/**
 * Looks for a named pattern that matches the user's ENTIRE typed
 * progression, not just some sub-span of it -- a partial match ("this
 * contains a ii-V-I somewhere") is a different, noisier feature than a
 * single confident badge. Pure string/theory matching against the typed
 * chord symbols, independent of whether our own voicing library happens to
 * have a shape for each of them.
 */
export function detectPattern(tokens: string[]): DetectedPattern | null {
  if (tokens.length < 2) return null;
  try {
    for (const p of ALL_PATTERNS) {
      for (const m of find(tokens, p.name)) {
        if (m.start === 0 && m.length === tokens.length) {
          return { label: friendlyLabel(p), tonic: m.tonic };
        }
      }
    }
  } catch {
    /* tonal can throw on input it can't parse as chords; no match is a fine answer */
  }
  return null;
}
