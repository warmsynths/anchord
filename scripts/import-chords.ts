/**
 * Converts @tombatossals/chords-db's guitar.json into our Voicing[] format,
 * validates every shape, and writes the result as a generated TS module.
 * Runs automatically on `npm install` and before every `npm run build`
 * (see package.json), so bumping chords-db's version and reinstalling picks
 * up upstream data changes with no separate manual step -- run it by hand
 * with `npm run generate:chords` to preview a bump's effect via `git diff`
 * before committing.
 *
 * Not part of the app's runtime -- chords-db is a devDependency used only
 * here, at import time, not shipped to the browser.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import chordsDb from '@tombatossals/chords-db/lib/guitar.json' with { type: 'json' };
import { parseChordSymbol } from '../src/engine/chordSymbol.ts';
import { assertValidVoicing } from '../src/engine/voicing.ts';
import { missingDefiningTone, unexpectedPitchClass } from './pitchCheck.ts';
import type { Barre, Finger, FretPosition, Voicing } from '../src/engine/types.ts';

interface DbPosition {
  frets: number[];
  fingers: number[];
  baseFret: number;
  barres?: number[];
  capo?: boolean;
  midi?: number[];
}
interface DbChordEntry {
  key: string;
  suffix: string;
  positions: DbPosition[];
}
type DbShape = { chords: Record<string, DbChordEntry[]> };

const db = chordsDb as unknown as DbShape;

/** suffix -> the text appended to the root to form a symbol our parser understands. null = skip entirely. */
const SKIP_SUFFIXES = new Set(['7sg', 'alt']); // ambiguous/non-standard in this dataset; not worth guessing
const SUFFIX_REMAP: Record<string, string> = {
  major: '',
  minor: 'm',
  '69': '6/9',
  m69: 'm6/9',
  aug7: '7#5',
  aug9: '9#5',
};

function suffixToSymbolSuffix(suffix: string): string | null {
  if (SKIP_SUFFIXES.has(suffix)) return null;
  return SUFFIX_REMAP[suffix] ?? suffix;
}

const skipped = new Map<string, number>();
function recordSkip(reason: string) {
  skipped.set(reason, (skipped.get(reason) ?? 0) + 1);
}

function convertPosition(root: string, suffix: string, pos: DbPosition): Voicing | null {
  const symbolSuffix = suffixToSymbolSuffix(suffix);
  if (symbolSuffix === null) {
    recordSkip(`unmapped suffix "${suffix}"`);
    return null;
  }
  const symbol = `${root}${symbolSuffix}`;

  let chord;
  try {
    chord = parseChordSymbol(symbol);
  } catch {
    recordSkip(`unparseable symbol "${symbol}"`);
    return null;
  }

  const frets: FretPosition[] = [];
  const fingers: (Finger | null)[] = [];
  for (let i = 0; i < 6; i++) {
    const raw = pos.frets[i]!;
    if (raw === -1) {
      frets.push('x');
      fingers.push(null);
      continue;
    }
    if (raw === 0) {
      frets.push(0);
      fingers.push(0);
      continue;
    }
    const abs = pos.baseFret + (raw - 1);
    const f = pos.fingers[i]!;
    if (f === 0) {
      recordSkip(`fretted string with no finger ("${symbol}")`);
      return null;
    }
    frets.push(abs);
    fingers.push(f as 1 | 2 | 3 | 4);
  }

  let barre: Barre | undefined;
  if (pos.barres?.length) {
    let best: { fromString: number; toString: number; finger: number } | null = null;
    for (const relFret of pos.barres) {
      const idxs = [0, 1, 2, 3, 4, 5].filter((i) => pos.frets[i] === relFret && pos.fingers[i]! > 0);
      if (idxs.length < 2) continue; // a "barre" covering <2 strings isn't a real barre
      const finger = pos.fingers[idxs[0]!]!;
      if (!idxs.every((i) => pos.fingers[i] === finger)) continue; // inconsistent finger across the span; skip this barre
      const fromString = Math.min(...idxs);
      const toString = Math.max(...idxs);
      if (!best || toString - fromString > best.toString - best.fromString) best = { fromString, toString, finger };
    }
    if (best) {
      barre = {
        fret: frets[best.fromString] as number,
        fromString: best.fromString as Barre['fromString'],
        toString: best.toString as Barre['toString'],
        finger: best.finger as Barre['finger'],
      };
    }
  }

  const voicing: Voicing = {
    symbol,
    chord,
    frets: frets as Voicing['frets'],
    fingers: fingers as Voicing['fingers'],
    barre,
    family: 'chords-db',
  };

  try {
    assertValidVoicing(voicing);
  } catch (e) {
    recordSkip(`failed validation: ${(e as Error).message}`);
    return null;
  }

  if (unexpectedPitchClass(symbol, chord.root, chord.quality, voicing.frets) !== null) {
    recordSkip(`sounds an unexpected pitch class for "${symbol}" (likely a source-data error)`);
    return null;
  }

  if (missingDefiningTone(symbol, voicing.frets)) {
    recordSkip(`doesn't sound the tone that makes it "${symbol}" rather than a plain triad (likely a source-data error)`);
    return null;
  }

  return voicing;
}

const imported: Voicing[] = [];
for (const entries of Object.values(db.chords)) {
  for (const entry of entries) {
    for (const pos of entry.positions) {
      const v = convertPosition(entry.key, entry.suffix, pos);
      if (v) imported.push(v);
    }
  }
}

// Dedupe exact-duplicate shapes (same symbol + same frets), which do occur
// across a couple of suffix/root combinations in the source data.
const seen = new Set<string>();
const deduped = imported.filter((v) => {
  const key = `${v.symbol}:${v.frets.join(',')}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

console.log(`imported ${deduped.length} voicings (${imported.length - deduped.length} exact duplicates dropped)`);
console.log('skipped:');
for (const [reason, count] of [...skipped.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${count}x ${reason}`);
}

const header = `// GENERATED by scripts/import-chords.ts from @tombatossals/chords-db -- do not edit by hand.
// Regenerated automatically on \`npm install\` and \`npm run build\`; run \`npm run generate:chords\` to do it by hand.
import { parseChordSymbol } from './chordSymbol.ts';
import type { Barre, Voicing } from './types.ts';

function v(symbol: string, frets: Voicing['frets'], fingers: Voicing['fingers'], barre?: Barre): Voicing {
  return { symbol, chord: parseChordSymbol(symbol), frets, fingers, barre, family: 'chords-db' };
}

export const IMPORTED_DATASET: Voicing[] = [
`;

const body = deduped
  .map((vc) => {
    const frets = JSON.stringify(vc.frets);
    const fingers = JSON.stringify(vc.fingers);
    const barre = vc.barre ? `, ${JSON.stringify(vc.barre)}` : '';
    return `  v(${JSON.stringify(vc.symbol)}, ${frets}, ${fingers}${barre}),`;
  })
  .join('\n');

const footer = `\n];\n`;

const outPath = fileURLToPath(new URL('../src/engine/importedDataset.ts', import.meta.url));
writeFileSync(outPath, header + body + footer);
console.log(`wrote ${outPath}`);
