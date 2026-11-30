import type { ChordAlteration, ChordQuality, ParsedChord } from './types.ts';

const NOTE_RE = /^[A-G][#b]?/;

/** Quality tokens, tried in this order (most specific / longest first). */
const QUALITY_PATTERNS: Array<[RegExp, ChordQuality]> = [
  // minor-major family -- must precede the plain "maj7" checks below, since
  // e.g. "mmaj7" would otherwise never reach them (it starts with "m").
  [/^m(?:in)?maj11/i, 'mMaj11'],
  [/^m(?:in)?maj9/i, 'mMaj9'],
  [/^m(?:in)?maj7/i, 'mMaj7'],
  // "maj11"/"maj13" must precede plain "maj7"/"maj9"/"maj" -- those would
  // otherwise consume just the "maj" prefix and silently drop the "11"/"13".
  [/^maj11/i, 'maj11'],
  [/^maj13/i, 'maj13'],
  [/^maj9/i, 'maj9'],
  [/^maj7/i, 'maj7'],
  [/^m7b5/i, 'm7b5'],
  [/^[oø]7/i, 'm7b5'],
  [/^dim7/i, 'dim7'],
  [/^°7/, 'dim7'],
  [/^dim/i, 'dim'],
  [/^[oø°]/, 'dim'],
  [/^aug/i, 'aug'],
  [/^\+/, 'aug'],
  // "m11"/"m13" must precede the lone-"m" catch-all at the bottom.
  [/^m11/i, 'm11'],
  [/^m13/i, 'm13'],
  [/^m9/i, 'm9'],
  // "m6/9"/"m69" must precede the plain "m6" check below.
  [/^m6\/9/i, 'm6/9'],
  [/^m69/i, 'm6/9'],
  [/^m6/i, 'm6'],
  [/^m7/i, 'm7'],
  [/^min7/i, 'm7'],
  // "madd9" must precede the lone-"m" catch-all.
  [/^madd9/i, 'mAdd9'],
  [/^6\/9/, '6/9'],
  [/^69/, '6/9'],
  [/^add9/i, 'add9'],
  [/^7sus4/i, '7sus4'],
  [/^sus2/i, 'sus2'],
  [/^sus4?/i, 'sus4'],
  [/^6/, '6'],
  [/^9/, '9'],
  [/^11/, '11'],
  [/^13/, '13'],
  [/^7/, '7'],
  [/^maj/i, 'maj'],
  // A lone "m" (not followed by "aj") means minor. Case-insensitive, so a
  // bare capital "M" is also read as minor here rather than major -- an
  // ambiguous, rarely-used notation we deliberately don't try to resolve.
  [/^m(?!aj)/i, 'min'],
  [/^-/, 'min'],
];

/** Longer alteration numbers must be tried before their single-digit prefixes. */
const ALTERATION_RE = /([#b])(11|13|5|6|9)/g;

function normalize(raw: string): string {
  return raw.trim().replace(/♭/g, 'b').replace(/♯/g, '#').replace(/Δ/g, 'maj7');
}

/**
 * Parses a chord symbol like "F#m7b5/C#" or "C6/9" into its root, quality,
 * alterations and optional slash bass. Lenient by design: a symbol it can't
 * fully make sense of still yields a best-effort root + quality rather than
 * throwing, since this feeds a UI that must handle partial input gracefully.
 */
export function parseChordSymbol(raw: string): ParsedChord {
  const symbol = normalize(raw);
  const rootMatch = NOTE_RE.exec(symbol);
  if (!rootMatch) {
    throw new Error(`parseChordSymbol: "${raw}" does not start with a note name (A-G).`);
  }
  const root = rootMatch[0];
  let rest = symbol.slice(root.length);

  let quality: ChordQuality = 'maj';
  for (const [re, q] of QUALITY_PATTERNS) {
    const m = re.exec(rest);
    if (m) {
      quality = q;
      rest = rest.slice(m[0].length);
      break;
    }
  }

  // Strip grouping punctuation the alterations might be wrapped in, e.g. "(#9,b13)".
  let altScratch = rest.replace(/[(),\s]/g, '');
  const alterations: ChordAlteration[] = [];
  let altMatch: RegExpExecArray | null;
  ALTERATION_RE.lastIndex = 0;
  while ((altMatch = ALTERATION_RE.exec(altScratch))) {
    alterations.push({ accidental: altMatch[1] as '#' | 'b', degree: Number(altMatch[2]) });
  }
  altScratch = altScratch.replace(ALTERATION_RE, '');

  let bass: string | undefined;
  const slashIdx = altScratch.indexOf('/');
  if (slashIdx >= 0) {
    const bassCandidate = NOTE_RE.exec(altScratch.slice(slashIdx + 1));
    if (bassCandidate) bass = bassCandidate[0];
  }

  return { symbol: raw, root, quality, alterations, bass };
}
