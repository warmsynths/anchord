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
import { detectPattern, EXAMPLE_PROGRESSIONS, FAMILY_META, FAMILY_ORDER, LIBRARY_KEYS, listPatterns, type ProgressionEntry } from './progressions.ts';

const TOKEN_SPLIT = /[\s,|>–—-]+/;
const MAX_CHORDS = 8;
const STORAGE_KEY = 'anchord-progressions-v1';
const LIBRARY_STORAGE_KEY = 'anchord-library-v1';
const NARROW_BREAKPOINT = 640;

const norm = (t: string) => (t.length ? t[0]!.toUpperCase() + t.slice(1) : t);

const COLOR_LEAN_DOT_COLORS = ['#151515', 'oklch(0.74 0.15 255)', 'oklch(0.74 0.15 350)', 'oklch(0.74 0.15 80)', 'oklch(0.74 0.15 150)'];
const COLOR_LEAN_DOT_TITLES = ['Plain triads', 'Mostly triads', 'Balanced', 'Some colour', 'All the colour'];
const SHORT_ZONE_LABELS = ['Open', 'Mid', 'Upper'];

const KNOWN_LABEL = Array.from(
  new Set(
    DATASET.filter((v) => v.chord.quality === 'maj' || v.chord.quality === 'min').map((v) =>
      v.chord.quality === 'min' ? `${v.chord.root}m` : v.chord.root,
    ),
  ),
).join(' · ');

function familyMeta(id: string): { label: string; description: string; dot: string } {
  return (FAMILY_META as Record<string, { label: string; description: string; dot: string }>)[id] ?? { label: id, description: '', dot: '#999' };
}

type Route = 'play' | 'library';

function routeFromHash(hash: string): Route {
  return hash.replace(/^#\/?/, '') === 'library' ? 'library' : 'play';
}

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

interface LibraryPersisted {
  libraryKeyIndex: number;
  libraryFamily: string;
}

const DEFAULT_LIBRARY_PERSISTED: LibraryPersisted = { libraryKeyIndex: 0, libraryFamily: 'all' };

function loadLibraryPersisted(): LibraryPersisted {
  try {
    const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_LIBRARY_PERSISTED };
    return { ...DEFAULT_LIBRARY_PERSISTED, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_LIBRARY_PERSISTED };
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

interface LoadedProgression {
  label: string;
  chords: string[];
  key: string;
}

const PLAY_PERSISTED_KEYS = ['text', 'zoneIndex', 'overrides', 'bpm', 'bars', 'colorLean', 'sound'] as const;
const LIBRARY_PERSISTED_KEYS = ['libraryKeyIndex', 'libraryFamily'] as const;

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
  @state() private more = false;

  @state() private route: Route = 'play';
  @state() private width = typeof window !== 'undefined' ? window.innerWidth : 1200;

  @state() private libraryKeyIndex = 0;
  @state() private libraryFamily = 'all';
  @state() private libraryQuery = '';
  @state() private libraryLoaded: LoadedProgression | null = null;

  private t0 = 0;
  private tickHandle = 0;
  private lastGlobalBeat = -1;
  private lastFollowedIdx = -1;
  private player = new StrumPlayer();

  private get narrow(): boolean {
    return this.width < NARROW_BREAKPOINT;
  }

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

  private onResize = () => {
    this.width = window.innerWidth;
  };

  private onHashChange = () => {
    this.route = routeFromHash(location.hash);
    if (this.route === 'play') this.libraryLoaded = null;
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
    const lp = loadLibraryPersisted();
    this.libraryKeyIndex = lp.libraryKeyIndex;
    this.libraryFamily = lp.libraryFamily;
    this.route = routeFromHash(location.hash);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('hashchange', this.onHashChange);
    this.tickHandle = window.setInterval(() => this.onTick(), 25);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('hashchange', this.onHashChange);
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
    if (pl.idx !== this.lastFollowedIdx) {
      this.lastFollowedIdx = pl.idx;
      this.follow(pl.idx);
    }
    if (pl.gb === this.lastGlobalBeat) return;
    this.lastGlobalBeat = pl.gb;
    if (!this.sound) return;

    const card = this.buildCards(tokens, this.zone.fretWindow)[pl.idx];
    if (card?.known) this.player.strum(card.voicing!, pl.beat === 0);
  }

  protected override updated(changed: PropertyValues<this>): void {
    if ((PLAY_PERSISTED_KEYS as readonly string[]).some((k) => changed.has(k as never))) this.persist();
    if ((LIBRARY_PERSISTED_KEYS as readonly string[]).some((k) => changed.has(k as never))) this.persistLibrary();
    if (!this.playing && (changed.has('sel' as never) || changed.has('focusIndex' as never))) {
      const n = this.tokens().length;
      if (n) {
        const idx = this.sel ?? Math.min(this.focusIndex, n - 1);
        this.lastFollowedIdx = idx;
        this.follow(idx);
      }
    }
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

  private persistLibrary(): void {
    const data: LibraryPersisted = { libraryKeyIndex: this.libraryKeyIndex, libraryFamily: this.libraryFamily };
    try {
      localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage can be unavailable; losing persistence is fine */
    }
  }

  /** Scrolls the given card into view, above the bottom playback bar, if it isn't already visible there. */
  private follow(i: number): void {
    const el = this.renderRoot.querySelector(`[data-card="${i}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const bottomBarHeight = this.narrow ? (this.more ? 150 : 96) : 110;
    const vh = window.innerHeight - bottomBarHeight;
    if (r.top >= 12 && r.bottom <= vh) return;
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - Math.max(12, (vh - r.height) / 2)), behavior: 'smooth' });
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

  /** Strums a single voicing on its own, e.g. to preview an alternative fingering while browsing the swap tray. */
  private auditionVoicing(voicing: Voicing): void {
    if (!this.sound) return;
    this.player.ensureStarted();
    this.player.resume();
    this.player.strum(voicing, true);
  }

  private onCardClick(i: number, known: boolean, voicing: Voicing | null): void {
    if (this.playing) {
      this.focusIndex = i;
      this.t0 = Date.now();
      return;
    }
    if (!known) return;
    this.sel = this.sel === i ? null : i;
    this.focusIndex = i;
    if (voicing) this.auditionVoicing(voicing);
  }

  private loadIntoPlay(entry: { label: string }, chords: string[], key: string): void {
    this.text = chords.join(' ');
    this.overrides = {};
    this.sel = null;
    this.focusIndex = 0;
    this.playing = false;
    this.libraryLoaded = { label: entry.label, chords, key };
  }

  private matchesLibraryQuery(entry: ProgressionEntry, chords: string[], rawQuery: string): boolean {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;
    const normalize = (s: string) => s.toLowerCase().replace(/[–-]/g, ' ').replace(/\s+/g, ' ').trim();
    const haystack = [entry.label, entry.aka ?? '', entry.family, entry.formula, chords.join(' ')].join(' ');
    return haystack.toLowerCase().includes(q) || normalize(haystack).includes(normalize(q));
  }

  override render() {
    return html`
      <div class="app">
        ${this.renderHeader()}
        ${this.route === 'library' ? this.renderLibraryPage() : this.renderPlayPage()}
      </div>
    `;
  }

  private renderHeader() {
    return html`
      <header class="header">
        <a href="#/" class="logo">anchord</a>
        <nav class="nav">
          ${this.route === 'play'
            ? html`<span class="nav-link nav-link--active" aria-current="page">Play</span><a class="nav-link" href="#/library">Library</a>`
            : html`<a class="nav-link" href="#/">Play</a><span class="nav-link nav-link--active" aria-current="page">Library</span>`}
        </nav>
      </header>
    `;
  }

  private renderPlayPage() {
    const narrow = this.narrow;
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

    const inH = narrow ? 56 : 88;
    const inFs = narrow ? 26 : 40;
    const inR = narrow ? 16 : 20;
    const inPl = narrow ? 18 : 28;
    const stripGap = narrow ? 8 : 24;
    const stripPr = narrow ? 12 : 28;
    const zPadX = narrow ? 9 : 12;
    const dotW = narrow ? 18 : 22;

    return html`
      <main class="main" style="padding:${narrow ? `14px 16px ${(this.more ? 170 : 110) + 'px'}` : '36px clamp(20px,4vw,64px) 160px'};gap:${narrow ? 16 : 28}px">
        <div class="input-section">
          <div class="input-card" style="border-radius:${inR}px">
            <div class="input-row" style="padding:0 10px 0 ${inPl}px;height:${inH}px">
              <input
                class="input"
                style="font-size:${inFs}px"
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
              ${!narrow ? html`<span class="input-count">${n ? `${n} / ${MAX_CHORDS}` : ''}</span>` : ''}
              ${this.text
                ? html`<button
                    class="input-clear"
                    aria-label="Clear"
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
            <div class="input-controls-row" style="gap:0 ${stripGap}px;padding:4px ${stripPr}px 8px calc(${inPl}px - ${zPadX}px)">
              <div class="zones" role="radiogroup" aria-label="Neck position">
                ${ZONES.map(
                  (z, j) => html`
                    <button
                      class="zone-btn ${j === this.zoneIndex ? 'zone-btn--active' : ''}"
                      style="padding:14px ${zPadX}px 0"
                      role="radio"
                      aria-checked=${j === this.zoneIndex}
                      title=${z.tip}
                      @click=${() => (this.zoneIndex = j)}
                    >
                      <span>${narrow ? SHORT_ZONE_LABELS[j] : z.label}</span>
                      ${!narrow ? html`<span class="zone-btn__range">${z.range}</span>` : ''}
                    </button>
                  `,
                )}
              </div>
              <div class="color-lean" title="How often to reach for 7ths, sus and add9 shapes">
                ${!narrow ? html`<span class="color-lean__label">Plain</span>` : ''}
                <div role="radiogroup" aria-label="Plain or colour chords" style="display:flex;align-items:center">
                  ${COLOR_LEAN_DOT_COLORS.map((onColor, i) => {
                    const selected = i === this.colorLean;
                    const color = i <= this.colorLean ? onColor : '#d6d2c9';
                    return html`
                      <button
                        class="color-lean__dot-btn"
                        style="width:${dotW}px"
                        role="radio"
                        aria-checked=${selected}
                        title=${COLOR_LEAN_DOT_TITLES[i]}
                        aria-label=${COLOR_LEAN_DOT_TITLES[i]}
                        @click=${() => this.setColorLean(i)}
                      >
                        <span class="color-lean__dot ${selected ? 'color-lean__dot--selected' : ''}" style="background:${color}"></span>
                      </button>
                    `;
                  })}
                </div>
                <span class="color-lean__label">${narrow ? 'colour' : 'Colour'}</span>
              </div>
            </div>
          </div>
          <div class="input-hint-row">
            ${n === 0 ? html`<span>Spaces or dashes between chords · up to 8</span>` : html`<span></span>`}
            <span class="input-warn ${warn ? 'input-warn--active' : ''}">${hint}</span>
          </div>
        </div>

        ${n === 0 ? this.renderEmpty() : this.renderChords(cards, pl, swap, narrow)}
      </main>

      ${n > 0 ? (narrow ? this.renderDockBar(nowName, nextLabel, pl, n) : this.renderPlaybar(nowName, nextLabel, pl, n)) : ''}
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
        <a class="browse-library" href="#/library">Browse all 38 progressions in any key →</a>
        <div class="empty-known">Knows ${KNOWN_LABEL}, plus assorted 7th, maj7, sus and color-chord shapes.</div>
      </div>
    `;
  }

  private renderChords(
    cards: CardInfo[],
    pl: Timing,
    swap: { token: string; options: { voicing: Voicing; stays: number; isCurrent: boolean; isAuto: boolean }[] } | null,
    narrow: boolean,
  ) {
    const bs = narrow ? Math.min(0.6, Math.max(0.45, ((this.width - 40) / 2 - 70) / 170)) : 1;
    const gridCols = narrow ? 'repeat(2,minmax(0,1fr))' : 'repeat(auto-fill,minmax(240px,1fr))';
    const gridGap = narrow ? 8 : 20;
    const cardPad = narrow ? '10px 8px 12px 18px' : '18px 22px 24px';
    const nameFs = narrow ? 34 : 64;
    const uw = Math.round(172 * bs);
    const uh = Math.round(250 * bs);

    return html`
      <div class="grid" style="grid-template-columns:${gridCols};gap:${gridGap}px">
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
              data-card=${i}
              style="opacity:${op};padding:${cardPad}"
              @click=${() => this.onCardClick(i, card.known, card.voicing)}
            >
              <div class="card-row">
                <span>${String(i + 1).padStart(2, '0')}</span>
                <span>${meta}</span>
              </div>
              <div class="card-name ${card.known ? '' : 'card-name--muted'}" style="font-size:${nameFs}px">
                ${card.known ? card.voicing!.symbol : card.token}
              </div>
              ${card.known
                ? renderChordBox(chordBoxGeometry(card.voicing!, bs))
                : html`<div class="card-unknown" style="width:${uw}px;height:${uh}px">Not in the library yet</div>`}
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
        ${!narrow ? html`<span class="legend-shortcuts">space play · ← → move · esc close</span>` : ''}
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
                title="Play this fingering and switch to it"
                @click=${() => {
                  const candidates = swap.options.map((o) => o.voicing);
                  this.pickVoicing(selIdx, swap.token, candidates, opt.voicing);
                  this.auditionVoicing(opt.voicing);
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

  private renderDockBar(nowName: string, nextLabel: string, pl: Timing, n: number) {
    return html`
      <div class="dock">
        <div class="dock-inner">
          <div class="dock-row">
            <button class="dock-play" aria-label="Play or pause" @click=${() => this.togglePlay(n)}>${pl.playing ? '❚❚' : '▶'}</button>
            <div class="dock-now">
              <span class="dock-now-name">${nowName}</span>
              <span class="dock-next-label">${nextLabel}</span>
            </div>
            <div class="dock-beats">
              ${[0, 1, 2, 3].map((j) => html`<span class="beat-dot beat-dot--sm ${pl.beat === j ? (j === 0 ? 'beat-dot--accent' : 'beat-dot--active') : ''}"></span>`)}
            </div>
            <button class="dock-more" aria-label="Tempo and sound" @click=${() => (this.more = !this.more)}>
              <span>${this.bpm}</span>
              <span class="dock-more-unit">bpm</span>
            </button>
          </div>
          ${this.more
            ? html`
                <div class="dock-more-row">
                  <div class="dock-tempo">
                    <button class="dock-tempo-btn" aria-label="Slower" @click=${() => this.setBpm(this.bpm - 5)}>−</button>
                    <button class="dock-tempo-btn" aria-label="Faster" @click=${() => this.setBpm(this.bpm + 5)}>+</button>
                  </div>
                  <div class="bars-toggle">
                    ${[1, 2].map(
                      (k) => html`<button class="bar-btn bar-btn--sm ${this.bars === k ? 'bar-btn--active' : ''}" @click=${() => this.setBars(k as 1 | 2)}>
                        ${k === 1 ? '1 bar each' : '2 bars'}
                      </button>`,
                    )}
                  </div>
                  <button class="sound-btn ${this.sound ? '' : 'sound-btn--off'}" @click=${() => (this.sound = !this.sound)}>
                    ${this.sound ? 'sound on' : 'sound off'}
                  </button>
                </div>
              `
            : ''}
        </div>
      </div>
    `;
  }

  // --- Library page ---

  private renderLibraryPage() {
    const tonic = LIBRARY_KEYS[this.libraryKeyIndex]!;
    const entries = listPatterns().map((e) => ({ entry: e, chords: e.generate(tonic) }));
    const hits = entries.filter(({ entry, chords }) => this.matchesLibraryQuery(entry, chords, this.libraryQuery));

    const famCounts = new Map<string, number>();
    for (const { entry } of hits) famCounts.set(entry.family, (famCounts.get(entry.family) ?? 0) + 1);
    const familyTabs = [
      { id: 'all', label: 'All', dot: null as string | null, count: hits.length },
      ...FAMILY_ORDER.map((id) => ({ id, label: familyMeta(id).label, dot: familyMeta(id).dot, count: famCounts.get(id) ?? 0 })),
    ];

    const visible = this.libraryFamily === 'all' ? hits : hits.filter(({ entry }) => entry.family === this.libraryFamily);
    const groups = FAMILY_ORDER.filter((id) => this.libraryFamily === 'all' || this.libraryFamily === id)
      .map((id) => ({ id, ...familyMeta(id), items: visible.filter(({ entry }) => entry.family === id) }))
      .filter((g) => g.items.length);
    const total = visible.length;

    return html`
      <main class="main lib-main">
        <div class="lib-intro">
          <h1 class="lib-heading">Progressions</h1>
          <p class="lib-sub">38 patterns from music theory, written out in any key. Tap one to load it into Play.</p>
        </div>

        <div class="lib-controls">
          <div class="lib-search">
            <input
              class="lib-search-input"
              .value=${this.libraryQuery}
              @input=${(e: Event) => (this.libraryQuery = (e.target as HTMLInputElement).value)}
              placeholder="Search by name, numerals or chord"
              spellcheck="false"
              autocomplete="off"
            />
            ${this.libraryQuery
              ? html`<button class="lib-search-clear" aria-label="Clear search" @click=${() => (this.libraryQuery = '')}>×</button>`
              : ''}
          </div>
          <div class="lib-families">
            ${familyTabs.map(
              (f) => html`
                <button class="lib-fam ${this.libraryFamily === f.id ? 'lib-fam--active' : ''}" @click=${() => (this.libraryFamily = f.id)}>
                  ${f.dot ? html`<span class="lib-fam-dot" style="background:${f.dot}"></span>` : ''}
                  <span>${f.label}</span>
                  <span class="lib-fam-count">${f.count}</span>
                </button>
              `,
            )}
          </div>
        </div>

        <div class="lib-key-bar">
          <div class="lib-key-row">
            <span>Key</span>
            <span>${total === 38 ? `All 38 in ${tonic}` : `${total} of 38 in ${tonic}`}</span>
          </div>
          <div class="lib-key-grid">
            ${LIBRARY_KEYS.map(
              (k, i) => html`<button class="lib-key ${i === this.libraryKeyIndex ? 'lib-key--active' : ''}" @click=${() => (this.libraryKeyIndex = i)}>${k}</button>`,
            )}
          </div>
        </div>

        ${total === 0
          ? html`
              <div class="lib-empty">
                <div class="lib-empty-heading">Nothing matches "${this.libraryQuery}".</div>
                <div class="lib-empty-sub">Try a name like "blues", numerals like "ii V", or a chord like "Dm7".</div>
                <button
                  class="lib-empty-clear"
                  @click=${() => {
                    this.libraryQuery = '';
                    this.libraryFamily = 'all';
                  }}
                >
                  Show all 38
                </button>
              </div>
            `
          : groups.map(
              (g) => html`
                <section class="lib-section">
                  <div class="lib-section-header">
                    <span class="lib-section-dot" style="background:${g.dot}"></span>
                    <span class="lib-section-label">${g.label}</span>
                    <span class="lib-section-count">${g.items.length}</span>
                    <span class="lib-section-desc">${g.description}</span>
                  </div>
                  <div class="lib-grid">
                    ${g.items.map(({ entry, chords }) => {
                      const loaded = this.libraryLoaded?.label === entry.label && this.libraryLoaded?.key === tonic;
                      return html`
                        <button
                          class="lib-card ${loaded ? 'lib-card--loaded' : ''}"
                          aria-label="Load ${entry.label} into Play"
                          @click=${() => this.loadIntoPlay(entry, chords, tonic)}
                        >
                          <div class="lib-card-top">
                            <div class="lib-card-names">
                              <span class="lib-card-name">${entry.label}</span>
                              <span class="lib-card-formula">${entry.formula}${entry.aka ? html`<span class="lib-card-aka"> · aka ${entry.aka}</span>` : ''}</span>
                            </div>
                            <span class="lib-card-tag">
                              <span class="lib-card-tag-dot" style="background:${g.dot}"></span>
                              ${g.label}
                            </span>
                          </div>
                          <div class="lib-card-chords">${chords.map((c) => html`<span>${c}</span>`)}</div>
                          <div class="lib-card-footer">
                            <span>${entry.chordCount} chords</span>
                            <span class="lib-card-action">${loaded ? 'Loaded ✓' : 'Load into Play →'}</span>
                          </div>
                        </button>
                      `;
                    })}
                  </div>
                </section>
              `,
            )}
      </main>

      ${this.libraryLoaded
        ? html`
            <div class="toast">
              <div class="toast-inner">
                <div class="toast-info">
                  <span class="toast-label">Loaded ${this.libraryLoaded.label} in ${this.libraryLoaded.key}</span>
                  <span class="toast-chords">${this.libraryLoaded.chords.join('  ')}</span>
                </div>
                <div class="toast-actions">
                  <button class="toast-dismiss" aria-label="Dismiss" @click=${() => (this.libraryLoaded = null)}>×</button>
                  <a class="toast-go" href="#/">Go to Play →</a>
                </div>
              </div>
            </div>
          `
        : ''}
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
      -webkit-tap-highlight-color: transparent;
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
      padding: clamp(16px, 3vw, 28px) clamp(16px, 4vw, 64px) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .logo {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: clamp(26px, 5vw, 32px);
      letter-spacing: -0.03em;
      text-decoration: none;
      color: #151515;
    }
    .nav {
      display: flex;
      gap: 4px;
      font-size: 13px;
    }
    .nav-link {
      height: 44px;
      padding: 0 14px;
      display: flex;
      align-items: center;
      text-decoration: none;
      color: #7a7770;
      box-shadow: none;
    }
    .nav-link--active {
      color: #151515;
      box-shadow: inset 0 -2px 0 #151515;
    }

    .zone-btn {
      white-space: nowrap;
      border: 0;
      height: 44px;
      box-sizing: border-box;
      background: transparent;
      cursor: pointer;
      color: #7a7770;
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      display: flex;
      gap: 6px;
      align-items: baseline;
      box-shadow: none;
      transition: color 0.15s, box-shadow 0.15s;
    }
    .zone-btn--active {
      color: #151515;
      box-shadow: inset 0 -2px 0 #151515;
    }
    .zone-btn__range {
      font-size: 11px;
      color: #a9a59c;
    }

    .color-lean {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 44px;
    }
    .color-lean__label {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #7a7770;
      white-space: nowrap;
    }
    .color-lean__dot-btn {
      height: 44px;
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
      box-shadow: 0 0 0 3px #fff, 0 0 0 4.5px #151515;
    }

    .main {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .input-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .input-card {
      background: #fff;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
      overflow: hidden;
    }
    .input-row {
      display: flex;
      align-items: center;
      gap: 16px;
      box-sizing: border-box;
    }
    .input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      letter-spacing: 0.01em;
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
      flex: none;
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
    .input-controls-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      box-sizing: border-box;
      box-shadow: inset 0 1px 0 #eeebe5;
    }
    .zones {
      display: flex;
      align-items: center;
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
      padding: clamp(32px, 8vh, 96px) 0 0;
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
    .browse-library {
      display: flex;
      align-items: center;
      gap: 10px;
      height: 48px;
      padding: 0 20px;
      border-radius: 999px;
      background: #151515;
      color: #f3f1ec;
      text-decoration: none;
      font-size: 13px;
    }
    .empty-known {
      font-size: 12px;
      color: #7a7770;
      line-height: 1.6;
    }

    .grid {
      display: grid;
    }
    .card {
      position: relative;
      overflow: hidden;
      border: 2px solid transparent;
      background: transparent;
      border-radius: 14px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      color: #151515;
      font-family: 'DM Mono', monospace;
      transition: opacity 0.25s, background 0.2s, border-color 0.2s;
      box-sizing: border-box;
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
      align-items: baseline;
      gap: 8px;
      font-size: 13px;
      color: #55524c;
    }
    .card-row span:first-child {
      font-weight: 500;
      color: #151515;
    }
    .card-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      line-height: 1;
      white-space: nowrap;
    }
    .card-name--muted {
      color: #9a978f;
    }
    .card-unknown {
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
    .beat-dot--sm {
      width: 8px;
      height: 8px;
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
    .bar-btn--sm {
      padding: 0 12px;
      height: 38px;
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

    /* Mobile dock playback bar */
    .dock {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10;
      background: #f3f1ec;
      box-shadow: 0 -1px 0 #e6e3dc;
      padding: 8px 8px calc(8px + env(safe-area-inset-bottom));
    }
    .dock-inner {
      background: #151515;
      color: #f3f1ec;
      border-radius: 20px;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .dock-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .dock-play {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      color: #151515;
      cursor: pointer;
      font-size: 16px;
      flex: none;
    }
    .dock-now {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .dock-now-name {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 24px;
      line-height: 1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .dock-next-label {
      font-size: 11px;
      color: #9a978f;
      white-space: nowrap;
    }
    .dock-beats {
      display: flex;
      gap: 5px;
      flex: none;
    }
    .dock-more {
      flex: none;
      height: 44px;
      min-width: 44px;
      padding: 0 12px;
      border-radius: 999px;
      border: 0;
      box-shadow: inset 0 0 0 1.5px #4a4a50;
      background: transparent;
      color: #f3f1ec;
      cursor: pointer;
      font-size: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1.15;
    }
    .dock-more-unit {
      font-size: 9px;
      color: #9a978f;
    }
    .dock-more-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      padding: 6px 4px 4px;
      box-shadow: inset 0 1px 0 #2a2a2f;
    }
    .dock-tempo {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .dock-tempo-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid #4a4a50;
      background: transparent;
      cursor: pointer;
      color: #f3f1ec;
      font-size: 16px;
    }

    /* Library page */
    .lib-main {
      padding: clamp(28px, 6vh, 64px) clamp(16px, 4vw, 64px) 180px;
      gap: 28px;
    }
    .lib-intro {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .lib-heading {
      margin: 0;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: clamp(56px, 9vw, 120px);
      line-height: 0.88;
      letter-spacing: -0.01em;
    }
    .lib-sub {
      margin: 0;
      font-size: 15px;
      line-height: 1.6;
      color: #55524c;
      max-width: 520px;
    }
    .lib-controls {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .lib-search {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #fff;
      border-radius: 16px;
      padding: 0 10px 0 22px;
      height: 64px;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
    }
    .lib-search-input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      font-family: 'DM Mono', monospace;
      font-size: 17px;
      color: #151515;
    }
    .lib-search-clear {
      width: 44px;
      height: 44px;
      flex: none;
      border-radius: 50%;
      border: 0;
      background: #f3f1ec;
      cursor: pointer;
      font-size: 18px;
      color: #151515;
    }
    .lib-families {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .lib-fam {
      flex: none;
      height: 44px;
      padding: 0 16px;
      border-radius: 999px;
      border: 0;
      box-shadow: inset 0 0 0 1.5px #d6d2c9;
      background: transparent;
      color: #151515;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      white-space: nowrap;
    }
    .lib-fam--active {
      box-shadow: inset 0 0 0 1.5px #151515;
      background: #151515;
      color: #f3f1ec;
    }
    .lib-fam-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }
    .lib-fam-count {
      opacity: 0.55;
      font-size: 11px;
    }
    .lib-key-bar {
      position: sticky;
      top: 0;
      z-index: 5;
      background: #f3f1ec;
      padding: 12px 0 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 0 1px 0 #e6e3dc;
    }
    .lib-key-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #7a7770;
    }
    .lib-key-grid {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 4px;
      background: #e6e3dc;
      border-radius: 14px;
      padding: 4px;
    }
    .lib-key {
      height: 44px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: #151515;
      cursor: pointer;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 22px;
      transition: background 0.15s, color 0.15s;
    }
    .lib-key--active {
      background: #151515;
      color: #f3f1ec;
    }
    .lib-empty {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 18px;
      padding: 40px 0;
    }
    .lib-empty-heading {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 44px;
      line-height: 1;
    }
    .lib-empty-sub {
      font-size: 14px;
      color: #55524c;
    }
    .lib-empty-clear {
      height: 48px;
      padding: 0 20px;
      border-radius: 999px;
      border: 2px solid #151515;
      background: transparent;
      cursor: pointer;
      font-size: 13px;
      color: #151515;
    }
    .lib-section {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-top: 12px;
    }
    .lib-section-header {
      display: flex;
      align-items: baseline;
      gap: 6px 14px;
      flex-wrap: wrap;
    }
    .lib-section-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }
    .lib-section-label {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 900;
      font-size: 34px;
      line-height: 1;
      margin-left: 10px;
    }
    .lib-section-count {
      font-size: 12px;
      color: #7a7770;
      margin-left: 8px;
    }
    .lib-section-desc {
      font-size: 12px;
      color: #7a7770;
    }
    .lib-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
      gap: 14px;
    }
    .lib-card {
      text-align: left;
      border: 0;
      border-radius: 14px;
      padding: 20px 22px 16px;
      background: #fff;
      color: #151515;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
      transition: background 0.2s, color 0.2s, transform 0.12s;
    }
    .lib-card:active {
      transform: scale(0.985);
    }
    .lib-card--loaded {
      background: #151515;
      color: #f3f1ec;
    }
    .lib-card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }
    .lib-card-names {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .lib-card-name {
      font-size: 17px;
      font-weight: 500;
      line-height: 1.25;
    }
    .lib-card-formula {
      font-size: 12px;
      color: #7a7770;
      line-height: 1.5;
    }
    .lib-card--loaded .lib-card-formula {
      color: #a9a59c;
    }
    .lib-card-aka {
      opacity: 0.8;
    }
    .lib-card-tag {
      flex: none;
      display: flex;
      align-items: center;
      gap: 6px;
      height: 24px;
      padding: 0 10px;
      border-radius: 999px;
      box-shadow: inset 0 0 0 1px #e6e3dc;
      font-size: 11px;
      color: #7a7770;
    }
    .lib-card--loaded .lib-card-tag {
      box-shadow: inset 0 0 0 1px #3a3a3a;
      color: #a9a59c;
    }
    .lib-card-tag-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
    }
    .lib-card-chords {
      display: flex;
      flex-wrap: wrap;
      gap: 0 16px;
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 34px;
      line-height: 1.1;
      letter-spacing: 0.01em;
    }
    .lib-card-footer {
      margin-top: auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding-top: 12px;
      box-shadow: inset 0 1px 0 #eeebe5;
      font-size: 12px;
      color: #7a7770;
    }
    .lib-card--loaded .lib-card-footer {
      box-shadow: inset 0 1px 0 #333;
      color: #a9a59c;
    }
    .lib-card-action {
      font-weight: 500;
      color: #151515;
    }
    .lib-card--loaded .lib-card-action {
      color: #f3f1ec;
    }

    .toast {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 0 16px calc(16px + env(safe-area-inset-bottom));
      display: flex;
      justify-content: center;
      z-index: 10;
      pointer-events: none;
    }
    .toast-inner {
      pointer-events: auto;
      width: 100%;
      max-width: 680px;
      box-sizing: border-box;
      background: #151515;
      color: #f3f1ec;
      border-radius: 18px;
      padding: 14px 14px 14px 22px;
      display: flex;
      align-items: center;
      gap: 12px 16px;
      flex-wrap: wrap;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
    }
    .toast-info {
      flex: 1 1 220px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .toast-label {
      font-size: 12px;
      color: #a9a59c;
    }
    .toast-chords {
      font-family: 'Big Shoulders Display', sans-serif;
      font-weight: 700;
      font-size: 24px;
      line-height: 1.15;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .toast-actions {
      display: flex;
      gap: 8px;
      flex: none;
    }
    .toast-dismiss {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 0;
      background: transparent;
      box-shadow: inset 0 0 0 1.5px #3a3a3a;
      color: #f3f1ec;
      cursor: pointer;
      font-size: 18px;
    }
    .toast-go {
      height: 48px;
      padding: 0 22px;
      border-radius: 999px;
      background: #f3f1ec;
      color: #151515;
      text-decoration: none;
      display: flex;
      align-items: center;
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'anchord-app': AnchordApp;
  }
}
