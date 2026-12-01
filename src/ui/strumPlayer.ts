import type { Voicing } from '../engine/types.ts';

/** MIDI note number of each open string, low E .. high E. */
const OPEN_MIDI = [40, 45, 50, 55, 59, 64];

function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * A simple synthesized strum -- one sawtooth oscillator per sounding string,
 * swept through a lowpass filter, lightly staggered to read as a strum
 * rather than a chord stab. Not a sample of a real guitar; it's a stand-in
 * so the playback bar has sound without shipping or sourcing audio assets.
 *
 * Must be started from inside a user-gesture handler (e.g. a click), per
 * browser autoplay policy -- `ensureStarted` creates the AudioContext,
 * `resume` wakes it if a browser suspended it.
 */
export class StrumPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;

  ensureStarted(): void {
    if (this.ctx) return;
    const AudioContextCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;
    this.ctx = new AudioContextCtor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(this.ctx.destination);
  }

  resume(): void {
    if (this.ctx?.state === 'suspended') void this.ctx.resume();
  }

  dispose(): void {
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
  }

  strum(voicing: Voicing, accent: boolean): void {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;

    const startAll = ctx.currentTime + 0.01;
    let plucked = 0;
    for (let s = 0; s < voicing.frets.length; s++) {
      const fret = voicing.frets[s];
      if (fret === 'x') continue;
      const start = startAll + plucked++ * (accent ? 0.016 : 0.01);
      const freq = midiToFrequency(OPEN_MIDI[s]! + fret);

      const osc = ctx.createOscillator();
      const lowpass = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(accent ? 3200 : 1800, start);
      lowpass.frequency.exponentialRampToValueAtTime(400, start + 0.5);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(accent ? 0.07 : 0.035, start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + (accent ? 1.8 : 0.5));

      osc.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(master);
      osc.start(start);
      osc.stop(start + 1.9);
    }
  }
}
