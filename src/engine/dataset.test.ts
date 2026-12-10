import { describe, expect, it } from 'vitest';
import { assertValidVoicing } from './voicing.ts';
import { DATASET, voicingsFor } from './dataset.ts';
import { missingDefiningTone, unexpectedPitchClass } from '../../scripts/pitchCheck.ts';

describe('DATASET', () => {
  it('is non-empty and every shape is independently valid', () => {
    expect(DATASET.length).toBeGreaterThan(10);
    for (const voicing of DATASET) {
      expect(() => assertValidVoicing(voicing)).not.toThrow();
    }
  });

  it('never sounds a pitch class foreign to its own symbol (catches source-data errors like a mistranscribed shape)', () => {
    const offenders = DATASET.filter((v) => unexpectedPitchClass(v.symbol, v.chord.root, v.chord.quality, v.frets) !== null).map((v) => v.symbol);
    expect(offenders).toEqual([]);
  });

  it('always sounds the tone that makes it more than a plain triad, when its symbol claims one', () => {
    const offenders = DATASET.filter((v) => missingDefiningTone(v.symbol, v.frets)).map((v) => v.symbol);
    expect(offenders).toEqual([]);
  });

  it('covers every chord in the example progression with more than one voicing', () => {
    for (const symbol of ['Cmaj7', 'Am7', 'Dm7', 'G7']) {
      expect(voicingsFor(symbol).length).toBeGreaterThan(1);
    }
  });
});

describe('voicingsFor', () => {
  it('matches by parsed chord identity, not raw string equality', () => {
    // "Dmin7" is a different spelling of the same quality as "Dm7".
    expect(voicingsFor('Dm7').length).toBe(voicingsFor('Dmin7').length);
  });

  it('does not conflate a major and minor chord with the same root', () => {
    const cMajor = voicingsFor('C');
    const forC = cMajor.every((v) => v.chord.quality !== 'min');
    expect(forC).toBe(true);
  });

  it('returns an empty array for a root/quality/alteration combination not in the library', () => {
    // No source in the dataset carries compound alterations like this one.
    expect(voicingsFor('C7#9b13')).toEqual([]);
  });
});
