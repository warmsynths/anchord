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

/** Display spelling for each of the 12 keys, picked for readability (flats where conventionally used). */
export const LIBRARY_KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

export const FAMILY_ORDER = ['cadence', 'turnaround', 'launcher', 'pop', 'blues'] as const;

export const FAMILY_META: Record<(typeof FAMILY_ORDER)[number], { label: string; description: string; dot: string }> = {
  cadence: { label: 'Cadence', description: 'Endings that resolve home', dot: '#5ea8f2' },
  turnaround: { label: 'Turnaround', description: 'Loops that lead back to the top', dot: '#ea83b1' },
  launcher: { label: 'Launcher', description: 'Set up the next section', dot: '#d6a13c' },
  pop: { label: 'Pop', description: 'Four-chord loops and their cousins', dot: '#5dc07b' },
  blues: { label: 'Blues', description: 'The dominant-seventh blues turnaround', dot: '#151515' },
};

export interface ProgressionEntry {
  label: string;
  /** A second alias, shown as "aka", when the pattern has one beyond its main label. */
  aka?: string;
  family: string;
  /** Roman-numeral formula (first alternative of each degree), joined for display. */
  formula: string;
  chordCount: number;
  generate(tonic: string): string[];
}

/** The full 38-pattern catalogue, for a browsable/searchable library -- same source as EXAMPLE_PROGRESSIONS and detectPattern. */
export function listPatterns(): ProgressionEntry[] {
  return ALL_PATTERNS.map((p) => {
    const label = friendlyLabel(p);
    const aka = [p.name, ...p.aliases].find((c) => c !== label && !c.includes('–'));
    return {
      label,
      aka,
      family: p.family,
      formula: p.numerals.map((n) => n.split('|')[0]).join('–'),
      chordCount: p.numerals.length,
      generate: (tonic: string) => fromPattern(p.name, tonic),
    };
  });
}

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
