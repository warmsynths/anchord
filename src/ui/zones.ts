import type { FretWindow } from '../engine/types.ts';

export interface Zone {
  id: string;
  label: string;
  range: string;
  tip: string;
  fretWindow: FretWindow;
}

export const ZONES: Zone[] = [
  { id: 'open', label: 'Open', range: 'frets 0–4', tip: 'Open chords near the nut', fretWindow: { min: 0, max: 4 } },
  { id: 'mid', label: 'Mid-neck', range: '5–9', tip: 'Around the 5th fret', fretWindow: { min: 5, max: 9 } },
  { id: 'upper', label: 'Upper', range: '7–11', tip: 'Higher up the neck', fretWindow: { min: 7, max: 11 } },
];
