/**
 * Real-Foley Organic Audio & Continuous Drag-Intensity Engine (`organAudio.ts`)
 *
 * Uses curated Public-Domain / CC0 real-world foley recordings (embedded offline
 * in `organAudioSamples.ts` at native 48,000 Hz studio sample rate in closed-loop
 * 8-bit Smooth Mu-Law — ~48 dB SNR, 24 kHz Nyquist, zero synth oscillators, zero
 * ADPCM slew-overload crunch, zero external network fetches) paired with a 60fps
 * continuous drag-intensity modulator.
 * Non-Secure Context / LAN Compatibility (`http://192.168.x.x`, `isSecureContext === false`):
 * - Uses ZERO `[SecureContext]` APIs (no `AudioWorklet`, no `mediaDevices`, no `btoa`/`atob`).
 * - Dual-driver architecture for BOTH one-shot impacts AND continuous drag loops:
 *   1. Web Audio API (`AudioContext` / `webkitAudioContext`) with smooth Butterworth-Q
 *      filtering, pitch/viscosity warping, stereo panning, and soft-knee limiting.
 *   2. Automatic pooled HTML5 `<audio>` 16-bit PCM WAV fallback (`data:audio/wav;base64,...`
 *      with automatic `Blob` URL backup) whenever `AudioContext` is unavailable, blocked on
 *      plain HTTP LAN, or still `"suspended"` on the initial gesture.
 */

// Sample constants mirror organAudioSamples.ts (backend-only data module).
const FOLEY_SAMPLE_RATE = 48000;
const SMOOTH_MULAW_ALPHA = 0.72;
const SMOOTH_MULAW_SCALE = 0.88;

export type OrganSoundKind =
  | "slap-heavy"
  | "slap-firm"
  | "grab-squish"
  | "schlick-in"
  | "schlick-out"
  | "squelch-tight"
  | "fluid-slosh"
  | "viscous-drip"
  | "semen-spurt"
  | "milk-spray"
  | "dial-tick";

type DragLoopKind = "loop-schlick" | "loop-squelch" | "loop-slosh" | "loop-flesh";

export interface PlayOrganSoundOptions {
  gain?: number;
  rate?: number;
  pan?: number;
  brightness?: number;
  delayMs?: number;
  forceHtmlAudio?: boolean;
}

const SAMPLE_RATE = FOLEY_SAMPLE_RATE;
const HTML_AUDIO_POOL_SIZE = 20;
const SFX_STORAGE_KEY = "sst_pt_sfx_enabled";

const MIN_INTERVAL_MS: Record<OrganSoundKind, number> = {
  "slap-heavy": 46,
  "slap-firm": 42,
  "grab-squish": 52,
  "schlick-in": 44,
  "schlick-out": 44,
  "squelch-tight": 54,
  "fluid-slosh": 72,
  "viscous-drip": 58,
  "semen-spurt": 46,
  "milk-spray": 48,
  "dial-tick": 20,
};

interface DecodedSampleAsset {
  samples: Float32Array;
  wavBytes: Uint8Array | null;
  dataUri: string | null;
  blobUrl: string | null;
  audioBuffer: AudioBuffer | null;
}

type WebkitAudioWindow = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

// --- Zero-dependency Base64 + IMA-ADPCM + RIFF WAVE Codec ------------------

const BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE64_DEC = (() => {
  const tbl = new Int16Array(128).fill(-1);
  for (let i = 0; i < BASE64_CHARS.length; i++) {
    tbl[BASE64_CHARS.charCodeAt(i)] = i;
  }
  return tbl;
})();

function encodeBytesBase64(bytes: Uint8Array): string {
  const len = bytes.length;
  const parts: string[] = [];
  let chunk = "";
  for (let i = 0; i < len; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < len ? bytes[i + 1] : 0;
    const b2 = i + 2 < len ? bytes[i + 2] : 0;
    const trip = (b0 << 16) | (b1 << 8) | b2;
    chunk +=
      BASE64_CHARS[(trip >>> 18) & 63]
      + BASE64_CHARS[(trip >>> 12) & 63]
      + (i + 1 < len ? BASE64_CHARS[(trip >>> 6) & 63] : "=")
      + (i + 2 < len ? BASE64_CHARS[trip & 63] : "=");
    if (chunk.length >= 8192) {
      parts.push(chunk);
      chunk = "";
    }
  }
  if (chunk) parts.push(chunk);
  return parts.join("");
}

function decodeBase64Bytes(b64: string): Uint8Array {
  let validLen = b64.length;
  while (validLen > 0 && b64.charCodeAt(validLen - 1) === 61 /* '=' */) validLen--;
  const outLen = Math.floor((validLen * 3) / 4);
  const out = new Uint8Array(outLen);
  let outIdx = 0;
  let acc = 0;
  let bits = 0;
  for (let i = 0; i < validLen; i++) {
    const code = b64.charCodeAt(i);
    const val = code < 128 ? BASE64_DEC[code] : -1;
    if (val < 0) continue;
    acc = (acc << 6) | val;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[outIdx++] = (acc >>> bits) & 0xff;
    }
  }
  return outIdx === outLen ? out : out.subarray(0, outIdx);
}

const MU_LAW_CONST = 255;
const MU_LAW_DEC_TABLE = (() => {
  const tbl = new Float32Array(256);
  for (let b = 0; b < 256; b++) {
    const sgn = b & 0x80 ? -1 : 1;
    const q = (b & 0x7f) / 127;
    tbl[b] = sgn * ((Math.pow(1 + MU_LAW_CONST, q) - 1) / MU_LAW_CONST);
  }
  return tbl;
})();

function decodeSmoothMuLawFromBase64(b64: string, seamlessLoop = false): Float32Array {
  const bytes = decodeBase64Bytes(b64);
  const out = new Float32Array(bytes.length);
  const invScale = 1 / SMOOTH_MULAW_SCALE;
  let prevHat = 0;
  for (let i = 0; i < bytes.length; i++) {
    prevHat = Math.max(-1, Math.min(1, SMOOTH_MULAW_ALPHA * prevHat + MU_LAW_DEC_TABLE[bytes[i]] * invScale));
    out[i] = prevHat;
  }
  if (seamlessLoop && out.length > 64) {
    const last = out[out.length - 1];
    const diff = last - out[0];
    for (let i = 0; i < 48; i++) {
      const w = 0.5 * (1 + Math.cos((Math.PI * i) / 48));
      out[i] += diff * w;
    }
  }
  return out;
}

function encodeMonoWavBytes(samples: Float32Array, sampleRate = SAMPLE_RATE): Uint8Array {
  const numSamples = samples.length;
  const dataBytes = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);
  const writeAscii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(36, "data");
  view.setUint32(40, dataBytes, true);

  let off = 44;
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(off, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    off += 2;
  }
  return new Uint8Array(buffer);
}

// --- Soundbank & Engine State ----------------------------------------------

const oneShotBank = new Map<OrganSoundKind, DecodedSampleAsset[]>();
const dragLoopBank = new Map<DragLoopKind, DecodedSampleAsset>();
const roundRobinCursor = new Map<OrganSoundKind, number>();
const lastPlayedAt = new Map<OrganSoundKind, number>();

// The sample bank is several hundred KB of base64 mu-law audio. It is seeded
// into extension storage and requested from the backend only when a Pulse
// Thread tracker with SFX enabled is on screen, keeping it out of the eagerly
// evaluated frontend bundle.
type OrganAudioSampleLoader = () => Promise<unknown>;
let sampleLoader: OrganAudioSampleLoader | null = null;
let samplesState: "idle" | "loading" | "loaded" | "failed" = "idle";
let embeddedOneShotMulaw: Record<string, string[]> = {};
let embeddedDragLoopMulaw: Record<string, string> = {};

export function setOrganAudioSampleLoader(loader: OrganAudioSampleLoader | null): void {
  sampleLoader = loader;
  if (!loader) {
    samplesState = "idle";
    embeddedOneShotMulaw = {};
    embeddedDragLoopMulaw = {};
    oneShotBank.clear();
    dragLoopBank.clear();
  }
}

export function ensureOrganAudioSamples(): void {
  if (samplesState !== "idle" || !sampleLoader) return;
  const loader = sampleLoader;
  samplesState = "loading";
  void loader().then((payload) => {
    if (!payload || typeof payload !== "object") throw new Error("Invalid organ audio sample payload");
    const record = payload as Record<string, unknown>;
    const oneShot = record.oneShot && typeof record.oneShot === "object" ? record.oneShot as Record<string, unknown> : {};
    const dragLoop = record.dragLoop && typeof record.dragLoop === "object" ? record.dragLoop as Record<string, unknown> : {};
    const nextOneShot: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(oneShot)) {
      if (Array.isArray(value) && value.every((entry) => typeof entry === "string")) {
        nextOneShot[key] = value as string[];
      }
    }
    const nextDragLoop: Record<string, string> = {};
    for (const [key, value] of Object.entries(dragLoop)) {
      if (typeof value === "string") nextDragLoop[key] = value;
    }
    embeddedOneShotMulaw = nextOneShot;
    embeddedDragLoopMulaw = nextDragLoop;
    oneShotBank.clear();
    dragLoopBank.clear();
    samplesState = "loaded";
  }).catch((error) => {
    samplesState = "failed";
    console.warn("[SimTracker] Failed to load organ audio samples", error);
  });
}

let webAudioCtx: AudioContext | null = null;
let webAudioMaster: GainNode | null = null;
let webAudioFailed = false;

let htmlAudioPool: HTMLAudioElement[] = [];
let htmlAudioPoolIdx = 0;
let htmlSilentUnlocked = false;
let silentDataUriCache: string | null = null;

let globalSfxEnabled = true;
let activeWebVoices = 0;
let unlockListenersArmed = false;

function readStoredSfxPreference(): boolean | null {
  try {
    const v = window.localStorage?.getItem(SFX_STORAGE_KEY);
    if (v === "0" || v === "false") return false;
    if (v === "1" || v === "true") return true;
  } catch {
    // Ignore sandboxed storage errors
  }
  return null;
}

export function writeStoredSfxPreference(enabled: boolean): void {
  try {
    window.localStorage?.setItem(SFX_STORAGE_KEY, enabled ? "1" : "0");
  } catch {
    // Ignore storage errors
  }
}

export function setGlobalOrganSfxEnabled(enabled: boolean): void {
  globalSfxEnabled = enabled;
  if (!enabled) {
    stopOrganDragAudio();
  }
}

export function isOrganSfxEnabled(contextNode?: Element | null): boolean {
  if (!globalSfxEnabled) return false;
  const stored = readStoredSfxPreference();
  const root = contextNode?.closest?.(".pulse-tabbed-root")
    || (typeof document !== "undefined" ? document.querySelector(".pulse-tabbed-root") : null);
  const toggle = root?.querySelector<HTMLInputElement>(".pt-sfx-toggle");
  if (toggle) {
    // Self-heal if virtualized chat remount dropped live `.checked` while `checked` attr remains
    if (!toggle.checked && toggle.hasAttribute("checked") && stored !== false) {
      toggle.checked = true;
    }
    return toggle.checked;
  }
  return stored !== null ? stored : true;
}

export function syncOrganSfxCheckboxes(scope?: ParentNode | null, fallbackEnabled = globalSfxEnabled): void {
  if (typeof document === "undefined") return;
  const stored = readStoredSfxPreference();
  const desired = globalSfxEnabled ? (stored !== null ? stored : fallbackEnabled) : false;
  const root = scope || document;
  const toggles = root.querySelectorAll<HTMLInputElement>(".pt-sfx-toggle");
  toggles.forEach((cb) => {
    cb.checked = desired;
    if (desired) cb.setAttribute("checked", "");
    else cb.removeAttribute("checked");
  });
  if (!desired) {
    stopOrganDragAudio();
  } else if (toggles.length > 0) {
    ensureOrganAudioSamples();
  }
}

function getOneShotVariations(kind: OrganSoundKind): DecodedSampleAsset[] {
  let list = oneShotBank.get(kind);
  if (!list) {
    const encodedList = embeddedOneShotMulaw[kind] || [];
    list = encodedList.map((b64) => ({
      samples: decodeSmoothMuLawFromBase64(b64, false),
      wavBytes: null,
      dataUri: null,
      blobUrl: null,
      audioBuffer: null,
    }));
    oneShotBank.set(kind, list);
  }
  return list;
}

function getDragLoopAsset(loopKind: DragLoopKind): DecodedSampleAsset | null {
  let asset = dragLoopBank.get(loopKind);
  if (!asset) {
    const b64 = embeddedDragLoopMulaw[loopKind];
    if (!b64) return null;
    asset = {
      samples: decodeSmoothMuLawFromBase64(b64, true),
      wavBytes: null,
      dataUri: null,
      blobUrl: null,
      audioBuffer: null,
    };
    dragLoopBank.set(loopKind, asset);
  }
  return asset;
}

function ensureAssetMediaSources(asset: DecodedSampleAsset): { primarySrc: string; backupBlobSrc: string | null } {
  if (!asset.wavBytes) {
    asset.wavBytes = encodeMonoWavBytes(asset.samples, SAMPLE_RATE);
  }
  if (!asset.dataUri) {
    asset.dataUri = `data:audio/wav;base64,${encodeBytesBase64(asset.wavBytes)}`;
  }
  if (!asset.blobUrl && typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
    try {
      asset.blobUrl = URL.createObjectURL(new Blob([asset.wavBytes.buffer as ArrayBuffer], { type: "audio/wav" }));
    } catch {
      asset.blobUrl = null;
    }
  }
  return { primarySrc: asset.dataUri, backupBlobSrc: asset.blobUrl };
}

function ensureAssetAudioBuffer(ctx: AudioContext, asset: DecodedSampleAsset): AudioBuffer {
  if (!asset.audioBuffer) {
    const ab = ctx.createBuffer(1, asset.samples.length, SAMPLE_RATE);
    ab.getChannelData(0).set(asset.samples);
    asset.audioBuffer = ab;
  }
  return asset.audioBuffer;
}

function getSilentDataUri(): string {
  if (!silentDataUriCache) {
    const tiny = new Float32Array(64);
    const bytes = encodeMonoWavBytes(tiny, 8000);
    silentDataUriCache = `data:audio/wav;base64,${encodeBytesBase64(bytes)}`;
  }
  return silentDataUriCache;
}

function ensureHtmlAudioPool(): HTMLAudioElement[] {
  if (htmlAudioPool.length === 0 && typeof Audio !== "undefined") {
    for (let i = 0; i < HTML_AUDIO_POOL_SIZE; i++) {
      const el = new Audio();
      el.preload = "auto";
      htmlAudioPool.push(el);
    }
  }
  return htmlAudioPool;
}

function maxSafeFilterHz(ctx: BaseAudioContext): number {
  return Math.max(2400, Math.min(18000, (ctx.sampleRate || SAMPLE_RATE) * 0.46));
}

function armGlobalAudioUnlockListeners(): void {
  if (typeof window === "undefined" || unlockListenersArmed) return;
  unlockListenersArmed = true;
  const gestureEvents = ["pointerdown", "pointerup", "touchend", "click", "keydown"] as const;
  const onUserGesture = () => {
    if (!globalSfxEnabled) return;
    unlockOrganAudio();
    if (webAudioCtx && webAudioCtx.state === "running") {
      unlockListenersArmed = false;
      for (const ev of gestureEvents) {
        window.removeEventListener(ev, onUserGesture, true);
      }
    }
  };
  for (const ev of gestureEvents) {
    window.addEventListener(ev, onUserGesture, { capture: true, passive: true });
  }
}

if (typeof window !== "undefined") {
  armGlobalAudioUnlockListeners();
}

function ensureWebAudioGraph(): AudioContext | null {
  if (webAudioFailed || typeof window === "undefined") return null;
  if (webAudioCtx && webAudioCtx.state === "closed") {
    webAudioCtx = null;
    webAudioMaster = null;
  }
  if (!webAudioCtx) {
    const w = window as WebkitAudioWindow;
    const Ctor = w.AudioContext || w.webkitAudioContext;
    if (!Ctor) {
      webAudioFailed = true;
      return null;
    }
    try {
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = 0.84;
      if (typeof ctx.createDynamicsCompressor === "function") {
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -6;
        comp.knee.value = 18;
        comp.ratio.value = 3;
        comp.attack.value = 0.008;
        comp.release.value = 0.18;
        master.connect(comp);
        comp.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }
      ctx.onstatechange = () => {
        if (ctx.state !== "running" && ctx.state !== "closed") {
          armGlobalAudioUnlockListeners();
        }
      };
      webAudioCtx = ctx;
      webAudioMaster = master;
    } catch {
      webAudioFailed = true;
      webAudioCtx = null;
      return null;
    }
  }
  return webAudioCtx;
}

export function unlockOrganAudio(): void {
  if (typeof window === "undefined") return;

  const ctx = ensureWebAudioGraph();
  if (ctx && ctx.state !== "running" && ctx.state !== "closed") {
    try {
      void ctx.resume()?.catch(() => {});
      const silent = ctx.createBuffer(1, 32, ctx.sampleRate || SAMPLE_RATE);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // HTMLAudio pool handles locked/unsupported contexts
    }
  }

  if (!htmlSilentUnlocked && (!ctx || ctx.state !== "running")) {
    const pool = ensureHtmlAudioPool();
    if (pool.length > 0) {
      htmlSilentUnlocked = true;
      const primer = pool[0];
      try {
        primer.volume = 0.01;
        primer.src = getSilentDataUri();
        void primer.play()?.catch(() => {
          htmlSilentUnlocked = false;
        });
      } catch {
        htmlSilentUnlocked = false;
      }
    }
  }
}

// --- One-Shot Playback (Web Audio + Pooled HTMLAudio PCM WAV Fallback) -----

function playViaWebAudio(
  ctx: AudioContext,
  kind: OrganSoundKind,
  asset: DecodedSampleAsset,
  gain: number,
  rate: number,
  pan: number,
  brightness: number,
): boolean {
  if (!webAudioMaster || activeWebVoices >= 28) return false;
  try {
    const buffer = ensureAssetAudioBuffer(ctx, asset);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;

    const voiceGain = ctx.createGain();
    voiceGain.gain.value = gain * 0.92;

    let tail: AudioNode = src;

    if (typeof ctx.createBiquadFilter === "function") {
      const maxHz = maxSafeFilterHz(ctx);
      if (kind === "dial-tick") {
        // Velvet damped mechanical detent: warm low-mid cushion + smooth high roll-off (zero shrillness)
        const bodyShelf = ctx.createBiquadFilter();
        bodyShelf.type = "lowshelf";
        bodyShelf.frequency.value = Math.min(320, maxHz);
        bodyShelf.gain.value = 2.4;
        tail.connect(bodyShelf);
        tail = bodyShelf;

        const softLp = ctx.createBiquadFilter();
        softLp.type = "lowpass";
        softLp.frequency.value = Math.min(maxHz, Math.max(920, Math.min(1500, 1280 * brightness)));
        softLp.Q.value = 0.5;
        tail.connect(softLp);
        tail = softLp;
      } else {
        // Warm liquid-body presence (never boosts harsh high-frequency crunch) + silky Butterworth lowpass
        if (brightness > 1.03) {
          const liquidBody = ctx.createBiquadFilter();
          liquidBody.type = "peaking";
          liquidBody.frequency.value = Math.min(1350, maxHz);
          liquidBody.Q.value = 0.72;
          liquidBody.gain.value = Math.min(2.2, (brightness - 1.0) * 5.5);
          tail.connect(liquidBody);
          tail = liquidBody;
        }
        const smoothLp = ctx.createBiquadFilter();
        smoothLp.type = "lowpass";
        smoothLp.frequency.value = Math.min(maxHz, Math.max(2200, Math.min(11800, 8200 * brightness)));
        smoothLp.Q.value = 0.52;
        tail.connect(smoothLp);
        tail = smoothLp;
      }
    }

    if (Math.abs(pan) > 0.02 && typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      tail.connect(panner);
      tail = panner;
    }

    tail.connect(voiceGain);
    voiceGain.connect(webAudioMaster);

    activeWebVoices++;
    src.onended = () => {
      activeWebVoices = Math.max(0, activeWebVoices - 1);
      try { voiceGain.disconnect(); } catch { /* ignore */ }
    };
    src.start(0);
    return true;
  } catch {
    return false;
  }
}

function configurePitchableMediaElement(el: HTMLAudioElement): void {
  const pitchable = el as HTMLAudioElement & {
    preservesPitch?: boolean;
    webkitPreservesPitch?: boolean;
    mozPreservesPitch?: boolean;
  };
  pitchable.preservesPitch = false;
  pitchable.webkitPreservesPitch = false;
  pitchable.mozPreservesPitch = false;
}

function playViaHtmlAudioPool(asset: DecodedSampleAsset, gain: number, rate: number): boolean {
  const pool = ensureHtmlAudioPool();
  if (pool.length === 0) return false;

  let chosen: HTMLAudioElement | null = null;
  for (let i = 0; i < pool.length; i++) {
    const idx = (htmlAudioPoolIdx + i) % pool.length;
    if (pool[idx].paused || pool[idx].ended) {
      chosen = pool[idx];
      htmlAudioPoolIdx = (idx + 1) % pool.length;
      break;
    }
  }
  if (!chosen) {
    if (pool.length < 28 && typeof Audio !== "undefined") {
      const extra = new Audio();
      extra.preload = "auto";
      pool.push(extra);
      chosen = extra;
    } else {
      chosen = pool[htmlAudioPoolIdx % pool.length];
      htmlAudioPoolIdx = (htmlAudioPoolIdx + 1) % pool.length;
    }
  }

  const { primarySrc, backupBlobSrc } = ensureAssetMediaSources(asset);
  try {
    chosen.loop = false;
    if (chosen.src !== primarySrc && (!backupBlobSrc || chosen.src !== backupBlobSrc)) {
      chosen.src = primarySrc;
    }
    configurePitchableMediaElement(chosen);
    chosen.volume = Math.max(0, Math.min(1, gain * 0.92));
    chosen.playbackRate = Math.max(0.62, Math.min(1.48, rate));
    try { chosen.currentTime = 0; } catch { /* ignore */ }

    const playPromise = chosen.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (backupBlobSrc && chosen && chosen.src !== backupBlobSrc) {
          try {
            chosen.src = backupBlobSrc;
            void chosen.play()?.catch(() => {});
          } catch { /* ignore */ }
        }
      });
    }
    htmlSilentUnlocked = true;
    return true;
  } catch {
    return false;
  }
}

export function playOrganSound(
  kind: OrganSoundKind,
  contextNode?: Element | null,
  options: PlayOrganSoundOptions = {},
): boolean {
  if (!isOrganSfxEnabled(contextNode)) return false;

  if (options.delayMs && options.delayMs > 0 && typeof window !== "undefined") {
    const immediateOpts = { ...options, delayMs: 0 };
    window.setTimeout(() => {
      playOrganSound(kind, contextNode, immediateOpts);
    }, options.delayMs);
    return true;
  }

  const now = typeof performance !== "undefined" ? performance.now() : Date.now();
  const minGap = MIN_INTERVAL_MS[kind] ?? 45;
  const prev = lastPlayedAt.get(kind) ?? -1e9;
  if (now - prev < minGap) return false;
  lastPlayedAt.set(kind, now);

  const variations = getOneShotVariations(kind);
  if (variations.length === 0) {
    ensureOrganAudioSamples();
    return false;
  }
  const cursor = roundRobinCursor.get(kind) ?? 0;
  const variation = variations[cursor % variations.length];
  roundRobinCursor.set(kind, cursor + 1);

  const root = contextNode?.closest?.(".pulse-tabbed-root");
  const isDialTick = kind === "dial-tick";
  const xrayBoost = !isDialTick && root?.querySelector<HTMLInputElement>(".pt-xray-toggle")?.checked ? 1.16 : 1.0;

  const gain = Math.max(0.02, Math.min(1.2, options.gain ?? 0.72));
  const rateJitter = isDialTick ? 0.985 + Math.random() * 0.03 : 0.95 + Math.random() * 0.1;
  const rawRate = (options.rate ?? 1.0) * rateJitter;
  const rate = isDialTick
    ? Math.max(0.76, Math.min(1.04, rawRate))
    : Math.max(0.58, Math.min(1.52, rawRate));
  const pan = Math.max(-1, Math.min(1, options.pan ?? 0));
  const brightness = Math.max(0.42, Math.min(1.48, (options.brightness ?? 1.0) * xrayBoost));

  if (!options.forceHtmlAudio) {
    const ctx = ensureWebAudioGraph();
    if (ctx && ctx.state === "running") {
      if (playViaWebAudio(ctx, kind, variation, gain, rate, pan, brightness)) {
        return true;
      }
    } else if (ctx && ctx.state !== "closed") {
      const queuedAt = now;
      let settled = false;
      const fallbackHtml = () => {
        if (settled) return;
        settled = true;
        playViaHtmlAudioPool(variation, Math.min(1, gain), rate);
      };
      try {
        const resumePromise = ctx.resume();
        if (resumePromise && typeof resumePromise.then === "function") {
          if (typeof window !== "undefined") {
            window.setTimeout(() => {
              if (!settled && ctx.state !== "running") fallbackHtml();
            }, 36);
          }
          resumePromise.then(
            () => {
              if (settled) return;
              const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - queuedAt;
              if (elapsed <= 110 && ctx.state === "running" && isOrganSfxEnabled(contextNode)) {
                settled = true;
                if (!playViaWebAudio(ctx, kind, variation, gain, rate, pan, brightness)) {
                  playViaHtmlAudioPool(variation, Math.min(1, gain), rate);
                }
              } else {
                fallbackHtml();
              }
            },
            fallbackHtml,
          );
          return true;
        }
      } catch {
        // Fall through to HTMLAudio pool
      }
    }
  }

  return playViaHtmlAudioPool(variation, Math.min(1, gain), rate);
}

// --- Continuous Drag-Intensity Streaming Engine ----------------------------
//
// Instead of repeating discrete one-shot clips during a drag, a single seamless
// organic recording loop runs for the duration of the drag while a 60fps envelope
// follower continuously warps gain, viscosity/pitch (`playbackRate`), lowpass
// openness, wet-formant presence, and secondary slosh/wetness crossfade in real
// time from pointer velocity + tissue stretch tension + direction. Holding still
// decays smoothly to silence (`gain -> 0`).

interface DragAudioProfile {
  primaryLoop: DragLoopKind;
  secondaryLoop: DragLoopKind | null;
  baseRate: number;
  rateRange: number;
  tensionPitchGain: number;
  minCutoffHz: number;
  maxCutoffHz: number;
  gainScale: number;
  pan: number;
}

interface ActiveDragAudioSession {
  el: Element;
  kind: string;
  zone: Element | null;
  profile: DragAudioProfile;
  xrayBoost: number;

  // Target & smoothed physical state (updated on pointermove + decayed at 60fps when held still)
  targetSpeedSvg: number;
  smoothSpeedSvg: number;
  targetTension: number;
  smoothTension: number;
  vySvg: number;
  arousalWetness: number; // 0..1 extra wetness/charge (e.g. stroking arousal or milking charge)
  lastMoveTs: number;
  lastStepTs: number;

  primaryAsset: DecodedSampleAsset;
  secondaryAsset: DecodedSampleAsset | null;

  // Web Audio continuous nodes (when AudioContext is running)
  ctx: AudioContext | null;
  primarySrc: AudioBufferSourceNode | null;
  secondarySrc: AudioBufferSourceNode | null;
  primaryGain: GainNode | null;
  secondaryGain: GainNode | null;
  lowpass: BiquadFilterNode | null;
  wetFormant: BiquadFilterNode | null;
  masterDragGain: GainNode | null;

  // Non-secure HTTP / HTMLAudioElement continuous loop fallback
  htmlLoopEl: HTMLAudioElement | null;
}

let activeDragSession: ActiveDragAudioSession | null = null;
let dragAudioRafId: number | null = null;
let reusableHtmlDragEl: HTMLAudioElement | null = null;

function organStereoPan(kind: string): number {
  if (kind === "breast-l" || kind === "glute-l" || kind === "ovary-l" || kind === "kidney-l") return -0.34;
  if (kind === "breast-r" || kind === "glute-r" || kind === "ovary-r" || kind === "kidney-r") return 0.34;
  if (kind === "testis-l") return -0.24;
  if (kind === "testis-r") return 0.24;
  return 0;
}

function estimateBreastMassPitch(el: Element): number {
  try {
    const svgEl = el as SVGGraphicsElement;
    if (typeof svgEl.getBBox === "function") {
      const w = svgEl.getBBox().width;
      if (w > 0) {
        const norm = Math.max(0, Math.min(1, (w - 24) / 28));
        return 1.12 - norm * 0.3;
      }
    }
  } catch {
    // Fallback
  }
  return 0.94;
}

function zoneWetnessBoost(zone: Element | null): number {
  if (!zone) return 1.0;
  const cl = zone.classList;
  let boost = 1.0;
  if (cl.contains("is-ovulating") || cl.contains("is-shooting-semen") || cl.contains("is-expressing-milk")) boost += 0.24;
  else if (
    cl.contains("is-fertile")
    || cl.contains("is-penetrated")
    || cl.contains("is-leaking-semen")
    || cl.contains("is-leaking-milk")
    || cl.contains("is-lactating")
  ) {
    boost += 0.15;
  }
  return boost;
}

function buildDragProfile(el: Element, kind: string, zone: Element | null): DragAudioProfile {
  const pan = organStereoPan(kind);
  const cl = zone?.classList;

  switch (kind) {
    case "vagina":
    case "vulva":
    case "vag-shaft":
      return {
        primaryLoop: "loop-schlick",
        secondaryLoop: "loop-flesh",
        baseRate: 0.66,
        rateRange: 0.56,
        tensionPitchGain: 0.24,
        minCutoffHz: 680,
        maxCutoffHz: 9200,
        gainScale: 0.96,
        pan,
      };

    case "penis":
      return {
        primaryLoop: "loop-schlick",
        secondaryLoop: "loop-slosh",
        baseRate: 0.74,
        rateRange: 0.52,
        tensionPitchGain: 0.20,
        minCutoffHz: 1750,
        maxCutoffHz: 9600,
        gainScale: 1.02,
        pan,
      };

    case "anal":
    case "rosette":
    case "anal-shaft":
    case "prostate":
      return {
        primaryLoop: "loop-squelch",
        secondaryLoop: "loop-flesh",
        baseRate: 0.64,
        rateRange: 0.50,
        tensionPitchGain: 0.24,
        minCutoffHz: 520,
        maxCutoffHz: 6400,
        gainScale: 0.94,
        pan,
      };

    case "glute-l":
    case "glute-r":
      return {
        primaryLoop: "loop-flesh",
        secondaryLoop: cl?.contains("is-penetrated") ? "loop-squelch" : null,
        baseRate: 0.62,
        rateRange: 0.42,
        tensionPitchGain: 0.22,
        minCutoffHz: 440,
        maxCutoffHz: 5800,
        gainScale: 0.90,
        pan,
      };

    case "womb":
    case "bladder":
    case "bladder-phallus":
    case "kidney-l":
    case "kidney-r":
      return {
        primaryLoop: "loop-slosh",
        secondaryLoop: "loop-flesh",
        baseRate: kind === "womb" || kind === "bladder" ? 0.68 : 0.82,
        rateRange: 0.48,
        tensionPitchGain: 0.22,
        minCutoffHz: 480,
        maxCutoffHz: 6800,
        gainScale: cl?.contains("is-full") || cl?.contains("is-urgent") || cl?.contains("evt-fill-surge") ? 0.98 : 0.82,
        pan,
      };

    case "scrotum":
      return {
        primaryLoop: "loop-flesh",
        secondaryLoop: "loop-slosh",
        baseRate: 0.68,
        rateRange: 0.44,
        tensionPitchGain: 0.22,
        minCutoffHz: 460,
        maxCutoffHz: 5800,
        gainScale: 0.86,
        pan,
      };

    case "breast-l":
    case "breast-r": {
      const massPitch = estimateBreastMassPitch(el);
      return {
        primaryLoop: "loop-flesh",
        secondaryLoop: "loop-slosh",
        baseRate: 0.68 * massPitch,
        rateRange: 0.46 * massPitch,
        tensionPitchGain: 0.24,
        minCutoffHz: 480,
        maxCutoffHz: 7200,
        gainScale: 0.88,
        pan,
      };
    }

    default:
      return {
        primaryLoop: "loop-flesh",
        secondaryLoop: null,
        baseRate: 0.78,
        rateRange: 0.44,
        tensionPitchGain: 0.20,
        minCutoffHz: 520,
        maxCutoffHz: 6200,
        gainScale: 0.76,
        pan,
      };
  }
}

function applyDragSessionModulation(s: ActiveDragAudioSession, dtSec: number): void {
  const { profile } = s;
  const wetDom = zoneWetnessBoost(s.zone);
  const wetTotal = wetDom + s.arousalWetness * 0.28;

  // Normalize pointer velocity (0 = stationary, 1 = brisk stroke/drag ~135 SVG units/s)
  const speedNorm = Math.max(0, Math.min(1.35, s.smoothSpeedSvg / 120));
  const tension = Math.max(0, Math.min(1, s.smoothTension));

  // Smooth continuous physical intensity: zero when held still, silky glide on slow drags, lush on brisk drags
  const motionGate = speedNorm < 0.016 ? 0 : Math.min(1, (speedNorm - 0.016) / 0.065);
  const rawIntensity = motionGate * Math.pow(Math.min(1.25, speedNorm), 0.52) * (0.66 + 0.34 * tension);
  const totalGain = Math.max(0, Math.min(0.96, rawIntensity * profile.gainScale * wetTotal));

  // Direction bias: upward/outward pull opens suction pitch (+0.08), downward/inward compresses deeper (-0.07)
  const dirBias = Math.max(-0.08, Math.min(0.09, (-s.vySvg / 150) * 0.09));
  const targetRate = Math.max(
    0.58,
    Math.min(
      1.42,
      profile.baseRate
        + Math.min(1.15, speedNorm) * profile.rateRange
        + tension * profile.tensionPitchGain
        + dirBias,
    ),
  );

  // Dynamic timbre openness across full 48 kHz studio spectrum (smooth Butterworth Q=0.54)
  const brightnessNorm = Math.max(0, Math.min(1, speedNorm * 0.65 + tension * 0.35 + s.arousalWetness * 0.22));
  const cutoffHz = Math.min(
    10800,
    (profile.minCutoffHz + Math.pow(brightnessNorm, 1.1) * (profile.maxCutoffHz - profile.minCutoffHz)) * Math.min(1.12, s.xrayBoost),
  );
  // Crossfade between primary & secondary texture beds based on intensity + physiological wetness
  // (e.g. penis/vagina warm skin glide -> intense wet schlick; breast soft stretch -> lactating slosh)
  let primaryMix = 1.0;
  let secondaryMix = 0.0;
  if (profile.secondaryLoop) {
    if (s.kind === "penis") {
      // Drenched wet shaft glide from the very first stroke, layering splashy liquid wash as speed & arousal build
      primaryMix = Math.min(1.05, 0.88 + brightnessNorm * 0.17);
      secondaryMix = Math.min(0.68, 0.24 + s.arousalWetness * 0.30 + brightnessNorm * 0.22);
    } else if (profile.primaryLoop === "loop-schlick" || profile.primaryLoop === "loop-squelch") {
      // Gentle start blends warm soft-flesh cushion; higher intensity / wetness shifts 100% into wet mucosal schlick
      const wetBlend = Math.max(0.42, Math.min(1, 0.50 + brightnessNorm * 0.55 + (wetTotal - 1) * 0.9));
      primaryMix = wetBlend;
      secondaryMix = (1 - wetBlend) * 0.75;
    } else if (s.kind === "breast-l" || s.kind === "breast-r" || s.kind === "scrotum") {
      // Soft flesh stretch at baseline; internal milk/semen slosh rises with velocity, lactation, and milking charge
      const isLactating =
        s.zone?.classList.contains("is-lactating")
        || s.el.classList.contains("is-leaking-milk")
        || s.zone?.classList.contains("is-loaded");
      secondaryMix = Math.min(0.95, (isLactating ? 0.46 : 0.14) + s.arousalWetness * 0.55 + brightnessNorm * 0.34);
      primaryMix = 0.85;
    } else {
      primaryMix = 0.9;
      secondaryMix = 0.45 * (1 - brightnessNorm * 0.4);
    }
  }

  if (s.ctx && s.masterDragGain) {
    const tNow = s.ctx.currentTime;
    const maxHz = maxSafeFilterHz(s.ctx);
    const tau = Math.max(0.012, Math.min(0.035, dtSec * 1.4));
    s.masterDragGain.gain.setTargetAtTime(totalGain, tNow, tau);
    if (s.primarySrc) {
      s.primarySrc.playbackRate.setTargetAtTime(targetRate, tNow, 0.022);
    }
    if (s.secondarySrc) {
      s.secondarySrc.playbackRate.setTargetAtTime(targetRate * 0.94, tNow, 0.026);
    }
    if (s.primaryGain) s.primaryGain.gain.setTargetAtTime(primaryMix, tNow, 0.025);
    if (s.secondaryGain) s.secondaryGain.gain.setTargetAtTime(secondaryMix, tNow, 0.025);
    if (s.lowpass) s.lowpass.frequency.setTargetAtTime(Math.min(maxHz, cutoffHz), tNow, 0.022);
    if (s.wetFormant) {
      const isWetPenis = s.kind === "penis";
      const formantHz = Math.min(maxHz, (isWetPenis ? 1240 : 960) + brightnessNorm * 980);
      s.wetFormant.frequency.setTargetAtTime(formantHz, tNow, 0.028);
      s.wetFormant.gain.setTargetAtTime((isWetPenis ? 1.6 : -0.4) + brightnessNorm * (isWetPenis ? 2.2 : 2.8), tNow, 0.028);
    }
  } else if (s.htmlLoopEl) {
    s.htmlLoopEl.volume = Math.max(0, Math.min(1, totalGain * 0.9));
    s.htmlLoopEl.playbackRate = Math.max(0.6, Math.min(1.48, targetRate));
  }
}

function stepDragAudioLoop(now: number): void {
  if (!activeDragSession) {
    dragAudioRafId = null;
    return;
  }
  const s = activeDragSession;
  if (!isOrganSfxEnabled(s.el)) {
    stopOrganDragAudio();
    return;
  }
  if (!s.ctx) {
    const ctx = ensureWebAudioGraph();
    if (ctx && ctx.state === "running") {
      attachWebAudioToDragSession(s, ctx);
    }
  }
  const dtSec = Math.min(0.05, Math.max(0.004, (now - s.lastStepTs) / 1000));
  s.lastStepTs = now;

  // Hold glide smoothly across brief frame gaps / stroke turnarounds (>52ms), then coast down silkily (~220ms)
  const sinceMoveMs = now - s.lastMoveTs;
  if (sinceMoveMs > 38) {
    s.targetSpeedSvg *= Math.exp(-dtSec * 15);
    s.vySvg *= Math.exp(-dtSec * 14);
  }

  // Asymmetric envelope follower: responsive attack (26/s), smooth ~240ms liquid viscous settle (13.5/s)
  const attackRate = s.targetSpeedSvg > s.smoothSpeedSvg ? 26 : 13.5;
  const alphaSpeed = 1 - Math.exp(-dtSec * attackRate);
  s.smoothSpeedSvg += (s.targetSpeedSvg - s.smoothSpeedSvg) * alphaSpeed;

  const alphaTension = 1 - Math.exp(-dtSec * 14);
  s.smoothTension += (s.targetTension - s.smoothTension) * alphaTension;

  applyDragSessionModulation(s, dtSec);
  dragAudioRafId = window.requestAnimationFrame(stepDragAudioLoop);
}

function attachWebAudioToDragSession(session: ActiveDragAudioSession, ctx: AudioContext): boolean {
  if (session.ctx || ctx.state !== "running" || !webAudioMaster) return false;
  const { profile, primaryAsset, secondaryAsset } = session;
  try {
    const maxHz = maxSafeFilterHz(ctx);
    const pBuf = ensureAssetAudioBuffer(ctx, primaryAsset);
    const pSrc = ctx.createBufferSource();
    pSrc.buffer = pBuf;
    pSrc.loop = true;
    pSrc.playbackRate.value = profile.baseRate;

    const pGain = ctx.createGain();
    pGain.gain.value = 0.8;
    pSrc.connect(pGain);

    const mixBus = ctx.createGain();
    mixBus.gain.value = 1.0;
    pGain.connect(mixBus);

    let sSrc: AudioBufferSourceNode | null = null;
    let sGain: GainNode | null = null;
    if (secondaryAsset) {
      const sBuf = ensureAssetAudioBuffer(ctx, secondaryAsset);
      sSrc = ctx.createBufferSource();
      sSrc.buffer = sBuf;
      sSrc.loop = true;
      sSrc.playbackRate.value = profile.baseRate * 0.94;
      sGain = ctx.createGain();
      sGain.gain.value = 0.2;
      sSrc.connect(sGain);
      sGain.connect(mixBus);
    }

    let tail: AudioNode = mixBus;
    let wetFormant: BiquadFilterNode | null = null;
    let lowpass: BiquadFilterNode | null = null;

    if (typeof ctx.createBiquadFilter === "function") {
      wetFormant = ctx.createBiquadFilter();
      wetFormant.type = "peaking";
      wetFormant.frequency.value = Math.min(maxHz, 1100);
      wetFormant.Q.value = 0.72;
      wetFormant.gain.value = 0;
      tail.connect(wetFormant);
      tail = wetFormant;

      lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = Math.min(maxHz, profile.minCutoffHz);
      lowpass.Q.value = 0.54;
      tail.connect(lowpass);
      tail = lowpass;
    }

    if (Math.abs(profile.pan) > 0.02 && typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.value = profile.pan;
      tail.connect(panner);
      tail = panner;
    }

    const masterDragGain = ctx.createGain();
    masterDragGain.gain.value = 0.0001;
    tail.connect(masterDragGain);
    masterDragGain.connect(webAudioMaster);

    // Start at a random offset inside the seamless loop so consecutive grabs never start on the same grain!
    const randOffset = Math.random() * Math.max(0.05, pBuf.duration - 0.05);
    pSrc.start(0, randOffset);
    if (sSrc && secondaryAsset?.audioBuffer) {
      const randSec = Math.random() * Math.max(0.05, secondaryAsset.audioBuffer.duration - 0.05);
      sSrc.start(0, randSec);
    }

    if (session.htmlLoopEl) {
      try {
        session.htmlLoopEl.volume = 0;
        session.htmlLoopEl.pause();
      } catch { /* ignore */ }
      session.htmlLoopEl = null;
    }

    session.ctx = ctx;
    session.primarySrc = pSrc;
    session.secondarySrc = sSrc;
    session.primaryGain = pGain;
    session.secondaryGain = sGain;
    session.lowpass = lowpass;
    session.wetFormant = wetFormant;
    session.masterDragGain = masterDragGain;
    return true;
  } catch {
    return false;
  }
}

export function startOrganDragAudio(el: Element, kind: string, zone: Element | null): void {
  stopOrganDragAudio();
  if (typeof window === "undefined" || !isOrganSfxEnabled(el)) return;

  const profile = buildDragProfile(el, kind, zone);
  const primaryAsset = getDragLoopAsset(profile.primaryLoop);
  if (!primaryAsset) {
    ensureOrganAudioSamples();
    return;
  }
  const secondaryAsset = profile.secondaryLoop ? getDragLoopAsset(profile.secondaryLoop) : null;

  const root = el.closest?.(".pulse-tabbed-root");
  const xrayBoost = root?.querySelector<HTMLInputElement>(".pt-xray-toggle")?.checked ? 1.18 : 1.0;
  const now = performance.now();

  const session: ActiveDragAudioSession = {
    el,
    kind,
    zone,
    profile,
    xrayBoost,
    targetSpeedSvg: 0,
    smoothSpeedSvg: 0,
    targetTension: 0,
    smoothTension: 0,
    vySvg: 0,
    arousalWetness: 0,
    lastMoveTs: now,
    lastStepTs: now,
    primaryAsset,
    secondaryAsset,
    ctx: null,
    primarySrc: null,
    secondarySrc: null,
    primaryGain: null,
    secondaryGain: null,
    lowpass: null,
    wetFormant: null,
    masterDragGain: null,
    htmlLoopEl: null,
  };

  const ctx = ensureWebAudioGraph();
  if (ctx) {
    if (ctx.state === "running") {
      attachWebAudioToDragSession(session, ctx);
    } else if (ctx.state !== "closed") {
      try {
        const resumePromise = ctx.resume();
        if (resumePromise && typeof resumePromise.then === "function") {
          resumePromise.then(() => {
            if (activeDragSession === session && ctx.state === "running") {
              attachWebAudioToDragSession(session, ctx);
            }
          }, () => {});
        }
      } catch {
        // Fall through to HTMLAudio loop fallback below
      }
    }
  }

  // Non-secure HTTP LAN / suspended-context fallback: continuous <audio loop> with real-time volume & rate!
  if (!session.ctx && typeof Audio !== "undefined") {
    try {
      if (!reusableHtmlDragEl) {
        reusableHtmlDragEl = new Audio();
        reusableHtmlDragEl.preload = "auto";
      }
      const loopEl = reusableHtmlDragEl;
      const { primarySrc, backupBlobSrc } = ensureAssetMediaSources(primaryAsset);
      if (loopEl.src !== primarySrc && (!backupBlobSrc || loopEl.src !== backupBlobSrc)) {
        loopEl.src = primarySrc;
      }
      loopEl.loop = true;
      configurePitchableMediaElement(loopEl);
      loopEl.volume = 0;
      loopEl.playbackRate = Math.max(0.6, Math.min(1.48, profile.baseRate));
      const p = loopEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (backupBlobSrc && loopEl.src !== backupBlobSrc) {
            try {
              loopEl.src = backupBlobSrc;
              void loopEl.play()?.catch(() => {});
            } catch { /* ignore */ }
          }
        });
      }
      session.htmlLoopEl = loopEl;
    } catch {
      // Ignore
    }
  }

  activeDragSession = session;
  if (dragAudioRafId === null) {
    dragAudioRafId = window.requestAnimationFrame(stepDragAudioLoop);
  }
}

export interface DragAudioUpdateParams {
  speedSvg: number;
  tension: number;
  vySvg?: number;
  arousalWetness?: number;
}

export function updateOrganDragAudio(
  el: Element,
  kind: string,
  zone: Element | null,
  params: DragAudioUpdateParams,
): void {
  if (!isOrganSfxEnabled(el)) return;
  if (!activeDragSession || activeDragSession.el !== el) {
    startOrganDragAudio(el, kind, zone);
  }
  if (!activeDragSession) return;

  activeDragSession.targetSpeedSvg = Math.max(0, params.speedSvg);
  activeDragSession.targetTension = Math.max(0, Math.min(1, params.tension));
  if (params.vySvg !== undefined) activeDragSession.vySvg = params.vySvg;
  if (params.arousalWetness !== undefined) {
    activeDragSession.arousalWetness = Math.max(0, Math.min(1, params.arousalWetness));
  }
  activeDragSession.lastMoveTs = typeof performance !== "undefined" ? performance.now() : Date.now();
}

let htmlDragFadeTimer: number | null = null;

export function stopOrganDragAudio(): void {
  if (dragAudioRafId !== null && typeof window !== "undefined") {
    window.cancelAnimationFrame(dragAudioRafId);
    dragAudioRafId = null;
  }
  const s = activeDragSession;
  if (!s) return;
  activeDragSession = null;

  if (s.ctx && s.masterDragGain) {
    const ctx = s.ctx;
    const gainNode = s.masterDragGain;
    const pSrc = s.primarySrc;
    const sSrc = s.secondarySrc;
    try {
      const t = ctx.currentTime;
      gainNode.gain.cancelScheduledValues(t);
      // Smooth ~180ms viscous feather-out so continuous glide melts into the release sound instead of cutting off
      gainNode.gain.setTargetAtTime(0, t, 0.058);
      window.setTimeout(() => {
        try { pSrc?.stop(); } catch { /* ignore */ }
        try { sSrc?.stop(); } catch { /* ignore */ }
        try { gainNode.disconnect(); } catch { /* ignore */ }
      }, 280);
    } catch {
      try { pSrc?.stop(); } catch { /* ignore */ }
      try { sSrc?.stop(); } catch { /* ignore */ }
    }
  }

  if (s.htmlLoopEl) {
    const loopEl = s.htmlLoopEl;
    if (htmlDragFadeTimer !== null && typeof window !== "undefined") {
      window.clearInterval(htmlDragFadeTimer);
      htmlDragFadeTimer = null;
    }
    if (typeof window !== "undefined" && loopEl.volume > 0.02) {
      htmlDragFadeTimer = window.setInterval(() => {
        if (activeDragSession?.htmlLoopEl === loopEl) {
          if (htmlDragFadeTimer !== null) window.clearInterval(htmlDragFadeTimer);
          htmlDragFadeTimer = null;
          return;
        }
        const nextVol = loopEl.volume * 0.72;
        if (nextVol <= 0.015) {
          try {
            loopEl.volume = 0;
            loopEl.pause();
          } catch { /* ignore */ }
          if (htmlDragFadeTimer !== null) window.clearInterval(htmlDragFadeTimer);
          htmlDragFadeTimer = null;
        } else {
          try { loopEl.volume = nextVol; } catch { /* ignore */ }
        }
      }, 22);
    } else {
      try {
        loopEl.volume = 0;
        loopEl.pause();
      } catch { /* ignore */ }
    }
  }
}

// --- High-Level Organ Event Dispatchers ------------------------------------

export function playOrganTouchFoley(el: Element, kind: string, zone: Element | null): void {
  const pan = organStereoPan(kind);
  const wet = zoneWetnessBoost(zone);

  if (kind === "vagina" || kind === "vulva" || kind === "vag-shaft") {
    playOrganSound("schlick-in", el, { gain: 0.30 * wet, rate: 1.0, pan, brightness: 1.08 });
    return;
  }
  if (kind === "penis") {
    playOrganSound("schlick-in", el, { gain: 0.34 * wet, rate: 1.04, pan, brightness: 1.15 });
    return;
  }
  if (kind === "anal" || kind === "rosette" || kind === "anal-shaft" || kind === "prostate") {
    playOrganSound("squelch-tight", el, { gain: 0.28, rate: kind === "prostate" ? 1.06 : 0.95, pan, brightness: 0.96 });
    return;
  }
  if (kind === "glute-l" || kind === "glute-r") {
    playOrganSound("grab-squish", el, { gain: 0.30, rate: 0.86, pan, brightness: 0.94 });
    return;
  }
  if (kind === "breast-l" || kind === "breast-r") {
    const rate = estimateBreastMassPitch(el);
    playOrganSound("grab-squish", el, { gain: 0.28, rate, pan, brightness: 0.96 });
    return;
  }
  if (kind === "bladder" || kind === "womb") {
    playOrganSound("grab-squish", el, { gain: 0.26, rate: 0.88, pan, brightness: 0.94 });
    return;
  }
  if (kind === "scrotum") {
    playOrganSound("grab-squish", el, { gain: 0.28, rate: 0.86, pan, brightness: 0.95 });
    return;
  }
  playOrganSound("grab-squish", el, { gain: 0.24 * wet, rate: 1.02, pan, brightness: 0.96 });
}

export function playOrganReleaseSlapFoley(
  el: Element,
  kind: string,
  zone: Element | null,
  peakTension: number,
  flickSpeed: number,
  wasMoved: boolean,
): void {
  stopOrganDragAudio();

  const pan = organStereoPan(kind);
  const wet = zoneWetnessBoost(zone);
  // Scale release sound strictly by how hard the organ was stretched or flicked:
  // gentle slow release -> soft cushioned settle; deep stretch / fast flick -> substantial wet slap!
  const rawEnergy = wasMoved
    ? Math.max(peakTension * 0.72, Math.min(1.15, flickSpeed / 105))
    : 0.42;
  const power = Math.max(0.18, Math.min(1.08, rawEnergy));

  // If user barely nudged an organ and gently let go (`power < 0.30`), play a soft plush settle instead of a hard slap!
  if (wasMoved && power < 0.32) {
    const gentleKind: OrganSoundKind =
      kind === "vagina" || kind === "vulva" || kind === "vag-shaft" || kind === "penis"
        ? "schlick-out"
        : kind === "anal" || kind === "rosette" || kind === "anal-shaft" || kind === "prostate"
          ? "squelch-tight"
          : kind === "womb" || kind === "bladder"
            ? "fluid-slosh"
            : "grab-squish";
    playOrganSound(gentleKind, el, {
      gain: 0.24 + power * 0.50,
      rate: kind === "penis" ? 1.02 : 0.95,
      pan,
      brightness: kind === "penis" || kind === "vagina" || kind === "vulva" || kind === "vag-shaft" ? 1.12 : 0.95,
    });
    return;
  }

  switch (kind) {
    case "breast-l":
    case "breast-r": {
      const massRate = estimateBreastMassPitch(el);
      const isWetBreast =
        Boolean(zone?.classList.contains("is-lactating"))
        || el.classList.contains("is-leaking-milk")
        || el.classList.contains("is-expressing-milk");
      playOrganSound("slap-heavy", el, {
        gain: (0.36 + power * 0.58) * wet,
        rate: massRate * (0.95 + power * 0.08),
        pan,
        brightness: 1.04 + power * 0.22,
      });
      if (isWetBreast || power > 0.56) {
        playOrganSound("fluid-slosh", el, {
          gain: 0.28 + power * 0.34,
          rate: massRate * 1.04,
          pan,
          brightness: 1.12,
          delayMs: 24,
        });
      }
      if (isWetBreast && power > 0.44) {
        playOrganSound("viscous-drip", el, {
          gain: 0.38 + power * 0.26,
          rate: 1.02,
          pan,
          brightness: 1.16,
          delayMs: 56,
        });
      }
      break;
    }

    case "scrotum": {
      playOrganSound("slap-heavy", el, {
        gain: 0.36 + power * 0.58,
        rate: 0.90 + power * 0.08,
        pan,
        brightness: 1.02 + power * 0.20,
      });
      if (zone?.classList.contains("is-loaded") || power > 0.52) {
        playOrganSound("fluid-slosh", el, { gain: 0.28 + power * 0.28, rate: 0.96, brightness: 1.08, delayMs: 28 });
      }
      break;
    }

    case "testis-l":
    case "testis-r": {
      playOrganSound("slap-firm", el, {
        gain: 0.34 + power * 0.52,
        rate: 1.02 + power * 0.08,
        pan,
        brightness: 1.04 + power * 0.18,
      });
      break;
    }

    case "penis": {
      playOrganSound("slap-firm", el, {
        gain: (0.36 + power * 0.56) * wet,
        rate: 0.96 + power * 0.10,
        pan,
        brightness: 1.08 + power * 0.24,
      });
      playOrganSound("schlick-out", el, {
        gain: (0.38 + power * 0.44) * wet,
        rate: 1.02 + power * 0.08,
        pan,
        brightness: 1.16,
        delayMs: 18,
      });
      if (zone?.classList.contains("is-leaking-semen") || power > 0.68) {
        playOrganSound("viscous-drip", el, {
          gain: 0.36 + power * 0.24,
          rate: 1.04,
          brightness: 1.16,
          delayMs: 52,
        });
      }
      break;
    }

    case "vagina":
    case "vulva":
    case "vag-shaft": {
      playOrganSound("schlick-out", el, {
        gain: Math.min(1.12, (0.44 + power * 0.54) * wet),
        rate: 0.96 + power * 0.14,
        pan,
        brightness: 1.10 + power * 0.22,
      });
      if (power >= 0.48) {
        playOrganSound("slap-heavy", el, {
          gain: (power - 0.28) * 0.82 * wet,
          rate: 0.96,
          pan,
          brightness: 1.08,
          delayMs: 12,
        });
      }
      if (power >= 0.56) {
        playOrganSound("viscous-drip", el, {
          gain: 0.34 * wet,
          rate: 1.02,
          pan,
          brightness: 1.14,
          delayMs: 48,
        });
      }
      break;
    }

    case "anal":
    case "rosette":
    case "anal-shaft":
    case "prostate": {
      playOrganSound("squelch-tight", el, {
        gain: 0.44 + power * 0.50,
        rate: kind === "prostate" ? 1.06 : 0.94 + power * 0.10,
        pan,
        brightness: 1.04 + power * 0.20,
      });
      if (power >= 0.56) {
        playOrganSound("slap-heavy", el, {
          gain: (power - 0.32) * 0.78,
          rate: 0.92,
          pan,
          brightness: 1.06,
          delayMs: 14,
        });
      }
      break;
    }

    case "glute-l":
    case "glute-r": {
      playOrganSound("slap-heavy", el, {
        gain: (0.42 + power * 0.56) * wet,
        rate: 0.86 + power * 0.10,
        pan,
        brightness: 1.02 + power * 0.22,
      });
      if (zone?.classList.contains("is-penetrated") && power >= 0.44) {
        playOrganSound("squelch-tight", el, {
          gain: (power - 0.20) * 0.58,
          rate: 0.92,
          pan: 0,
          brightness: 1.02,
          delayMs: 18,
        });
      }
      break;
    }
    case "womb": {
      playOrganSound("slap-heavy", el, {
        gain: 0.34 + power * 0.48,
        rate: 0.90,
        brightness: 1.04,
      });
      playOrganSound("fluid-slosh", el, {
        gain: (0.36 + power * 0.46) * wet,
        rate: 0.96,
        brightness: 1.12,
        delayMs: 22,
      });
      if (power > 0.54 || zone?.classList.contains("is-full")) {
        playOrganSound("viscous-drip", el, { gain: 0.34, rate: 0.98, brightness: 1.12, delayMs: 62 });
      }
      break;
    }

    case "bladder":
    case "bladder-phallus":
    case "kidney-l":
    case "kidney-r": {
      playOrganSound(kind === "bladder" ? "slap-heavy" : "grab-squish", el, {
        gain: 0.32 + power * 0.44,
        rate: kind === "bladder" ? 0.92 : 1.04,
        pan,
        brightness: 1.04,
      });
      playOrganSound("fluid-slosh", el, {
        gain: 0.40 + power * 0.46,
        rate: kind === "bladder" ? 0.98 : 1.08,
        pan,
        brightness: 1.12,
        delayMs: 20,
      });
      if (kind === "bladder" && (power > 0.52 || zone?.classList.contains("is-urgent") || zone?.classList.contains("is-full"))) {
        playOrganSound("viscous-drip", el, { gain: 0.36, rate: 1.04, brightness: 1.14, delayMs: 58 });
      }
      break;
    }

    default: {
      playOrganSound("slap-firm", el, { gain: 0.32 + power * 0.42, rate: 1.04, pan, brightness: 1.02 });
      break;
    }
  }
}

let maleStrokeTurnaroundToggle = false;

/**
 * Called on male stroke turnaround to layer wet glossy mucosal glide/suction
 * on stroke reversals, plus splashy wet skin-slaps on vigorous strokes and
 * wet splatter on pre-cum leak!
 */
export function playMaleStrokeAccentFoley(
  el: Element,
  vigor: number,
  easterResult: "none" | "leak" | "shoot",
): void {
  if (easterResult === "shoot") return;

  if (vigor >= 0.22) {
    maleStrokeTurnaroundToggle = !maleStrokeTurnaroundToggle;
    playOrganSound(maleStrokeTurnaroundToggle ? "schlick-in" : "schlick-out", el, {
      gain: Math.min(0.76, 0.24 + vigor * 0.48),
      rate: (maleStrokeTurnaroundToggle ? 0.98 : 1.04) + vigor * 0.12,
      brightness: 1.12 + vigor * 0.22,
    });
  }
  if (vigor >= 0.56) {
    playOrganSound("slap-firm", el, {
      gain: (vigor - 0.42) * 0.92,
      rate: 0.94 + vigor * 0.14,
      brightness: 1.06 + vigor * 0.24,
      delayMs: 8,
    });
  }
  if (easterResult === "leak") {
    playOrganSound("viscous-drip", el, {
      gain: 0.42 + vigor * 0.20,
      rate: 0.98 + Math.random() * 0.1,
      brightness: 1.16,
      delayMs: 32,
    });
  }
}

export function playMaleClimaxShootFoley(el: Element): void {
  stopOrganDragAudio();
  const pulses: Array<[number, number, number]> = [
    [0, 1.0, 0.98],
    [215, 0.90, 1.04],
    [445, 0.78, 0.96],
    [695, 0.66, 0.92],
  ];
  for (const [delayMs, gain, rate] of pulses) {
    playOrganSound("semen-spurt", el, { gain: 0.96 * gain, rate, brightness: 1.22, delayMs });
    if (delayMs === 0 || delayMs === 215) {
      playOrganSound("slap-firm", el, { gain: 0.50 * gain, rate: 0.94, brightness: 1.10, delayMs: delayMs + 10 });
    }
    playOrganSound("viscous-drip", el, {
      gain: 0.48 * gain,
      rate: 0.98 + gain * 0.08,
      brightness: 1.20,
      delayMs: delayMs + 95,
    });
  }
  playOrganSound("schlick-out", el, { gain: 0.56, rate: 0.96, brightness: 1.16, delayMs: 920 });
}

/**
 * Called on breast pull thresholds for splashy wet letdown expression,
 * glossy milk-leak splatter, or vigorous wet recoil!
 */
export function playBreastPullAccentFoley(
  el: Element,
  kind: string,
  vigor: number,
  easterResult: "none" | "leak" | "express",
): void {
  const pan = organStereoPan(kind);
  if (easterResult === "express") {
    playOrganSound("milk-spray", el, { gain: 0.94, rate: 1.0, pan, brightness: 1.24, delayMs: 0 });
    playOrganSound("fluid-slosh", el, { gain: 0.54, rate: 1.02, pan: pan * 0.6, brightness: 1.16, delayMs: 36 });
    playOrganSound("viscous-drip", el, { gain: 0.52, rate: 1.04, pan: -pan * 0.7, brightness: 1.20, delayMs: 145 });
    playOrganSound("milk-spray", el, { gain: 0.82, rate: 1.06, pan, brightness: 1.22, delayMs: 255 });
    playOrganSound("viscous-drip", el, { gain: 0.50, rate: 0.98, pan: pan * 0.8, brightness: 1.18, delayMs: 410 });
    playOrganSound("milk-spray", el, { gain: 0.68, rate: 0.96, pan, brightness: 1.18, delayMs: 520 });
    playOrganSound("viscous-drip", el, { gain: 0.46, rate: 0.96, pan: -pan * 0.5, brightness: 1.16, delayMs: 760 });
    return;
  }
  if (easterResult === "leak") {
    playOrganSound("viscous-drip", el, { gain: 0.50, rate: 1.0, pan, brightness: 1.18, delayMs: 18 });
    playOrganSound("schlick-out", el, { gain: 0.30, rate: 1.06, pan, brightness: 1.12, delayMs: 52 });
  } else if (vigor >= 0.70) {
    playOrganSound("slap-heavy", el, {
      gain: (vigor - 0.54) * 0.88,
      rate: estimateBreastMassPitch(el),
      pan,
      brightness: 1.08,
    });
  }
}

/**
 * Called on deep canal thrust turnaround ONLY when thrusting briskly (`vigor >= 0.62`)
 * so hard deep thrusts add a substantial wet skin-on-skin "plap" on top of the
 * continuous velocity-modulated mucosal schlick/squelch stream!
 */
export function playCanalHardThrustAccent(
  el: Element,
  kind: string,
  zone: Element | null,
  directionY: -1 | 1,
  speedSvg: number,
): void {
  if (directionY >= 0) return; // Only inward plunge bottom-out slaps
  const vigor = Math.max(0, Math.min(1, speedSvg / 150));
  if (vigor < 0.62) return;
  const wet = zoneWetnessBoost(zone);
  playOrganSound("slap-heavy", el, {
    gain: (vigor - 0.44) * 0.94 * wet,
    rate: kind === "anal-shaft" || kind === "anal" ? 0.90 : 0.96,
    brightness: 1.06 + vigor * 0.24,
  });
}

export function playActionReflexFoley(action: string, contextEl: Element): void {
  switch (action) {
    case "clench-vag":
      playOrganSound("schlick-in", contextEl, { gain: 0.70, rate: 0.98, brightness: 1.14 });
      playOrganSound("schlick-out", contextEl, { gain: 0.64, rate: 1.04, brightness: 1.16, delayMs: 165 });
      break;
    case "pulse-cervix":
      playOrganSound("schlick-out", contextEl, { gain: 0.74, rate: 0.94, brightness: 1.14 });
      playOrganSound("fluid-slosh", contextEl, { gain: 0.52, rate: 0.98, brightness: 1.12, delayMs: 110 });
      break;
    case "pulse-ovary":
      playOrganSound("viscous-drip", contextEl, { gain: 0.56, rate: 1.02, brightness: 1.14 });
      break;
    case "pulse-breast":
      playOrganSound("milk-spray", contextEl, { gain: 0.84, rate: 1.0, brightness: 1.22 });
      playOrganSound("fluid-slosh", contextEl, { gain: 0.48, rate: 1.02, brightness: 1.14, delayMs: 52 });
      playOrganSound("viscous-drip", contextEl, { gain: 0.50, rate: 1.02, brightness: 1.18, delayMs: 215 });
      break;
    case "clench-anal":
      playOrganSound("squelch-tight", contextEl, { gain: 0.74, rate: 0.94, brightness: 1.06 });
      break;
    case "pulse-prostate":
      playOrganSound("squelch-tight", contextEl, { gain: 0.72, rate: 1.04, brightness: 1.08 });
      playOrganSound("slap-firm", contextEl, { gain: 0.44, rate: 0.96, brightness: 1.08, delayMs: 110 });
      break;
    case "pulse-male":
      playOrganSound("schlick-in", contextEl, { gain: 0.64, rate: 1.02, brightness: 1.16 });
      playOrganSound("viscous-drip", contextEl, { gain: 0.48, rate: 1.0, brightness: 1.16, delayMs: 125 });
      break;
    case "pulse-bladder":
      playOrganSound("fluid-slosh", contextEl, { gain: 0.80, rate: 0.96, brightness: 1.14 });
      playOrganSound("viscous-drip", contextEl, { gain: 0.42, rate: 1.02, brightness: 1.14, delayMs: 160 });
      break;
    default:
      break;
  }
}
