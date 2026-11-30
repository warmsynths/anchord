import { describe, expect, it } from 'vitest';
import { parseChordSymbol } from './chordSymbol.ts';

describe('parseChordSymbol', () => {
  it('parses a plain major triad', () => {
    expect(parseChordSymbol('C')).toEqual({ symbol: 'C', root: 'C', quality: 'maj', alterations: [], bass: undefined });
  });

  it('parses a minor chord', () => {
    expect(parseChordSymbol('Am')).toMatchObject({ root: 'A', quality: 'min' });
  });

  it('distinguishes maj7 from m7', () => {
    expect(parseChordSymbol('Cmaj7')).toMatchObject({ root: 'C', quality: 'maj7' });
    expect(parseChordSymbol('Cm7')).toMatchObject({ root: 'C', quality: 'm7' });
  });

  it('parses minor-major7', () => {
    expect(parseChordSymbol('CmMaj7')).toMatchObject({ root: 'C', quality: 'mMaj7' });
  });

  it('parses half-diminished written both ways', () => {
    expect(parseChordSymbol('Bm7b5')).toMatchObject({ root: 'B', quality: 'm7b5' });
    expect(parseChordSymbol('Bø7')).toMatchObject({ root: 'B', quality: 'm7b5' });
  });

  it('parses dim and dim7', () => {
    expect(parseChordSymbol('Cdim')).toMatchObject({ quality: 'dim' });
    expect(parseChordSymbol('Cdim7')).toMatchObject({ quality: 'dim7' });
  });

  it('parses 6/9 without mistaking it for a slash bass', () => {
    expect(parseChordSymbol('C6/9')).toMatchObject({ root: 'C', quality: '6/9', bass: undefined });
  });

  it('parses a slash chord with a bass note', () => {
    expect(parseChordSymbol('G/B')).toMatchObject({ root: 'G', quality: 'maj', bass: 'B' });
  });

  it('parses sharps, flats, and alterations with a slash bass', () => {
    const parsed = parseChordSymbol('F#m7b5/C#');
    expect(parsed.root).toBe('F#');
    expect(parsed.quality).toBe('m7b5');
    expect(parsed.bass).toBe('C#');
  });

  it('parses grouped alterations', () => {
    const parsed = parseChordSymbol('C7(#9,b13)');
    expect(parsed.quality).toBe('7');
    expect(parsed.alterations).toEqual(
      expect.arrayContaining([
        { degree: 9, accidental: '#' },
        { degree: 13, accidental: 'b' },
      ]),
    );
    expect(parsed.alterations).toHaveLength(2);
  });

  it('prefers the longer alteration number over its single-digit prefix', () => {
    const parsed = parseChordSymbol('C7#11');
    expect(parsed.alterations).toEqual([{ degree: 11, accidental: '#' }]);
  });

  it('parses sus2 and sus4 and bare sus', () => {
    expect(parseChordSymbol('Dsus2')).toMatchObject({ quality: 'sus2' });
    expect(parseChordSymbol('Dsus4')).toMatchObject({ quality: 'sus4' });
    expect(parseChordSymbol('Dsus')).toMatchObject({ quality: 'sus4' });
  });

  it('normalizes unicode flats, sharps and the triangle for maj7', () => {
    expect(parseChordSymbol('B♭')).toMatchObject({ root: 'Bb', quality: 'maj' });
    expect(parseChordSymbol('CΔ')).toMatchObject({ root: 'C', quality: 'maj7' });
  });

  it('throws on input with no leading note name', () => {
    expect(() => parseChordSymbol('xyz')).toThrow();
  });
});
