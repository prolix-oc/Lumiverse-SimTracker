/**
 * Procedural Physical Flesh & Fluid Foley Engine (`organAudio.ts`)
 *
 * Synthesizes multi-layered wet tissue slaps, mucosal schlicks, tight viscous
 * squelches, internal organ fluid sloshes, plump droplets, and pressurized
 * ejaculation / lactation spurts completely in client-side Float32 math.
 *
 * Non-Secure Context / LAN Compatibility (`http://192.168.x.x`, `isSecureContext === false`):
 * - Uses ZERO `[SecureContext]` APIs (no `AudioWorklet`, no `mediaDevices`, no external fetches).
 * - Dual-driver playback:
 *   1. Web Audio API (`AudioContext` / `webkitAudioContext`) when running — sample-accurate
 *      playback-rate modulation, brightness lowpass filtering, stereo panning, and soft limiting.
 *   2. Automatic pooled HTML5 `<audio>` PCM-WAV fallback (`data:audio/wav;base64,...` with
 *      automatic `Blob` URL backup for strict CSP `media-src` policies) whenever `AudioContext`
 *      is unavailable, restricted by a browser/webview on plain HTTP LAN, or still `"suspended"`
 *      during the very first user pointer gesture before `ctx.resume()` settles.
 */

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

export interface PlayOrganSoundOptions {
  /** Linear gain multiplier (default 0.72, clamped 0..1.25). */
  gain?: number;
  /** Pitch / playback speed multiplier (default 1.0, clamped 0.62..1.55). */
  rate?: number;
  /** Stereo pan -1 (left) .. +1 (right) when Web Audio StereoPannerNode is available. */
  pan?: number;
  /** High-frequency openness 0..1.4 (e.g. >1 in X-Ray cutaway mode, <1 for deep muffled organs). */
  brightness?: number;
  /** Optional delay in milliseconds before firing (useful for multi-pulse spurts & rebound splashes). */
  delayMs?: number;
  /** Force the HTMLAudioElement WAV driver (useful for testing non-secure fallback path). */
  forceHtmlAudio?: boolean;
}

const SAMPLE_RATE = 24000;
const VARIATIONS_PER_KIND = 3;
const HTML_AUDIO_POOL_SIZE = 10;
const SFX_STORAGE_KEY = "sst_pt_sfx_enabled";

const MIN_INTERVAL_MS: Record<OrganSoundKind, number> = {
  "slap-heavy": 42,
  "slap-firm": 38,
  "grab-squish": 45,
  "schlick-in": 48,
  "schlick-out": 48,
  "squelch-tight": 52,
  "fluid-slosh": 85,
  "viscous-drip": 55,
  "semen-spurt": 45,
  "milk-spray": 50,
  "dial-tick": 18,
};

interface SoundVariation {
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

const BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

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
  view.setUint32(16, 16, true); // PCM header length
  view.setUint16(20, 1, true); // format = 1 (linear PCM)
  view.setUint16(22, 1, true); // channels = 1 (mono)
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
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

// Fast xorshift32 PRNG for organic micro-bubble scattering across variations
function createPrng(seedInit: number): () => number {
  let s = seedInit >>> 0 || 0x9e3779b9;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

// Control-rate interpolated 2-pole Cytomic State Variable Filter (LP / BP / HP)
function createFastSVF() {
  let ic1eq = 0;
  let ic2eq = 0;
  let a1 = 0;
  let a2 = 0;
  let a3 = 0;
  let k = 1;
  let ctrlCountdown = 0;

  return {
    step(x: number, fc: number, q: number): { lp: number; bp: number; hp: number } {
      if (ctrlCountdown <= 0) {
        ctrlCountdown = 16;
        const f = Math.min(0.41 * SAMPLE_RATE, Math.max(28, fc));
        const g = Math.tan((Math.PI * f) / SAMPLE_RATE);
        k = 1 / Math.max(0.45, q);
        a1 = 1 / (1 + g * (g + k));
        a2 = g * a1;
        a3 = g * a2;
      }
      ctrlCountdown--;
      const v3 = x - ic2eq;
      const v1 = a1 * ic1eq + a2 * v3;
      const v2 = ic2eq + a2 * ic1eq + a3 * v3;
      ic1eq = 2 * v1 - ic1eq;
      ic2eq = 2 * v2 - ic2eq;
      return { lp: v2, bp: v1, hp: x - k * v1 - v2 };
    },
  };
}

// Minnaert upward-chirping fluid bubble / meniscus detachment resonator
function addMinnaertBubble(
  buf: Float32Array,
  rnd: () => number,
  startSec: number,
  durSec: number,
  f0: number,
  sweepRatio: number,
  amp: number,
): void {
  const i0 = Math.max(0, Math.floor(startSec * SAMPLE_RATE));
  const len = Math.max(14, Math.floor(durSec * SAMPLE_RATE));
  const i1 = Math.min(buf.length, i0 + len);
  const attack = Math.max(3, Math.floor(0.0012 * SAMPLE_RATE));
  let phase = rnd() * Math.PI * 2;

  for (let i = i0; i < i1; i++) {
    const k = i - i0;
    const u = k / len;
    const att = k < attack ? k / attack : 1;
    const env = att * Math.exp(-u * 5.1);
    const freq = f0 * (1 + (sweepRatio - 1) * Math.pow(u, 1.32));
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    buf[i] += (Math.sin(phase) + 0.16 * Math.sin(phase * 2.0)) * env * amp;
  }
}

function finalizeWaveform(buf: Float32Array, drive = 1.35, peak = 0.92): Float32Array {
  let maxAbs = 1e-6;
  for (let i = 0; i < buf.length; i++) {
    const a = Math.abs(buf[i]);
    if (a > maxAbs) maxAbs = a;
  }
  const scale = drive / maxAbs;
  const invTanh = 1 / Math.tanh(drive);
  const fadeIn = Math.min(28, buf.length >>> 3);
  const fadeOut = Math.min(180, buf.length >>> 2);

  for (let i = 0; i < buf.length; i++) {
    let s = Math.tanh(buf[i] * scale) * invTanh * peak;
    if (i < fadeIn) s *= i / fadeIn;
    if (i >= buf.length - fadeOut) s *= (buf.length - 1 - i) / fadeOut;
    buf[i] = s;
  }
  return buf;
}

function synthesizeVariation(kind: OrganSoundKind, variantIdx: number): Float32Array {
  const rnd = createPrng(0x51f7a311 ^ (variantIdx * 0x85ebca6b) ^ (kind.length * 0xc2b2ae35) ^ kind.charCodeAt(0) * 7919);
  const jitter = 0.93 + rnd() * 0.14;

  switch (kind) {
    case "slap-heavy": {
      // Heavy substantial wet flesh slap: sub-tissue thud + 3-stage skin-flattening clap + wet bubble splatter
      const buf = new Float32Array(Math.floor(0.255 * SAMPLE_RATE));
      const svfFlesh = createFastSVF();
      const svfClap = createFastSVF();
      const svfSheen = createFastSVF();
      let phase = 0;
      const tFlam1 = (0.0052 + rnd() * 0.0018);
      const tFlam2 = (0.0112 + rnd() * 0.0028);
      const tRecoil = 0.052 + rnd() * 0.014;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        // 1. Deep meaty soft-tissue body impact (142 Hz -> 40 Hz)
        const fSub = (40 + 106 * Math.exp(-t * 34)) * jitter;
        phase += (2 * Math.PI * fSub) / SAMPLE_RATE;
        const subEnv = Math.min(1, t / 0.0018) * Math.exp(-t * 17.5);
        const sub = (Math.sin(phase) + 0.38 * Math.sin(phase * 2.04) + 0.14 * Math.sin(phase * 3.1)) * subEnv * 1.08;

        // 2. Curved wet skin contact flam + recoil kiss
        const n = rnd() * 2 - 1;
        const flamEnv =
          Math.exp(-t * 165) * 1.0
          + (t > tFlam1 ? Math.exp(-(t - tFlam1) * 145) * 0.86 : 0)
          + (t > tFlam2 ? Math.exp(-(t - tFlam2) * 118) * 0.54 : 0)
          + (t > tRecoil ? Math.exp(-(t - tRecoil) * 68) * 0.18 : 0);

        const midFlesh = svfFlesh.step(n * flamEnv, 410 * jitter, 1.65).bp * 1.15;
        const skinClap = svfClap.step(n * flamEnv, (980 + 820 * Math.exp(-t * 58)) * jitter, 2.15).bp * 1.38;
        const wetSnap = svfSheen.step(n * flamEnv, 2550 * jitter, 3.0).bp * 0.72;
        buf[i] += sub + midFlesh + skinClap + wetSnap;
      }
      for (let b = 0; b < 15; b++) {
        const bt = 0.0025 + Math.pow(rnd(), 1.65) * 0.088;
        addMinnaertBubble(buf, rnd, bt, 0.006 + rnd() * 0.017, (540 + rnd() * 1550) * jitter, 1.45 + rnd() * 0.6, 0.21 + rnd() * 0.22);
      }
      return finalizeWaveform(buf, 1.55, 0.94);
    }

    case "slap-firm": {
      // Snappy turgid wet phallic / testis slap: punchy mid-low thwack + glossy skin smack
      const buf = new Float32Array(Math.floor(0.205 * SAMPLE_RATE));
      const svfMid = createFastSVF();
      const svfSnap = createFastSVF();
      let phase = 0;
      const tFlam = 0.0044 + rnd() * 0.0016;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const fSub = (54 + 132 * Math.exp(-t * 42)) * jitter;
        phase += (2 * Math.PI * fSub) / SAMPLE_RATE;
        const subEnv = Math.min(1, t / 0.0014) * Math.exp(-t * 23);
        const sub = (Math.sin(phase) + 0.34 * Math.sin(phase * 2.08)) * subEnv * 0.92;

        const n = rnd() * 2 - 1;
        const env = Math.exp(-t * 185) + (t > tFlam ? Math.exp(-(t - tFlam) * 150) * 0.78 : 0);
        const thwack = svfMid.step(n * env, (1180 + 700 * Math.exp(-t * 65)) * jitter, 2.3).bp * 1.42;
        const gloss = svfSnap.step(n * env, 2850 * jitter, 3.3).bp * 0.78;
        buf[i] += sub + thwack + gloss;
      }
      for (let b = 0; b < 11; b++) {
        const bt = 0.002 + Math.pow(rnd(), 1.8) * 0.062;
        addMinnaertBubble(buf, rnd, bt, 0.005 + rnd() * 0.013, (740 + rnd() * 1800) * jitter, 1.5 + rnd() * 0.55, 0.22 + rnd() * 0.18);
      }
      return finalizeWaveform(buf, 1.48, 0.92);
    }

    case "grab-squish": {
      // Soft cushioned wet flesh grab & adhesive mucosal dimple
      const buf = new Float32Array(Math.floor(0.14 * SAMPLE_RATE));
      const svfRub = createFastSVF();
      let phase = 0;
      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const fDimple = (46 + 62 * Math.exp(-t * 28)) * jitter;
        phase += (2 * Math.PI * fDimple) / SAMPLE_RATE;
        const dimple = Math.sin(phase) * Math.sin(Math.min(1, t / 0.012) * (Math.PI / 2)) * Math.exp(-t * 22) * 0.72;

        const n = rnd() * 2 - 1;
        const rubEnv = Math.sin(Math.min(1, t / 0.024) * Math.PI) * Math.exp(-t * 18);
        const rub = svfRub.step(n * rubEnv, (460 + 380 * (t / 0.14)) * jitter, 3.2).bp * 0.85;
        buf[i] += dimple + rub;
      }
      for (let b = 0; b < 6; b++) {
        const bt = 0.008 + rnd() * 0.068;
        addMinnaertBubble(buf, rnd, bt, 0.007 + rnd() * 0.014, (520 + rnd() * 1150) * jitter, 1.42 + rnd() * 0.45, 0.24 + rnd() * 0.18);
      }
      return finalizeWaveform(buf, 1.25, 0.84);
    }

    case "schlick-in": {
      // Lush inward wet mucosal glide ("shhh-kuh"): rugae friction + compressing wet cavity formants + mucus bubbles
      const buf = new Float32Array(Math.floor(0.175 * SAMPLE_RATE));
      const f1 = createFastSVF();
      const f2 = createFastSVF();
      let rugaePhase = 0;
      let cushionPhase = 0;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const u = i / buf.length;
        rugaePhase += (2 * Math.PI * (64 + 28 * (1 - u)) * jitter) / SAMPLE_RATE;
        cushionPhase += (2 * Math.PI * (52 + 48 * Math.exp(-t * 26))) / SAMPLE_RATE;

        const glideEnv = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.78)), 1.15);
        const rugaeMod = 0.62 + 0.38 * Math.sin(rugaePhase);
        const excite = (rnd() * 2 - 1) * glideEnv * rugaeMod;

        const form1 = f1.step(excite, (720 - 380 * u) * jitter, 4.4).bp * 1.35;
        const form2 = f2.step(excite, (2280 - 1060 * u) * jitter, 5.1).bp * 0.95;
        const cushion = Math.sin(cushionPhase) * Math.exp(-t * 22) * 0.42;
        buf[i] += form1 + form2 + cushion;
      }
      for (let b = 0; b < 13; b++) {
        const bt = 0.012 + rnd() * 0.125;
        addMinnaertBubble(buf, rnd, bt, 0.006 + rnd() * 0.015, (540 + rnd() * 1650) * jitter, 1.48 + rnd() * 0.55, 0.26 + rnd() * 0.24);
      }
      return finalizeWaveform(buf, 1.38, 0.9);
    }

    case "schlick-out": {
      // Unmistakable suction-peel mucosal "schl-ick!": rising wet formant sweep + crisp spinnbarkeit meniscus pop
      const buf = new Float32Array(Math.floor(0.185 * SAMPLE_RATE));
      const f1 = createFastSVF();
      const f2 = createFastSVF();
      let rugaePhase = 0;
      const snapTime = 0.078 + rnd() * 0.022;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const u = i / buf.length;
        rugaePhase += (2 * Math.PI * (58 + 38 * u) * jitter) / SAMPLE_RATE;

        const env = Math.sin(Math.PI * Math.pow(u, 0.85)) * (t < snapTime ? 0.82 : 1.05 * Math.exp(-(t - snapTime) * 14));
        const excite = (rnd() * 2 - 1) * env * (0.65 + 0.35 * Math.sin(rugaePhase));

        const form1 = f1.step(excite, (320 + 540 * Math.pow(u, 1.15)) * jitter, 4.9).bp * 1.35;
        const form2 = f2.step(excite, (1080 + 1780 * Math.pow(u, 1.2)) * jitter, 5.6).bp * 1.05;
        buf[i] += form1 + form2;
      }
      // Cohesive "-lick!" suction meniscus detachment pop + surrounding wet beads
      addMinnaertBubble(buf, rnd, snapTime, 0.016, 980 * jitter, 2.35, 0.68);
      addMinnaertBubble(buf, rnd, snapTime + 0.006, 0.012, 1420 * jitter, 2.05, 0.48);
      for (let b = 0; b < 14; b++) {
        const bt = 0.01 + rnd() * 0.14;
        addMinnaertBubble(buf, rnd, bt, 0.005 + rnd() * 0.015, (640 + rnd() * 1950) * jitter, 1.55 + rnd() * 0.65, 0.24 + rnd() * 0.24);
      }
      return finalizeWaveform(buf, 1.42, 0.91);
    }

    case "squelch-tight": {
      // Deep viscous muscular sphincter clamp & thick syrupy squelch
      const buf = new Float32Array(Math.floor(0.195 * SAMPLE_RATE));
      const f1 = createFastSVF();
      const f2 = createFastSVF();
      let squeezePhase = 0;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const u = i / buf.length;
        squeezePhase += (2 * Math.PI * (44 + 44 * Math.sin(Math.PI * u)) * jitter) / SAMPLE_RATE;
        const muscle = Math.sin(squeezePhase) * Math.sin(Math.PI * u) * 0.55;

        const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 1.25);
        const n = (rnd() * 2 - 1) * env;
        const s1 = f1.step(n, (225 + 360 * Math.sin(Math.PI * u)) * jitter, 6.2).bp * 1.55;
        const s2 = f2.step(n, (780 + 820 * u) * jitter, 5.2).bp * 0.92;
        buf[i] += muscle + s1 + s2;
      }
      for (let b = 0; b < 14; b++) {
        const bt = 0.015 + rnd() * 0.145;
        addMinnaertBubble(buf, rnd, bt, 0.008 + rnd() * 0.019, (340 + rnd() * 1080) * jitter, 1.52 + rnd() * 0.58, 0.28 + rnd() * 0.24);
      }
      return finalizeWaveform(buf, 1.45, 0.9);
    }

    case "fluid-slosh": {
      // Heavy internal organ chamber liquid slosh (womb, bladder, scrotum, lactating breast)
      const buf = new Float32Array(Math.floor(0.26 * SAMPLE_RATE));
      const svfWave = createFastSVF();
      const svfWall = createFastSVF();
      let wavePhase = 0;

      for (let i = 0; i < buf.length; i++) {
        const u = i / buf.length;
        wavePhase += (2 * Math.PI * (52 + 26 * Math.sin(Math.PI * u))) / SAMPLE_RATE;
        const swell = Math.sin(Math.PI * Math.pow(u, 0.76));
        const n = (rnd() * 2 - 1) * swell;
        // Bidirectional liquid crest (low -> mid -> low)
        const crestFc = (175 + 410 * Math.sin(Math.PI * Math.pow(u, 0.9))) * jitter;
        const sloshBand = svfWave.step(n, crestFc, 3.9).bp * 1.4 + Math.sin(wavePhase) * swell * 0.32;
        buf[i] += sloshBand;
      }
      for (let b = 0; b < 17; b++) {
        const bt = 0.014 + rnd() * 0.205;
        addMinnaertBubble(buf, rnd, bt, 0.009 + rnd() * 0.022, (240 + rnd() * 860) * jitter, 1.38 + rnd() * 0.48, 0.25 + rnd() * 0.22);
      }
      // Warm tissue-chamber wall damping so liquid sounds enclosed inside flesh
      for (let i = 0; i < buf.length; i++) {
        buf[i] = svfWall.step(buf[i], 1450 * jitter, 0.85).lp;
      }
      return finalizeWaveform(buf, 1.32, 0.88);
    }

    case "viscous-drip": {
      // Plump viscous droplet pinch-off + landing wet plip (milk bead, semen pre-cum drip, fertile mucus drop)
      const buf = new Float32Array(Math.floor(0.155 * SAMPLE_RATE));
      addMinnaertBubble(buf, rnd, 0.003, 0.008, 1080 * jitter, 1.85, 0.32);
      addMinnaertBubble(buf, rnd, 0.011, 0.030, (470 + rnd() * 90) * jitter, 2.45, 0.92);
      addMinnaertBubble(buf, rnd, 0.056 + rnd() * 0.014, 0.019, (760 + rnd() * 180) * jitter, 2.15, 0.52);
      addMinnaertBubble(buf, rnd, 0.078 + rnd() * 0.014, 0.011, (1240 + rnd() * 260) * jitter, 1.75, 0.24);
      return finalizeWaveform(buf, 1.22, 0.86);
    }

    case "semen-spurt": {
      // Pressurized pelvic contraction throb + thick urethral viscous jet + rope droplet splatter
      const buf = new Float32Array(Math.floor(0.22 * SAMPLE_RATE));
      const fJet1 = createFastSVF();
      const fJet2 = createFastSVF();
      let throbPhase = 0;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const u = i / buf.length;
        const fThrob = (46 + 58 * Math.exp(-t * 24)) * jitter;
        throbPhase += (2 * Math.PI * fThrob) / SAMPLE_RATE;
        const throb = (Math.sin(throbPhase) + 0.28 * Math.sin(throbPhase * 2)) * Math.min(1, t / 0.004) * Math.exp(-t * 16) * 0.78;

        const jetEnv = Math.min(1, t / 0.012) * Math.exp(-t * 13.5);
        const n = (rnd() * 2 - 1) * jetEnv;
        const j1 = fJet1.step(n, (380 + 920 * Math.pow(u, 0.65)) * jitter, 4.6).bp * 1.35;
        const j2 = fJet2.step(n, (1220 + 1680 * Math.pow(u, 0.7)) * jitter, 5.0).bp * 0.95;
        buf[i] += throb + j1 + j2;
      }
      for (let b = 0; b < 16; b++) {
        const bt = 0.006 + Math.pow(rnd(), 1.25) * 0.165;
        addMinnaertBubble(buf, rnd, bt, 0.006 + rnd() * 0.016, (620 + rnd() * 2100) * jitter, 1.58 + rnd() * 0.65, 0.25 + rnd() * 0.25);
      }
      return finalizeWaveform(buf, 1.46, 0.93);
    }

    case "milk-spray": {
      // Warm mammary letdown swell + twin pressurized silky milk-stream express + fine droplets
      const buf = new Float32Array(Math.floor(0.225 * SAMPLE_RATE));
      const fStream1 = createFastSVF();
      const fStream2 = createFastSVF();
      let swellPhase = 0;

      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        const u = i / buf.length;
        swellPhase += (2 * Math.PI * (68 + 56 * Math.exp(-t * 20)) * jitter) / SAMPLE_RATE;
        const swell = Math.sin(swellPhase) * Math.min(1, t / 0.008) * Math.exp(-t * 18) * 0.46;

        const sprayEnv = Math.sin(Math.PI * Math.pow(u, 0.72)) * Math.exp(-t * 6.5);
        const flutter = 0.74 + 0.26 * Math.sin(2 * Math.PI * 38 * t);
        const n = (rnd() * 2 - 1) * sprayEnv * flutter;
        const s1 = fStream1.step(n, (1050 + 950 * u) * jitter, 4.2).bp * 1.18;
        const s2 = fStream2.step(n, (2350 + 900 * u) * jitter, 4.8).bp * 0.88;
        buf[i] += swell + s1 + s2;
      }
      for (let b = 0; b < 16; b++) {
        const bt = 0.008 + rnd() * 0.18;
        addMinnaertBubble(buf, rnd, bt, 0.004 + rnd() * 0.012, (880 + rnd() * 2200) * jitter, 1.5 + rnd() * 0.55, 0.2 + rnd() * 0.2);
      }
      return finalizeWaveform(buf, 1.34, 0.88);
    }

    case "dial-tick": {
      // Precision damped crystal-chronometer bezel detent click
      const buf = new Float32Array(Math.floor(0.032 * SAMPLE_RATE));
      let p1 = 0;
      let p2 = 0;
      for (let i = 0; i < buf.length; i++) {
        const t = i / SAMPLE_RATE;
        p1 += (2 * Math.PI * 1760 * jitter) / SAMPLE_RATE;
        p2 += (2 * Math.PI * 3380 * jitter) / SAMPLE_RATE;
        const env = Math.exp(-t * 260);
        buf[i] = (Math.sin(p1) * 0.68 + Math.sin(p2) * 0.32 + (rnd() * 2 - 1) * Math.exp(-t * 520) * 0.35) * env;
      }
      return finalizeWaveform(buf, 1.15, 0.72);
    }
  }
}

// --- Runtime Engine State --------------------------------------------------

const soundBank = new Map<OrganSoundKind, SoundVariation[]>();
const roundRobinCursor = new Map<OrganSoundKind, number>();
const lastPlayedAt = new Map<OrganSoundKind, number>();

let webAudioCtx: AudioContext | null = null;
let webAudioMaster: GainNode | null = null;
let webAudioFailed = false;

let htmlAudioPool: HTMLAudioElement[] = [];
let htmlAudioPoolIdx = 0;
let htmlSilentUnlocked = false;
let silentDataUriCache: string | null = null;

let globalSfxEnabled = true;
let activeWebVoices = 0;

function readStoredSfxPreference(): boolean | null {
  try {
    const v = window.localStorage?.getItem(SFX_STORAGE_KEY);
    if (v === "0" || v === "false") return false;
    if (v === "1" || v === "true") return true;
  } catch {
    // Ignore storage access errors in sandboxed/private frames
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
}

export function isOrganSfxEnabled(contextNode?: Element | null): boolean {
  if (!globalSfxEnabled) return false;
  const root = contextNode?.closest?.(".pulse-tabbed-root")
    || (typeof document !== "undefined" ? document.querySelector(".pulse-tabbed-root") : null);
  const toggle = root?.querySelector<HTMLInputElement>(".pt-sfx-toggle");
  if (toggle) return toggle.checked;
  const stored = readStoredSfxPreference();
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
}

function getVariations(kind: OrganSoundKind): SoundVariation[] {
  let list = soundBank.get(kind);
  if (!list) {
    list = [];
    for (let i = 0; i < VARIATIONS_PER_KIND; i++) {
      list.push({
        samples: synthesizeVariation(kind, i),
        wavBytes: null,
        dataUri: null,
        blobUrl: null,
        audioBuffer: null,
      });
    }
    soundBank.set(kind, list);
  }
  return list;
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

function ensureWebAudioGraph(): AudioContext | null {
  if (webAudioFailed || typeof window === "undefined") return null;
  if (!webAudioCtx) {
    const w = window as WebkitAudioWindow;
    const Ctor = w.AudioContext || w.webkitAudioContext;
    if (!Ctor) {
      webAudioFailed = true;
      return null;
    }
    try {
      webAudioCtx = new Ctor();
      const master = webAudioCtx.createGain();
      master.gain.value = 0.92;
      if (typeof webAudioCtx.createDynamicsCompressor === "function") {
        const comp = webAudioCtx.createDynamicsCompressor();
        comp.threshold.value = -10;
        comp.knee.value = 12;
        comp.ratio.value = 4;
        comp.attack.value = 0.003;
        comp.release.value = 0.09;
        master.connect(comp);
        comp.connect(webAudioCtx.destination);
      } else {
        master.connect(webAudioCtx.destination);
      }
      webAudioMaster = master;
    } catch {
      webAudioFailed = true;
      webAudioCtx = null;
      return null;
    }
  }
  return webAudioCtx;
}

/**
 * Call synchronously inside user-gesture handlers (`pointerdown`, `click`, `touchstart`).
 * Unlocks both Web Audio AND the HTML5 `<audio>` pool so plain HTTP LAN (`isSecureContext === false`),
 * iOS Safari silent-switch / gesture locks, and desktop browsers all play immediately.
 */
export function unlockOrganAudio(): void {
  if (typeof window === "undefined") return;

  const ctx = ensureWebAudioGraph();
  if (ctx && ctx.state !== "running") {
    try {
      void ctx.resume()?.catch(() => {});
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore; HTMLAudio fallback handles locked/unsupported contexts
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

function playViaWebAudio(
  ctx: AudioContext,
  variation: SoundVariation,
  gain: number,
  rate: number,
  pan: number,
  brightness: number,
): boolean {
  if (!webAudioMaster || activeWebVoices >= 12) return false;
  try {
    if (!variation.audioBuffer) {
      const ab = ctx.createBuffer(1, variation.samples.length, SAMPLE_RATE);
      ab.getChannelData(0).set(variation.samples);
      variation.audioBuffer = ab;
    }

    const src = ctx.createBufferSource();
    src.buffer = variation.audioBuffer;
    src.playbackRate.value = rate;

    const voiceGain = ctx.createGain();
    voiceGain.gain.value = gain;

    let tail: AudioNode = src;

    if (Math.abs(brightness - 1) > 0.06 && typeof ctx.createBiquadFilter === "function") {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = Math.max(650, Math.min(11500, 4600 * brightness));
      filter.Q.value = 0.7;
      tail.connect(filter);
      tail = filter;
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

function ensureVariationMediaSources(v: SoundVariation): { primarySrc: string; backupBlobSrc: string | null } {
  if (!v.wavBytes) {
    v.wavBytes = encodeMonoWavBytes(v.samples, SAMPLE_RATE);
  }
  if (!v.dataUri) {
    v.dataUri = `data:audio/wav;base64,${encodeBytesBase64(v.wavBytes)}`;
  }
  if (!v.blobUrl && typeof Blob !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
    try {
      v.blobUrl = URL.createObjectURL(new Blob([v.wavBytes.buffer as ArrayBuffer], { type: "audio/wav" }));
    } catch {
      v.blobUrl = null;
    }
  }
  return { primarySrc: v.dataUri, backupBlobSrc: v.blobUrl };
}

function playViaHtmlAudioPool(variation: SoundVariation, gain: number, rate: number): boolean {
  const pool = ensureHtmlAudioPool();
  if (pool.length === 0) return false;

  // Prefer a paused element; otherwise steal oldest round-robin slot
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
    chosen = pool[htmlAudioPoolIdx % pool.length];
    htmlAudioPoolIdx = (htmlAudioPoolIdx + 1) % pool.length;
  }

  const { primarySrc, backupBlobSrc } = ensureVariationMediaSources(variation);
  try {
    if (chosen.src !== primarySrc && (!backupBlobSrc || chosen.src !== backupBlobSrc)) {
      chosen.src = primarySrc;
    }
    const pitchable = chosen as HTMLAudioElement & {
      preservesPitch?: boolean;
      webkitPreservesPitch?: boolean;
      mozPreservesPitch?: boolean;
    };
    pitchable.preservesPitch = false;
    pitchable.webkitPreservesPitch = false;
    pitchable.mozPreservesPitch = false;
    chosen.volume = Math.max(0, Math.min(1, gain * 0.92));
    chosen.playbackRate = Math.max(0.65, Math.min(1.48, rate));
    try { chosen.currentTime = 0; } catch { /* ignore unseekable initial state */ }

    const playPromise = chosen.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Automatic CSP fallback: if `media-src` blocked `data:`, retry via `blob:` ObjectURL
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
  const minGap = MIN_INTERVAL_MS[kind] ?? 40;
  const prev = lastPlayedAt.get(kind) ?? -1e9;
  if (now - prev < minGap) return false;
  lastPlayedAt.set(kind, now);

  const variations = getVariations(kind);
  const cursor = roundRobinCursor.get(kind) ?? 0;
  const variation = variations[cursor % variations.length];
  roundRobinCursor.set(kind, cursor + 1);

  const root = contextNode?.closest?.(".pulse-tabbed-root");
  const xrayBoost = root?.querySelector<HTMLInputElement>(".pt-xray-toggle")?.checked ? 1.18 : 1.0;

  const gain = Math.max(0.02, Math.min(1.2, options.gain ?? 0.72));
  const rateJitter = 0.95 + Math.random() * 0.1;
  const rate = Math.max(0.62, Math.min(1.55, (options.rate ?? 1.0) * rateJitter));
  const pan = Math.max(-1, Math.min(1, options.pan ?? 0));
  const brightness = Math.max(0.45, Math.min(1.45, (options.brightness ?? 1.0) * xrayBoost));

  if (!options.forceHtmlAudio) {
    const ctx = ensureWebAudioGraph();
    if (ctx && ctx.state === "running") {
      if (playViaWebAudio(ctx, variation, gain, rate, pan, brightness)) {
        return true;
      }
    } else if (ctx && ctx.state === "suspended") {
      try { void ctx.resume()?.catch(() => {}); } catch { /* ignore */ }
    }
  }

  // Universal non-secure HTTP LAN / suspended-first-gesture fallback via pooled 16-bit PCM WAV <audio>
  return playViaHtmlAudioPool(variation, Math.min(1, gain), rate);
}

/**
 * High-level organ acoustic dispatcher Helpers: maps Pulse Thread organ kinds,
 * cup/fullness/wetness DOM states, and gesture velocities to layered foley.
 */

function organStereoPan(kind: string): number {
  if (kind === "breast-l" || kind === "ovary-l" || kind === "kidney-l") return -0.34;
  if (kind === "breast-r" || kind === "ovary-r" || kind === "kidney-r") return 0.34;
  if (kind === "testis-l") return -0.24;
  if (kind === "testis-r") return 0.24;
  return 0;
}

function estimateBreastMassPitch(el: Element): number {
  // Estimate cup mass directly from SVG path bounding width or zone state so larger breasts slap deeper/heavier
  try {
    const svgEl = el as SVGGraphicsElement;
    if (typeof svgEl.getBBox === "function") {
      const w = svgEl.getBBox().width;
      if (w > 0) {
        // Typical single breast width ranges ~24 (AA/A) .. ~54 (I/J/K)
        const norm = Math.max(0, Math.min(1, (w - 24) / 28));
        return 1.14 - norm * 0.32; // 1.14 (perky small) -> 0.82 (heavy full)
      }
    }
  } catch {
    // Fallback if getBBox unavailable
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

export function playOrganTouchFoley(el: Element, kind: string, zone: Element | null): void {
  const pan = organStereoPan(kind);
  const wet = zoneWetnessBoost(zone);

  if (kind === "vagina" || kind === "vag-shaft") {
    playOrganSound("schlick-in", el, { gain: 0.34 * wet, rate: 1.04, pan });
    return;
  }
  if (kind === "anal" || kind === "anal-shaft" || kind === "prostate") {
    playOrganSound("squelch-tight", el, { gain: 0.34, rate: kind === "prostate" ? 1.12 : 0.98, pan });
    return;
  }
  if (kind === "breast-l" || kind === "breast-r") {
    const rate = estimateBreastMassPitch(el);
    playOrganSound("grab-squish", el, { gain: 0.36, rate, pan });
    if (zone?.classList.contains("is-lactating") || el.classList.contains("is-leaking-milk")) {
      playOrganSound("fluid-slosh", el, { gain: 0.22, rate: rate * 1.08, pan, delayMs: 28 });
    }
    return;
  }
  if (kind === "bladder" || kind === "womb") {
    playOrganSound("grab-squish", el, { gain: 0.34, rate: 0.88, pan, brightness: 0.86 });
    if (zone?.classList.contains("is-full") || zone?.classList.contains("is-urgent") || zone?.classList.contains("evt-fill-surge")) {
      playOrganSound("fluid-slosh", el, { gain: 0.28, rate: 0.92, pan, brightness: 0.85, delayMs: 24 });
    }
    return;
  }
  if (kind === "scrotum") {
    playOrganSound("grab-squish", el, { gain: 0.36, rate: 0.86, pan });
    return;
  }
  if (kind === "penis") {
    playOrganSound("grab-squish", el, { gain: 0.34 * wet, rate: 1.02, pan });
    return;
  }
  playOrganSound("grab-squish", el, { gain: 0.3, rate: 1.12, pan });
}

export function playOrganReleaseSlapFoley(
  el: Element,
  kind: string,
  zone: Element | null,
  peakTension: number,
  flickSpeed: number,
  wasMoved: boolean,
): void {
  const pan = organStereoPan(kind);
  const wet = zoneWetnessBoost(zone);
  // Combine stretch potential energy + release flick kinetic energy into 0.28..1.05 impact power
  const rawEnergy = wasMoved
    ? Math.max(peakTension * 0.78, Math.min(1.15, flickSpeed / 108))
    : 0.44;
  const power = Math.max(0.28, Math.min(1.08, rawEnergy));

  switch (kind) {
    case "breast-l":
    case "breast-r": {
      const massRate = estimateBreastMassPitch(el);
      playOrganSound("slap-heavy", el, {
        gain: (0.38 + power * 0.56) * wet,
        rate: massRate * (0.96 + power * 0.08),
        pan,
        brightness: 0.92 + power * 0.22,
      });
      if (zone?.classList.contains("is-lactating") || el.classList.contains("is-leaking-milk")) {
        playOrganSound("fluid-slosh", el, { gain: 0.22 + power * 0.24, rate: massRate * 1.06, pan, delayMs: 42 });
      }
      if (el.classList.contains("is-leaking-milk") && power > 0.52) {
        playOrganSound("viscous-drip", el, { gain: 0.36, rate: 1.06, pan, delayMs: 75 });
      }
      break;
    }

    case "scrotum": {
      playOrganSound("slap-heavy", el, {
        gain: 0.4 + power * 0.54,
        rate: 0.88 + power * 0.08,
        pan,
      });
      if (zone?.classList.contains("is-loaded") || power > 0.58) {
        playOrganSound("fluid-slosh", el, { gain: 0.22 + power * 0.22, rate: 0.95, delayMs: 38 });
      }
      break;
    }

    case "testis-l":
    case "testis-r": {
      playOrganSound("slap-firm", el, {
        gain: 0.36 + power * 0.5,
        rate: 1.04 + power * 0.08,
        pan,
      });
      break;
    }

    case "penis": {
      playOrganSound("slap-firm", el, {
        gain: (0.4 + power * 0.54) * wet,
        rate: 0.94 + power * 0.1,
        pan,
        brightness: 0.98 + power * 0.18,
      });
      if (zone?.classList.contains("is-leaking-semen")) {
        playOrganSound("schlick-out", el, { gain: 0.3 + power * 0.25, rate: 1.08, delayMs: 26 });
      }
      break;
    }

    case "vagina":
    case "vag-shaft": {
      playOrganSound("schlick-out", el, {
        gain: Math.min(1.1, (0.44 + power * 0.48) * wet),
        rate: 0.95 + power * 0.14,
        pan,
      });
      if (power >= 0.56) {
        // Substantial wet plap slap layered right on high-energy release/thrust snap
        playOrganSound("slap-heavy", el, {
          gain: (power - 0.32) * 0.78 * wet,
          rate: 0.96,
          pan,
          delayMs: 12,
        });
      }
      break;
    }

    case "anal":
    case "anal-shaft":
    case "prostate": {
      playOrganSound("squelch-tight", el, {
        gain: 0.44 + power * 0.48,
        rate: kind === "prostate" ? 1.1 : 0.94 + power * 0.1,
        pan,
      });
      if (power >= 0.6) {
        playOrganSound("slap-heavy", el, {
          gain: (power - 0.35) * 0.72,
          rate: 0.9,
          pan,
          delayMs: 14,
        });
      }
      break;
    }

    case "womb": {
      playOrganSound("slap-heavy", el, {
        gain: 0.34 + power * 0.44,
        rate: 0.84,
        brightness: 0.82,
      });
      playOrganSound("fluid-slosh", el, {
        gain: (0.3 + power * 0.42) * wet,
        rate: 0.9,
        brightness: 0.86,
        delayMs: 28,
      });
      break;
    }

    case "bladder":
    case "kidney-l":
    case "kidney-r": {
      playOrganSound(kind === "bladder" ? "slap-heavy" : "grab-squish", el, {
        gain: 0.32 + power * 0.4,
        rate: kind === "bladder" ? 0.88 : 1.08,
        pan,
        brightness: 0.85,
      });
      playOrganSound("fluid-slosh", el, {
        gain: 0.34 + power * 0.45,
        rate: kind === "bladder" ? 0.94 : 1.12,
        pan,
        delayMs: 22,
      });
      break;
    }

    default: {
      playOrganSound("slap-firm", el, { gain: 0.34 + power * 0.4, rate: 1.12, pan });
      break;
    }
  }
}

export function playMaleStrokeFoley(
  el: Element,
  zone: Element | null,
  direction: -1 | 1,
  vigor: number,
  charge: number,
  easterResult: "none" | "leak" | "shoot",
): void {
  if (easterResult === "shoot") return; // Shoot climax sequence owns its own 4-spurt foley
  const wetness = Math.min(1.25, 0.75 + charge * 0.5 + (easterResult === "leak" ? 0.2 : 0));
  const schlickKind: OrganSoundKind = direction < 0 ? "schlick-out" : "schlick-in";
  playOrganSound(schlickKind, el, {
    gain: Math.min(1.0, (0.34 + vigor * 0.44) * wetness),
    rate: (direction < 0 ? 1.05 : 0.96) + vigor * 0.12,
  });
  // Vigorous fast strokes add a substantial wet skin-slap ("plap") at the bottom/top of the stroke
  if (vigor >= 0.46) {
    playOrganSound("slap-firm", el, {
      gain: (vigor - 0.32) * 0.78,
      rate: 0.92 + vigor * 0.14,
      delayMs: 14,
    });
  }
  if (easterResult === "leak" && zone && Math.random() < 0.55) {
    playOrganSound("viscous-drip", el, { gain: 0.38, rate: 0.98 + Math.random() * 0.12, delayMs: 52 });
  }
}

export function playMaleClimaxShootFoley(el: Element): void {
  const pulses: Array<[number, number, number]> = [
    [0, 1.0, 0.98],
    [220, 0.88, 1.03],
    [450, 0.74, 0.95],
    [700, 0.6, 0.9],
  ];
  for (const [delayMs, gain, rate] of pulses) {
    playOrganSound("semen-spurt", el, { gain: 0.92 * gain, rate, delayMs });
    if (delayMs === 0 || delayMs === 220) {
      playOrganSound("slap-firm", el, { gain: 0.54 * gain, rate: 0.9, delayMs: delayMs + 10 });
    }
  }
  playOrganSound("viscous-drip", el, { gain: 0.46, rate: 0.94, delayMs: 1020 });
}

export function playBreastPullFoley(
  el: Element,
  kind: string,
  vigor: number,
  easterResult: "none" | "leak" | "express",
): void {
  const pan = organStereoPan(kind);
  const massRate = estimateBreastMassPitch(el);
  if (easterResult === "express") {
    // 3 synchronized oxytocin letdown spray jets + warm dripping follow-through
    playOrganSound("milk-spray", el, { gain: 0.86, rate: 1.0, pan, delayMs: 0 });
    playOrganSound("milk-spray", el, { gain: 0.72, rate: 1.06, pan, delayMs: 270 });
    playOrganSound("milk-spray", el, { gain: 0.56, rate: 0.96, pan, delayMs: 540 });
    playOrganSound("viscous-drip", el, { gain: 0.46, rate: 1.04, pan: -pan * 0.85, delayMs: 420 });
    playOrganSound("viscous-drip", el, { gain: 0.42, rate: 0.98, pan, delayMs: 840 });
    return;
  }

  playOrganSound("grab-squish", el, {
    gain: 0.34 + vigor * 0.36,
    rate: massRate * (0.96 + vigor * 0.1),
    pan,
  });
  if (vigor >= 0.55) {
    playOrganSound("slap-heavy", el, {
      gain: (vigor - 0.38) * 0.62,
      rate: massRate,
      pan,
      delayMs: 18,
    });
  }
  if (easterResult === "leak") {
    playOrganSound("viscous-drip", el, { gain: 0.52, rate: 1.02, pan, delayMs: 45 });
  }
}

export function playCanalThrustFoley(
  el: Element,
  kind: string,
  zone: Element | null,
  directionY: -1 | 1,
  speedSvg: number,
): void {
  const vigor = Math.max(0.25, Math.min(1, speedSvg / 145));
  const wet = zoneWetnessBoost(zone);

  if (kind === "vag-shaft" || kind === "vagina") {
    // directionY < 0 = thrusting upward deeper toward cervix; > 0 = drawing back out
    const sKind: OrganSoundKind = directionY < 0 ? "schlick-in" : "schlick-out";
    playOrganSound(sKind, el, {
      gain: Math.min(1.05, (0.4 + vigor * 0.48) * wet),
      rate: (directionY < 0 ? 0.96 : 1.06) + vigor * 0.1,
    });
    if (directionY < 0 && vigor >= 0.52) {
      playOrganSound("slap-heavy", el, {
        gain: (vigor - 0.34) * 0.85 * wet,
        rate: 0.94,
        delayMs: 12,
      });
    }
    return;
  }

  if (kind === "anal-shaft" || kind === "anal" || kind === "prostate") {
    playOrganSound("squelch-tight", el, {
      gain: 0.42 + vigor * 0.48,
      rate: (directionY < 0 ? 0.92 : 1.04) + vigor * 0.1,
    });
    if (directionY < 0 && vigor >= 0.56) {
      playOrganSound("slap-heavy", el, {
        gain: (vigor - 0.38) * 0.78,
        rate: 0.88,
        delayMs: 14,
      });
    }
  }
}

export function playActionReflexFoley(action: string, contextEl: Element): void {
  switch (action) {
    case "clench-vag":
      playOrganSound("schlick-in", contextEl, { gain: 0.68, rate: 0.96 });
      playOrganSound("schlick-out", contextEl, { gain: 0.62, rate: 1.06, delayMs: 165 });
      break;
    case "pulse-cervix":
      playOrganSound("schlick-out", contextEl, { gain: 0.72, rate: 0.92 });
      playOrganSound("fluid-slosh", contextEl, { gain: 0.48, rate: 0.96, delayMs: 120 });
      break;
    case "pulse-ovary":
      playOrganSound("viscous-drip", contextEl, { gain: 0.58, rate: 1.08 });
      break;
    case "pulse-breast":
      playOrganSound("milk-spray", contextEl, { gain: 0.72, rate: 1.02 });
      playOrganSound("viscous-drip", contextEl, { gain: 0.46, rate: 1.04, delayMs: 230 });
      break;
    case "clench-anal":
      playOrganSound("squelch-tight", contextEl, { gain: 0.74, rate: 0.94 });
      break;
    case "pulse-prostate":
      playOrganSound("squelch-tight", contextEl, { gain: 0.72, rate: 1.06 });
      playOrganSound("slap-firm", contextEl, { gain: 0.44, rate: 0.94, delayMs: 110 });
      break;
    case "pulse-male":
      playOrganSound("slap-firm", contextEl, { gain: 0.62, rate: 0.96 });
      playOrganSound("viscous-drip", contextEl, { gain: 0.42, rate: 0.98, delayMs: 140 });
      break;
    case "pulse-bladder":
      playOrganSound("fluid-slosh", contextEl, { gain: 0.78, rate: 0.92 });
      break;
    default:
      break;
  }
}
