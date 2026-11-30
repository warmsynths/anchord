import { html, type TemplateResult } from 'lit';
import type { StringIndex, Voicing } from '../engine/types.ts';
import { frettedNotes } from '../engine/voicing.ts';

const STRING_COUNT = 6;

const FINGER_COLOR: Record<string, string> = {
  '1': 'oklch(0.74 0.15 255)',
  '2': 'oklch(0.74 0.15 350)',
  '3': 'oklch(0.74 0.15 80)',
  '4': 'oklch(0.74 0.15 150)',
  T: 'oklch(0.74 0.15 30)',
};

interface Dot {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  bg: string;
}

export interface ChordBoxGeometry {
  width: number;
  height: number;
  marginTop: number;
  fretLabel: string;
  fretLabelY: number;
  fretLabelSize: number;
  strings: { x: number }[];
  frets: { y: number; h: number }[];
  marks: { x: number; label: string }[];
  markY: number;
  markSize: number;
  dots: Dot[];
  dotFontSize: number;
}

/**
 * Lays out one vertical chord-box diagram: string lines, fret lines, open/
 * muted marks above the nut, and a colored dot (or barre pill) per finger.
 * `baseFret` is derived from the voicing itself (the lowest fretted note),
 * not a fixed neck zone, so a shape is never clipped just because the zone
 * it was picked from has a wider range than the shape actually needs.
 */
export function chordBoxGeometry(v: Voicing, scale: number): ChordBoxGeometry {
  const notes = frettedNotes(v);
  const baseFret = notes.length ? Math.min(...notes.map((n) => n.fret)) : 1;

  const gridStep = 34 * scale;
  const fretHeight = 44 * scale;
  const dotSize = 28 * scale;
  const width = gridStep * (STRING_COUNT - 1);
  const height = fretHeight * STRING_COUNT;

  const groups = new Map<string, { fret: number; strings: number[] }>();
  for (const n of notes) {
    const key = String(n.finger);
    const g = groups.get(key) ?? { fret: n.fret, strings: [] };
    g.strings.push(n.string);
    groups.set(key, g);
  }

  const dots: Dot[] = Array.from(groups.entries()).map(([finger, g]) => {
    const s0 = Math.min(...g.strings);
    const s1 = Math.max(...g.strings);
    return {
      x: s0 * gridStep - dotSize / 2,
      y: (g.fret - baseFret + 0.5) * fretHeight - dotSize / 2,
      w: (s1 - s0) * gridStep + dotSize,
      h: dotSize,
      label: finger,
      bg: FINGER_COLOR[finger] ?? '#151515',
    };
  });

  const marks = Array.from({ length: STRING_COUNT }, (_, s) => {
    const f = v.frets[s as StringIndex];
    return { x: s * gridStep, label: f === 'x' ? '×' : f === 0 ? '○' : '' };
  });

  const frets = Array.from({ length: STRING_COUNT }, (_, j) => ({
    y: j === 0 && baseFret === 1 ? -6 * scale : j * fretHeight - 0.75,
    h: j === 0 && baseFret === 1 ? 7 * scale : 1.5,
  }));

  return {
    width,
    height,
    marginTop: 30 * scale,
    fretLabel: baseFret > 1 ? `${baseFret}fr` : '',
    fretLabelY: fretHeight * 0.5 - 8 * scale,
    fretLabelSize: Math.round(14 * scale),
    strings: Array.from({ length: STRING_COUNT }, (_, s) => ({ x: s * gridStep })),
    frets,
    marks,
    markY: -24 * scale,
    markSize: Math.round(17 * scale),
    dots,
    dotFontSize: Math.round(15 * scale),
  };
}

export function renderChordBox(g: ChordBoxGeometry): TemplateResult {
  return html`
    <div class="chord-box" style="width:${g.width}px;height:${g.height}px;margin:${g.marginTop}px 0 10px">
      ${g.strings.map((s) => html`<div class="chord-box__string" style="left:${s.x}px;height:${g.height}px"></div>`)}
      ${g.frets.map((f) => html`<div class="chord-box__fret" style="top:${f.y}px;width:${g.width + 1.5}px;height:${f.h}px"></div>`)}
      ${g.marks.map(
        (m) => html`<div class="chord-box__mark" style="left:${m.x}px;top:${g.markY}px;font-size:${g.markSize}px">${m.label}</div>`,
      )}
      ${g.fretLabel
        ? html`<div class="chord-box__fret-label" style="top:${g.fretLabelY}px;font-size:${g.fretLabelSize}px">${g.fretLabel}</div>`
        : ''}
      ${g.dots.map(
        (d) =>
          html`<div
            class="chord-box__dot"
            style="left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px;background:${d.bg};font-size:${g.dotFontSize}px"
          >
            ${d.label}
          </div>`,
      )}
    </div>
  `;
}
