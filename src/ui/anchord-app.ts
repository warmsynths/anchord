import { LitElement, css, html, type PropertyValues } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import type { FretWindow, LockedVoicing, ProgressionPath, Voicing } from '../engine/types.ts';
import { findSmoothestPath } from '../engine/pathfinding.ts';
import { candidatesForToken } from './chordLookup.ts';
import { scoreTransition } from '../engine/scoring.ts';
import { DATASET } from '../engine/dataset.ts';
import { ZONES } from './zones.ts';
import { chordBoxGeometry, renderChordBox } from './chordBox.ts';
import { StrumPlayer } from './strumPlayer.ts';
import { detectPattern, EXAMPLE_PROGRESSIONS } from './progressions.ts';

const TOKEN_SPLIT = /[\s,|>–—-]+/;
const MAX_CHORDS = 8;
const STORAGE_KEY = 'anchord-progressions-v1';

const norm = (t: string) => (t.length ? t[0]!.toUpperCase() + t.slice(1) : t);

const COLOR_LEAN_DOT_COLORS = ['#151515', 'oklch(0.74 0.15 255)', 'oklch(0.74 0.15 350)', 'oklch(0.74 0.15 80)', 'oklch(0.74 0.15 150)'];
const COLOR_LEAN_DOT_TITLES = ['Plain triads', 'Mostly triads', 'Balanced', 'Some colour', 'All the colour'];

const KNOWN_LABEL = Array.from(
  new Set(
    DATASET.filter((v) => v.chord.quality === 'maj' || v.chord.quality === 'min').map((v) =>
      v.chord.quality === 'min' ? `${v.chord.root}m` : v.chord.root,
    ),
  ),
).join(' · ');


interface Persisted {
  text: string;
  zoneIndex: number;
  overrides: Record<string, number>;
  bpm: number;
  bars: 1 | 2;
  colorLean: number;
  sound: boolean;
}

const DEFAULT_PERSISTED: Persisted = { text: '', zoneIndex: 0, overrides: {}, bpm: 80, bars: 1, colorLean: 2, sound: true };

function loadPersisted(): Persisted {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PERSISTED };
    return { ...DEFAULT_PERSISTED, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PERSISTED };
  }
}

interface CardInfo {
  token: string;
  known: boolean;
  voicing: Voicing | null;
  candidateCount: number;
}

interface Timing {
  playing: boolean;
  idx: number;
  prog: number;
  beat: number;
  /** Beats elapsed since playback started (not wrapped to 0-3), used to detect a new beat to strum. */
  gb: number;
}

const PERSISTED_KEYS = ['text', 'zoneIndex', 'overrides', 'bpm', 'bars', 'colorLean', 'sound'] as const;

@customElement('anchord-app')
export class AnchordApp extends LitElement {
  @state() private text = '';
  @state() private zoneIndex = 0;
  @state() private overrides: Record<string, number> = {};
  @state() private bpm = 80;
  @state() private bars: 1 | 2 = 1;
  @state() private colorLean = 2;
  @state() private sound = true;

  @state() private sel: number | null = null;
  @state() private playing = false;
  @state() private focusIndex = 0;
  private t0 = 0;
  private tickHandle = 0;
  private lastGlobalBeat = -1;
  private player = new StrumPlayer();

  private onKeyDown = (e: KeyboardEvent) => {
    const origin = e.composedPath()[0] as HTMLElement | undefined;
    if (origin?.tagName === 'INPUT') {
      if (e.key === 'Enter') origin.blur();
      return;
    }
    const n = this.tokens().length;
    if (e.key === ' ') {
      e.preventDefault();
      this.togglePlay(n);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.move(1, n);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.move(-1, n);
    } else if (e.key === 'Escape') {
      this.sel = null;
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    const p = loadPersisted();
    this.text = p.text;
    this.zoneIndex = p.zoneIndex;
    this.overrides = p.overrides;
    this.bpm = p.bpm;
    this.bars = p.bars;
    this.colorLean = p.colorLean;
    this.sound = p.sound;
    window.addEventListener('keydown', this.onKeyDown);
    this.tickHandle = window.setInterval(() => this.onTick(), 25);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.onKeyDown);
    window.clearInterval(this.tickHandle);
    this.player.dispose();
  }

  private onTick(): void {
    if (!this.playing) return;
    this.requestUpdate();

    const tokens = this.tokens();
    const n = tokens.length;
    if (!n) return;
    const pl = this.timing(n);
    if (pl.gb === this.lastGlobalBeat) return;
    this.lastGlobalBeat = pl.gb;
    if (!this.sound) return;

    const card = this.buildCards(tokens, this.zone.fretWindow)[pl.idx];
    if (card?.known) this.player.strum(card.voicing!, pl.beat === 0);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if ((PERSISTED_KEYS as readonly string[]).some((k) => changed.has(k as never))) this.persist();
  }

  private persist(): void {
    const data: Persisted = {
      text: this.text,
      zoneIndex: this.zoneIndex,
      overrides: this.overrides,
      bpm: this.bpm,
      bars: this.bars,
      colorLean: this.colorLean,
      sound: this.sound,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage can be unavailable (private mode, quota); losing persistence is fine */
    }
  }

  private get zone() {
    return ZONES[this.zoneIndex]!;
  }

  private tokens(): string[] {
    return this.text.split(TOKEN_SPLIT).filter(Boolean).map(norm).slice(0, MAX_CHORDS);
  }

  private overflow(): boolean {
    return this.text.split(TOKEN_SPLIT).filter(Boolean).length > MAX_CHORDS;
  }

  private overrideKey(i: number, token: string): string {
    return `${this.zone.id}:${i}:${token}`;
  }

  private computePath(tokens: string[], known: boolean[], fretWindow: FretWindow, excludeOverrideAt?: number): ProgressionPath {
    const knownIndices = tokens.map((_, i) => i).filter((i) => known[i]);
    const symbols = knownIndices.map((i) => tokens[i]!);
    if (!symbols.length) return { steps: [], totalCost: 0 };

    const locked: LockedVoicing[] = [];
    knownIndices.forEach((origI, j) => {
      if (origI === excludeOverrideAt) return;
      const token = tokens[origI]!;
      const pickIdx = this.overrides[this.overrideKey(origI, token)];
      if (pickIdx == null) return;
      const cands = candidatesForToken(token, fretWindow);
      if (cands[pickIdx]) locked.push({ index: j, voicing: cands[pickIdx]! });
    });

    try {
      return findSmoothestPath(symbols, {
        constraints: { locked },
        config: { colorLean: this.colorLean },
        candidateSource: (token) => candidatesForToken(token, fretWindow),
      });
    } catch {
      return { steps: [], totalCost: 0 };
    }
  }

  private buildCards(tokens: string[], fretWindow: FretWindow): CardInfo[] {
    const known = tokens.map((t) => candidatesForToken(t, fretWindow).length > 0);
    const path = this.computePath(tokens, known, fretWindow);
    let ptr = 0;
    return tokens.map((t, i) => {
      if (!known[i]) return { token: t, known: false, voicing: null, candidateCount: 0 };
      const step = path.steps[ptr++]!;
      return { token: t, known: true, voicing: step.voicing, candidateCount: candidatesForToken(t, fretWindow).length };
    });
  }

  private autoVoicingFor(selIdx: number, tokens: string[], fretWindow: FretWindow): Voicing | null {
    const known = tokens.map((t) => candidatesForToken(t, fretWindow).length > 0);
    const knownIndices = tokens.map((_, i) => i).filter((i) => known[i]);
    const pos = knownIndices.indexOf(selIdx);
    if (pos < 0) return null;
    const path = this.computePath(tokens, known, fretWindow, selIdx);
    return path.steps[pos]?.voicing ?? null;
  }

  private timing(n: number): Timing {
    if (!this.playing) return { playing: false, idx: Math.min(this.focusIndex, Math.max(n - 1, 0)), prog: 0, beat: -1, gb: -1 };
    const beatMs = 60000 / this.bpm;
    const chordMs = beatMs * 4 * this.bars;
    const elapsed = Date.now() - this.t0;
    return {
      playing: true,
      idx: (this.focusIndex + Math.floor(elapsed / chordMs)) % n,
      prog: (elapsed % chordMs) / chordMs,
      beat: Math.floor(elapsed / beatMs) % 4,
      gb: Math.floor(elapsed / beatMs),
    };
  }

  /** Re-anchors the playback clock to now, at the given chord index, and arms the next tick to strum immediately. */
  private resetClock(focusIndex: number): void {
    this.focusIndex = focusIndex;
    this.t0 = Date.now();
    this.lastGlobalBeat = -1;
  }

  private togglePlay(n: number): void {
    if (!n) return;
    if (this.playing) {
      this.focusIndex = this.timing(n).idx;
      this.playing = false;
      return;
    }
    this.player.ensureStarted();
    this.player.resume();
    const startAt = this.sel ?? Math.min(this.focusIndex, n - 1);
    this.sel = null;
    this.resetClock(startAt);
    this.playing = true;
  }

  private move(d: number, n: number): void {
    if (!n) return;
    if (this.playing) {
      this.resetClock((this.timing(n).idx + d + n) % n);
      return;
    }
    const cur = this.sel ?? this.focusIndex;
    this.sel = (cur + d + n) % n;
    this.focusIndex = this.sel;
  }

  private setBpm(next: number): void {
    const n = this.tokens().length;
    this.bpm = Math.max(40, Math.min(200, next));
    this.resetClock(this.timing(n).idx);
  }

  private setBars(next: 1 | 2): void {
    const n = this.tokens().length;
    this.bars = next;
    this.resetClock(this.timing(n).idx);
  }

  private setColorLean(value: number): void {
    this.colorLean = value;
    this.overrides = {}; // a different lean can make a hand-picked fingering no longer make sense
  }

  private pickVoicing(selIdx: number, token: string, candidates: Voicing[], chosen: Voicing): void {
    const j = candidates.indexOf(chosen);
    if (j < 0) return;
    this.overrides = { ...this.overrides, [this.overrideKey(selIdx, token)]: j };
  }

  private onCardClick(i: number, known: boolean): void {
    if (this.playing) {
      this.focusIndex = i;
      this.t0 = Date.now();
      return;
    }
    if (!known) return;
    this.sel = this.sel === i ? null : i;
    this.focusIndex = i;
  }

  override render() {
    const tokens = this.tokens();
    const n = tokens.length;
    const fretWindow = this.zone.fretWindow;
    const cards = this.buildCards(tokens, fretWindow);
    const pl = this.timing(n);

    const unknownTokens = cards.filter((c) => !c.known).map((c) => c.token);
    let warn = '';
    if (unknownTokens.length) warn = `Not in the library: ${unknownTokens.join(', ')}`;
    else if (this.overflow()) warn = 'Only the first 8 chords are used';
    const detected = warn ? null : detectPattern(tokens);
    const hint = warn || (detected ? `That's a ${detected.label}` : '');

    const curIdx = pl.playing ? pl.idx : this.sel ?? Math.min(this.focusIndex, Math.max(n - 1, 0));
    const curCard = n ? cards[curIdx] : undefined;
    const nextCard = n > 1 ? cards[(curIdx + 1) % n] : undefined;
    const nowName = curCard ? (curCard.known ? curCard.voicing!.symbol : curCard.token) : '';
    const nextLabel = nextCard ? `then ${nextCard.known ? nextCard.voicing!.symbol : nextCard.token}` : '';

    let swap: { token: string; options: { voicing: Voicing; stays: number; isCurrent: boolean; isAuto: boolean }[] } | null = null;
    if (!this.playing && this.sel != null && cards[this.sel]?.known) {
      const selIdx = this.sel;
      const token = tokens[selIdx]!;
      const candList = candidatesForToken(token, fretWindow);
      const prevV = n > 1 ? cards[(selIdx - 1 + n) % n]?.voicing ?? null : null;
      const nextV = n > 1 ? cards[(selIdx + 1) % n]?.voicing ?? null : null;
      const autoV = this.autoVoicingFor(selIdx, tokens, fretWindow);
      const currentV = cards[selIdx]!.voicing;
      const options = candList.map((voicing) => {
        const stayPrev = prevV ? scoreTransition(prevV, voicing).diff.anchors.length : 0;
        const stayNext = nextV ? scoreTransition(voicing, nextV).diff.anchors.length : 0;
        return { voicing, stays: stayPrev + stayNext, isCurrent: voicing === currentV, isAuto: voicing === autoV };
      });
      swap = { token, options };
    }

    return html`
      <div class="app">
        <header class="header">
          <div class="logo">anchord</div>
          <div class="header-controls">
            <div class="color-lean" title="How often to reach for 7ths, sus and add9 shapes">
              <span class="color-lean__label">Plain</span>
              ${COLOR_LEAN_DOT_COLORS.map((onColor, i) => {
                const selected = i === this.colorLean;
                const color = i <= this.colorLean ? onColor : '#d6d2c9';
                return html`
                  <button class="color-lean__dot-btn" title=${COLOR_LEAN_DOT_TITLES[i]} @click=${() => this.setColorLean(i)}>
                    <span class="color-lean__dot ${selected ? 'color-lean__dot--selected' : ''}" style="background:${color}"></span>
                  </button>
                `;
              })}
              <span class="color-lean__label">Colour</span>
            </div>
            <div class="zones">
              ${ZONES.map(
                (z, j) => html`
                  <button
                    class="zone-btn ${j === this.zoneIndex ? 'zone-btn--active' : ''}"
                    title=${z.tip}
                    @click=${() => (this.zoneIndex = j)}
                  >
                    <span>${z.label}</span>
                    <span class="zone-btn__range">${z.range}</span>
                  </button>
                `,
              )}
            </div>
          </div>
        </header>

        <main class="main">
          <div class="input-section">
            <div class="input-bar">
              <input
                class="input"
                .value=${this.text}
                @input=${(e: Event) => {
                  this.text = (e.target as HTMLInputElement).value;
                  this.sel = null;
                  this.focusIndex = 0;
                }}
                placeholder="C  Am  F  G"
                spellcheck="false"
                autocomplete="off"
              />
              <span class="input-count">${n ? `${n} / ${MAX_CHORDS}` : ''}</span>
              ${this.text
                ? html`<button
                    class="input-clear"
                    title="Clear"
                    @click=${() => {
                      this.text = '';
                      this.sel = null;
                      this.focusIndex = 0;
                      this.playing = false;
                    }}
                  >
                    ×
                  </button>`
                : ''}
            </div>
            <div class="input-hint-row">
              <span>Spaces or dashes between chords · up to 8</span>
              <span class="input-warn ${warn ? 'input-warn--active' : ''}">${hint}</span>
            </div>
          </div>

          ${n === 0 ? this.renderEmpty() : this.renderChords(cards, pl, swap)}
        </main>

        ${n > 0 ? this.renderPlaybar(nowName, nextLabel, pl, n) : ''}
      </div>
    `;
  }

  private renderEmpty() {
    return html`
      <div class="empty">
        <div class="empty-heading">Type a progression.</div>
        <div class="empty-sub">
          Each chord gets a fingering that keeps your hand close to the one before it, so the changes stay easy. Click any chord to
          see other ways to play it.
        </div>
        <div class="examples">
          <span class="examples-label">Try one</span>
          <div class="example-list">
            ${EXAMPLE_PROGRESSIONS.map(
              (ex) => html`<button
                class="example-btn"
                @click=${() => {
                  this.text = ex.tokens;
                  this.sel = null;
                  this.focusIndex = 0;
                }}
              >
                <span class="example-btn__label">${ex.label}</span>
                <span class="example-btn__chords">${ex.tokens}</span>
              </button>`,
            )}
          </div>
        </div>
        <div class="empty-known">Knows ${KNOWN_LABEL}, plus assorted 7th, maj7, sus and color-chord shapes.</div>
      </div>
    `;
  }

  private renderChords(cards: CardInfo[], pl: Timing, swap: { token: string; options: { voicing: Voicing; stays: number; isCurrent: boolean; isAuto: boolean }[] } | null) {
    return html`
      <div class="grid">
        ${cards.map((card, i) => {
          const isCurrent = pl.playing ? i === pl.idx : this.sel === i;
          const prog = pl.playing && isCurrent ? pl.prog * 100 : 0;
          const op = pl.playing && !isCurrent ? 0.32 : 1;
          const meta = !card.known
            ? ''
            : card.voicing!.symbol !== card.token
              ? `for ${card.token}`
              : card.candidateCount > 1
                ? `${card.candidateCount} ways`
                : '';
          return html`
            <button
              class="card ${isCurrent ? 'card--current' : ''}"
              style="opacity:${op}"
              @click=${() => this.onCardClick(i, card.known)}
            >
              <div class="card-row">
                <span>${String(i + 1).padStart(2, '0')}</span>
                <span>${meta}</span>
              </div>
              <div class="card-name ${card.known ? '' : 'card-name--muted'}">${card.known ? card.voicing!.symbol : card.token}</div>
              ${card.known
                ? renderChordBox(chordBoxGeometry(card.voicing!, 1))
                : html`<div class="card-unknown">Not in the library yet</div>`}
              <div class="card-progress" style="width:${prog}%"></div>
            </button>
          `;
        })}
      </div>

      ${swap ? this.renderSwapTray(swap) : ''}

      <div class="legend">
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 255)"></span>1 index</span>
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 350)"></span>2 middle</span>
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 80)"></span>3 ring</span>
        <span class="legend-item"><span class="legend-dot" style="background:oklch(0.74 0.15 150)"></span>4 pinky</span>
        <span>○ open · × don't play</span>
        <span class="legend-shortcuts">space play · ← → move · esc close</span>
      </div>
    `;
  }

  private renderSwapTray(swap: { token: string; options: { voicing: Voicing; stays: number; isCurrent: boolean; isAuto: boolean }[] }) {
    const selIdx = this.sel!;
    return html`
      <div class="swap-tray">
        <div class="swap-header">
          <div class="swap-title-row">
            <span class="swap-title">Other ways to play ${swap.token}</span>
            <span class="swap-sub">chord ${String(selIdx + 1).padStart(2, '0')} · in the ${this.zone.label.toLowerCase()} zone</span>
          </div>
          <button class="swap-close" @click=${() => (this.sel = null)}>close ×</button>
        </div>
        <div class="swap-list">
          ${swap.options.map(
            (opt) => html`
              <button
                class="swap-option ${opt.isCurrent ? 'swap-option--active' : ''}"
                @click=${() => {
                  const candidates = swap.options.map((o) => o.voicing);
                  this.pickVoicing(selIdx, swap.token, candidates, opt.voicing);
                }}
              >
                <span class="swap-name">${opt.voicing.symbol}</span>
                ${renderChordBox(chordBoxGeometry(opt.voicing, 0.62))}
                <span class="swap-note">${opt.stays === 0 ? 'full change' : `${opt.stays} finger${opt.stays === 1 ? '' : 's'} stay`}</span>
                <span class="swap-tag">${opt.isAuto ? 'easiest here' : ''}</span>
              </button>
            `,
          )}
        </div>
      </div>
    `;
  }

  private renderPlaybar(nowName: string, nextLabel: string, pl: Timing, n: number) {
    return html`
      <div class="playbar">
        <button class="play-btn" title="Play / pause (space)" @click=${() => this.togglePlay(n)}>${pl.playing ? '❚❚' : '▶'}</button>
        <div class="now">
          <span class="now-name">${nowName}</span>
          <span class="next-label">${nextLabel}</span>
        </div>
        <div class="beats">
          ${[0, 1, 2, 3].map((j) => html`<span class="beat-dot ${pl.beat === j ? (j === 0 ? 'beat-dot--accent' : 'beat-dot--active') : ''}"></span>`)}
        </div>
        <div class="tempo">
          <button class="tempo-btn" title="Slower" @click=${() => this.setBpm(this.bpm - 5)}>−</button>
          <span class="tempo-value">${this.bpm} bpm</span>
          <button class="tempo-btn" title="Faster" @click=${() => this.setBpm(this.bpm + 5)}>+</button>
        </div>
        <div class="bars-toggle">
          ${[1, 2].map(
            (k) => html`<button
              class="bar-btn ${this.bars === k ? 'bar-btn--active' : ''}"
              @click=${() => this.setBars(k as 1 | 2)}
            >
              ${k === 1 ? '1 bar each' : '2 bars'}
            </button>`,
          )}
        </div>
        <button class="sound-btn ${this.sound ? '' : 'sound-btn--off'}" @click=${() => (this.sound = !this.sound)}>
          ${this.sound ? 'sound on' : 'sound off'}
        </button>
      </div>
    `;
  }

  static override styles = css`
    :host {
      display: block;
      font-family: 'DM Mono', monospace;
      color: #151515;
    }
    button {
      font: inherit;
    }
    input:focus {
      outline: none;
    }
    input::placeholder {
      color: #c9c5bc;
    }

    .app {
      min-height: 100vh;
      background: #f3f1ec;
      color: #151515;
      display: flex;
      flex-direction: column;
    }

    .header {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
      padding: 32px clamp(20px, 4vw, 64px) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }
    .logo {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 32px;
      letter-spacing: -0.03em;
    }
    .zones {
      display: flex;
      gap: 4px;
      background: #e6e3dc;
      border-radius: 999px;
      padding: 4px;
    }
    .zone-btn {
      white-space: nowrap;
      border: 0;
      cursor: pointer;
      padding: 10px 18px;
      border-radius: 999px;
      background: transparent;
      color: #151515;
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      display: flex;
      gap: 8px;
      align-items: baseline;
    }
    .zone-btn--active {
      background: #151515;
      color: #f3f1ec;
    }
    .zone-btn__range {
      opacity: 0.55;
      font-size: 11px;
    }

    .header-controls {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .color-lean {
      box-sizing: border-box;
      height: 52px;
      border-radius: 999px;
      border: 1.5px solid #e6e3dc;
      padding: 0 18px 0 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .color-lean__label {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #7a7770;
      white-space: nowrap;
    }
    .color-lean__dot-btn {
      width: 22px;
      height: 36px;
      border: 0;
      background: transparent;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .color-lean__dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      transition: width 0.2s ease, height 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    }
    .color-lean__dot--selected {
      width: 12px;
      height: 12px;
      box-shadow: 0 0 0 3px #f3f1ec, 0 0 0 4.5px #151515;
    }

    .main {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
      padding: 20px clamp(20px, 4vw, 64px) 160px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      flex: 1;
    }

    .input-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .input-bar {
      display: flex;
      align-items: center;
      gap: 16px;
      background: #fff;
      border-radius: 20px;
      padding: 0 14px 0 28px;
      height: 88px;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
    }
    .input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      letter-spacing: 0.01em;
      font-size: 40px;
      color: #151515;
    }
    .input-count {
      font-size: 12px;
      color: #7a7770;
      white-space: nowrap;
    }
    .input-clear {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      cursor: pointer;
      font-size: 18px;
      color: #151515;
    }
    .input-clear:hover {
      background: #151515;
      color: #fff;
    }
    .input-hint-row {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 12px;
      color: #7a7770;
      padding: 0 4px;
    }
    .input-warn--active {
      color: oklch(0.55 0.17 32);
    }

    .empty {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 28px;
      padding: clamp(24px, 6vh, 72px) 0 0;
    }
    .empty-heading {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: clamp(64px, 10vw, 152px);
      line-height: 0.88;
      letter-spacing: -0.01em;
      max-width: 11ch;
    }
    .empty-sub {
      font-size: 15px;
      line-height: 1.6;
      color: #55524c;
      max-width: 520px;
    }
    .examples {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .examples-label {
      font-size: 12px;
      color: #7a7770;
    }
    .example-list {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .example-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      border: 2px solid #151515;
      background: transparent;
      border-radius: 16px;
      padding: 8px 18px 10px;
      cursor: pointer;
      color: #151515;
      text-align: left;
    }
    .example-btn:hover {
      background: #151515;
      color: #f3f1ec;
    }
    .example-btn__label {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #7a7770;
    }
    .example-btn:hover .example-btn__label {
      color: #9a978f;
    }
    .example-btn__chords {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 20px;
      line-height: 1.1;
    }
    .empty-known {
      font-size: 12px;
      color: #7a7770;
      line-height: 1.6;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 20px;
    }
    .card {
      position: relative;
      overflow: hidden;
      border: 2px solid transparent;
      background: transparent;
      border-radius: 14px;
      padding: 18px 22px 24px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      color: #151515;
      font-family: 'DM Mono', monospace;
      transition: opacity 0.25s, background 0.2s, border-color 0.2s;
    }
    .card:hover {
      background: #fff;
    }
    .card--current {
      border-color: #151515;
      background: #fff;
    }
    .card-row {
      align-self: stretch;
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      color: #7a7770;
    }
    .card-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 64px;
      line-height: 1;
      white-space: nowrap;
    }
    .card-name--muted {
      color: #9a978f;
    }
    .card-unknown {
      width: 172px;
      height: 250px;
      margin: 6px 0 0;
      box-sizing: border-box;
      border: 2px dashed #c9c5bc;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 20px;
      font-size: 12px;
      line-height: 1.5;
      color: #7a7770;
    }
    .card-progress {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 4px;
      background: #151515;
    }

    .chord-box {
      position: relative;
    }
    .chord-box__string {
      position: absolute;
      top: 0;
      width: 1.5px;
      margin-left: -0.75px;
      background: #151515;
    }
    .chord-box__fret {
      position: absolute;
      left: -0.75px;
      background: #151515;
    }
    .chord-box__mark {
      position: absolute;
      transform: translateX(-50%);
      line-height: 1;
      color: #151515;
    }
    .chord-box__fret-label {
      position: absolute;
      right: calc(100% + 12px);
      color: #151515;
      white-space: nowrap;
    }
    .chord-box__dot {
      position: absolute;
      border-radius: 999px;
      color: #16161a;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'DM Mono', monospace;
      font-weight: 500;
    }

    .swap-tray {
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: #fff;
      border-radius: 16px;
      padding: 22px 24px 24px;
    }
    .swap-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 16px;
      flex-wrap: wrap;
    }
    .swap-title-row {
      display: flex;
      gap: 4px 12px;
      align-items: baseline;
      flex-wrap: wrap;
      min-width: 0;
    }
    .swap-title {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 28px;
      line-height: 1.1;
      white-space: nowrap;
    }
    .swap-sub {
      font-size: 12px;
      color: #7a7770;
    }
    .swap-close {
      border: 0;
      background: transparent;
      cursor: pointer;
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      color: #151515;
      padding: 8px 0;
    }
    .swap-list {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    .swap-option {
      border: 2px solid #e6e3dc;
      background: #fff;
      border-radius: 12px;
      padding: 14px 26px 14px 26px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      color: #151515;
      font-family: 'DM Mono', monospace;
      transition: border-color 0.2s;
    }
    .swap-option:hover {
      border-color: #151515;
    }
    .swap-option--active {
      border-color: #151515;
      background: #f3f1ec;
    }
    .swap-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 32px;
      line-height: 1;
    }
    .swap-note {
      font-size: 11px;
      color: #55524c;
    }
    .swap-tag {
      font-size: 11px;
      color: #7a7770;
      min-height: 14px;
    }

    .legend {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      font-size: 12px;
      color: #55524c;
      align-items: center;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .legend-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    .legend-shortcuts {
      margin-left: auto;
      color: #7a7770;
    }

    .playbar {
      position: fixed;
      left: 50%;
      bottom: 24px;
      transform: translateX(-50%);
      width: max-content;
      max-width: calc(100% - 32px);
      box-sizing: border-box;
      background: #151515;
      color: #f3f1ec;
      border-radius: 999px;
      padding: 10px 12px 10px 10px;
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
      box-shadow: 0 12px 32px rgba(21, 21, 21, 0.22);
    }
    .play-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      color: #151515;
      cursor: pointer;
      font-size: 16px;
      flex-shrink: 0;
    }
    .now {
      display: flex;
      align-items: baseline;
      gap: 10px;
      min-width: 120px;
    }
    .now-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 30px;
      line-height: 1;
    }
    .next-label {
      font-size: 12px;
      color: #9a978f;
    }
    .beats {
      display: flex;
      gap: 6px;
    }
    .beat-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #35353a;
      transition: background 0.08s;
    }
    .beat-dot--active {
      background: #9a978f;
    }
    .beat-dot--accent {
      background: #f3f1ec;
    }
    .tempo {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tempo-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1.5px solid #4a4a50;
      background: transparent;
      cursor: pointer;
      color: #f3f1ec;
    }
    .tempo-value {
      width: 64px;
      text-align: center;
      font-size: 13px;
    }
    .bars-toggle {
      display: flex;
      gap: 2px;
      background: #2a2a2f;
      border-radius: 999px;
      padding: 3px;
    }
    .bar-btn {
      border: 0;
      border-radius: 999px;
      padding: 7px 12px;
      cursor: pointer;
      background: transparent;
      color: #f3f1ec;
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      white-space: nowrap;
    }
    .bar-btn--active {
      background: #f3f1ec;
      color: #151515;
    }
    .sound-btn {
      border: 1.5px solid #4a4a50;
      border-radius: 999px;
      padding: 8px 14px;
      cursor: pointer;
      background: transparent;
      color: #f3f1ec;
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      white-space: nowrap;
    }
    .sound-btn--off {
      color: #7a7770;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'anchord-app': AnchordApp;
  }
}
