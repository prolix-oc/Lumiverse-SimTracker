import { CHEST_SPRING, HIP_SPRING, LABIAL_SPRING, SAC_SWING, SHAFT_SWING, springMassScales, strainStiffness } from "./pulseSprings";
import { standingSeed } from "./pulseStandingSeed";
import { bindBodyView, configureBody3d, disposeBodyViews, releaseBodyView, resetBody3d, type Body3dModule, type BodyState } from "./pulseBodyRuntime";
import Handlebars from "handlebars";
import type { SpindleFrontendContext, SpindleModelComboboxHandle } from "lumiverse-spindle-types";
import { getTemplatePresets, mergeTemplatePresets, type TemplatePreset } from "./templatePresets";
import { parseTrackerBlock, type TrackerData } from "./trackerData";
import { createInlineTemplateProcessor } from "./inlineTemplates";
import {
  isOrganSfxEnabled,
  playActionReflexFoley,
  playBreastPullAccentFoley,
  playCanalHardThrustAccent,
  playMaleClimaxShootFoley,
  playMaleStrokeAccentFoley,
  playOrganReleaseSlapFoley,
  playOrganSound,
  playOrganTouchFoley,
  setGlobalOrganSfxEnabled,
  setOrganAudioSampleLoader,
  startOrganDragAudio,
  stopOrganDragAudio,
  syncOrganSfxCheckboxes,
  unlockOrganAudio,
  updateOrganDragAudio,
  writeStoredSfxPreference,
} from "./organAudio";
import {
  ZERO_DEFLECTION,
  computeBladderPhallusElastic,
  computeBreastSideElastic,
  computeGlutesElastic,
  computeMaleGenitalElastic,
  computeVulvaElastic,
  fmtCoord,
  roundCoord,
  softClamp,
  type SoftBodyDeflection,
} from "./softBodyGeometry";

type FertilityCycleBias =
  | "random"
  | "menstruating"
  | "start_follicular"
  | "close_ovulation"
  | "ovulating"
  | "start_luteal"
  | "end_luteal";

const FERTILITY_CYCLE_BIAS_VALUES: readonly FertilityCycleBias[] = [
  "random",
  "menstruating",
  "start_follicular",
  "close_ovulation",
  "ovulating",
  "start_luteal",
  "end_luteal",
];

type TrackerConfig = {
  trackerTagName: string;
  codeBlockIdentifier: string;
  hideSimBlocks: boolean;
  templateId: string;
  trackerFormat: "json" | "yaml";
  retainTrackerCount: number;
  enableInlineTemplates: boolean;
  enableOrganSfx: boolean;
  userPresets: TemplatePreset[];
  inlinePacks: Array<Record<string, unknown>>;
  useSecondaryLLM: boolean;
  secondaryLLMConnectionId: string;
  secondaryLLMModel: string;
  secondaryLLMMessageCount: number;
  secondaryLLMTemperature: number;
  secondaryLLMStripHTML: boolean;
  fertilityCycleBias: FertilityCycleBias;
  typeSafeEnabled: boolean;
  typeSafeApiKey: string;
  typeSafeModel: string;
  typeSafeQuickAppend: boolean;
  typeSafeVerify: boolean;
  typeSafeConception: boolean;
  typeSafeConfidenceFloor: number;
};

type ConnectionProfile = {
  id: string;
  name: string;
  provider: string;
  model: string;
  is_default: boolean;
  has_api_key: boolean;
};

type CharacterStats = Record<string, unknown>;
type TrackerMountMode = "message_top" | "message_bottom" | "side_left" | "side_right";

const DEFAULT_CONFIG: TrackerConfig = {
  trackerTagName: "tracker",
  codeBlockIdentifier: "sim",
  hideSimBlocks: true,
  templateId: "bento-style-tracker",
  trackerFormat: "json",
  retainTrackerCount: 3,
  enableInlineTemplates: false,
  enableOrganSfx: true,
  userPresets: [],
  inlinePacks: [],
  useSecondaryLLM: false,
  secondaryLLMConnectionId: "",
  secondaryLLMModel: "",
  secondaryLLMMessageCount: 5,
  secondaryLLMTemperature: 0.7,
  secondaryLLMStripHTML: true,
  fertilityCycleBias: "random",
  typeSafeEnabled: false,
  typeSafeApiKey: "",
  typeSafeModel: "jev-latest",
  typeSafeQuickAppend: true,
  typeSafeVerify: true,
  typeSafeConception: true,
  typeSafeConfidenceFloor: 0.6,
};

const BUILTIN_PRESETS = getTemplatePresets();
let runtimeSeededPresets: TemplatePreset[] = [];
type CompiledTemplateCacheEntry = {
  source: string;
  compiled: Handlebars.TemplateDelegate;
};

const TEMPLATE_CACHE = new Map<string, CompiledTemplateCacheEntry>();
let templateStyleInjector: ((css: string) => void) | null = null;
let templateHtmlSanitizer: ((target: Element, html: string) => void) | null = null;
let helpersRegistered = false;
let panelRoot: Element | null = null;
const READY_MIN_VERSION = [1, 0, 6] as const;

function parseVersionSegment(segment: string | undefined): number {
  if (!segment) return 0;
  const match = segment.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function isVersionAtLeast(version: string, minimum: readonly number[]): boolean {
  const parts = version.split(".");
  for (let index = 0; index < minimum.length; index += 1) {
    const current = parseVersionSegment(parts[index]);
    const required = minimum[index];
    if (current > required) return true;
    if (current < required) return false;
  }
  return true;
}

async function shouldBroadcastReadyForHost(): Promise<boolean> {
  try {
    const response = await fetch("/api/v1/system/info", { credentials: "same-origin" });
    if (!response.ok) return true;
    const payload = await response.json() as { backend?: { version?: unknown } };
    const version = typeof payload?.backend?.version === "string" ? payload.backend.version : null;
    return version ? isVersionAtLeast(version, READY_MIN_VERSION) : true;
  } catch {
    return true;
  }
}

function createReadyGate(ctx: SpindleFrontendContext) {
  const readyContext = ctx as SpindleFrontendContext & {
    deferReady?: () => void;
    ready?: () => void;
  };
  if (typeof readyContext.deferReady !== "function" || typeof readyContext.ready !== "function") {
    return {
      dispose() {},
      release() {},
    };
  }

  readyContext.deferReady();
  const shouldBroadcastReady = shouldBroadcastReadyForHost();
  let disposed = false;
  let released = false;

  return {
    dispose() {
      disposed = true;
    },
    release() {
      if (disposed || released) return;
      released = true;
      void shouldBroadcastReady.then((allowed) => {
        if (!disposed && allowed) {
          readyContext.ready?.();
        }
      });
    },
  };
}

const FERTILITY_STAGE_BY_ID: Record<number, string> = {
  1: "menstruation",
  2: "follicular",
  3: "ovulation",
  4: "luteal",
  5: "pregnancy",
  6: "rut",
};

const FERTILITY_STAGE_ID_BY_NAME = Object.fromEntries(
  Object.entries(FERTILITY_STAGE_BY_ID).map(([id, name]) => [name, Number(id)]),
) as Record<string, number>;

const CERVIX_STATE_BY_ID: Record<number, string> = {
  0: "",
  1: "sealed",
  2: "firm",
  3: "soft",
  4: "open",
  5: "dilated",
  6: "kissed",
  7: "split",
};

function cycleStage(stats: unknown): string {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "";
  const record = stats as Record<string, unknown>;
  const stageId = Number(record.cycle_stage_id || record.cycleStageId || 0);
  if (FERTILITY_STAGE_BY_ID[stageId]) return FERTILITY_STAGE_BY_ID[stageId];
  return typeof record.cycle_stage === "string" ? record.cycle_stage.toLowerCase() : "";
}

function cycleStageId(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 0;
  const record = stats as Record<string, unknown>;
  const stageId = Number(record.cycle_stage_id || record.cycleStageId || 0);
  if (FERTILITY_STAGE_BY_ID[stageId]) return stageId;
  return FERTILITY_STAGE_ID_BY_NAME[cycleStage(record)] || 0;
}

function cycleStageLabel(stats: unknown): string {
  const stage = cycleStage(stats);
  if (!stage) return "Unknown";
  return stage.charAt(0).toUpperCase() + stage.slice(1);
}

function cervixState(stats: unknown): string {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "";
  const record = stats as Record<string, unknown>;
  const id = Number(record.cervix_state_id || record.cervixStateId || 0);
  if (CERVIX_STATE_BY_ID[id]) return CERVIX_STATE_BY_ID[id];
  const legacy = typeof record.cervix_state === "string" ? record.cervix_state.toLowerCase() : "";
  return legacy;
}

function cervixStateLabel(stats: unknown): string {
  const state = cervixState(stats);
  if (!state) return "Unknown";
  return state.charAt(0).toUpperCase() + state.slice(1);
}

function fertilityRiskLabel(stats: unknown): string {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "Unknown";
  const record = stats as Record<string, unknown>;
  const stage = cycleStage(record);
  if (record.preg === true || stage === "pregnancy") return "Pregnant";
  if (stage === "ovulation") return "High";
  if (stage === "luteal") return "Medium";
  if (stage === "menstruation" || stage === "follicular") return "Low";
  return "Unknown";
}

function fertilityRiskClass(stats: unknown): string {
  const risk = fertilityRiskLabel(stats).toLowerCase();
  if (risk === "high") return "risk-high";
  if (risk === "medium") return "risk-med";
  if (risk === "pregnant") return "risk-preg";
  if (risk === "low") return "risk-low";
  return "risk-unknown";
}

function sexValue(stats: unknown): string {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "";
  return String((stats as Record<string, unknown>).sex || "").toLowerCase();
}

function hasMaleBiology(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  return (
    ["male", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) ||
    Number(record.refractory_minutes) > 0 ||
    Number(record.semen_capacity_ml) > 0 ||
    Number(record.semen_ml) > 0 ||
    Number(record.male_fertility_pct) > 0
  );
}

function hasFemaleBiology(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  const stage = cycleStage(record);
  return (
    ["female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) ||
    record.preg === true ||
    record.conceived === true ||
    Number(record.cycle_day) > 0 ||
    Number(record.womb_fullness_pct) > 0 ||
    Number(record.vag_depth_pct) > 0 ||
    ["pregnancy", "ovulation", "menstruation", "follicular", "luteal"].includes(stage)
  );
}

function hasAnalTracking(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  return (
    ["male", "female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) ||
    Number(record.anal_fullness_pct) > 0 ||
    Number(record.anal_tightness_pct) > 0 ||
    Number(record.anal_depth_pct) > 0 ||
    Number(record.prostate_stimulation_pct) > 0
  );
}

function hasProstateTracking(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  return (
    ["male", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) ||
    Number(record.prostate_stimulation_pct) > 0
  );
}

function hasLactationTracking(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  return (
    ["female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) ||
    record.lactating === true ||
    Number(record.milk_ml) > 0 ||
    Number(record.milk_capacity_ml) > 0 ||
    Number(record.breast_fullness_pct) > 0 ||
    Number(record.nipple_sensitivity_pct) > 0
  );
}

type BladderAnatomy = "female" | "futanari" | "male";

function hasExplicitMaleReproductiveData(record: Record<string, unknown>): boolean {
  return (
    Number(record.refractory_minutes) > 0 ||
    Number(record.refractory_total) > 0 ||
    Number(record.semen_capacity_ml) > 0 ||
    Number(record.semen_ml) > 0 ||
    Number(record.semen_volume_ml) > 0 ||
    Number(record.male_fertility_pct) > 0 ||
    Number(record.sperm_count_pct) > 0
  );
}

function hasExplicitFemaleReproductiveData(record: Record<string, unknown>): boolean {
  const stage = cycleStage(record);
  return (
    record.preg === true ||
    record.conceived === true ||
    Number(record.days_preg) > 0 ||
    Number(record.cycle_day) > 0 ||
    Number(record.womb_fullness_pct) > 0 ||
    Number(record.womb_receptivity_pct) > 0 ||
    Number(record.vag_depth_pct) > 0 ||
    Number(record.cervix_state_id) > 0 ||
    Number(record.breeding_count) > 0 ||
    ["pregnancy", "ovulation", "menstruation", "follicular", "luteal"].includes(stage)
  );
}

function hasExplicitFemaleBreastData(record: Record<string, unknown>): boolean {
  return (
    record.lactating === true ||
    Number(record.milk_ml) > 0 ||
    Number(record.milk_capacity_ml) > 0 ||
    Number(record.breast_fullness_pct) > 0 ||
    Number(record.nipple_sensitivity_pct) > 0
  );
}

function bladderAnatomy(stats: unknown): BladderAnatomy {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "female";
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  if (["futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex)) {
    return "futanari";
  }
  const maleData = hasExplicitMaleReproductiveData(record);
  const femaleRepro = hasExplicitFemaleReproductiveData(record);
  const femaleBreast = hasExplicitFemaleBreastData(record);

  if (sex === "male") {
    return femaleRepro || femaleBreast ? "futanari" : "male";
  }
  if (sex === "female") {
    return maleData ? "futanari" : "female";
  }

  const maleDataOnlyOrHybrid = maleData || Number(record.prostate_stimulation_pct) > 0;
  const rawCup = typeof record.cup_size === "string"
    ? record.cup_size.trim().toUpperCase().replace(/[^A-Z]/g, "")
    : "";
  const femaleData = femaleRepro || femaleBreast || Boolean(sanitizeCupSize(rawCup));
  if (maleDataOnlyOrHybrid && femaleData) return "futanari";
  if (maleDataOnlyOrHybrid) return "male";
  return "female";
}

function isPhallicBladder(stats: unknown): boolean {
  const kind = bladderAnatomy(stats);
  return kind === "futanari" || kind === "male";
}

function hasBladderTracking(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  const sex = sexValue(record);
  return (
    ["male", "female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex) ||
    hasMaleBiology(record) ||
    hasFemaleBiology(record) ||
    hasProstateTracking(record) ||
    hasLactationTracking(record) ||
    Number(record.bladder_fullness_pct) > 0 ||
    Number(record.urination_need_pct) > 0 ||
    Number(record.bladder_pressure_pct) > 0
  );
}

type BodyFrame = "fem" | "masc";

function bodyFrame(stats: unknown): BodyFrame {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "fem";
  const record = stats as Record<string, unknown>;
  const raw = String(record.body_frame ?? record.body_type ?? record.frame ?? "").trim().toLowerCase();
  if (["fem", "feminine", "female", "curvy", "hourglass", "femboy", "soft", "petite"].includes(raw)) {
    return "fem";
  }
  if (["masc", "masculine", "male", "athletic", "muscular", "tomboy", "broad"].includes(raw)) {
    return "masc";
  }
  return bladderAnatomy(record) === "male" ? "masc" : "fem";
}

function isMascFrame(stats: unknown): boolean {
  return bodyFrame(stats) === "masc";
}

function isFemFrame(stats: unknown): boolean {
  return bodyFrame(stats) === "fem";
}

function milkPercent(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 0;
  const record = stats as Record<string, unknown>;
  return percentOf(record.milk_ml, record.milk_capacity_ml);
}

// ── Cup-size driven breast geometry ──────────────────────────────────
//
// Each cup letter resolves to an (xScale, yScale) pair. The path generator
// scales the canonical anatomical teardrop outward (x) and downward (y)
// from a fixed chest-wall anchor at (50, 38). UK doubled letters and US
// triple-D notation are accepted as aliases for the next size up.

const CUP_SIZE_SCALE: Record<string, { x: number; y: number }> = {
  AA: { x: 0.58, y: 0.56 },
  A:  { x: 0.70, y: 0.67 },
  B:  { x: 0.81, y: 0.78 },
  C:  { x: 0.91, y: 0.89 },
  D:  { x: 1.00, y: 1.00 },
  DD: { x: 1.07, y: 1.09 },
  E:  { x: 1.07, y: 1.09 }, // EU = DD
  F:  { x: 1.13, y: 1.17 },
  G:  { x: 1.19, y: 1.25 },
  H:  { x: 1.24, y: 1.32 },
  I:  { x: 1.28, y: 1.38 },
  J:  { x: 1.31, y: 1.43 },
  K:  { x: 1.34, y: 1.48 },
};

const CUP_SIZE_ALIASES: Record<string, string> = {
  DDD: "F",
  FF: "G",
  GG: "H",
  HH: "I",
  II: "J",
  JJ: "K",
  KK: "K",
};

const CUP_SIZE_DEFAULT = CUP_SIZE_SCALE.C;

function sanitizeCupSize(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z]/g, "");
  if (!cleaned) return "";
  const aliased = CUP_SIZE_ALIASES[cleaned];
  if (aliased) return aliased;
  return Object.hasOwn(CUP_SIZE_SCALE, cleaned) ? cleaned : "";
}

function cupScaleFor(stats: unknown): { x: number; y: number } {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return CUP_SIZE_DEFAULT;
  const key = sanitizeCupSize((stats as Record<string, unknown>).cup_size);
  return key ? CUP_SIZE_SCALE[key] : CUP_SIZE_DEFAULT;
}

function cupSizeLabel(stats: unknown): string {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "";
  const record = stats as Record<string, unknown>;
  if (typeof record.cup_size !== "string") return "";
  const raw = record.cup_size.trim().toUpperCase().replace(/[^A-Z]/g, "");
  if (!raw) return "";
  // Show whatever the LLM emitted (uppercased) as long as it sanitizes to a known size.
  return sanitizeCupSize(raw) ? raw : "";
}

// -- Subsurface-scattered skin, areola, genital & mucosal palette -----

interface SkinPalette {
  id: string;
  label: string;
  spec: string;
  hi: string;
  base: string;
  warm: string;
  sub: string;
  deep: string;
  crease: string;
  areolaHi: string;
  areolaBase: string;
  areolaEdge: string;
  nippleHi: string;
  nippleBase: string;
  nippleDeep: string;
  genitalHi: string;
  genitalBase: string;
  genitalSub: string;
  genitalDeep: string;
  mucosaHi: string;
  mucosaBase: string;
  mucosaDeep: string;
  blush: string;
  vein: string;
}

const SKIN_PALETTES: Record<string, SkinPalette> = {
  porcelain: {
    id: "porcelain", label: "Porcelain",
    spec: "#fffaf8", hi: "#fdeee9", base: "#f6dbd2", warm: "#ebc0b5", sub: "#d29087", deep: "#9c5a57", crease: "#59282a",
    areolaHi: "#efb8be", areolaBase: "#da8f99", areolaEdge: "#e7ada9",
    nippleHi: "#f4bbc3", nippleBase: "#cd7582", nippleDeep: "#873a47",
    genitalHi: "#f2cec6", genitalBase: "#e0aca3", genitalSub: "#bc7872", genitalDeep: "#793c3d",
    mucosaHi: "#f9b5c3", mucosaBase: "#dc768d", mucosaDeep: "#7a2a40",
    blush: "#ee7d8c", vein: "rgba(104, 132, 186, 0.20)",
  },
  fair: {
    id: "fair", label: "Fair",
    spec: "#fff7f1", hi: "#fce6da", base: "#f3cab7", warm: "#e5ab95", sub: "#c87b69", deep: "#914b41", crease: "#53211f",
    areolaHi: "#e9a6a5", areolaBase: "#cd7c7c", areolaEdge: "#dca096",
    nippleHi: "#efacb0", nippleBase: "#bf6469", nippleDeep: "#7a2f36",
    genitalHi: "#edbfad", genitalBase: "#d89985", genitalSub: "#b36959", genitalDeep: "#70332d",
    mucosaHi: "#f4a8b5", mucosaBase: "#d56a7f", mucosaDeep: "#742538",
    blush: "#e8727c", vein: "rgba(102, 128, 178, 0.17)",
  },
  light: {
    id: "light", label: "Light",
    spec: "#fff5ec", hi: "#f9decb", base: "#edc0a6", warm: "#dc9e81", sub: "#bc6d56", deep: "#874133", crease: "#4b1d19",
    areolaHi: "#e19a91", areolaBase: "#c16d66", areolaEdge: "#d29081",
    nippleHi: "#e89e9a", nippleBase: "#b35754", nippleDeep: "#6f292b",
    genitalHi: "#e6b39a", genitalBase: "#ce8c72", genitalSub: "#a85b47", genitalDeep: "#672c24",
    mucosaHi: "#ef9ea8", mucosaBase: "#cd6072", mucosaDeep: "#6c2030",
    blush: "#e26b6e", vein: "rgba(98, 124, 168, 0.15)",
  },
  tan: {
    id: "tan", label: "Tan",
    spec: "#ffeedc", hi: "#efc6a4", base: "#dba178", warm: "#c58259", sub: "#a45639", deep: "#713221", crease: "#3f1610",
    areolaHi: "#ca7e6e", areolaBase: "#a65649", areolaEdge: "#bd7962",
    nippleHi: "#d38478", nippleBase: "#96443c", nippleDeep: "#591d1b",
    genitalHi: "#d69a74", genitalBase: "#bc7752", genitalSub: "#944930", genitalDeep: "#572217",
    mucosaHi: "#e48e97", mucosaBase: "#bc5261", mucosaDeep: "#5f1a27",
    blush: "#d65d58", vein: "rgba(88, 116, 152, 0.13)",
  },
  olive: {
    id: "olive", label: "Olive",
    spec: "#fceddc", hi: "#e7c19e", base: "#d19f77", warm: "#ba8159", sub: "#99573b", deep: "#683422", crease: "#39170f",
    areolaHi: "#c07768", areolaBase: "#9b5045", areolaEdge: "#b3745e",
    nippleHi: "#c97d72", nippleBase: "#8c3f39", nippleDeep: "#511b1a",
    genitalHi: "#cd9772", genitalBase: "#b27451", genitalSub: "#8b4730", genitalDeep: "#502116",
    mucosaHi: "#dd8992", mucosaBase: "#b44e5d", mucosaDeep: "#591824",
    blush: "#cf5b58", vein: "rgba(82, 112, 142, 0.13)",
  },
  caramel: {
    id: "caramel", label: "Caramel",
    spec: "#f8dfc8", hi: "#d89e73", base: "#bc784c", warm: "#a25c35", sub: "#813b20", deep: "#562112", crease: "#2e0e08",
    areolaHi: "#a75b4a", areolaBase: "#813a2e", areolaEdge: "#9b563f",
    nippleHi: "#b46456", nippleBase: "#742e27", nippleDeep: "#401210",
    genitalHi: "#b8764e", genitalBase: "#9a5734", genitalSub: "#74351d", genitalDeep: "#42170c",
    mucosaHi: "#d27a84", mucosaBase: "#a44150", mucosaDeep: "#4b121e",
    blush: "#c24c48", vein: "rgba(76, 98, 132, 0.11)",
  },
  deep: {
    id: "deep", label: "Deep",
    spec: "#ecc6ae", hi: "#b07150", base: "#8a4d31", warm: "#713921", sub: "#562313", deep: "#38130a", crease: "#1d0804",
    areolaHi: "#7b3b31", areolaBase: "#59221c", areolaEdge: "#713627",
    nippleHi: "#8c473e", nippleBase: "#4e1b17", nippleDeep: "#290908",
    genitalHi: "#905236", genitalBase: "#713921", genitalSub: "#512011", genitalDeep: "#2c0d07",
    mucosaHi: "#c06a76", mucosaBase: "#8d3544", mucosaDeep: "#3c0c16",
    blush: "#a83d3c", vein: "rgba(68, 82, 116, 0.10)",
  },
  ebony: {
    id: "ebony", label: "Ebony",
    spec: "#dfb5a2", hi: "#855140", base: "#5c3225", warm: "#482319", sub: "#35150f", deep: "#210b08", crease: "#100403",
    areolaHi: "#5a2924", areolaBase: "#3c1614", areolaEdge: "#4c211c",
    nippleHi: "#6d3430", nippleBase: "#341110", nippleDeep: "#190606",
    genitalHi: "#683a2c", genitalBase: "#4a241a", genitalSub: "#33140e", genitalDeep: "#1a0806",
    mucosaHi: "#ae5c6b", mucosaBase: "#792c3c", mucosaDeep: "#300912",
    blush: "#8f3238", vein: "rgba(64, 72, 108, 0.08)",
  },
  drow: {
    id: "drow", label: "Drow",
    spec: "#e6dff0", hi: "#9f95b4", base: "#786e8e", warm: "#635879", sub: "#4d3e63", deep: "#332645", crease: "#1b1128",
    areolaHi: "#8e6b8e", areolaBase: "#68466b", areolaEdge: "#75597d",
    nippleHi: "#a37ca4", nippleBase: "#5e3b63", nippleDeep: "#351b3b",
    genitalHi: "#837599", genitalBase: "#64567b", genitalSub: "#493a60", genitalDeep: "#2b1e3d",
    mucosaHi: "#c985ad", mucosaBase: "#944b79", mucosaDeep: "#471939",
    blush: "#b05688", vein: "rgba(138, 122, 198, 0.16)",
  },
  violet: {
    id: "violet", label: "Violet",
    spec: "#fae9f8", hi: "#ddb6e2", base: "#be8ec8", warm: "#a673b3", sub: "#884e96", deep: "#5c2e6b", crease: "#32133d",
    areolaHi: "#c46fa8", areolaBase: "#994682", areolaEdge: "#ae659d",
    nippleHi: "#d47eb9", nippleBase: "#8a3875", nippleDeep: "#4f1743",
    genitalHi: "#c593cf", genitalBase: "#a26eb0", genitalSub: "#7e468d", genitalDeep: "#4d215b",
    mucosaHi: "#ea8cc0", mucosaBase: "#b84b8c", mucosaDeep: "#5c1743",
    blush: "#d95ca2", vein: "rgba(126, 96, 188, 0.18)",
  },
  crimson: {
    id: "crimson", label: "Crimson",
    spec: "#ffe6e2", hi: "#ea9c96", base: "#cc6c66", warm: "#b3514d", sub: "#8f3334", deep: "#611b1f", crease: "#360a0e",
    areolaHi: "#b84854", areolaBase: "#8a2635", areolaEdge: "#a43f48",
    nippleHi: "#cc5664", nippleBase: "#7a1d2c", nippleDeep: "#420914",
    genitalHi: "#d1736f", genitalBase: "#ad4e4c", genitalSub: "#852d30", genitalDeep: "#4f1318",
    mucosaHi: "#f28598", mucosaBase: "#bd3b56", mucosaDeep: "#590e22",
    blush: "#ef4b5f", vein: "rgba(116, 42, 72, 0.18)",
  },
  azure: {
    id: "azure", label: "Azure",
    spec: "#eef8ff", hi: "#b8dcf2", base: "#8bb8da", warm: "#6f9ec4", sub: "#527ba6", deep: "#325278", crease: "#182b45",
    areolaHi: "#8e96c8", areolaBase: "#666ea8", areolaEdge: "#798dc0",
    nippleHi: "#a2a8d8", nippleBase: "#595f9c", nippleDeep: "#2f3363",
    genitalHi: "#94bde0", genitalBase: "#719bc2", genitalSub: "#4f769e", genitalDeep: "#2c486b",
    mucosaHi: "#c29ad4", mucosaBase: "#8b5ca8", mucosaDeep: "#3f2059",
    blush: "#9c72c4", vein: "rgba(72, 112, 186, 0.20)",
  },
  emerald: {
    id: "emerald", label: "Emerald",
    spec: "#f2f8e8", hi: "#bdd4a6", base: "#93b378", warm: "#78995e", sub: "#5b7a44", deep: "#3b542a", crease: "#1e2e14",
    areolaHi: "#9c856e", areolaBase: "#785c4a", areolaEdge: "#847e5c",
    nippleHi: "#ad927c", nippleBase: "#6b4d3e", nippleDeep: "#3d261d",
    genitalHi: "#9bb880", genitalBase: "#799660", genitalSub: "#587342", genitalDeep: "#334724",
    mucosaHi: "#cf8b94", mucosaBase: "#9c5260", mucosaDeep: "#4a1d28",
    blush: "#b86864", vein: "rgba(68, 118, 96, 0.18)",
  },
};

const SKIN_TONE_KEYWORDS: ReadonlyArray<[readonly string[], string]> = [
  [["porcelain", "alabaster", "pale", "ivory", "snow", "milky"], "porcelain"],
  [["fair", "peach", "cream", "rosy"], "fair"],
  [["ebony", "jet", "coal"], "ebony"],
  [["deep", "dark", "mahogany", "espresso", "cocoa", "mocha", "umber"], "deep"],
  [["caramel", "brown", "amber", "sienna", "chestnut", "cinnamon", "copper", "bronze"], "caramel"],
  [["olive", "mediterranean", "tawny"], "olive"],
  [["tan", "medium", "honey", "golden", "sunkissed", "sun-kissed", "sand", "beige"], "tan"],
  [["drow", "dark elf", "night elf", "ashen", "slate", "obsidian"], "drow"],
  [["violet", "lavender", "lilac", "amethyst", "purple", "tiefling", "orchid"], "violet"],
  [["crimson", "scarlet", "ruby", "demon", "succubus", "red"], "crimson"],
  [["azure", "cerulean", "sapphire", "frost", "ice", "blue", "draenei"], "azure"],
  [["emerald", "jade", "orc", "goblin", "green", "moss", "sylvan"], "emerald"],
  [["light", "bisque", "natural", "warm"], "light"],
];

function parseHexRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

function mixHex(a: string, b: string, t: number): string {
  const ra = parseHexRgb(a) || [237, 192, 166];
  const rb = parseHexRgb(b) || [237, 192, 166];
  return rgbToHex(
    ra[0] + (rb[0] - ra[0]) * t,
    ra[1] + (rb[1] - ra[1]) * t,
    ra[2] + (rb[2] - ra[2]) * t,
  );
}

function buildCustomHexSkinPalette(hex: string): SkinPalette {
  const rgb = parseHexRgb(hex);
  if (!rgb) return SKIN_PALETTES.light;
  const base = rgbToHex(rgb[0], rgb[1], rgb[2]);
  const luma = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  const specTarget = luma < 0.38 ? "#edd0be" : "#fff8f2";
  const spec = mixHex(base, specTarget, luma < 0.38 ? 0.62 : 0.78);
  const hi = mixHex(base, "#fff4ea", luma < 0.38 ? 0.26 : 0.36);
  const warm = mixHex(base, "#b85c3c", 0.18);
  const sub = mixHex(base, "#8c2f24", 0.38);
  const deep = mixHex(base, "#360f0c", 0.58);
  const crease = mixHex(base, "#140404", 0.78);
  const genitalBase = mixHex(base, "#7a3328", 0.20);
  const mucosaCore = mixHex(base, "#c84b68", luma < 0.38 ? 0.52 : 0.64);
  const areolaCore = mixHex(genitalBase, mucosaCore, 0.45);
  return {
    id: "custom",
    label: base.toUpperCase(),
    spec,
    hi,
    base,
    warm,
    sub,
    deep,
    crease,
    areolaHi: mixHex(areolaCore, "#ffd6dc", 0.25),
    areolaBase: areolaCore,
    areolaEdge: mixHex(areolaCore, base, 0.38),
    nippleHi: mixHex(areolaCore, "#ffe0e6", 0.30),
    nippleBase: mixHex(areolaCore, "#6e1f2f", 0.24),
    nippleDeep: mixHex(areolaCore, "#26070d", 0.58),
    genitalHi: mixHex(genitalBase, hi, 0.38),
    genitalBase,
    genitalSub: mixHex(genitalBase, "#591d18", 0.36),
    genitalDeep: mixHex(genitalBase, "#240808", 0.62),
    mucosaHi: mixHex(mucosaCore, "#ffd8e4", 0.34),
    mucosaBase: mucosaCore,
    mucosaDeep: mixHex(mucosaCore, "#2e0814", 0.58),
    blush: mixHex(mucosaCore, "#eb5e6c", 0.45),
    vein: luma < 0.42 ? "rgba(72, 88, 124, 0.11)" : "rgba(96, 124, 172, 0.16)",
  };
}

function computeSkinPalette(stats: unknown): SkinPalette {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return SKIN_PALETTES.light;
  const rec = stats as Record<string, unknown>;
  const raw = typeof rec.skin_tone === "string" ? rec.skin_tone.trim() : "";
  if (!raw) return SKIN_PALETTES.light;
  const hexMatch = raw.match(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/);
  if (hexMatch) return buildCustomHexSkinPalette(hexMatch[0]);
  const lower = raw.toLowerCase();
  if (Object.hasOwn(SKIN_PALETTES, lower)) return SKIN_PALETTES[lower];
  for (const [terms, key] of SKIN_TONE_KEYWORDS) {
    if (terms.some((t) => lower.includes(t))) return SKIN_PALETTES[key];
  }
  return SKIN_PALETTES.light;
}

interface BreastGeometry {
  cupX: number;
  cupY: number;
  pathLeft: string;
  pathRight: string;
  contourLeftPath: string;
  contourRightPath: string;
  underShadeLeftPath: string;
  underShadeRightPath: string;
  specularLeftPath: string;
  specularRightPath: string;
  ductLeftPath: string;
  ductRightPath: string;
  fleshLeftPath: string;
  fleshRightPath: string;
  fleshUnderShadeLeftPath: string;
  fleshUnderShadeRightPath: string;
  fleshCleavageLeftPath: string;
  fleshCleavageRightPath: string;
  fleshRimLeftPath: string;
  fleshRimRightPath: string;
  fleshAxillaLeftPath: string;
  fleshAxillaRightPath: string;
  fleshCastLeftPath: string;
  fleshCastRightPath: string;
  fleshCastOpacity: number;
  fleshCleavageOpacity: number;
  fleshSheenOpacity: number;
  fleshVeinLeftPath: string;
  fleshVeinRightPath: string;
  fleshDomeXLeft: number;
  fleshDomeXRight: number;
  fleshDomeY: number;
  fleshDomeRX: number;
  fleshDomeRY: number;
  fleshApexXLeft: number;
  fleshApexXRight: number;
  fleshAreolaY: number;
  fleshAreolaRX: number;
  fleshAreolaRY: number;
  fleshNippleHighlightXLeft: number;
  fleshNippleHighlightXRight: number;
  fleshNippleHighlightY: number;
  fleshMilkDropY: number;
  fleshSheenXLeft: number;
  fleshSheenXRight: number;
  fleshSheenY: number;
  fleshSheenRX: number;
  fleshSheenRY: number;
  fillTop: number;
  fillHeight: number;
  fillSurfaceMid: number;
  apexY: number;
  bottomY: number;
  apexXLeft: number;
  apexXRight: number;
  areolaY: number;
  areolaR: number;
  nippleR: number;
  nippleShadowY: number;
  nippleHighlightXLeft: number;
  nippleHighlightXRight: number;
  nippleHighlightY: number;
  milkDropY: number;
  cleavagePath: string;
  foldLeftPath: string;
  foldRightPath: string;
  glossXLeft: number;
  glossXRight: number;
  glossY: number;
  glossRX: number;
  glossRY: number;
  pivotXLeft: number;
  pivotXRight: number;
  pivotY: number;
  mass: number;
  cupLabel: string;
}

function computeBreastGeometry(stats: unknown): BreastGeometry {
  const { x: xS, y: yS } = cupScaleFor(stats);
  const left = computeBreastSideElastic("left", xS, yS);
  const right = computeBreastSideElastic("right", xS, yS);

  const fullness = stats && typeof stats === "object" && !Array.isArray(stats)
    ? clampPercent((stats as Record<string, unknown>).breast_fullness_pct)
    : 0;
  const range = left.bottomY - left.rootTopY;
  const fillTop = left.bottomY - (fullness / 100) * range;
  const fillHeight = (fullness / 100) * range;

  const areolaR = Math.max(2.9, Math.min(6.4, 4.5 * Math.sqrt(yS)));
  const nippleR = Math.max(1.25, Math.min(2.4, 1.72 * Math.sqrt(yS)));
  const fleshAreolaRX = Math.max(3.0, Math.min(6.5, 4.6 * Math.sqrt(yS)));
  const fleshAreolaRY = fleshAreolaRX * 0.90;
  const cleavHeight = left.bottomY - left.rootTopY;
  const cleavTop = left.rootTopY + cleavHeight * 0.36;
  const cleavMid = left.rootTopY + cleavHeight * 0.60;
  const cleavBot = left.rootTopY + cleavHeight * 0.82;
  const cleavagePath = `M 50 ${fmtCoord(cleavTop)} Q 49.6 ${fmtCoord(cleavMid)} 50 ${fmtCoord(cleavBot)}`;

  return {
    cupX: xS,
    cupY: yS,
    pathLeft: left.bodyPath,
    pathRight: right.bodyPath,
    contourLeftPath: left.xrayContourPath,
    contourRightPath: right.xrayContourPath,
    underShadeLeftPath: left.underShadePath,
    underShadeRightPath: right.underShadePath,
    specularLeftPath: left.xraySpecularPath,
    specularRightPath: right.xraySpecularPath,
    ductLeftPath: left.xrayDuctPath,
    ductRightPath: right.xrayDuctPath,
    fleshLeftPath: left.bodyPath,
    fleshRightPath: right.bodyPath,
    fleshUnderShadeLeftPath: left.underShadePath,
    fleshUnderShadeRightPath: right.underShadePath,
    fleshCleavageLeftPath: left.cleavageShadePath,
    fleshCleavageRightPath: right.cleavageShadePath,
    fleshRimLeftPath: left.rimPath,
    fleshRimRightPath: right.rimPath,
    fleshAxillaLeftPath: left.axillaPath,
    fleshAxillaRightPath: right.axillaPath,
    fleshCastLeftPath: left.castPath,
    fleshCastRightPath: right.castPath,
    fleshCastOpacity: left.castOpacity,
    fleshCleavageOpacity: left.cleavageOpacity,
    fleshSheenOpacity: left.sheenOpacity,
    fleshVeinLeftPath: left.veinPath,
    fleshVeinRightPath: right.veinPath,
    fleshDomeXLeft: left.domeX,
    fleshDomeXRight: right.domeX,
    fleshDomeY: left.domeY,
    fleshDomeRX: left.domeRX,
    fleshDomeRY: left.domeRY,
    fleshApexXLeft: left.apexX,
    fleshApexXRight: right.apexX,
    fleshAreolaY: left.areolaY,
    fleshAreolaRX: roundCoord(fleshAreolaRX),
    fleshAreolaRY: roundCoord(fleshAreolaRY),
    fleshNippleHighlightXLeft: roundCoord(left.apexX - nippleR * 0.30),
    fleshNippleHighlightXRight: roundCoord(right.apexX + nippleR * 0.24),
    fleshNippleHighlightY: roundCoord(left.areolaY - nippleR * 0.32),
    fleshMilkDropY: roundCoord(left.areolaY + nippleR + 1.6),
    fleshSheenXLeft: left.sheenX,
    fleshSheenXRight: right.sheenX,
    fleshSheenY: left.sheenY,
    fleshSheenRX: left.sheenRX,
    fleshSheenRY: left.sheenRY,
    fillTop: roundCoord(fillTop),
    fillHeight: roundCoord(fillHeight),
    fillSurfaceMid: roundCoord(fillTop + 3),
    apexY: roundCoord(left.rootTopY + cleavHeight * 0.63),
    bottomY: left.bottomY,
    apexXLeft: left.apexX,
    apexXRight: right.apexX,
    areolaY: left.areolaY,
    areolaR: roundCoord(areolaR),
    nippleR: roundCoord(nippleR),
    nippleShadowY: roundCoord(left.areolaY + nippleR * 0.55),
    nippleHighlightXLeft: roundCoord(left.apexX - nippleR * 0.34),
    nippleHighlightXRight: roundCoord(right.apexX - nippleR * 0.34),
    nippleHighlightY: roundCoord(left.areolaY - nippleR * 0.34),
    milkDropY: roundCoord(left.areolaY + nippleR + 1.6),
    cleavagePath,
    foldLeftPath: left.xrayFoldPath,
    foldRightPath: right.xrayFoldPath,
    glossXLeft: left.sheenX,
    glossXRight: right.sheenX,
    glossY: left.sheenY,
    glossRX: roundCoord(Math.max(5.5, Math.min(14.5, left.sheenRX * 0.88))),
    glossRY: roundCoord(Math.max(3.5, Math.min(9.5, left.sheenRY * 0.72))),
    pivotXLeft: left.domeX,
    pivotXRight: right.domeX,
    pivotY: roundCoord(left.rootTopY + 5),
    mass: roundCoord(Math.max(0.65, Math.min(1.65, xS * yS * 0.85 + (fullness / 100) * 0.35))),
    cupLabel: cupSizeLabel(stats),
  };
}

function isConceived(stats: unknown): boolean {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return false;
  const record = stats as Record<string, unknown>;
  return record.conceived === true && record.preg !== true;
}

function clampPercent(value: unknown): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.round(Math.max(0, Math.min(100, n)));
}

function percentOf(value: unknown, total: unknown): number {
  const denominator = Number(total);
  if (!Number.isFinite(denominator) || denominator <= 0) return 0;
  return clampPercent(((Number(value) || 0) / denominator) * 100);
}

function maleFertilityLabel(stats: unknown): string {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return "Unknown";
  const record = stats as Record<string, unknown>;
  const pct = Number(record.male_fertility_pct ?? record.sperm_count_pct);
  if (!Number.isFinite(pct)) return "Unknown";
  if (pct >= 80) return "Very high";
  if (pct >= 60) return "High";
  if (pct >= 35) return "Average";
  if (pct >= 15) return "Low";
  return "Very low";
}

function maleFertilityPercent(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 0;
  const record = stats as Record<string, unknown>;
  return clampPercent(record.male_fertility_pct ?? record.sperm_count_pct);
}

function semenPercent(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 0;
  const record = stats as Record<string, unknown>;
  return percentOf(record.semen_ml, record.semen_capacity_ml);
}

function wombFillTop(value: unknown): number {
  const pct = clampPercent(value);
  // Inner cavity spans y≈24 (top) to y≈88 (bottom) → height 64
  return 88 - (pct / 100) * 64;
}

function wombFillHeight(value: unknown): number {
  const pct = clampPercent(value);
  return (pct / 100) * 64;
}

function analFillTop(value: unknown): number {
  const pct = clampPercent(value);
  // Inner cavity spans y≈15 (top) to y≈105 (bottom) → height 90
  return 105 - (pct / 100) * 90;
}

function analFillHeight(value: unknown): number {
  const pct = clampPercent(value);
  return (pct / 100) * 90;
}

function scrotalMass(semenPct: number) {
  return roundCoord(.85 + semenPct * .0065);
}

function semenFillTop(value: unknown): number {
  const pct = clampPercent(value);
  // Testicle fill spans y≈86 to y≈130 → height 44
  return 130 - (pct / 100) * 44;
}

function semenFillHeight(value: unknown): number {
  const pct = clampPercent(value);
  return (pct / 100) * 44;
}

function bladderFillTop(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 124;
  const pct = clampPercent((stats as Record<string, unknown>).bladder_fullness_pct);
  return isPhallicBladder(stats)
    ? roundCoord(113 - (pct / 100) * 50)
    : roundCoord(124 - (pct / 100) * 54);
}

function bladderFillHeight(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 0;
  const pct = clampPercent((stats as Record<string, unknown>).bladder_fullness_pct);
  return isPhallicBladder(stats)
    ? roundCoord((pct / 100) * 50)
    : roundCoord((pct / 100) * 54);
}

// ── Cervical os & penetration-depth geometry ─────────────────────────
//
// The womb vessel's SVG uses viewBox 0 0 100 160: the uterine cavity spans
// y≈24-88 (unchanged), the cervical os sits at (50, 90), and the vaginal
// canal runs down to the introitus at y=148. vag_depth_pct maps onto that
// span — 100 = hilted at the os. Values past 100 (only valid while the
// cervix is split) push the tip up into the womb cavity, capped at 130 =
// mid-cavity beside the pregnancy seed position.

const CERVIX_OS_RADIUS: Record<string, number> = {
  "": 1.6,
  sealed: 0.6,
  firm: 1.3,
  soft: 2.2,
  open: 3.2,
  dilated: 4.2,
  kissed: 4.6,
  split: 5.4,
};

const VAG_INTROITUS_Y = 148;
const VAG_OS_Y = 90;
const VAG_OVERDRIVE_MAX = 30;
const VAG_OVERDRIVE_SPAN = 32;

const ANAL_OPENING_Y = 103;
const ANAL_DEEP_Y = 22;

function cervixOsR(stats: unknown): number {
  const state = cervixState(stats);
  return CERVIX_OS_RADIUS[state] ?? CERVIX_OS_RADIUS[""];
}

function cervixOsClass(stats: unknown): string {
  const state = cervixState(stats);
  return state ? `os-${state}` : "os-unknown";
}

function vagDepthValue(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return 0;
  const depth = Number((stats as Record<string, unknown>).vag_depth_pct);
  return Number.isFinite(depth) && depth > 0 ? depth : 0;
}

function vagShaftTopY(stats: unknown): number {
  const depth = vagDepthValue(stats);
  if (depth <= 0) return VAG_INTROITUS_Y;
  if (depth <= 100) return VAG_INTROITUS_Y - (depth / 100) * (VAG_INTROITUS_Y - VAG_OS_Y);
  const over = Math.min(depth - 100, VAG_OVERDRIVE_MAX);
  return VAG_OS_Y - (over / VAG_OVERDRIVE_MAX) * VAG_OVERDRIVE_SPAN;
}

function vagDepthBar(stats: unknown): number {
  // Depth meter scale: 0-130 mapped to 0-100% so the "cervix line" marker
  // at 100/130 sits at a fixed position on the track.
  const depth = vagDepthValue(stats);
  return Math.round((Math.min(depth, 100 + VAG_OVERDRIVE_MAX) / (100 + VAG_OVERDRIVE_MAX)) * 100);
}

function analShaftTopY(stats: unknown): number {
  if (!stats || typeof stats !== "object" || Array.isArray(stats)) return ANAL_OPENING_Y;
  const depth = clampPercent((stats as Record<string, unknown>).anal_depth_pct);
  if (depth <= 0) return ANAL_OPENING_Y;
  return ANAL_OPENING_Y - (depth / 100) * (ANAL_OPENING_Y - ANAL_DEEP_Y);
}

// -- Pulse Thread Physiology, Turn-Delta Choreography & Interactivity --
//
// Drives all three tiers of animation and tactile feedback:
//   1. Continuous cross-organ CSS variables (--pt-bpm, --pt-clench-rate,
//      --pt-clench-x, --pt-anal-clamp-x, --pt-slosh-deg, --pt-tremor, etc.)
//   2. One-shot turn-to-turn event flags & previous-turn Y offsets from
//      `previousData` so fills, thrusts, letdown, and conception animate in.
//   3. Live anatomical HUD callout strings for hover/scrub inspection.

interface PulsePhysiology {
  bpmPeriodSec: string;
  clenchPeriodSec: string;
  clenchScaleX: string;
  analClampScaleX: string;
  sloshDeg: string;
  tremorAmpPx: string;
  dripPeriodSec: string;
  ductPulseSec: string;
  ureterPeriodSec: string;
  isOvulating: boolean;
  isFertileMucus: boolean;
  isVagPenetrated: boolean;
  isCervixKissed: boolean;
  isWombBreached: boolean;
  isAnalPenetrated: boolean;
  isProstateHit: boolean;
  isHighArousal: boolean;
  isBladderStrained: boolean;
  isMilkLetdown: boolean;
  isMaleLoaded: boolean;
  isMaleRecovering: boolean;
  evtWombFillSurge: boolean;
  evtVagThrustIn: boolean;
  evtConceivedNow: boolean;
  evtEjaculated: boolean;
  evtMilkLetdown: boolean;
  evtAnalFillSurge: boolean;
  evtAnalThrustIn: boolean;
  evtProstateSpike: boolean;
  evtBladderSurge: boolean;
  wombFillDeltaY: number;
  vagThrustDeltaY: number;
  analFillDeltaY: number;
  analThrustDeltaY: number;
  semenDeltaY: number;
  cervixTip: string;
  wombTip: string;
  ovaryTip: string;
  vagTip: string;
  breastTip: string;
  nippleTip: string;
  maleTip: string;
  testesTip: string;
  analTip: string;
  prostateTip: string;
  bladderTip: string;
  kidneyTip: string;
  urethraTip: string;
  fleshWombTip: string;
  fleshOvaryTip: string;
  fleshVagTip: string;
  fleshTestesTip: string;
  fleshAnalTip: string;
  fleshProstateTip: string;
  fleshBladderTip: string;
  fleshKidneyTip: string;
  fleshUrethraTip: string;
  wombBellyScale: string;
  wombBellyGlow: string;
  bladderBellyScale: string;
  bladderBellyGlow: string;
  scrotumFullScale: string;
  scrotumMass: number;
  wombMass: number;
  bladderMass: number;
}

function computePulsePhysiology(
  stats: CharacterStats,
  prevStats: CharacterStats | null,
): PulsePhysiology {
  const dp = clampPercent(stats.dp);
  const desire = clampPercent(stats.desire);
  const receptivity = clampPercent(stats.womb_receptivity_pct);
  const wombFull = clampPercent(stats.womb_fullness_pct);
  const vagDepth = vagDepthValue(stats);
  const analDepth = clampPercent(stats.anal_depth_pct);
  const analFull = clampPercent(stats.anal_fullness_pct);
  const analTight = clampPercent(stats.anal_tightness_pct);
  const prostateStim = clampPercent(stats.prostate_stimulation_pct);
  const breastFull = clampPercent(stats.breast_fullness_pct);
  const nippleSens = clampPercent(stats.nipple_sensitivity_pct);
  const bladderFull = clampPercent(stats.bladder_fullness_pct);
  const bladderUrg = clampPercent(stats.urination_need_pct);
  const bladderPress = clampPercent(stats.bladder_pressure_pct);
  const semenPct = semenPercent(stats);
  const refMin = Number(stats.refractory_minutes) || 0;
  const stage = cycleStage(stats);
  const cState = cervixState(stats);
  const cLabel = cervixStateLabel(stats);
  const osR = cervixOsR(stats);
  const conceived = isConceived(stats);
  const lactating = Boolean(stats.lactating);
  const cup = cupSizeLabel(stats);

  const arousal = Math.min(
    100,
    Math.max(
      dp,
      desire,
      receptivity * 0.72,
      prostateStim * 0.88,
      nippleSens * 0.65,
      vagDepth > 0 ? Math.min(95, 38 + vagDepth * 0.45) : 0,
      analDepth > 0 ? Math.min(95, 35 + analDepth * 0.45) : 0,
    ),
  );
  const arousalNorm = arousal / 100;
  const depthNorm = Math.min(1, vagDepth / 120);

  const bpmPeriodSec = `${(3.1 - arousalNorm * 2.05).toFixed(2)}s`;
  const clenchPeriodSec = `${(2.25 - Math.min(1, arousalNorm * 0.6 + depthNorm * 0.4) * 1.25).toFixed(2)}s`;
  const clenchScaleX = (0.945 - Math.min(1, arousalNorm * 0.5 + depthNorm * 0.5) * 0.085).toFixed(3);
  const analClampScaleX = (0.95 - (analTight / 100) * 0.11).toFixed(3);
  const sloshDeg = `${(1.1 + Math.min(1, arousalNorm * 0.45 + (vagDepth > 100 ? 0.55 : depthNorm * 0.35)) * 2.5).toFixed(2)}deg`;
  const tremorAmpPx = `${(0.22 + (Math.max(0, bladderPress - 55) / 45) * 0.68).toFixed(2)}px`;
  const dripPeriodSec = `${(2.35 - (Math.max(breastFull, bladderPress) / 100) * 1.15).toFixed(2)}s`;
  const ductPulseSec = `${(2.8 - (breastFull / 100) * 1.25).toFixed(2)}s`;
  const ureterPeriodSec = `${(3.8 - (bladderFull / 100) * 1.55).toFixed(2)}s`;

  const isOvulating = stage === "ovulation";
  const isFertileMucus = isOvulating || receptivity >= 65;
  const isVagPenetrated = vagDepth > 0;
  const isCervixKissed = vagDepth >= 95 || cState === "kissed" || cState === "split";
  const isWombBreached = vagDepth > 100;
  const isAnalPenetrated = analDepth > 0;
  const isProstateHit = hasProstateTracking(stats) && analDepth >= 45 && prostateStim >= 25;
  const isHighArousal = arousal >= 60;
  const isBladderStrained = bladderPress >= 65 || bladderUrg >= 70;
  const isMilkLetdown = lactating || breastFull >= 60;
  const isMaleLoaded = semenPct >= 60 && refMin <= 0;
  const isMaleRecovering = refMin > 0;

  // Turn-to-turn event choreography from previousData
  let evtWombFillSurge = false;
  let evtVagThrustIn = false;
  let evtConceivedNow = false;
  let evtEjaculated = false;
  let evtMilkLetdown = false;
  let evtAnalFillSurge = false;
  let evtAnalThrustIn = false;
  let evtProstateSpike = false;
  let evtBladderSurge = false;
  let wombFillDeltaY = 0;
  let vagThrustDeltaY = 0;
  let analFillDeltaY = 0;
  let analThrustDeltaY = 0;
  let semenDeltaY = 0;

  if (prevStats) {
    const prevWombFull = clampPercent(prevStats.womb_fullness_pct);
    const prevVagDepth = vagDepthValue(prevStats);
    const prevAnalFull = clampPercent(prevStats.anal_fullness_pct);
    const prevAnalDepth = clampPercent(prevStats.anal_depth_pct);
    const prevProstate = clampPercent(prevStats.prostate_stimulation_pct);
    const prevBladder = clampPercent(prevStats.bladder_fullness_pct);
    const prevSemenPct = semenPercent(prevStats);
    const prevRefMin = Number(prevStats.refractory_minutes) || 0;
    const prevMilkMl = Number(prevStats.milk_ml) || 0;
    const currMilkMl = Number(stats.milk_ml) || 0;

    if (wombFull > prevWombFull) {
      evtWombFillSurge = true;
      wombFillDeltaY = roundCoord(wombFillTop(prevWombFull) - wombFillTop(wombFull));
    }
    if (vagDepth > prevVagDepth) {
      evtVagThrustIn = true;
      vagThrustDeltaY = roundCoord(vagShaftTopY(prevStats) - vagShaftTopY(stats));
    }
    evtConceivedNow = !isConceived(prevStats) && conceived;
    if (semenPct < prevSemenPct || refMin > prevRefMin) {
      evtEjaculated = true;
      semenDeltaY = roundCoord(semenFillTop(prevSemenPct) - semenFillTop(semenPct));
    }
    evtMilkLetdown = currMilkMl < prevMilkMl || (!prevStats.lactating && lactating);
    if (analFull > prevAnalFull) {
      evtAnalFillSurge = true;
      analFillDeltaY = roundCoord(analFillTop(prevAnalFull) - analFillTop(analFull));
    }
    if (analDepth > prevAnalDepth) {
      evtAnalThrustIn = true;
      analThrustDeltaY = roundCoord(analShaftTopY(prevStats) - analShaftTopY(stats));
    }
    evtProstateSpike = prostateStim - prevProstate >= 12;
    evtBladderSurge = bladderFull - prevBladder >= 12;
  }

  const cervixTip = `Cervix · ${cLabel} · Os ${osR.toFixed(1)}mm`;
  const wombTip = conceived
    ? `Uterus · Pregnant (${Number(stats.days_preg) || 0}d) · ${wombFull}%`
    : `Uterus · ${wombFull}% Full · ${receptivity}% Receptive`;
  const ovaryTip = isOvulating
    ? `Ovaries · Ovulating · ${fertilityRiskLabel(stats)} Risk`
    : `Ovaries · ${cycleStageLabel(stats)} · ${fertilityRiskLabel(stats)}`;
  const vagTip = isWombBreached
    ? `Canal · ${vagDepth}% Womb Breach`
    : isVagPenetrated
      ? `Canal · ${vagDepth}% Depth · Clenching`
      : isFertileMucus
        ? `Canal · Fertile Mucus Active`
        : `Canal · Resting`;
  const breastTip = `Breasts${cup ? ` (${cup})` : ""} · ${breastFull}% Full${lactating ? " · Lactating" : ""}`;
  const nippleTip = `Nipples · ${nippleSens}% Sensitivity${lactating ? " · Letdown" : ""}`;
  const maleTip = refMin > 0
    ? `Phallus · Recovery (~${refMin}m)`
    : `Phallus · Ready · ${semenPct}% Loaded`;
  const testesTip = `Testes · ${Number(stats.semen_ml ?? stats.semen_volume_ml) || 0}/${Number(stats.semen_capacity_ml) || 0} ml · ${maleFertilityLabel(stats)}`;
  const analTip = isAnalPenetrated
    ? `Rectum · ${analDepth}% Depth · ${analTight}% Tight`
    : `Rectum · ${analFull}% Full · ${analTight}% Tight`;
  const prostateTip = `Prostate · ${prostateStim}% Stimulated${isProstateHit ? " · Contact" : ""}`;
  const bAnatomy = bladderAnatomy(stats);
  const bladderLeaking = bladderPress > 85 || bladderFull >= 95;
  const bladderTip = `Bladder · ${bladderFull}% Full · ${bladderPress}% Pressure`;
  const kidneyTip = `Renal · Ureters Active · ${bladderUrg}% Urge`;
  const urethraTip = bladderLeaking
    ? `Penile Urethra · Leaking · ${bladderPress}% Strain`
    : bladderPress >= 60
      ? `Prostatic Sphincter · Clamping (${bladderPress}% Strain)`
      : `Penile Urethra · ${bladderUrg}% Urge · Holding`;
  const fleshWombTip = conceived
    ? `Lower Belly · Pregnant (${Number(stats.days_preg) || 0}d) · ${wombFull}%`
    : wombFull >= 55
      ? `Lower Belly · ${wombFull}% Distended · ${receptivity}% Receptive`
      : `Lower Belly · ${wombFull}% Full · ${receptivity}% Receptive`;
  const fleshOvaryTip = isOvulating
    ? `Pelvic Crest · Ovulating · ${fertilityRiskLabel(stats)} Risk`
    : `Pelvic Crest · ${cycleStageLabel(stats)} · ${fertilityRiskLabel(stats)}`;
  const fleshVagTip = isWombBreached
    ? `Vulva & Introitus · ${vagDepth}% Deep Breach`
    : isVagPenetrated
      ? `Vulva & Introitus · ${vagDepth}% Depth · Gripping`
      : isFertileMucus
        ? `Vulva · Dewy & Fertile`
        : `Vulva · Resting`;
  const fleshTestesTip = `Scrotal Sac · ${Number(stats.semen_ml ?? stats.semen_volume_ml) || 0}/${Number(stats.semen_capacity_ml) || 0} ml · ${maleFertilityLabel(stats)}`;
  const fleshAnalTip = isAnalPenetrated
    ? `Glutes & Rosette · ${analDepth}% Depth · ${analTight}% Tight`
    : `Glutes & Rosette · ${analFull}% Full · ${analTight}% Tight`;
  const fleshProstateTip = `Perineum · ${prostateStim}% Prostate${isProstateHit ? " · Contact" : ""}`;
  const fleshBladderTip = bladderPress >= 70 || bladderUrg >= 75
    ? `Lower Abdomen · ${bladderFull}% Bulging · ${bladderPress}% Strain`
    : `Lower Abdomen · ${bladderFull}% Full · ${bladderUrg}% Urge`;
  const fleshKidneyTip = isMascFrame(stats)
    ? `Oblique Flanks · ${bladderUrg}% Renal Urge`
    : `Waist Flanks · ${bladderUrg}% Renal Urge`;
  const fleshUrethraTip = bAnatomy === "male"
    ? (bladderLeaking
      ? `Phallus & Meatus · Leaking · ${bladderPress}% Strain`
      : bladderPress >= 60
        ? `Phallus & Scrotum · ${bladderPress}% Sphincter Hold`
        : `Phallus & Scrotum · ${bladderUrg}% Urge · Relaxed`)
    : (bladderLeaking
      ? `Hybrid Phallus · Leaking · ${bladderPress}% Strain`
      : bladderPress >= 60
        ? `Hybrid Phallus · ${bladderPress}% Sphincter Hold`
        : `Hybrid Phallus · ${bladderUrg}% Urge · Relaxed`);
  const wombBellyScale = (1 + (wombFull / 100) * 0.085 + (conceived ? 0.065 : 0)).toFixed(3);
  const wombBellyGlow = (0.18 + (wombFull / 100) * 0.56 + (conceived ? 0.22 : 0)).toFixed(2);
  const bladderBellyScale = (1 + (bladderFull / 100) * 0.095 + (bladderPress / 100) * 0.035).toFixed(3);
  const bladderBellyGlow = (0.16 + (bladderFull / 100) * 0.54 + (bladderPress / 100) * 0.26).toFixed(2);
  const scrotumFullScale = (1 + (semenPct / 100) * 0.068).toFixed(3);
  return {
    bpmPeriodSec,
    clenchPeriodSec,
    clenchScaleX,
    analClampScaleX,
    sloshDeg,
    tremorAmpPx,
    dripPeriodSec,
    ductPulseSec,
    ureterPeriodSec,
    isOvulating,
    isFertileMucus,
    isVagPenetrated,
    isCervixKissed,
    isWombBreached,
    isAnalPenetrated,
    isProstateHit,
    isHighArousal,
    isBladderStrained,
    isMilkLetdown,
    isMaleLoaded,
    isMaleRecovering,
    evtWombFillSurge,
    evtVagThrustIn,
    evtConceivedNow,
    evtEjaculated,
    evtMilkLetdown,
    evtAnalFillSurge,
    evtAnalThrustIn,
    evtProstateSpike,
    evtBladderSurge,
    wombFillDeltaY,
    vagThrustDeltaY,
    analFillDeltaY,
    analThrustDeltaY,
    semenDeltaY,
    cervixTip,
    wombTip,
    ovaryTip,
    vagTip,
    breastTip,
    nippleTip,
    maleTip,
    testesTip,
    analTip,
    prostateTip,
    bladderTip,
    kidneyTip,
    urethraTip,
    fleshWombTip,
    fleshOvaryTip,
    fleshVagTip,
    fleshTestesTip,
    fleshAnalTip,
    fleshProstateTip,
    fleshBladderTip,
    fleshKidneyTip,
    fleshUrethraTip,
    wombBellyScale,
    wombBellyGlow,
    bladderBellyScale,
    bladderBellyGlow,
    scrotumFullScale,
    scrotumMass: scrotalMass(semenPct),
    wombMass: roundCoord(0.85 + (wombFull / 100) * 0.55 + (conceived ? 0.2 : 0)),
    bladderMass: roundCoord(0.8 + (bladderFull / 100) * 0.7),
  };
}

const BOUND_PT_INTERACTION_HOSTS = new WeakSet<Element>();
const BOUND_PT_TAB_BARS = new WeakSet<HTMLElement>();
// Per-host callback that re-renders a tracker host with a newly selected
// character page. Only the active .pt-page is materialized in the DOM.
const PULSE_HOST_RERENDERS = new WeakMap<Element, (activeIndex: number) => void>();

function restoreFormControlState(host: Element): void {
  const checkboxes = Array.from(host.querySelectorAll<HTMLInputElement>('input[type="checkbox"][checked]'));
  for (const cb of checkboxes) {
    if (!cb.checked) cb.checked = true;
  }
  const radios = Array.from(host.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
  const groups = new Map<string, HTMLInputElement[]>();
  for (const r of radios) {
    const name = r.name || "";
    let list = groups.get(name);
    if (!list) { list = []; groups.set(name, list); }
    list.push(r);
  }
  for (const group of groups.values()) {
    if (group.some((r) => r.checked)) continue;
    const defaultChecked = group.find((r) => r.hasAttribute("checked"));
    if (defaultChecked) defaultChecked.checked = true;
  }
}

type PulseUiSnapshot = {
  rootOpen?: boolean;
  motionOn?: boolean;
  xrayOn?: boolean;
  sfxOn?: boolean;
  activeCharIndex?: number;
};

function snapshotPulseUiState(host: Element): PulseUiSnapshot | null {
  const root = host.querySelector(".pulse-tabbed-root");
  if (!root) return null;
  const rootCb = root.querySelector<HTMLInputElement>(".pt-root-toggle");
  const motionCb = root.querySelector<HTMLInputElement>(".pt-motion-toggle");
  const xrayCb = root.querySelector<HTMLInputElement>(".pt-xray-toggle");
  const sfxCb = root.querySelector<HTMLInputElement>(".pt-sfx-toggle");
  const radios = Array.from(root.querySelectorAll<HTMLInputElement>(".pt-char-radio"));
  const activeIdx = radios.findIndex((r) => r.checked);
  return {
    rootOpen: rootCb ? rootCb.checked : undefined,
    motionOn: motionCb ? motionCb.checked : undefined,
    xrayOn: xrayCb ? xrayCb.checked : undefined,
    sfxOn: sfxCb ? sfxCb.checked : undefined,
    activeCharIndex: activeIdx >= 0 ? activeIdx : undefined,
  };
}

function restorePulseUiState(host: Element, snap: PulseUiSnapshot | null): void {
  if (!snap) return;
  const root = host.querySelector(".pulse-tabbed-root");
  if (!root) return;
  const applyCb = (sel: string, val: boolean | undefined) => {
    if (val === undefined) return;
    const cb = root.querySelector<HTMLInputElement>(sel);
    if (!cb) return;
    cb.checked = val;
    if (val) cb.setAttribute("checked", "");
    else cb.removeAttribute("checked");
  };
  applyCb(".pt-root-toggle", snap.rootOpen);
  applyCb(".pt-motion-toggle", snap.motionOn);
  applyCb(".pt-xray-toggle", snap.xrayOn);
  applyCb(".pt-sfx-toggle", snap.sfxOn);
  if (snap.activeCharIndex !== undefined) {
    const radios = Array.from(root.querySelectorAll<HTMLInputElement>(".pt-char-radio"));
    if (radios[snap.activeCharIndex]) {
      radios.forEach((r, idx) => {
        r.checked = idx === snap.activeCharIndex;
      });
    }
  }
  syncPulseArtworkMode(host);
}

const PULSE_LAZY_ARTWORK_RE = /<!--\s*PT_LAZY_ARTWORK_START\s*-->([\s\S]*?)<!--\s*PT_LAZY_ARTWORK_END\s*-->/g;
type PulseArtworkMode = "flesh" | "xray";
type PulseLazyArtworkState = {
  html: string;
  sanitizedHtml?: string;
  mounted: boolean;
  mode?: PulseArtworkMode;
};
const PULSE_LAZY_ARTWORKS = new WeakMap<Element, PulseLazyArtworkState>();
const PULSE_LAZY_ARTWORK_OBSERVED = new Set<Element>();
let pulseArtworkMountObserver: IntersectionObserver | null = null;

// Static and interactive SVG layers for a Pulse Thread anatomy zone are kept
// together as one atomic unit. Unmounting the pair for far-offscreen zones
// drops their DOM nodes without breaking cross-SVG url(#id) references,
// WeakMap rig caches, hit testing, or CSS animations while the zone is visible.
function extractPulseLazyArtworks(markupHtml: string): { html: string; pulseArtworks?: string[] } {
  const artworks: string[] = [];
  const html = markupHtml.replace(PULSE_LAZY_ARTWORK_RE, (_match, inner: string) => {
    artworks.push(inner.trim());
    return "";
  });
  return artworks.length > 0 ? { html, pulseArtworks: artworks } : { html: markupHtml };
}

// Formatting whitespace and author comments become real DOM nodes (most of
// them inside SVG), so strip them once from Pulse Thread markup. Nothing in
// the tracker relies on whitespace-only inline nodes or comments for layout.
function compactPulseTree(root: Node): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ALL);
  const remove: Node[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.nodeType === 8) {
      remove.push(node);
      continue;
    }
    if (node.nodeType !== 3) continue;
    const text = node.nodeValue || "";
    if (text.trim()) continue;
    const parent = node.parentElement;
    if (parent?.closest("pre, textarea, text, tspan, textPath, title, desc")) continue;
    remove.push(node);
  }
  for (const dead of remove) dead.parentNode?.removeChild(dead);
}

function compactPulseRoots(host: Element): void {
  const roots = host.matches?.(".pulse-tabbed-root")
    ? [host]
    : Array.from(host.querySelectorAll(".pulse-tabbed-root"));
  for (const root of roots) compactPulseTree(root);
}

const PULSE_SVG_URL_REF_RE = /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/gi;
function collectPulseSvgRefs(el: Element, refs: Set<string>): void {
  for (const attr of Array.from(el.attributes)) {
    if (attr.name === "href" || attr.name === "xlink:href") {
      const value = attr.value.trim();
      if (value.startsWith("#")) refs.add(value.slice(1));
      continue;
    }
    if (!/url\(/i.test(attr.value)) continue;
    PULSE_SVG_URL_REF_RE.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = PULSE_SVG_URL_REF_RE.exec(attr.value))) refs.add(match[1]);
  }
}

// X-Ray and Flesh layers share one defs block per zone. After removing the
// inactive mode layer, drop every paint/clip/mask definition that the live
// layer no longer references; switching modes restores the full compact
// markup and prunes the other mode instead.
function pruneUnusedPulseSvgDefs(artwork: Element): void {
  const defsList = Array.from(artwork.querySelectorAll("defs"));
  if (defsList.length === 0) return;
  const defById = new Map<string, Element>();
  for (const defs of defsList) {
    for (const child of Array.from(defs.children)) {
      const id = child.getAttribute("id");
      if (id) defById.set(id, child);
    }
  }
  if (defById.size === 0) return;

  const keep = new Set<string>();
  const nodes = artwork.querySelectorAll("*");
  for (const node of Array.from(nodes)) {
    if (node.closest("defs")) continue;
    collectPulseSvgRefs(node, keep);
  }

  const queue = Array.from(keep);
  const inspected = new Set<string>();
  while (queue.length > 0) {
    const id = queue.pop()!;
    if (inspected.has(id)) continue;
    inspected.add(id);
    const def = defById.get(id);
    if (!def) continue;
    const nestedRefs = new Set<string>();
    collectPulseSvgRefs(def, nestedRefs);
    for (const child of Array.from(def.querySelectorAll("*"))) collectPulseSvgRefs(child, nestedRefs);
    for (const ref of nestedRefs) {
      if (keep.has(ref)) continue;
      keep.add(ref);
      queue.push(ref);
    }
  }

  for (const [id, def] of defById) {
    if (!keep.has(id)) def.remove();
  }
  for (const defs of defsList) {
    if (defs.childElementCount === 0) defs.remove();
  }
}

function pulseArtworkMode(artwork: Element): PulseArtworkMode {
  const root = artwork.closest(".pulse-tabbed-root");
  const toggle = root?.querySelector<HTMLInputElement>(".pt-xray-toggle");
  return toggle?.checked ? "xray" : "flesh";
}

function applyPulseArtworkMode(artwork: Element, mode: PulseArtworkMode): void {
  const hiddenSelector = mode === "xray" ? ".pt-flesh-only" : ".pt-xray-only, .pt-xray-layer";
  for (const el of Array.from(artwork.querySelectorAll(hiddenSelector))) el.remove();
  pruneUnusedPulseSvgDefs(artwork);
}

function clearPulseArtworkJiggles(artwork: Element): void {
  for (const state of Array.from(ACTIVE_JIGGLES)) {
    if (state.artwork !== artwork) continue;
    if (!state.grabbed) clearJiggleTransform(state);
    ACTIVE_JIGGLES.delete(state);
  }
}

function remountPulseArtworkForMode(artwork: Element, mode: PulseArtworkMode): void {
  const state = PULSE_LAZY_ARTWORKS.get(artwork);
  if (!state || !state.mounted || state.sanitizedHtml === undefined || state.mode === mode) return;
  clearPulseArtworkJiggles(artwork);
  artwork.innerHTML = state.sanitizedHtml;
  applyPulseArtworkMode(artwork, mode);
  state.mode = mode;
}

function syncPulseArtworkMode(host: Element): void {
  const roots = host.matches?.(".pulse-tabbed-root")
    ? [host]
    : Array.from(host.querySelectorAll(".pulse-tabbed-root"));
  for (const root of roots) {
    const toggle = root.querySelector<HTMLInputElement>(".pt-xray-toggle");
    const mode: PulseArtworkMode = toggle?.checked ? "xray" : "flesh";
    for (const artwork of Array.from(root.querySelectorAll(".pt-artwork"))) {
      remountPulseArtworkForMode(artwork, mode);
    }
  }
}

function isPulseArtworkNearViewport(artwork: Element): boolean {
  if (!artwork.isConnected) return false;
  const rect = artwork.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
  return rect.bottom >= -240 && rect.top <= viewportHeight + 240;
}

function ensurePulseArtworkMountObserver(): IntersectionObserver | null {
  if (!pulseArtworkMountObserver && typeof IntersectionObserver !== "undefined") {
    pulseArtworkMountObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) mountPulseArtwork(entry.target);
        else unmountPulseArtwork(entry.target);
      }
    }, { rootMargin: "240px 0px", threshold: 0 });
  }
  return pulseArtworkMountObserver;
}

function prunePulseArtworkObservations(): void {
  if (!pulseArtworkMountObserver) {
    PULSE_LAZY_ARTWORK_OBSERVED.clear();
    return;
  }
  for (const node of PULSE_LAZY_ARTWORK_OBSERVED) {
    if (!node.isConnected) {
      pulseArtworkMountObserver.unobserve(node);
      PULSE_LAZY_ARTWORK_OBSERVED.delete(node);
    }
  }
}

function mountPulseArtwork(artwork: Element): void {
  const state = PULSE_LAZY_ARTWORKS.get(artwork);
  if (!state || state.mounted) return;
  if (state.sanitizedHtml !== undefined) {
    artwork.innerHTML = state.sanitizedHtml;
  } else {
    const html = state.html;
    if (!html) return;
    if (templateHtmlSanitizer) {
      try {
        templateHtmlSanitizer(artwork, html);
      } catch {
        artwork.innerHTML = html;
      }
    } else {
      artwork.innerHTML = html;
    }
    compactPulseTree(artwork);
    state.sanitizedHtml = artwork.innerHTML;
    state.html = "";
  }
  const mode = pulseArtworkMode(artwork);
  applyPulseArtworkMode(artwork, mode);
  state.mounted = true;
  state.mode = mode;
  const zone = artwork.closest(".pt-bio-zone");
  if (zone) awakenPulseZoneTurnEvent(zone);
}

function unmountPulseArtwork(artwork: Element): void {
  const state = PULSE_LAZY_ARTWORKS.get(artwork);
  if (!state || !state.mounted) return;
  artwork.replaceChildren();
  state.mounted = false;
}

function resetPulseLazyArtworks(host: Element, artworks?: string[]): void {
  compactPulseRoots(host);
  if (!artworks || artworks.length === 0) return;
  prunePulseArtworkObservations();
  const nodes = Array.from(host.querySelectorAll<HTMLElement>(".pt-artwork"));
  if (nodes.length === 0) return;
  const observer = ensurePulseArtworkMountObserver();
  for (let index = 0; index < nodes.length; index += 1) {
    const html = artworks[index];
    if (typeof html !== "string") continue;
    const artwork = nodes[index];
    const existing = PULSE_LAZY_ARTWORKS.get(artwork);
    if (existing?.mounted) artwork.replaceChildren();
    const state: PulseLazyArtworkState = { html, mounted: false };
    PULSE_LAZY_ARTWORKS.set(artwork, state);
    if (!observer) {
      mountPulseArtwork(artwork);
      continue;
    }
    PULSE_LAZY_ARTWORK_OBSERVED.add(artwork);
    observer.observe(artwork);
    if (isPulseArtworkNearViewport(artwork)) mountPulseArtwork(artwork);
  }
}

// Tab switches only need the active page content. Replacing the viewport
// leaves the root controls, tab bar, radio focus, and collapse state intact.
function swapPulseViewportMarkup(host: Element, markupHtml: string, pulseArtworks?: string[]): boolean {
  const root = host.querySelector(".pulse-tabbed-root");
  const currentViewport = root?.querySelector(".pt-viewport");
  if (!root || !currentViewport) return false;
  const template = document.createElement("template");
  template.innerHTML = markupHtml;
  const nextViewport = template.content.querySelector(".pt-viewport");
  if (!nextViewport) return false;
  currentViewport.replaceWith(nextViewport);
  resetPulseLazyArtworks(host, pulseArtworks);
  return true;
}

// -- Interactive Continuum Soft-Body Viscoelastic Engine --------------
//
// Non-linear hyperelastic (Fung strain-stiffening) 2-mode damped oscillator
// (heavy bulk mode + higher-frequency surface-wave ripple mode + volume-
// preserving squash/stretch) driving root-pinned continuum Bezier skinning
// rigs for all Flesh & X-Ray anatomical complexes. Runs one shared rAF loop
// only while at least one spring has active energy, sleeping at zero CPU cost.

interface JigglePreset {
  stiffness: number;
  damping: number;
  strainStiff: number;
  waveGain: number;
  waveStiff: number;
  waveDamp: number;
  rotStiffness: number;
  rotDamping: number;
  sqStiffness: number;
  sqDamping: number;
  maxX: number;
  maxY: number;
  maxRot: number;
  maxSq: number;
  maxSkew: number;
  rotFromX: number;
  rotFromY: number;
  sloshGain: number;
  tipGain: number;
  brushGain: number;
  shortName: string;
  dragVerb: string;
  hudLabel: string;
}

const JIGGLE_PRESETS: Record<string, JigglePreset> = {
  "breast-l": {
    ...CHEST_SPRING,
    rotStiffness: 102,
    rotDamping: 3.1,
    sqStiffness: 148,
    sqDamping: 3.8,
    maxX: 10.5,
    maxY: 12.2,
    maxRot: 14.0,
    maxSq: 0.24,
    maxSkew: 5.8,
    rotFromX: -1.05,
    rotFromY: -0.36,
    sloshGain: 1.45,
    tipGain: 1.35,
    brushGain: 1.25,
    shortName: "Left Breast",
    dragVerb: "Pull",
    hudLabel: "Recoil · Left Breast",
  },
  "breast-r": {
    ...CHEST_SPRING,
    rotStiffness: 102,
    rotDamping: 3.1,
    sqStiffness: 148,
    sqDamping: 3.8,
    maxX: 10.5,
    maxY: 12.2,
    maxRot: 14.0,
    maxSq: 0.24,
    maxSkew: 5.8,
    rotFromX: -1.05,
    rotFromY: 0.36,
    sloshGain: 1.45,
    tipGain: 1.35,
    brushGain: 1.25,
    shortName: "Right Breast",
    dragVerb: "Pull",
    hudLabel: "Recoil · Right Breast",
  },
  scrotum: {
    stiffness: 80,
    damping: 2.25,
    strainStiff: 0.44,
    waveGain: 0.88,
    waveStiff: 158,
    waveDamp: 3.1,
    ...SAC_SWING,
    sqStiffness: 136,
    sqDamping: 3.6,
    maxX: 9.6,
    maxY: 10.8,
    maxRot: 18.0,
    maxSq: 0.22,
    maxSkew: 5.4,
    rotFromX: -1.9,
    rotFromY: 0,
    sloshGain: 0.65,
    tipGain: 0,
    brushGain: 1.2,
    shortName: "Scrotal Sac",
    dragVerb: "Swing",
    hudLabel: "Pendulum · Scrotum",
  },
  "testis-l": {
    stiffness: 92,
    damping: 2.45,
    strainStiff: 0.52,
    waveGain: 0.80,
    waveStiff: 176,
    waveDamp: 3.4,
    rotStiffness: 96,
    rotDamping: 2.9,
    sqStiffness: 152,
    sqDamping: 3.9,
    maxX: 7.6,
    maxY: 8.8,
    maxRot: 16.0,
    maxSq: 0.22,
    maxSkew: 4.6,
    rotFromX: -1.6,
    rotFromY: -0.25,
    sloshGain: 1.55,
    tipGain: 0,
    brushGain: 1.15,
    shortName: "Left Testis",
    dragVerb: "Pull",
    hudLabel: "Bounce · Left Testis",
  },
  "testis-r": {
    stiffness: 108,
    damping: 2.65,
    strainStiff: 0.52,
    waveGain: 0.80,
    waveStiff: 192,
    waveDamp: 3.5,
    rotStiffness: 106,
    rotDamping: 3.0,
    sqStiffness: 162,
    sqDamping: 4.0,
    maxX: 7.6,
    maxY: 8.8,
    maxRot: 16.0,
    maxSq: 0.22,
    maxSkew: 4.6,
    rotFromX: -1.6,
    rotFromY: 0.25,
    sloshGain: 1.55,
    tipGain: 0,
    brushGain: 1.15,
    shortName: "Right Testis",
    dragVerb: "Pull",
    hudLabel: "Bounce · Right Testis",
  },
  penis: {
    stiffness: 144,
    damping: 3.05,
    strainStiff: 0.56,
    waveGain: 0.92,
    waveStiff: 228,
    waveDamp: 3.6,
    ...SHAFT_SWING,
    sqStiffness: 185,
    sqDamping: 4.4,
    maxX: 9.8,
    maxY: 11.0,
    maxRot: 28.0,
    maxSq: 0.22,
    maxSkew: 6.0,
    rotFromX: 2.3,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 1.45,
    brushGain: 1.25,
    shortName: "Phallus",
    dragVerb: "Stroke",
    hudLabel: "Spring · Phallus",
  },
  "glute-l": {
    ...HIP_SPRING,
    rotStiffness: 98,
    rotDamping: 3.1,
    sqStiffness: 142,
    sqDamping: 3.7,
    maxX: 9.6,
    maxY: 11.2,
    maxRot: 7.5,
    maxSq: 0.24,
    maxSkew: 4.2,
    rotFromX: -0.55,
    rotFromY: -0.30,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.30,
    shortName: "Left Glute",
    dragVerb: "Jiggle",
    hudLabel: "Wave · Left Glute",
  },
  "glute-r": {
    ...HIP_SPRING,
    rotStiffness: 98,
    rotDamping: 3.1,
    sqStiffness: 142,
    sqDamping: 3.7,
    maxX: 9.6,
    maxY: 11.2,
    maxRot: 7.5,
    maxSq: 0.24,
    maxSkew: 4.2,
    rotFromX: -0.55,
    rotFromY: 0.30,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.30,
    shortName: "Right Glute",
    dragVerb: "Jiggle",
    hudLabel: "Wave · Right Glute",
  },
  rosette: {
    stiffness: 175,
    damping: 4.8,
    strainStiff: 0.85,
    waveGain: 0.45,
    waveStiff: 235,
    waveDamp: 5.2,
    rotStiffness: 180,
    rotDamping: 5.4,
    sqStiffness: 190,
    sqDamping: 4.8,
    maxX: 3.4,
    maxY: 3.8,
    maxRot: 0,
    maxSq: 0.22,
    maxSkew: 0,
    rotFromX: 0,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 0.55,
    shortName: "Rosette",
    dragVerb: "Clench",
    hudLabel: "Clench · Rosette",
  },
  vulva: {
    ...LABIAL_SPRING,
    waveGain: 0.58,
    waveStiff: 225,
    waveDamp: 4.8,
    rotStiffness: 175,
    rotDamping: 5.2,
    sqStiffness: 182,
    sqDamping: 4.6,
    maxX: 4.8,
    maxY: 4.8,
    maxRot: 0,
    maxSq: 0.22,
    maxSkew: 0,
    rotFromX: 0,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 0.65,
    shortName: "Vulva",
    dragVerb: "Cushion",
    hudLabel: "Yield · Vulva",
  },
  womb: {
    stiffness: 112,
    damping: 3.6,
    strainStiff: 0.55,
    waveGain: 0.62,
    waveStiff: 188,
    waveDamp: 4.2,
    rotStiffness: 124,
    rotDamping: 3.9,
    sqStiffness: 158,
    sqDamping: 4.4,
    maxX: 5.4,
    maxY: 6.8,
    maxRot: 8.5,
    maxSq: 0.20,
    maxSkew: 4.0,
    rotFromX: 0.85,
    rotFromY: 0,
    sloshGain: 1.75,
    tipGain: 1.35,
    brushGain: 1.05,
    shortName: "Uterus",
    dragVerb: "Stretch",
    hudLabel: "Ripple · Uterus",
  },
  "ovary-l": {
    stiffness: 138,
    damping: 3.5,
    strainStiff: 0.58,
    waveGain: 0.48,
    waveStiff: 205,
    waveDamp: 4.4,
    rotStiffness: 128,
    rotDamping: 3.6,
    sqStiffness: 178,
    sqDamping: 4.6,
    maxX: 4.2,
    maxY: 5.4,
    maxRot: 13.5,
    maxSq: 0.18,
    maxSkew: 4.4,
    rotFromX: 0.95,
    rotFromY: -1.95,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.05,
    shortName: "Left Ovary",
    dragVerb: "Tug",
    hudLabel: "Flutter · Left Ovary",
  },
  "ovary-r": {
    stiffness: 138,
    damping: 3.5,
    strainStiff: 0.58,
    waveGain: 0.48,
    waveStiff: 205,
    waveDamp: 4.4,
    rotStiffness: 128,
    rotDamping: 3.6,
    sqStiffness: 178,
    sqDamping: 4.6,
    maxX: 4.2,
    maxY: 5.4,
    maxRot: 13.5,
    maxSq: 0.18,
    maxSkew: 4.4,
    rotFromX: 0.95,
    rotFromY: 1.95,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.05,
    shortName: "Right Ovary",
    dragVerb: "Tug",
    hudLabel: "Flutter · Right Ovary",
  },
  vagina: {
    stiffness: 146,
    damping: 4.2,
    strainStiff: 0.68,
    waveGain: 0.50,
    waveStiff: 210,
    waveDamp: 4.6,
    rotStiffness: 148,
    rotDamping: 4.4,
    sqStiffness: 176,
    sqDamping: 4.6,
    maxX: 3.6,
    maxY: 5.6,
    maxRot: 4.8,
    maxSq: 0.19,
    maxSkew: 2.8,
    rotFromX: -0.55,
    rotFromY: 0,
    sloshGain: 0.75,
    tipGain: 0,
    brushGain: 0.85,
    shortName: "Vaginal Canal",
    dragVerb: "Stretch",
    hudLabel: "Clench · Vaginal Canal",
  },
  "vag-shaft": {
    stiffness: 164,
    damping: 3.8,
    strainStiff: 0.62,
    waveGain: 0.48,
    waveStiff: 230,
    waveDamp: 4.6,
    rotStiffness: 158,
    rotDamping: 4.2,
    sqStiffness: 192,
    sqDamping: 4.8,
    maxX: 3.4,
    maxY: 9.2,
    maxRot: 5.8,
    maxSq: 0.16,
    maxSkew: 3.2,
    rotFromX: 0.75,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.05,
    shortName: "Canal Shaft",
    dragVerb: "Thrust",
    hudLabel: "Thrust · Vaginal Canal",
  },
  prostate: {
    stiffness: 158,
    damping: 4.0,
    strainStiff: 0.65,
    waveGain: 0.45,
    waveStiff: 222,
    waveDamp: 4.6,
    rotStiffness: 150,
    rotDamping: 4.2,
    sqStiffness: 188,
    sqDamping: 4.8,
    maxX: 4.6,
    maxY: 5.2,
    maxRot: 10.5,
    maxSq: 0.22,
    maxSkew: 4.0,
    rotFromX: 0.70,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 0.95,
    shortName: "Prostate",
    dragVerb: "Press",
    hudLabel: "Throb · Prostate",
  },
  anal: {
    stiffness: 142,
    damping: 4.1,
    strainStiff: 0.65,
    waveGain: 0.55,
    waveStiff: 208,
    waveDamp: 4.5,
    rotStiffness: 144,
    rotDamping: 4.4,
    sqStiffness: 178,
    sqDamping: 4.6,
    maxX: 4.4,
    maxY: 5.8,
    maxRot: 6.5,
    maxSq: 0.19,
    maxSkew: 3.6,
    rotFromX: -0.58,
    rotFromY: 0,
    sloshGain: 1.6,
    tipGain: 0,
    brushGain: 1.0,
    shortName: "Rectal Canal",
    dragVerb: "Stretch",
    hudLabel: "Clamp · Rectal Canal",
  },
  "anal-shaft": {
    stiffness: 164,
    damping: 3.8,
    strainStiff: 0.62,
    waveGain: 0.48,
    waveStiff: 230,
    waveDamp: 4.6,
    rotStiffness: 158,
    rotDamping: 4.2,
    sqStiffness: 192,
    sqDamping: 4.8,
    maxX: 3.4,
    maxY: 8.8,
    maxRot: 5.8,
    maxSq: 0.16,
    maxSkew: 3.2,
    rotFromX: 0.75,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.05,
    shortName: "Rectal Shaft",
    dragVerb: "Thrust",
    hudLabel: "Thrust · Rectal Canal",
  },
  bladder: {
    stiffness: 96,
    damping: 2.95,
    strainStiff: 0.50,
    waveGain: 0.78,
    waveStiff: 172,
    waveDamp: 3.6,
    rotStiffness: 104,
    rotDamping: 3.4,
    sqStiffness: 144,
    sqDamping: 3.9,
    maxX: 5.8,
    maxY: 7.4,
    maxRot: 9.0,
    maxSq: 0.22,
    maxSkew: 4.4,
    rotFromX: 0.90,
    rotFromY: 0,
    sloshGain: 1.95,
    tipGain: 0,
    brushGain: 1.15,
    shortName: "Bladder",
    dragVerb: "Slosh",
    hudLabel: "Slosh · Bladder",
  },
  "bladder-phallus": {
    stiffness: 104,
    damping: 2.55,
    strainStiff: 0.48,
    waveGain: 0.92,
    waveStiff: 188,
    waveDamp: 3.3,
    rotStiffness: 108,
    rotDamping: 2.9,
    sqStiffness: 162,
    sqDamping: 4.0,
    maxX: 9.4,
    maxY: 9.2,
    maxRot: 26.0,
    maxSq: 0.22,
    maxSkew: 5.8,
    rotFromX: -2.2,
    rotFromY: 0,
    sloshGain: 0,
    tipGain: 1.38,
    brushGain: 1.25,
    shortName: "Phallus",
    dragVerb: "Sway",
    hudLabel: "Pendulum · Urethral Shaft",
  },
  "kidney-l": {
    stiffness: 144,
    damping: 3.8,
    strainStiff: 0.58,
    waveGain: 0.45,
    waveStiff: 205,
    waveDamp: 4.5,
    rotStiffness: 132,
    rotDamping: 3.8,
    sqStiffness: 182,
    sqDamping: 4.8,
    maxX: 3.0,
    maxY: 4.2,
    maxRot: 11.0,
    maxSq: 0.17,
    maxSkew: 3.4,
    rotFromX: 1.0,
    rotFromY: -1.5,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.0,
    shortName: "Left Kidney",
    dragVerb: "Cushion",
    hudLabel: "Bolus · Left Kidney",
  },
  "kidney-r": {
    stiffness: 144,
    damping: 3.8,
    strainStiff: 0.58,
    waveGain: 0.45,
    waveStiff: 205,
    waveDamp: 4.5,
    rotStiffness: 132,
    rotDamping: 3.8,
    sqStiffness: 182,
    sqDamping: 4.8,
    maxX: 3.0,
    maxY: 4.2,
    maxRot: 11.0,
    maxSq: 0.17,
    maxSkew: 3.4,
    rotFromX: 1.0,
    rotFromY: 1.5,
    sloshGain: 0,
    tipGain: 0,
    brushGain: 1.0,
    shortName: "Right Kidney",
    dragVerb: "Cushion",
    hudLabel: "Bolus · Right Kidney",
  },
};

interface BreastElasticRefs {
  side: "left" | "right";
  xS: number;
  yS: number;
  restApexX: number;
  restAreolaY: number;
  fleshClipPath: SVGPathElement | null;
  fleshBodyBase: SVGPathElement | null;
  fleshBodyVert: SVGPathElement | null;
  fleshUnderShade: SVGPathElement | null;
  fleshCleavageShade: SVGPathElement | null;
  fleshRim: SVGPathElement | null;
  fleshAxilla: SVGPathElement | null;
  fleshCast: SVGPathElement | null;
  fleshVein: SVGPathElement | null;
  fleshDome: SVGEllipseElement | null;
  fleshSheen: SVGEllipseElement | null;
  fleshBlush: SVGEllipseElement | null;
  xrayClipPath: SVGPathElement | null;
  xrayVol: SVGPathElement | null;
  xrayContour: SVGPathElement | null;
  xrayUnderShade: SVGPathElement | null;
  xraySpecular: SVGPathElement | null;
  xrayFold: SVGPathElement | null;
  xrayDuct: SVGPathElement | null;
  xrayDuctFlow: SVGPathElement | null;
  xrayGloss: SVGEllipseElement | null;
  tipGroup: SVGGElement | null;
  lastDx: number;
  lastDy: number;
  lastWx: number;
  lastWy: number;
  lastSq: number;
}

interface MaleGenitalElasticRig {
  svg: SVGSVGElement;
  semenPct: number;
  penis: JiggleSpringState | null;
  scrotum: JiggleSpringState | null;
  testisL: JiggleSpringState | null;
  testisR: JiggleSpringState | null;
  fleshSac: SVGPathElement | null;
  fleshSacCleft: SVGEllipseElement | null;
  fleshRaphe: SVGPathElement | null;
  fleshLobeL: SVGEllipseElement | null;
  fleshLobeR: SVGEllipseElement | null;
  fleshRootBridge: SVGPathElement | null;
  fleshRootShadow: SVGPathElement | null;
  fleshShaftShadow: SVGEllipseElement | null;
  fleshShaft: SVGPathElement | null;
  fleshShaftGleam: SVGPathElement | null;
  fleshShaftVein: SVGPathElement | null;
  fleshShaftVeinTint: SVGPathElement | null;
  fleshPrepuce: SVGPathElement | null;
  fleshSulcus: SVGPathElement | null;
  fleshGlansGroup: SVGGElement | null;
  xraySac: SVGPathElement | null;
  xrayRaphe: SVGPathElement | null;
  xraySacGleam: SVGPathElement | null;
  xrayVas: SVGPathElement | null;
  xrayVasPulse: SVGPathElement | null;
  xrayTestisL: SVGGElement | null;
  xrayTestisR: SVGGElement | null;
  xrayRootShadow: SVGEllipseElement | null;
  xrayShaft: SVGPathElement | null;
  xrayUrethra: SVGPathElement | null;
  xrayVasPulseShaft: SVGPathElement | null;
  xrayShaftGleam: SVGPathElement | null;
  xrayShaftVein: SVGPathElement | null;
  xrayShaftVeinGloss: SVGPathElement | null;
  xraySulcus: SVGPathElement | null;
  xrayGlansGroup: SVGGElement | null;
}

interface GluteCheekDomRefs {
  cheekClip: SVGPathElement | null;
  cheekBody: SVGPathElement | null;
  cheekBodyVert: SVGPathElement | null;
  dome: SVGEllipseElement | null;
  sheen: SVGEllipseElement | null;
  rimSheen: SVGPathElement | null;
  hipDip: SVGEllipseElement | null;
  cleftShade: SVGPathElement | null;
  underCheek: SVGPathElement | null;
  crease: SVGPathElement | null;
  hamstringShadow: SVGPathElement | null;
}

interface GlutesElasticRig {
  svg: SVGSVGElement;
  frame: "fem" | "masc";
  penetrated: boolean;
  leftState: JiggleSpringState | null;
  rightState: JiggleSpringState | null;
  rosetteState: JiggleSpringState | null;
  bodyClip: SVGPathElement | null;
  bodyBase: SVGPathElement | null;
  bodyVert: SVGPathElement | null;
  xrayBody: SVGPathElement | null;
  left: GluteCheekDomRefs;
  right: GluteCheekDomRefs;
  cleftHollow: SVGEllipseElement | null;
  cleftLine: SVGPathElement | null;
  rosetteBlush: SVGEllipseElement | null;
  rosetteHalo: SVGEllipseElement | null;
  rosettePleats: SVGPathElement | null;
  rosetteCore: SVGEllipseElement | null;
  rosetteCavity: SVGEllipseElement | null;
  veilLeft: SVGEllipseElement | null;
  veilRight: SVGEllipseElement | null;
  cuffOuter: SVGPathElement | null;
  cuffMid: SVGPathElement | null;
  cuffHighlight: SVGPathElement | null;
}

interface VulvaElasticRig {
  variant: "womb" | "bladder";
  penetrated: boolean;
  mons: SVGEllipseElement | null;
  hollow: SVGEllipseElement | null;
  labiaMajL: SVGPathElement | null;
  labiaMajR: SVGPathElement | null;
  labiaMinL: SVGPathElement | null;
  labiaMinR: SVGPathElement | null;
  labiaMinClosed: SVGPathElement | null;
  hood: SVGPathElement | null;
  clit: SVGEllipseElement | null;
  clitHi: SVGCircleElement | null;
  cleftLine: SVGPathElement | null;
  cleftSheen: SVGPathElement | null;
  entryCavity: SVGEllipseElement | null;
  cuffOuter: SVGPathElement | null;
  cuffMid: SVGPathElement | null;
  cuffHi: SVGPathElement | null;
  lastDx: number;
  lastDy: number;
  lastWx: number;
  lastWy: number;
  lastSq: number;
}

interface BladderPhallusElasticRig {
  anatomy: "male" | "futanari";
  fleshShaftBase: SVGPathElement | null;
  fleshShaftRoot: SVGPathElement | null;
  fleshRootFlanks: SVGPathElement | null;
  fleshGleam: SVGPathElement | null;
  fleshVein: SVGPathElement | null;
  fleshVeinTint: SVGPathElement | null;
  fleshGlansGroup: SVGGElement | null;
  fleshScrotum: SVGPathElement | null;
  fleshScrotumRaphe: SVGPathElement | null;
  fleshScrotumLobeL: SVGEllipseElement | null;
  fleshScrotumLobeR: SVGEllipseElement | null;
  xrayShaft: SVGPathElement | null;
  xrayGleam: SVGPathElement | null;
  xrayGlansGroup: SVGGElement | null;
  lastDx: number;
  lastDy: number;
  lastWx: number;
  lastWy: number;
  lastSq: number;
}

interface GleamLeafRef {
  el: SVGElement;
  baseSuffix: string;
}

interface JiggleSpringState {
  el: SVGElement;
  root: HTMLElement | null;
  artwork: Element | null;
  zone: HTMLElement | null;
  zoneTensionRing: HTMLElement | null;
  fluidEls: SVGElement[];
  tipEls: SVGElement[];
  gleamRefs: GleamLeafRef[];
  kind: string;
  preset: JigglePreset;
  mass: number;
  originX: number;
  originY: number;
  x: number;
  y: number;
  rot: number;
  sq: number;
  skew: number;
  vx: number;
  vy: number;
  vRot: number;
  vSq: number;
  vSkew: number;
  waveX: number;
  waveY: number;
  vWaveX: number;
  vWaveY: number;
  slosh: number;
  vSlosh: number;
  tipX: number;
  tipY: number;
  vTipX: number;
  vTipY: number;
  tugX: number;
  tugY: number;
  grabbed: boolean;
  targetX: number;
  targetY: number;
  targetRot: number;
  targetSq: number;
  targetSkew: number;
  breastRefs: BreastElasticRefs | null;
  maleRig: MaleGenitalElasticRig | null;
  glutesRig: GlutesElasticRig | null;
  vulvaRig: VulvaElasticRig | null;
  bladderPhallusRig: BladderPhallusElasticRig | null;
}

const JIGGLE_STATES = new WeakMap<SVGElement, JiggleSpringState>();
const MALE_RIGS = new WeakMap<SVGSVGElement, MaleGenitalElasticRig>();
const GLUTES_RIGS = new WeakMap<SVGSVGElement, GlutesElasticRig>();
const ACTIVE_JIGGLES = new Set<JiggleSpringState>();
const DIRTY_MALE_RIGS = new Set<MaleGenitalElasticRig>();
const DIRTY_GLUTES_RIGS = new Set<GlutesElasticRig>();
let jiggleRafId: number | null = null;
let jiggleLastTs = 0;
let pulseVisibilityObserver: IntersectionObserver | null = null;
const OBSERVED_PULSE_NODES = new Set<Element>();

function observePulseRoots(host: Element | null): void {
  if (!host || typeof document === "undefined") return;
  const roots = host.matches?.(".pulse-tabbed-root")
    ? [host]
    : Array.from(host.querySelectorAll(".pulse-tabbed-root"));
  if (roots.length === 0) return;
  if (!pulseVisibilityObserver && typeof IntersectionObserver !== "undefined") {
    pulseVisibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        }
      },
      // Allow for artwork overflowing its box and wake just before it scrolls into view.
      { rootMargin: "40px", threshold: 0 },
    );
  }
  // Re-renders replace the whole pulse root subtree. Unobserve detached nodes
  // so the observer does not retain the previous 200 KB page DOM.
  for (const node of OBSERVED_PULSE_NODES) {
    if (!node.isConnected) {
      pulseVisibilityObserver?.unobserve(node);
      OBSERVED_PULSE_NODES.delete(node);
    }
  }
  prunePulseArtworkObservations();
  const observeNode = (node: Element) => {
    if (!pulseVisibilityObserver || OBSERVED_PULSE_NODES.has(node)) return;
    OBSERVED_PULSE_NODES.add(node);
    pulseVisibilityObserver.observe(node);
  };
  for (const root of roots) {
    if (root.closest("#sst-lumi-body")) {
      root.classList.add("is-older-card");
    }
    observeNode(root);
    for (const stage of Array.from(root.querySelectorAll(".pt-artwork, .pt-fertility-visuals, .pt-root-bar"))) {
      observeNode(stage);
    }
  }
}

function disposePulseVisibilityObserver(): void {
  if (pulseVisibilityObserver) {
    pulseVisibilityObserver.disconnect();
    pulseVisibilityObserver = null;
  }
  OBSERVED_PULSE_NODES.clear();
  if (pulseArtworkMountObserver) {
    pulseArtworkMountObserver.disconnect();
    pulseArtworkMountObserver = null;
  }
  PULSE_LAZY_ARTWORK_OBSERVED.clear();
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isContinuumSkinned(s: JiggleSpringState): boolean {
  return Boolean(s.breastRefs || s.maleRig || s.glutesRig || s.vulvaRig || s.bladderPhallusRig);
}

function deflectionOf(s: JiggleSpringState | null, reset = false): SoftBodyDeflection {
  if (!s || reset) return ZERO_DEFLECTION;
  return { dx: s.x, dy: s.y, wx: s.waveX, wy: s.waveY, sq: s.sq };
}

function setEllipseCoords(el: SVGEllipseElement | null, cx: number, cy: number, rx?: number, ry?: number): void {
  if (!el) return;
  el.setAttribute("cx", fmtCoord(cx));
  el.setAttribute("cy", fmtCoord(cy));
  if (rx !== undefined) el.setAttribute("rx", fmtCoord(rx));
  if (ry !== undefined) el.setAttribute("ry", fmtCoord(ry));
}

function createBreastElasticRefs(el: SVGElement, kind: string): BreastElasticRefs | null {
  if (kind !== "breast-l" && kind !== "breast-r") return null;
  const side: "left" | "right" = kind === "breast-l" ? "left" : "right";
  const rawX = Number(el.getAttribute("data-pt-cup-x"));
  const rawY = Number(el.getAttribute("data-pt-cup-y"));
  const xS = Number.isFinite(rawX) && rawX > 0.3 ? rawX : CUP_SIZE_DEFAULT.x;
  const yS = Number.isFinite(rawY) && rawY > 0.3 ? rawY : CUP_SIZE_DEFAULT.y;
  const rest = computeBreastSideElastic(side, xS, yS);
  // Clip definitions and the silhouettes they drive live in the backdrop SVG.
  // Single-SVG copies of the preset still keep them alongside the moving parts.
  const artwork = el.closest(".pt-artwork") ?? el.closest("svg");
  const fleshBodyBase = el.querySelector<SVGPathElement>('[data-pt-role="flesh-body-base"]');
  if (!fleshBodyBase) return null;
  return {
    side,
    xS,
    yS,
    restApexX: rest.apexX,
    restAreolaY: rest.areolaY,
    fleshClipPath: artwork?.querySelector<SVGPathElement>(`[data-pt-flesh-clip="${side}"]`) || null,
    fleshBodyBase,
    fleshBodyVert: el.querySelector<SVGPathElement>('[data-pt-role="flesh-body-vert"]'),
    fleshUnderShade: el.querySelector<SVGPathElement>('[data-pt-role="flesh-under-shade"]'),
    fleshCleavageShade: el.querySelector<SVGPathElement>('[data-pt-role="flesh-cleavage-shade"]'),
    fleshRim: el.querySelector<SVGPathElement>('[data-pt-role="flesh-rim"]'),
    fleshAxilla: el.querySelector<SVGPathElement>('[data-pt-role="flesh-axilla"]'),
    fleshCast: el.querySelector<SVGPathElement>('[data-pt-role="flesh-cast"]'),
    fleshVein: el.querySelector<SVGPathElement>('[data-pt-role="flesh-vein"]'),
    fleshDome: el.querySelector<SVGEllipseElement>('[data-pt-role="flesh-dome"]'),
    fleshSheen: el.querySelector<SVGEllipseElement>('[data-pt-role="flesh-sheen"]'),
    fleshBlush: el.querySelector<SVGEllipseElement>('[data-pt-role="flesh-blush"]'),
    xrayClipPath: artwork?.querySelector<SVGPathElement>(`[data-pt-xray-clip="${side}"]`) || null,
    xrayVol: el.querySelector<SVGPathElement>('[data-pt-role="xray-vol"]'),
    xrayContour: el.querySelector<SVGPathElement>('[data-pt-role="xray-contour"]'),
    xrayUnderShade: el.querySelector<SVGPathElement>('[data-pt-role="xray-under-shade"]'),
    xraySpecular: el.querySelector<SVGPathElement>('[data-pt-role="xray-specular"]'),
    xrayFold: el.querySelector<SVGPathElement>('[data-pt-role="xray-fold"]'),
    xrayDuct: el.querySelector<SVGPathElement>('[data-pt-role="xray-duct"]'),
    xrayDuctFlow: el.querySelector<SVGPathElement>('[data-pt-role="xray-duct-flow"]'),
    xrayGloss: el.querySelector<SVGEllipseElement>('[data-pt-role="xray-gloss"]'),
    tipGroup: el.querySelector<SVGGElement>(".pt-jiggle-tip"),
    lastDx: Number.NaN,
    lastDy: Number.NaN,
    lastWx: Number.NaN,
    lastWy: Number.NaN,
    lastSq: Number.NaN,
  };
}

function getOrCreateMaleRig(el: SVGElement, kind: string): MaleGenitalElasticRig | null {
  if (kind !== "penis" && kind !== "scrotum" && kind !== "testis-l" && kind !== "testis-r") return null;
  const svg = el.closest("svg") as SVGSVGElement | null;
  if (!svg) return null;
  const existing = MALE_RIGS.get(svg);
  if (existing) return existing;
  const fleshSac = svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-sac"]');
  if (!fleshSac) return null;
  const rawSemen = Number(svg.getAttribute("data-pt-semen-pct"));
  const artwork = svg.closest(".pt-artwork") ?? svg;
  const rig: MaleGenitalElasticRig = {
    svg,
    semenPct: Number.isFinite(rawSemen) ? rawSemen : 50,
    penis: null,
    scrotum: null,
    testisL: null,
    testisR: null,
    fleshSac,
    fleshSacCleft: svg.querySelector<SVGEllipseElement>('[data-pt-role="male-flesh-sac-cleft"]'),
    fleshRaphe: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-raphe"]'),
    fleshLobeL: svg.querySelector<SVGEllipseElement>('[data-pt-role="male-flesh-lobe-l"]'),
    fleshLobeR: svg.querySelector<SVGEllipseElement>('[data-pt-role="male-flesh-lobe-r"]'),
    fleshRootBridge: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-root-bridge"]'),
    fleshRootShadow: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-root-shadow"]'),
    fleshShaftShadow: artwork.querySelector<SVGEllipseElement>('[data-pt-role="male-flesh-shaft-shadow"]'),
    fleshShaft: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-shaft"]'),
    fleshShaftGleam: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-shaft-gleam"]'),
    fleshShaftVein: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-shaft-vein"]'),
    fleshShaftVeinTint: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-shaft-vein-tint"]'),
    fleshPrepuce: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-prepuce"]'),
    fleshSulcus: svg.querySelector<SVGPathElement>('[data-pt-role="male-flesh-sulcus"]'),
    fleshGlansGroup: svg.querySelector<SVGGElement>('[data-pt-role="male-flesh-glans"]'),
    xraySac: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-sac"]'),
    xrayRaphe: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-raphe"]'),
    xraySacGleam: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-sac-gleam"]'),
    xrayVas: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-vas"]'),
    xrayVasPulse: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-vas-pulse"]'),
    xrayTestisL: svg.querySelector<SVGGElement>('[data-pt-role="male-xray-testis-l"]'),
    xrayTestisR: svg.querySelector<SVGGElement>('[data-pt-role="male-xray-testis-r"]'),
    xrayRootShadow: svg.querySelector<SVGEllipseElement>('[data-pt-role="male-xray-root-shadow"]'),
    xrayShaft: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-shaft"]'),
    xrayUrethra: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-urethra"]'),
    xrayVasPulseShaft: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-vas-pulse-shaft"]'),
    xrayShaftGleam: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-shaft-gleam"]'),
    xrayShaftVein: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-shaft-vein"]'),
    xrayShaftVeinGloss: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-shaft-vein-gloss"]'),
    xraySulcus: svg.querySelector<SVGPathElement>('[data-pt-role="male-xray-sulcus"]'),
    xrayGlansGroup: svg.querySelector<SVGGElement>('[data-pt-role="male-xray-glans"]'),
  };
  MALE_RIGS.set(svg, rig);
  return rig;
}

function getOrCreateGlutesRig(el: SVGElement, kind: string): GlutesElasticRig | null {
  if (kind !== "glute-l" && kind !== "glute-r" && kind !== "rosette") return null;
  const svg = el.closest("svg") as SVGSVGElement | null;
  if (!svg) return null;
  const existing = GLUTES_RIGS.get(svg);
  if (existing) return existing;
  const leftCrease = svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-crease"]');
  if (!leftCrease) return null;
  const frame: "fem" | "masc" = svg.getAttribute("data-pt-frame") === "masc" ? "masc" : "fem";
  const penetrated = svg.getAttribute("data-pt-penetrated") === "1";
  const artwork = svg.closest(".pt-artwork") ?? svg;
  const rig: GlutesElasticRig = {
    svg,
    frame,
    penetrated,
    leftState: null,
    rightState: null,
    rosetteState: null,
    bodyClip: artwork.querySelector<SVGPathElement>('[data-pt-role="glute-body-clip"]'),
    bodyBase: artwork.querySelector<SVGPathElement>('[data-pt-role="glute-body-base"]'),
    bodyVert: artwork.querySelector<SVGPathElement>('[data-pt-role="glute-body-vert"]'),
    xrayBody: artwork.querySelector<SVGPathElement>('[data-pt-role="glute-xray-body"]'),
    left: {
      cheekClip: artwork.querySelector<SVGPathElement>('[data-pt-glute-clip="left"]'),
      cheekBody: svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-body"]'),
      cheekBodyVert: svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-body-v"]'),
      dome: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-l-dome"]'),
      sheen: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-l-sheen"]'),
      rimSheen: svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-rim-sheen"]'),
      hipDip: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-l-hipdip"]'),
      cleftShade: svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-cleft-shade"]'),
      underCheek: svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-under"]'),
      crease: leftCrease,
      hamstringShadow: svg.querySelector<SVGPathElement>('[data-pt-role="glute-l-hamshadow"]'),
    },
    right: {
      cheekClip: artwork.querySelector<SVGPathElement>('[data-pt-glute-clip="right"]'),
      cheekBody: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-body"]'),
      cheekBodyVert: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-body-v"]'),
      dome: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-r-dome"]'),
      sheen: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-r-sheen"]'),
      rimSheen: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-rim-sheen"]'),
      hipDip: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-r-hipdip"]'),
      cleftShade: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-cleft-shade"]'),
      underCheek: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-under"]'),
      crease: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-crease"]'),
      hamstringShadow: svg.querySelector<SVGPathElement>('[data-pt-role="glute-r-hamshadow"]'),
    },
    cleftHollow: svg.querySelector<SVGEllipseElement>('[data-pt-role="glute-cleft-hollow"]'),
    cleftLine: svg.querySelector<SVGPathElement>('[data-pt-role="glute-cleft-line"]'),
    rosetteBlush: svg.querySelector<SVGEllipseElement>('[data-pt-role="rosette-blush"]'),
    rosetteHalo: svg.querySelector<SVGEllipseElement>('[data-pt-role="rosette-halo"]'),
    rosettePleats: svg.querySelector<SVGPathElement>('[data-pt-role="rosette-pleats"]'),
    rosetteCore: svg.querySelector<SVGEllipseElement>('[data-pt-role="rosette-core"]'),
    rosetteCavity: svg.querySelector<SVGEllipseElement>('[data-pt-role="rosette-cavity"]'),
    veilLeft: svg.querySelector<SVGEllipseElement>('[data-pt-role="rosette-veil-l"]'),
    veilRight: svg.querySelector<SVGEllipseElement>('[data-pt-role="rosette-veil-r"]'),
    cuffOuter: svg.querySelector<SVGPathElement>('[data-pt-role="rosette-cuff-outer"]'),
    cuffMid: svg.querySelector<SVGPathElement>('[data-pt-role="rosette-cuff-mid"]'),
    cuffHighlight: svg.querySelector<SVGPathElement>('[data-pt-role="rosette-cuff-hi"]'),
  };
  GLUTES_RIGS.set(svg, rig);
  return rig;
}

function createVulvaElasticRig(el: SVGElement, kind: string): VulvaElasticRig | null {
  if (kind !== "vulva") return null;
  const labiaMajL = el.querySelector<SVGPathElement>('[data-pt-role="vulva-labia-maj-l"]');
  if (!labiaMajL) return null;
  const svg = el.closest("svg");
  const variant: "womb" | "bladder" = el.getAttribute("data-pt-variant") === "bladder" ? "bladder" : "womb";
  const penetrated = el.getAttribute("data-pt-penetrated") === "1";
  return {
    variant,
    penetrated,
    mons: el.querySelector<SVGEllipseElement>('[data-pt-role="vulva-mons"]'),
    hollow: el.querySelector<SVGEllipseElement>('[data-pt-role="vulva-hollow"]'),
    labiaMajL,
    labiaMajR: el.querySelector<SVGPathElement>('[data-pt-role="vulva-labia-maj-r"]'),
    labiaMinL: el.querySelector<SVGPathElement>('[data-pt-role="vulva-labia-min-l"]'),
    labiaMinR: el.querySelector<SVGPathElement>('[data-pt-role="vulva-labia-min-r"]'),
    labiaMinClosed: el.querySelector<SVGPathElement>('[data-pt-role="vulva-labia-min-closed"]'),
    hood: el.querySelector<SVGPathElement>('[data-pt-role="vulva-hood"]'),
    clit: el.querySelector<SVGEllipseElement>('[data-pt-role="vulva-clit"]'),
    clitHi: el.querySelector<SVGCircleElement>('[data-pt-role="vulva-clit-hi"]'),
    cleftLine: el.querySelector<SVGPathElement>('[data-pt-role="vulva-cleft-line"]'),
    cleftSheen: el.querySelector<SVGPathElement>('[data-pt-role="vulva-cleft-sheen"]'),
    entryCavity: el.querySelector<SVGEllipseElement>('[data-pt-role="vulva-entry-cavity"]'),
    cuffOuter: svg?.querySelector<SVGPathElement>('[data-pt-role="vulva-cuff-outer"]') || null,
    cuffMid: svg?.querySelector<SVGPathElement>('[data-pt-role="vulva-cuff-mid"]') || null,
    cuffHi: svg?.querySelector<SVGPathElement>('[data-pt-role="vulva-cuff-hi"]') || null,
    lastDx: Number.NaN,
    lastDy: Number.NaN,
    lastWx: Number.NaN,
    lastWy: Number.NaN,
    lastSq: Number.NaN,
  };
}

function createBladderPhallusElasticRig(el: SVGElement, kind: string): BladderPhallusElasticRig | null {
  if (kind !== "bladder-phallus") return null;
  const fleshShaftBase = el.querySelector<SVGPathElement>('[data-pt-role="bphallus-flesh-shaft-base"]');
  if (!fleshShaftBase) return null;
  const svg = el.closest("svg");
  const anatomy: "male" | "futanari" = el.getAttribute("data-pt-anatomy") === "futanari" ? "futanari" : "male";
  return {
    anatomy,
    fleshShaftBase,
    fleshShaftRoot: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-flesh-shaft-root"]'),
    fleshRootFlanks: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-flesh-flanks"]'),
    fleshGleam: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-flesh-gleam"]'),
    fleshVein: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-flesh-vein"]'),
    fleshVeinTint: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-flesh-vein-tint"]'),
    fleshGlansGroup: el.querySelector<SVGGElement>('[data-pt-role="bphallus-flesh-glans"]'),
    fleshScrotum: svg?.querySelector<SVGPathElement>('[data-pt-role="bscrotum-flesh-sac"]') || null,
    fleshScrotumRaphe: svg?.querySelector<SVGPathElement>('[data-pt-role="bscrotum-flesh-raphe"]') || null,
    fleshScrotumLobeL: svg?.querySelector<SVGEllipseElement>('[data-pt-role="bscrotum-flesh-lobe-l"]') || null,
    fleshScrotumLobeR: svg?.querySelector<SVGEllipseElement>('[data-pt-role="bscrotum-flesh-lobe-r"]') || null,
    xrayShaft: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-xray-shaft"]'),
    xrayGleam: el.querySelector<SVGPathElement>('[data-pt-role="bphallus-xray-gleam"]'),
    xrayGlansGroup: el.querySelector<SVGGElement>('[data-pt-role="bphallus-xray-glans"]'),
    lastDx: Number.NaN,
    lastDy: Number.NaN,
    lastWx: Number.NaN,
    lastWy: Number.NaN,
    lastSq: Number.NaN,
  };
}

function applyElasticBreastDeform(s: JiggleSpringState, refs: BreastElasticRefs, reset = false): void {
  const dx = reset ? 0 : s.x;
  const dy = reset ? 0 : s.y;
  const wx = reset ? 0 : s.waveX;
  const wy = reset ? 0 : s.waveY;
  const sq = reset ? 0 : s.sq;
  const skipPaths =
    !reset
    && !s.grabbed
    && Math.abs(dx - refs.lastDx) < 0.012
    && Math.abs(dy - refs.lastDy) < 0.012
    && Math.abs(wx - refs.lastWx) < 0.012
    && Math.abs(wy - refs.lastWy) < 0.012
    && Math.abs(sq - refs.lastSq) < 0.0008;

  const st = computeBreastSideElastic(refs.side, refs.xS, refs.yS, dx, dy, sq, wx, wy);

  if (!skipPaths) {
    refs.lastDx = dx;
    refs.lastDy = dy;
    refs.lastWx = wx;
    refs.lastWy = wy;
    refs.lastSq = sq;

    refs.fleshClipPath?.setAttribute("d", st.bodyPath);
    refs.fleshBodyBase?.setAttribute("d", st.bodyPath);
    refs.fleshBodyVert?.setAttribute("d", st.bodyPath);
    refs.fleshUnderShade?.setAttribute("d", st.underShadePath);
    if (refs.fleshUnderShade) {
      refs.fleshUnderShade.style.opacity = reset ? "" : String(st.underShadeOpacity);
    }
    refs.fleshCleavageShade?.setAttribute("d", st.cleavageShadePath);
    if (refs.fleshCleavageShade) {
      refs.fleshCleavageShade.style.opacity = reset ? "" : String(st.cleavageOpacity);
    }
    refs.fleshRim?.setAttribute("d", st.rimPath);
    if (refs.fleshRim) {
      refs.fleshRim.style.opacity = reset ? "" : String(st.rimOpacity);
    }
    refs.fleshAxilla?.setAttribute("d", st.axillaPath);
    refs.fleshCast?.setAttribute("d", st.castPath);
    if (refs.fleshCast) {
      refs.fleshCast.style.opacity = reset ? "" : String(st.castOpacity);
    }
    refs.fleshVein?.setAttribute("d", st.veinPath);
    setEllipseCoords(refs.fleshDome, st.domeX, st.domeY, st.domeRX, st.domeRY);
    setEllipseCoords(refs.fleshSheen, st.sheenX, st.sheenY, st.sheenRX, st.sheenRY);
    if (refs.fleshSheen) {
      refs.fleshSheen.style.opacity = reset ? "" : String(st.sheenOpacity);
    }
    setEllipseCoords(refs.fleshBlush, st.apexX, st.areolaY);

    refs.xrayClipPath?.setAttribute("d", st.bodyPath);
    refs.xrayVol?.setAttribute("d", st.bodyPath);
    refs.xrayContour?.setAttribute("d", st.xrayContourPath);
    refs.xrayUnderShade?.setAttribute("d", st.underShadePath);
    refs.xraySpecular?.setAttribute("d", st.xraySpecularPath);
    refs.xrayFold?.setAttribute("d", st.xrayFoldPath);
    refs.xrayDuct?.setAttribute("d", st.xrayDuctPath);
    refs.xrayDuctFlow?.setAttribute("d", st.xrayDuctPath);
    setEllipseCoords(refs.xrayGloss, st.sheenX, st.sheenY);
  }

  if (refs.tipGroup) {
    if (reset) {
      refs.tipGroup.style.transform = "";
      refs.tipGroup.style.transformOrigin = "";
    } else {
      const dApexX = st.apexX - refs.restApexX + s.tipX * 0.65;
      const dApexY = st.areolaY - refs.restAreolaY + s.tipY * 0.65;
      const perspX = Math.max(0.84, 1 - Math.abs(dx) * 0.012);
      const perspY = Math.max(0.84, 1 - Math.abs(dy) * 0.011);
      refs.tipGroup.style.transformOrigin = `${refs.restApexX}px ${refs.restAreolaY}px`;
      refs.tipGroup.style.transform = `translate3d(${dApexX.toFixed(2)}px, ${dApexY.toFixed(2)}px, 0) rotate(${st.nippleTiltDeg.toFixed(2)}deg) scale(${perspX.toFixed(3)}, ${perspY.toFixed(3)})`;
    }
  }
}

function flushMaleRig(rig: MaleGenitalElasticRig, forceReset = false): void {
  const st = computeMaleGenitalElastic(
    deflectionOf(rig.penis, forceReset),
    deflectionOf(rig.scrotum, forceReset),
    deflectionOf(rig.testisL, forceReset),
    deflectionOf(rig.testisR, forceReset),
    rig.semenPct,
  );

  rig.fleshSac?.setAttribute("d", st.fleshSacPath);
  setEllipseCoords(rig.fleshSacCleft, st.fleshSacCleftX, st.fleshSacCleftY, undefined, st.fleshSacCleftRY);
  rig.fleshRaphe?.setAttribute("d", st.fleshRaphePath);
  if (rig.fleshLobeL) {
    setEllipseCoords(rig.fleshLobeL, st.fleshLobeLX, st.fleshLobeLY, st.fleshLobeLRX, st.fleshLobeLRY);
    rig.fleshLobeL.setAttribute("transform", `rotate(${fmtCoord(st.fleshLobeLRot)} ${fmtCoord(st.fleshLobeLX)} ${fmtCoord(st.fleshLobeLY)})`);
  }
  if (rig.fleshLobeR) {
    setEllipseCoords(rig.fleshLobeR, st.fleshLobeRX, st.fleshLobeRY, st.fleshLobeRRX, st.fleshLobeRRY);
    rig.fleshLobeR.setAttribute("transform", `rotate(${fmtCoord(st.fleshLobeRRot)} ${fmtCoord(st.fleshLobeRX)} ${fmtCoord(st.fleshLobeRY)})`);
  }
  rig.fleshRootBridge?.setAttribute("d", st.fleshRootBridgePath);
  rig.fleshRootShadow?.setAttribute("d", st.fleshRootShadowPath);
  setEllipseCoords(rig.fleshShaftShadow, st.fleshShaftShadowX, st.fleshShaftShadowY);
  rig.fleshShaft?.setAttribute("d", st.fleshShaftPath);
  rig.fleshShaftGleam?.setAttribute("d", st.fleshShaftGleamPath);
  rig.fleshShaftVein?.setAttribute("d", st.fleshShaftVeinPath);
  rig.fleshShaftVeinTint?.setAttribute("d", st.fleshShaftVeinTintPath);
  rig.fleshPrepuce?.setAttribute("d", st.fleshPrepucePath);
  rig.fleshSulcus?.setAttribute("d", st.fleshSulcusPath);

  const tipX = forceReset ? 0 : (rig.penis?.tipX || 0) * 0.36;
  const tipY = forceReset ? 0 : (rig.penis?.tipY || 0) * 0.36;
  const isRest = forceReset || (
    Math.abs(st.fleshGlansTx) < 0.01 && Math.abs(st.fleshGlansTy) < 0.01
    && Math.abs(st.fleshGlansRot) < 0.02 && Math.abs(tipX) < 0.01 && Math.abs(tipY) < 0.01
  );
  if (rig.fleshGlansGroup) {
    if (isRest) {
      rig.fleshGlansGroup.style.transform = "";
      rig.fleshGlansGroup.style.transformOrigin = "";
    } else {
      rig.fleshGlansGroup.style.transformOrigin = "50px 42.4px";
      rig.fleshGlansGroup.style.transform = `translate3d(${(st.fleshGlansTx + tipX).toFixed(2)}px, ${(st.fleshGlansTy + tipY).toFixed(2)}px, 0) rotate(${st.fleshGlansRot.toFixed(2)}deg)`;
    }
  }

  // X-Ray layer updates
  rig.xraySac?.setAttribute("d", st.xraySacPath);
  rig.xrayRaphe?.setAttribute("d", st.xrayRaphePath);
  rig.xraySacGleam?.setAttribute("d", st.xraySacGleamPath);
  rig.xrayVas?.setAttribute("d", st.xrayVasPath);
  rig.xrayVasPulse?.setAttribute("d", st.xrayVasPath);
  if (rig.xrayTestisL) {
    if (forceReset || (Math.abs(st.xrayTestisLTx) < 0.01 && Math.abs(st.xrayTestisLTy) < 0.01 && Math.abs(st.xrayTestisLRot) < 0.02)) {
      rig.xrayTestisL.style.transform = "";
      rig.xrayTestisL.style.transformOrigin = "";
    } else {
      rig.xrayTestisL.style.transformOrigin = "32px 108px";
      rig.xrayTestisL.style.transform = `translate3d(${st.xrayTestisLTx.toFixed(2)}px, ${st.xrayTestisLTy.toFixed(2)}px, 0) rotate(${st.xrayTestisLRot.toFixed(2)}deg)`;
    }
  }
  if (rig.xrayTestisR) {
    if (forceReset || (Math.abs(st.xrayTestisRTx) < 0.01 && Math.abs(st.xrayTestisRTy) < 0.01 && Math.abs(st.xrayTestisRRot) < 0.02)) {
      rig.xrayTestisR.style.transform = "";
      rig.xrayTestisR.style.transformOrigin = "";
    } else {
      rig.xrayTestisR.style.transformOrigin = "68px 108px";
      rig.xrayTestisR.style.transform = `translate3d(${st.xrayTestisRTx.toFixed(2)}px, ${st.xrayTestisRTy.toFixed(2)}px, 0) rotate(${st.xrayTestisRRot.toFixed(2)}deg)`;
    }
  }
  setEllipseCoords(rig.xrayRootShadow, st.xrayRootShadowX, st.xrayRootShadowY);
  rig.xrayShaft?.setAttribute("d", st.xrayShaftPath);
  rig.xrayUrethra?.setAttribute("d", st.xrayUrethraPath);
  rig.xrayVasPulseShaft?.setAttribute("d", st.xrayVasPulseShaftPath);
  rig.xrayShaftGleam?.setAttribute("d", st.xrayShaftGleamPath);
  rig.xrayShaftVein?.setAttribute("d", st.xrayShaftVeinPath);
  rig.xrayShaftVeinGloss?.setAttribute("d", st.xrayShaftVeinGlossPath);
  rig.xraySulcus?.setAttribute("d", st.xraySulcusPath);
  if (rig.xrayGlansGroup) {
    if (forceReset || (Math.abs(st.xrayGlansTx) < 0.01 && Math.abs(st.xrayGlansTy) < 0.01 && Math.abs(st.xrayGlansRot) < 0.02 && Math.abs(tipX) < 0.01 && Math.abs(tipY) < 0.01)) {
      rig.xrayGlansGroup.style.transform = "";
      rig.xrayGlansGroup.style.transformOrigin = "";
    } else {
      rig.xrayGlansGroup.style.transformOrigin = "50px 28px";
      rig.xrayGlansGroup.style.transform = `translate3d(${(st.xrayGlansTx + tipX).toFixed(2)}px, ${(st.xrayGlansTy + tipY).toFixed(2)}px, 0) rotate(${st.xrayGlansRot.toFixed(2)}deg)`;
    }
  }
}

function flushGlutesRig(rig: GlutesElasticRig, forceReset = false): void {
  const baseL = deflectionOf(rig.leftState, forceReset);
  const baseR = deflectionOf(rig.rightState, forceReset);
  const ros = deflectionOf(rig.rosetteState, forceReset);
  // Rosette squeeze/parting couples symmetrically into inner cheeks
  const rosSpread = ros.sq * -6.5;
  const leftIn: SoftBodyDeflection = rosSpread === 0 && ros.dy === 0
    ? baseL
    : { dx: baseL.dx - rosSpread, dy: baseL.dy + ros.dy * 0.35, wx: baseL.wx, wy: baseL.wy, sq: baseL.sq + ros.sq * 0.45 };
  const rightIn: SoftBodyDeflection = rosSpread === 0 && ros.dy === 0
    ? baseR
    : { dx: baseR.dx + rosSpread, dy: baseR.dy + ros.dy * 0.35, wx: baseR.wx, wy: baseR.wy, sq: baseR.sq + ros.sq * 0.45 };

  const st = computeGlutesElastic(rig.frame, leftIn, rightIn, rig.penetrated);

  rig.bodyClip?.setAttribute("d", st.bodySilhouettePath);
  rig.bodyBase?.setAttribute("d", st.bodySilhouettePath);
  rig.bodyVert?.setAttribute("d", st.bodySilhouettePath);
  rig.xrayBody?.setAttribute("d", st.xraySilhouettePath);

  const applyCheek = (dom: GluteCheekDomRefs, cheek: typeof st.left) => {
    dom.cheekClip?.setAttribute("d", cheek.cheekBodyPath);
    dom.cheekBody?.setAttribute("d", cheek.cheekBodyPath);
    dom.cheekBodyVert?.setAttribute("d", cheek.cheekBodyPath);
    if (dom.dome) {
      setEllipseCoords(dom.dome, cheek.domeCX, cheek.domeCY, cheek.domeRX, cheek.domeRY);
      dom.dome.setAttribute("transform", `rotate(${fmtCoord(cheek.domeTilt)} ${fmtCoord(cheek.domeCX)} ${fmtCoord(cheek.domeCY)})`);
    }
    if (dom.sheen) {
      setEllipseCoords(dom.sheen, cheek.sheenCX, cheek.sheenCY, cheek.sheenRX, cheek.sheenRY);
      dom.sheen.style.opacity = forceReset ? "" : String(cheek.sheenOpacity);
    }
    if (dom.rimSheen) {
      dom.rimSheen.setAttribute("d", cheek.rimSheenPath);
      dom.rimSheen.style.opacity = forceReset ? "" : String(cheek.rimSheenOpacity);
    }
    if (dom.hipDip) {
      setEllipseCoords(dom.hipDip, cheek.hipDipCX, cheek.hipDipCY);
    }
    if (dom.cleftShade) {
      dom.cleftShade.setAttribute("d", cheek.cleftShadePath);
      dom.cleftShade.style.opacity = forceReset ? "" : String(cheek.cleftShadeOpacity);
    }
    if (dom.underCheek) {
      dom.underCheek.setAttribute("d", cheek.underCheekPath);
      dom.underCheek.style.opacity = forceReset ? "" : String(cheek.underCheekOpacity);
    }
    if (dom.crease) {
      dom.crease.setAttribute("d", cheek.creasePath);
      dom.crease.style.opacity = forceReset ? "" : String(cheek.creaseOpacity);
      dom.crease.setAttribute("stroke-width", fmtCoord(cheek.creaseWidth));
    }
    if (dom.hamstringShadow) {
      dom.hamstringShadow.setAttribute("d", cheek.hamstringShadowPath);
      dom.hamstringShadow.style.opacity = forceReset ? "" : String(cheek.hamstringShadowOpacity);
    }
  };

  applyCheek(rig.left, st.left);
  applyCheek(rig.right, st.right);

  if (rig.cleftHollow) {
    rig.cleftHollow.setAttribute("cx", fmtCoord(st.cleftHollowX));
    rig.cleftHollow.setAttribute("rx", fmtCoord(st.cleftHollowRX));
  }
  if (rig.cleftLine) {
    rig.cleftLine.setAttribute("d", st.cleftLinePath);
    rig.cleftLine.style.opacity = forceReset ? "" : String(st.cleftLineOpacity);
  }

  setEllipseCoords(rig.rosetteBlush, st.rosetteX, st.rosetteY, st.rosetteBlushRX, st.rosetteBlushRY);
  setEllipseCoords(rig.rosetteHalo, st.rosetteX, st.rosetteY, st.rosetteHaloRX, st.rosetteHaloRY);
  rig.rosettePleats?.setAttribute("d", st.rosettePleatsPath);
  setEllipseCoords(rig.rosetteCore, st.rosetteX, st.rosetteY, st.rosetteCoreRX, st.rosetteCoreRY);
  setEllipseCoords(rig.rosetteCavity, st.rosetteX, st.rosetteY + 1.3, st.rosetteCavityRX, st.rosetteCavityRY);
  if (rig.veilLeft) {
    rig.veilLeft.setAttribute("cx", fmtCoord(st.veilLeftX));
    rig.veilLeft.style.opacity = forceReset ? "" : String(st.veilOpacity);
  }
  if (rig.veilRight) {
    rig.veilRight.setAttribute("cx", fmtCoord(st.veilRightX));
    rig.veilRight.style.opacity = forceReset ? "" : String(st.veilOpacity);
  }
  rig.cuffOuter?.setAttribute("d", st.cuffOuterPath);
  rig.cuffMid?.setAttribute("d", st.cuffMidPath);
  rig.cuffHighlight?.setAttribute("d", st.cuffHighlightPath);
}

function applyElasticVulvaDeform(s: JiggleSpringState, rig: VulvaElasticRig, reset = false): void {
  const dx = reset ? 0 : s.x;
  const dy = reset ? 0 : s.y;
  const wx = reset ? 0 : s.waveX;
  const wy = reset ? 0 : s.waveY;
  const sq = reset ? 0 : s.sq;
  if (
    !reset
    && !s.grabbed
    && Math.abs(dx - rig.lastDx) < 0.012
    && Math.abs(dy - rig.lastDy) < 0.012
    && Math.abs(wx - rig.lastWx) < 0.012
    && Math.abs(wy - rig.lastWy) < 0.012
    && Math.abs(sq - rig.lastSq) < 0.0008
  ) {
    return;
  }
  rig.lastDx = dx;
  rig.lastDy = dy;
  rig.lastWx = wx;
  rig.lastWy = wy;
  rig.lastSq = sq;

  const st = computeVulvaElastic(rig.variant, { dx, dy, wx, wy, sq }, rig.penetrated);
  setEllipseCoords(rig.mons, st.monsCX, st.monsCY, st.monsRX, st.monsRY);
  setEllipseCoords(rig.hollow, st.hollowCX, st.hollowCY, st.hollowRX);
  rig.labiaMajL?.setAttribute("d", st.labiaMajLeftPath);
  rig.labiaMajR?.setAttribute("d", st.labiaMajRightPath);
  rig.labiaMinL?.setAttribute("d", st.labiaMinLeftPath);
  rig.labiaMinR?.setAttribute("d", st.labiaMinRightPath);
  rig.labiaMinClosed?.setAttribute("d", st.labiaMinClosedPath);
  rig.hood?.setAttribute("d", st.hoodPath);
  setEllipseCoords(rig.clit, st.clitCX, st.clitCY);
  if (rig.clitHi) {
    rig.clitHi.setAttribute("cx", fmtCoord(st.clitHiCX));
    rig.clitHi.setAttribute("cy", fmtCoord(st.clitHiCY));
  }
  rig.cleftLine?.setAttribute("d", st.cleftLinePath);
  rig.cleftSheen?.setAttribute("d", st.cleftSheenPath);
  setEllipseCoords(rig.entryCavity, st.entryCavityCX, st.entryCavityCY, st.entryCavityRX);
  rig.cuffOuter?.setAttribute("d", st.cuffOuterPath);
  rig.cuffMid?.setAttribute("d", st.cuffMidPath);
  rig.cuffHi?.setAttribute("d", st.cuffHiPath);
}

function applyElasticBladderPhallusDeform(
  s: JiggleSpringState,
  rig: BladderPhallusElasticRig,
  reset = false,
): void {
  const dx = reset ? 0 : s.x;
  const dy = reset ? 0 : s.y;
  const wx = reset ? 0 : s.waveX;
  const wy = reset ? 0 : s.waveY;
  const sq = reset ? 0 : s.sq;
  const skipPaths =
    !reset
    && !s.grabbed
    && Math.abs(dx - rig.lastDx) < 0.012
    && Math.abs(dy - rig.lastDy) < 0.012
    && Math.abs(wx - rig.lastWx) < 0.012
    && Math.abs(wy - rig.lastWy) < 0.012
    && Math.abs(sq - rig.lastSq) < 0.0008;

  const st = computeBladderPhallusElastic(rig.anatomy, { dx, dy, wx, wy, sq });
  if (!skipPaths) {
    rig.lastDx = dx;
    rig.lastDy = dy;
    rig.lastWx = wx;
    rig.lastWy = wy;
    rig.lastSq = sq;

    rig.fleshShaftBase?.setAttribute("d", st.fleshShaftPath);
    rig.fleshShaftRoot?.setAttribute("d", st.fleshShaftPath);
    rig.fleshRootFlanks?.setAttribute("d", st.fleshRootFlanksPath);
    rig.fleshGleam?.setAttribute("d", st.fleshGleamPath);
    rig.fleshVein?.setAttribute("d", st.fleshVeinPath);
    rig.fleshVeinTint?.setAttribute("d", st.fleshVeinTintPath);

    rig.fleshScrotum?.setAttribute("d", st.fleshScrotumPath);
    rig.fleshScrotumRaphe?.setAttribute("d", st.fleshScrotumRaphePath);
    if (rig.fleshScrotumLobeL) {
      setEllipseCoords(rig.fleshScrotumLobeL, st.fleshScrotumLobeLX, st.fleshScrotumLobeLY);
      rig.fleshScrotumLobeL.setAttribute("transform", `rotate(6 ${fmtCoord(st.fleshScrotumLobeLX)} ${fmtCoord(st.fleshScrotumLobeLY)})`);
    }
    if (rig.fleshScrotumLobeR) {
      setEllipseCoords(rig.fleshScrotumLobeR, st.fleshScrotumLobeRX, st.fleshScrotumLobeRY);
      rig.fleshScrotumLobeR.setAttribute("transform", `rotate(-6 ${fmtCoord(st.fleshScrotumLobeRX)} ${fmtCoord(st.fleshScrotumLobeRY)})`);
    }

    rig.xrayShaft?.setAttribute("d", st.xrayShaftPath);
    rig.xrayGleam?.setAttribute("d", st.xrayGleamPath);
  }

  const tipX = reset ? 0 : s.tipX * 0.35;
  const tipY = reset ? 0 : s.tipY * 0.35;
  const neckRestY = rig.anatomy === "futanari" ? 136.6 : 137.2;
  if (rig.fleshGlansGroup) {
    if (reset || (Math.abs(st.fleshGlansTx) < 0.01 && Math.abs(st.fleshGlansTy) < 0.01 && Math.abs(st.fleshGlansRot) < 0.02 && Math.abs(tipX) < 0.01 && Math.abs(tipY) < 0.01)) {
      rig.fleshGlansGroup.style.transform = "";
      rig.fleshGlansGroup.style.transformOrigin = "";
    } else {
      rig.fleshGlansGroup.style.transformOrigin = `50px ${neckRestY}px`;
      rig.fleshGlansGroup.style.transform = `translate3d(${(st.fleshGlansTx + tipX).toFixed(2)}px, ${(st.fleshGlansTy + tipY).toFixed(2)}px, 0) rotate(${st.fleshGlansRot.toFixed(2)}deg)`;
    }
  }
  if (rig.xrayGlansGroup) {
    if (reset || (Math.abs(st.xrayGlansTx) < 0.01 && Math.abs(st.xrayGlansTy) < 0.01 && Math.abs(st.xrayGlansRot) < 0.02 && Math.abs(tipX) < 0.01 && Math.abs(tipY) < 0.01)) {
      rig.xrayGlansGroup.style.transform = "";
      rig.xrayGlansGroup.style.transformOrigin = "";
    } else {
      rig.xrayGlansGroup.style.transformOrigin = "50px 137.4px";
      rig.xrayGlansGroup.style.transform = `translate3d(${(st.xrayGlansTx + tipX).toFixed(2)}px, ${(st.xrayGlansTy + tipY).toFixed(2)}px, 0) rotate(${st.xrayGlansRot.toFixed(2)}deg)`;
    }
  }
}

function getOrCreateJiggleState(el: SVGElement): JiggleSpringState | null {
  const existing = JIGGLE_STATES.get(el);
  if (existing) return existing;
  const kind = el.getAttribute("data-pt-jiggle") || "";
  const preset = JIGGLE_PRESETS[kind];
  if (!preset) return null;
  const rawMass = Number(el.getAttribute("data-pt-mass"));
  const mass = Number.isFinite(rawMass) && rawMass > 0.3 ? Math.max(0.5, Math.min(2.0, rawMass)) : 1;
  const originParts = (el.getAttribute("data-pt-origin") || "50 50").trim().split(/\s+/);
  const originX = Number(originParts[0]) || 50;
  const originY = Number(originParts[1]) || 50;
  const zone = el.closest(".pt-bio-zone") as HTMLElement | null;
  let zoneTensionRing: HTMLElement | null = null;
  if (zone) {
    zoneTensionRing = zone.querySelector<HTMLElement>(".pt-zone-tension-ring");
    if (!zoneTensionRing && typeof document !== "undefined") {
      zoneTensionRing = document.createElement("div");
      zoneTensionRing.className = "pt-zone-tension-ring";
      zoneTensionRing.setAttribute("aria-hidden", "true");
      zone.appendChild(zoneTensionRing);
    }
  }
  const breastRefs = createBreastElasticRefs(el, kind);
  const maleRig = getOrCreateMaleRig(el, kind);
  const glutesRig = getOrCreateGlutesRig(el, kind);
  const vulvaRig = createVulvaElasticRig(el, kind);
  const bladderPhallusRig = createBladderPhallusElasticRig(el, kind);
  const isSkinned = Boolean(breastRefs || maleRig || glutesRig || vulvaRig || bladderPhallusRig);

  const ownsLeaf = (node: Element) => node.closest(".pt-jiggle-part") === el;
  const fluidEls = Array.from(el.querySelectorAll<SVGElement>(".pt-jiggle-fluid")).filter(ownsLeaf);
  const tipEls = isSkinned
    ? []
    : Array.from(el.querySelectorAll<SVGElement>(".pt-jiggle-tip")).filter(ownsLeaf);
  const gleamRefs: GleamLeafRef[] = isSkinned
    ? []
    : Array.from(el.querySelectorAll<SVGElement>(".pt-jiggle-gleam"))
      .filter(ownsLeaf)
      .map((node) => {
        const svgTf = (node.getAttribute("transform") || "").trim();
        const rotMatch = svgTf.match(/^rotate\(\s*([+-]?\d*\.?\d+)[\s,]+([+-]?\d*\.?\d+)[\s,]+([+-]?\d*\.?\d+)\s*\)$/i);
        const baseSuffix = rotMatch
          ? ` translate(${rotMatch[2]}px, ${rotMatch[3]}px) rotate(${rotMatch[1]}deg) translate(${-Number(rotMatch[2])}px, ${-Number(rotMatch[3])}px)`
          : "";
        return { el: node, baseSuffix };
      });

  const state: JiggleSpringState = {
    el,
    root: el.closest(".pulse-tabbed-root") as HTMLElement | null,
    artwork: el.closest(".pt-artwork"),
    zone,
    zoneTensionRing,
    fluidEls,
    tipEls,
    gleamRefs,
    kind,
    preset,
    mass,
    originX,
    originY,
    x: 0,
    y: 0,
    rot: 0,
    sq: 0,
    skew: 0,
    vx: 0,
    vy: 0,
    vRot: 0,
    vSq: 0,
    vSkew: 0,
    waveX: 0,
    waveY: 0,
    vWaveX: 0,
    vWaveY: 0,
    slosh: 0,
    vSlosh: 0,
    tipX: 0,
    tipY: 0,
    vTipX: 0,
    vTipY: 0,
    tugX: 0,
    tugY: 0,
    grabbed: false,
    targetX: 0,
    targetY: 0,
    targetRot: 0,
    targetSq: 0,
    targetSkew: 0,
    breastRefs,
    maleRig,
    glutesRig,
    vulvaRig,
    bladderPhallusRig,
  };
  JIGGLE_STATES.set(el, state);

  // Register coupled rig slots so sibling parts always share live state
  if (maleRig) {
    if (kind === "penis") maleRig.penis = state;
    else if (kind === "scrotum") maleRig.scrotum = state;
    else if (kind === "testis-l") maleRig.testisL = state;
    else if (kind === "testis-r") maleRig.testisR = state;
  }
  if (glutesRig) {
    if (kind === "glute-l") glutesRig.leftState = state;
    else if (kind === "glute-r") glutesRig.rightState = state;
    else if (kind === "rosette") glutesRig.rosetteState = state;
  }

  return state;
}

function applyJiggleTransform(s: JiggleSpringState): void {
  const p = s.preset;
  if (s.breastRefs) {
    s.el.style.transform = "";
    applyElasticBreastDeform(s, s.breastRefs, false);
  } else if (s.maleRig) {
    s.el.style.transform = "";
    DIRTY_MALE_RIGS.add(s.maleRig);
  } else if (s.glutesRig) {
    s.el.style.transform = "";
    DIRTY_GLUTES_RIGS.add(s.glutesRig);
  } else if (s.vulvaRig) {
    s.el.style.transform = "";
    applyElasticVulvaDeform(s, s.vulvaRig, false);
  } else if (s.bladderPhallusRig) {
    s.el.style.transform = "";
    applyElasticBladderPhallusDeform(s, s.bladderPhallusRig, false);
  } else {
    const sx = 1 + s.sq;
    const sy = 1 / Math.max(0.74, sx);
    const skewStr = Math.abs(s.skew) > 0.04 ? ` skewX(${s.skew.toFixed(2)}deg)` : "";
    s.el.style.transformOrigin = `${s.originX}px ${s.originY}px`;
    s.el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${s.rot.toFixed(2)}deg)${skewStr} scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
  }

  const normX = Math.max(-1.35, Math.min(1.35, s.x / Math.max(1, p.maxX)));
  const normY = Math.max(-1.35, Math.min(1.35, s.y / Math.max(1, p.maxY)));
  const tension = Math.min(1, Math.hypot(normX, normY) * 0.76 + Math.abs(s.sq) * 1.6);

  if (s.zoneTensionRing && s.grabbed) {
    s.zoneTensionRing.style.opacity = Math.min(1, 0.28 + tension * 0.72).toFixed(3);
  }
  if (p.sloshGain > 0 && s.fluidEls.length > 0) {
    const fluidTf = `rotate(${s.slosh.toFixed(2)}deg) translateY(${(-Math.abs(s.slosh) * 0.07 + s.sq * 2.0).toFixed(2)}px)`;
    for (const fEl of s.fluidEls) {
      fEl.style.transform = fluidTf;
    }
  }
  if (p.tipGain > 0 && s.tipEls.length > 0) {
    const tipTf = `translate3d(${s.tipX.toFixed(2)}px, ${s.tipY.toFixed(2)}px, 0)`;
    for (const tEl of s.tipEls) {
      tEl.style.transform = tipTf;
    }
  }
  if (s.gleamRefs.length > 0) {
    const gx = (normX * -2.1).toFixed(2);
    const gy = (normY * -2.1).toFixed(2);
    for (const g of s.gleamRefs) {
      g.el.style.transform = `translate3d(${gx}px, ${gy}px, 0)${g.baseSuffix}`;
    }
  }
}

function clearJiggleTransform(s: JiggleSpringState): void {
  s.x = 0;
  s.y = 0;
  s.rot = 0;
  s.sq = 0;
  s.skew = 0;
  s.vx = 0;
  s.vy = 0;
  s.vRot = 0;
  s.vSq = 0;
  s.vSkew = 0;
  s.waveX = 0;
  s.waveY = 0;
  s.vWaveX = 0;
  s.vWaveY = 0;
  s.slosh = 0;
  s.vSlosh = 0;
  s.tipX = 0;
  s.tipY = 0;
  s.vTipX = 0;
  s.vTipY = 0;
  s.tugX = 0;
  s.tugY = 0;
  if (s.breastRefs) {
    applyElasticBreastDeform(s, s.breastRefs, true);
  } else if (s.maleRig) {
    DIRTY_MALE_RIGS.add(s.maleRig);
  } else if (s.glutesRig) {
    DIRTY_GLUTES_RIGS.add(s.glutesRig);
  } else if (s.vulvaRig) {
    applyElasticVulvaDeform(s, s.vulvaRig, true);
  } else if (s.bladderPhallusRig) {
    applyElasticBladderPhallusDeform(s, s.bladderPhallusRig, true);
  }
  s.el.classList.remove("is-jiggling");
  s.el.style.transform = "";
  for (const fEl of s.fluidEls) fEl.style.transform = "";
  for (const tEl of s.tipEls) tEl.style.transform = "";
  for (const g of s.gleamRefs) g.el.style.transform = "";
  if (s.zoneTensionRing) s.zoneTensionRing.style.opacity = "";
}

function stepJiggleLoop(now: number): void {
  const rawDt = jiggleLastTs ? (now - jiggleLastTs) / 1000 : 1 / 60;
  jiggleLastTs = now;
  const dt = Math.min(0.032, Math.max(0.004, rawDt));
  // Always 2 symplectic substeps so low-damping lush oscillations conserve crisp phase & amplitude
  const subSteps = 2;
  const h = dt / subSteps;

  DIRTY_MALE_RIGS.clear();
  DIRTY_GLUTES_RIGS.clear();

  for (const s of Array.from(ACTIVE_JIGGLES)) {
    if (!s.el.isConnected) {
      ACTIVE_JIGGLES.delete(s);
      continue;
    }
    if (!s.grabbed && (s.root?.classList.contains("is-offscreen") || s.artwork?.classList.contains("is-offscreen"))) {
      clearJiggleTransform(s);
      ACTIVE_JIGGLES.delete(s);
      continue;
    }
    const p = s.preset;
    const { stiffness: kScale, damping: dScale } = springMassScales(s.mass);
    const k = p.stiffness * kScale;
    const c = p.damping * dScale;
    const rk = p.rotStiffness * kScale;
    const rc = p.rotDamping * dScale;
    const sk = p.sqStiffness * kScale;
    const sc = p.sqDamping * dScale;

    for (let i = 0; i < subSteps; i += 1) {
      let ax: number;
      let ay: number;
      let aRot: number;
      let aSq: number;
      let aSkew: number;

      if (s.grabbed) {
        // High-response critically-damped cursor tether (~38ms settle) for instant finger/mouse tracking
        ax = (s.targetX - s.x) * 1180 - s.vx * 64;
        ay = (s.targetY - s.y) * 1180 - s.vy * 64;
        aRot = (s.targetRot - s.rot) * 920 - s.vRot * 58;
        aSq = (s.targetSq - s.sq) * 960 - s.vSq * 58;
        aSkew = (s.targetSkew - s.skew) * 920 - s.vSkew * 58;
      } else {
        const dispX = s.x - s.tugX;
        const dispY = s.y - s.tugY;
        // Gentle hyperelastic collagen stiffening: plush & free across normal bounce, smooth resistance at peak stretch
        const nx = dispX / Math.max(1, p.maxX);
        const ny = dispY / Math.max(1, p.maxY);
        const hyperK = strainStiffness(k, p.strainStiff, nx * nx + ny * ny);
        // Light velocity-adaptive damping preserves 3.5-5 lush oscillations after flick/release
        const speedNorm = Math.hypot(s.vx, s.vy) / 220;
        const viscC = c * (1 + Math.min(0.35, speedNorm * 0.25));

        const eqRot = s.tugX * p.rotFromX * 0.62 + s.tugY * p.rotFromY * 0.62;
        const eqSkew = softClamp(s.tugX * 0.55, p.maxSkew * 0.65);
        ax = -hyperK * dispX - viscC * s.vx;
        ay = -hyperK * dispY - viscC * s.vy;
        aRot = -rk * (s.rot - eqRot) - rc * s.vRot;
        // Poisson volume-conserving squash-and-stretch coupled continuously to vertical bounce acceleration!
        const poissonDrive = -ay * 0.0024 - s.vy * 0.008;
        aSq = -sk * s.sq - sc * s.vSq + poissonDrive;
        aSkew = -rk * 1.12 * (s.skew - eqSkew) - rc * 1.05 * s.vSkew;
      }

      s.vx += ax * h;
      s.vy += ay * h;
      s.vRot += aRot * h;
      s.vSq += aSq * h;
      s.vSkew += aSkew * h;

      s.x += s.vx * h;
      s.y += s.vy * h;
      s.rot += s.vRot * h;
      s.sq += s.vSq * h;
      s.skew += s.vSkew * h;

      // Expressive 2nd-mode surface wave / jelly ripple oscillator coupled to bulk acceleration
      if (p.waveGain > 0) {
        const driveScale = s.grabbed ? 0.24 : 0.60;
        const aWaveX = -p.waveStiff * s.waveX - p.waveDamp * s.vWaveX - ax * driveScale * p.waveGain;
        const aWaveY = -p.waveStiff * s.waveY - p.waveDamp * s.vWaveY - ay * driveScale * p.waveGain;
        s.vWaveX += aWaveX * h;
        s.vWaveY += aWaveY * h;
        s.waveX = softClamp(s.waveX + s.vWaveX * h, p.maxX * 0.68);
        s.waveY = softClamp(s.waveY + s.vWaveY * h, p.maxY * 0.68);
      }

      // Secondary internal liquid pendulum (sloshes during drag AND free bounce)
      if (p.sloshGain > 0) {
        const sloshDrive = (-ax * 0.34 - s.rot * 64) * p.sloshGain;
        const aSlosh = -86 * s.slosh - 2.3 * s.vSlosh + sloshDrive;
        s.vSlosh += aSlosh * h;
        s.slosh = softClamp(s.slosh + s.vSlosh * h, 17);
      }

      // Secondary lagging apex/tip/seed follow-through whip
      if (p.tipGain > 0) {
        const aTipX = -152 * s.tipX - 4.2 * s.vTipX - ax * 0.68 * p.tipGain;
        const aTipY = -152 * s.tipY - 4.2 * s.vTipY - ay * 0.70 * p.tipGain;
        s.vTipX += aTipX * h;
        s.vTipY += aTipY * h;
        s.tipX = softClamp(s.tipX + s.vTipX * h, 4.8);
        s.tipY = softClamp(s.tipY + s.vTipY * h, 5.2);
      }
    }

    if (!s.grabbed) {
      s.x = softClamp(s.x, p.maxX * 1.55);
      s.y = softClamp(s.y, p.maxY * 1.55);
      s.rot = softClamp(s.rot, p.maxRot * 1.55);
      s.sq = softClamp(s.sq, p.maxSq * 1.45);
      s.skew = softClamp(s.skew, p.maxSkew * 1.45);
    }

    if (s.grabbed) {
      applyJiggleTransform(s);
      continue;
    }

    const energy =
      Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.tugX) + Math.abs(s.tugY)
      + Math.abs(s.waveX) * 0.65 + Math.abs(s.waveY) * 0.65
      + Math.abs(s.rot) * 0.25 + Math.abs(s.skew) * 0.2 + Math.abs(s.sq) * 20
      + Math.abs(s.slosh) * 0.16 + Math.abs(s.tipX) + Math.abs(s.tipY)
      + (
        Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.vWaveX) * 0.35 + Math.abs(s.vWaveY) * 0.35
        + Math.abs(s.vRot) * 0.15 + Math.abs(s.vSq) * 8 + Math.abs(s.vSlosh) * 0.04
        + Math.abs(s.vTipX) * 0.1 + Math.abs(s.vTipY) * 0.1
      ) * 0.08;

    if (energy < 0.032) {
      clearJiggleTransform(s);
      ACTIVE_JIGGLES.delete(s);
    } else {
      applyJiggleTransform(s);
    }
  }

  // Flush coupled continuum rigs ONCE per active SVG per frame (zero redundant DOM writes)
  for (const rig of DIRTY_MALE_RIGS) {
    const anyActive =
      (rig.penis && ACTIVE_JIGGLES.has(rig.penis))
      || (rig.scrotum && ACTIVE_JIGGLES.has(rig.scrotum))
      || (rig.testisL && ACTIVE_JIGGLES.has(rig.testisL))
      || (rig.testisR && ACTIVE_JIGGLES.has(rig.testisR));
    flushMaleRig(rig, !anyActive);
  }
  for (const rig of DIRTY_GLUTES_RIGS) {
    const anyActive =
      (rig.leftState && ACTIVE_JIGGLES.has(rig.leftState))
      || (rig.rightState && ACTIVE_JIGGLES.has(rig.rightState))
      || (rig.rosetteState && ACTIVE_JIGGLES.has(rig.rosetteState));
    flushGlutesRig(rig, !anyActive);
  }

  if (ACTIVE_JIGGLES.size > 0) {
    jiggleRafId = window.requestAnimationFrame(stepJiggleLoop);
  } else {
    jiggleRafId = null;
    jiggleLastTs = 0;
  }
}

function ensureJiggleLoop(): void {
  if (jiggleRafId !== null || ACTIVE_JIGGLES.size === 0) return;
  jiggleLastTs = performance.now();
  jiggleRafId = window.requestAnimationFrame(stepJiggleLoop);
}

function impulseJigglePart(
  el: SVGElement | null,
  ivx: number,
  ivy: number,
  isq = 0,
  iRot?: number,
): void {
  if (!el || prefersReducedMotion()) return;
  const s = getOrCreateJiggleState(el);
  if (!s) return;
  const p = s.preset;
  s.vx = Math.max(-265, Math.min(265, s.vx + ivx));
  s.vy = Math.max(-265, Math.min(265, s.vy + ivy));
  const rotKick = iRot !== undefined ? iRot : ivx * p.rotFromX * 1.05 + ivy * p.rotFromY * 0.95;
  s.vRot = Math.max(-440, Math.min(440, s.vRot + rotKick));
  s.vSkew = Math.max(-180, Math.min(180, s.vSkew + ivx * 0.52));
  const sqKick = isq || (-ivy * 0.018 + Math.abs(ivx) * 0.009);
  s.vSq = Math.max(-6.4, Math.min(6.4, s.vSq + sqKick));
  if (p.waveGain > 0) {
    s.vWaveX = Math.max(-180, Math.min(180, s.vWaveX - ivx * 0.52 * p.waveGain));
    s.vWaveY = Math.max(-180, Math.min(180, s.vWaveY - ivy * 0.52 * p.waveGain));
  }
  if (p.sloshGain > 0) {
    s.vSlosh = Math.max(-280, Math.min(280, s.vSlosh - ivx * 2.1 * p.sloshGain));
  }
  if (!isContinuumSkinned(s)) s.el.classList.add("is-jiggling");
  ACTIVE_JIGGLES.add(s);
  ensureJiggleLoop();
}

function setNeighborTug(
  el: SVGElement | null,
  tx: number,
  ty: number,
  bucket: Set<JiggleSpringState>,
): void {
  if (!el || prefersReducedMotion()) return;
  const n = getOrCreateJiggleState(el);
  if (!n || n.grabbed) return;
  n.tugX = softClamp(tx, n.preset.maxX * 0.68);
  n.tugY = softClamp(ty, n.preset.maxY * 0.68);
  bucket.add(n);
  if (!isContinuumSkinned(n)) n.el.classList.add("is-jiggling");
  ACTIVE_JIGGLES.add(n);
  ensureJiggleLoop();
}

function applySympatheticDragTension(
  source: JiggleSpringState,
  bucket: Set<JiggleSpringState>,
): void {
  const svg = source.el.closest("svg");
  if (!svg) return;
  const { kind, targetX: tx, targetY: ty } = source;

  switch (kind) {
    case "breast-l":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), tx * 0.24, ty * 0.28, bucket);
      break;
    case "breast-r":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), tx * 0.24, ty * 0.28, bucket);
      break;
    case "glute-l":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), tx * 0.30, ty * 0.36, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), tx * 0.20, ty * 0.22, bucket);
      break;
    case "glute-r":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), tx * 0.30, ty * 0.36, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), tx * 0.20, ty * 0.22, bucket);
      break;
    case "rosette":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), -Math.abs(ty) * 0.34 + tx * 0.26, ty * 0.28, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), Math.abs(ty) * 0.34 + tx * 0.26, ty * 0.28, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), tx * 0.26, ty * 0.26, bucket);
      break;
    case "penis":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), tx * 0.32, ty * 0.38, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), tx * 0.20, ty * 0.24, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), tx * 0.20, ty * 0.24, bucket);
      break;
    case "scrotum":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), tx * 0.18, ty * 0.22, bucket);
      break;
    case "testis-l":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), tx * 0.32, ty * 0.28, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), tx * 0.32, ty * 0.34, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), tx * 0.14, ty * 0.18, bucket);
      break;
    case "testis-r":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), tx * 0.32, ty * 0.28, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), tx * 0.32, ty * 0.34, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), tx * 0.14, ty * 0.18, bucket);
      break;
    case "womb":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-l"]'), tx * 0.42, ty * 0.46, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-r"]'), tx * 0.42, ty * 0.46, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="vagina"]'), tx * 0.20, ty * 0.26, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), 0, ty * 0.24, bucket);
      break;
    case "ovary-l":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), tx * 0.24, ty * 0.26, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-r"]'), tx * 0.10, ty * 0.10, bucket);
      break;
    case "ovary-r":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), tx * 0.24, ty * 0.26, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-l"]'), tx * 0.10, ty * 0.10, bucket);
      break;
    case "vagina":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), tx * 0.24, ty * 0.28, bucket);
      break;
    case "vulva":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), tx * 0.14, ty * 0.24, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), tx * 0.12, ty * 0.22, bucket);
      break;
    case "vag-shaft":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), tx * 0.32, Math.min(0, ty) * 0.48 + ty * 0.14, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), tx * 0.18, ty * 0.26, bucket);
      break;
    case "anal":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), tx * 0.28, ty * 0.26, bucket);
      break;
    case "prostate":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="anal"]'), tx * 0.24, ty * 0.22, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), tx * 0.16, ty * 0.18, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), tx * 0.16, ty * 0.18, bucket);
      break;
    case "anal-shaft":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), -Math.abs(ty) * 0.22 + tx * 0.30, ty * 0.28, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), -Math.abs(ty) * 0.20 + tx * 0.18, ty * 0.24, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), Math.abs(ty) * 0.20 + tx * 0.18, ty * 0.24, bucket);
      break;
    case "bladder":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="kidney-l"]'), tx * 0.18, Math.max(0, ty) * 0.24, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="kidney-r"]'), tx * 0.18, Math.max(0, ty) * 0.24, bucket);
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder-phallus"]'), tx * 0.28, ty * 0.24, bucket);
      // Female pelvic floor feels subtle vertical pressure ONLY (zero lateral labia shift)
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), 0, ty * 0.16, bucket);
      break;
    case "bladder-phallus":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), tx * 0.22, ty * 0.26, bucket);
      break;
    case "kidney-l":
    case "kidney-r":
      setNeighborTug(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), tx * 0.22, ty * 0.24, bucket);
      break;
    default:
      break;
  }
}

function triggerSympatheticJiggle(
  sourceEl: SVGElement,
  kind: string,
  ivx: number,
  ivy: number,
  isq: number,
): void {
  const svg = sourceEl.closest("svg");
  const zone = sourceEl.closest(".pt-bio-zone");
  const page = sourceEl.closest(".pt-page");
  if (zone) {
    triggerZoneTransientClass(zone, "pt-fx-jiggle", 720);
  }
  if (!svg) return;

  switch (kind) {
    case "breast-l":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), ivx * 0.38, ivy * 0.44, isq * 0.36);
      break;
    case "breast-r":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), ivx * 0.38, ivy * 0.44, isq * 0.36);
      break;
    case "glute-l":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), ivx * 0.44, ivy * 0.48, isq * 0.38);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), ivx * 0.24, ivy * 0.26, isq * 0.24);
      break;
    case "glute-r":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), ivx * 0.44, ivy * 0.48, isq * 0.38);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), ivx * 0.24, ivy * 0.26, isq * 0.24);
      break;
    case "rosette": {
      const squeeze = Math.max(34, Math.abs(ivy) * 0.72);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), squeeze, ivy * 0.48, 1.05);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), -squeeze, ivy * 0.48, 1.05);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), ivx * 0.28, ivy * 0.28, isq * 0.30);
      break;
    }
    case "testis-l":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), ivx * 0.42, ivy * 0.38, isq * 0.34);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), ivx * 0.46, ivy * 0.42, isq * 0.30);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), ivx * 0.24, ivy * 0.26, isq * 0.20);
      break;
    case "testis-r":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), ivx * 0.42, ivy * 0.38, isq * 0.34);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), ivx * 0.46, ivy * 0.42, isq * 0.30);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), ivx * 0.24, ivy * 0.26, isq * 0.20);
      break;
    case "scrotum":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), ivx * 0.38, ivy * 0.44, isq * 0.36);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), ivx * 0.38, ivy * 0.44, isq * 0.36);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), ivx * 0.30, ivy * 0.30, isq * 0.24);
      break;
    case "penis":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), ivx * 0.46, ivy * 0.46, isq * 0.34);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), ivx * 0.30, ivy * 0.34, isq * 0.26);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), ivx * 0.30, ivy * 0.34, isq * 0.26);
      break;
    case "womb":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-l"]'), ivx * 0.34, ivy * 0.36, isq * 0.24);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-r"]'), ivx * 0.34, ivy * 0.36, isq * 0.24);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="vagina"]'), ivx * 0.18, ivy * 0.22, isq * 0.18);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), 0, ivy * 0.20, isq * 0.22);
      break;
    case "ovary-l":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), ivx * 0.28, ivy * 0.30, isq * 0.22);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-r"]'), ivx * 0.16, ivy * 0.16, isq * 0.14);
      break;
    case "ovary-r":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), ivx * 0.28, ivy * 0.30, isq * 0.22);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="ovary-l"]'), ivx * 0.16, ivy * 0.16, isq * 0.14);
      break;
    case "vagina":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), ivx * 0.28, ivy * 0.32, isq * 0.24);
      break;
    case "vulva":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), ivx * 0.18, ivy * 0.26, isq * 0.22);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), ivx * 0.14, ivy * 0.22, isq * 0.18);
      break;
    case "vag-shaft":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), ivx * 0.36, -Math.abs(ivy) * 0.48 - 18, 0.85);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="vagina"]'), ivx * 0.22, ivy * 0.28, isq * 0.26);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), ivx * 0.14, ivy * 0.26, 0.52);
      break;
    case "prostate":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="anal"]'), ivx * 0.26, ivy * 0.26, isq * 0.22);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), 16, ivy * 0.24, 0.45);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), -16, ivy * 0.24, 0.45);
      if (page) {
        impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), ivx * 0.34, -Math.abs(ivy) * 0.45 - 26, -0.8);
      }
      break;
    case "anal":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), ivx * 0.32, ivy * 0.30, isq * 0.26);
      break;
    case "anal-shaft":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), -Math.abs(ivy) * 0.32 + ivx * 0.26, ivy * 0.32, 0.75);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="anal"]'), ivx * 0.28, ivy * 0.30, isq * 0.28);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), -Math.abs(ivy) * 0.28 + ivx * 0.20, ivy * 0.32, 0.65);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), Math.abs(ivy) * 0.28 + ivx * 0.20, ivy * 0.32, 0.65);
      if (page) {
        impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), ivx * 0.24, -Math.abs(ivy) * 0.36 - 18, -0.65);
      }
      break;
    case "bladder":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="kidney-l"]'), ivx * 0.22, ivy * 0.24, isq * 0.18);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="kidney-r"]'), ivx * 0.22, ivy * 0.24, isq * 0.18);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder-phallus"]'), ivx * 0.36, ivy * 0.32, isq * 0.22);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), 0, ivy * 0.22, isq * 0.22);
      break;
    case "bladder-phallus":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), ivx * 0.28, Math.abs(ivy) * 0.28 + 12, 0.55);
      break;
    case "kidney-l":
    case "kidney-r":
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), ivx * 0.28, Math.abs(ivy) * 0.32 + 16, 0.65);
      impulseJigglePart(svg.querySelector<SVGElement>('[data-pt-jiggle="bladder-phallus"]'), ivx * 0.18, Math.abs(ivy) * 0.20, 0.22);
      break;
    default:
      break;
  }
}
const AWAKENED_PT_EVENT_ZONES = new WeakSet<Element>();

function isPulseMotionLive(root: Element | null): boolean {
  if (!root || prefersReducedMotion()) return false;
  if (root.classList.contains("is-offscreen") || root.classList.contains("is-older-card")) return false;
  const rootToggle = root.querySelector<HTMLInputElement>(".pt-root-toggle");
  if (rootToggle && !rootToggle.checked) return false;
  const motionToggle = root.querySelector<HTMLInputElement>(".pt-motion-toggle");
  if (motionToggle && !motionToggle.checked) return false;
  return true;
}

function awakenPulsePageSettle(page: Element | null, gain = 1): void {
  if (!page) return;
  const root = page.closest(".pulse-tabbed-root");
  if (!isPulseMotionLive(root)) return;

  const breastL = page.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]');
  const breastR = page.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]');
  if (breastL || breastR) {
    impulseJigglePart(breastL, -10 * gain, 46 * gain, 1.15 * gain);
    impulseJigglePart(breastR, 10 * gain, 48 * gain, 1.15 * gain);
  }
  const gluteL = page.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]');
  const gluteR = page.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]');
  if (gluteL || gluteR) {
    impulseJigglePart(gluteL, -12 * gain, 48 * gain, 1.2 * gain);
    impulseJigglePart(gluteR, 12 * gain, 44 * gain, 1.2 * gain);
  }
  const penis = page.querySelector<SVGElement>('[data-pt-jiggle="penis"]');
  const scrotum = page.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]');
  if (penis || scrotum) {
    impulseJigglePart(penis, 14 * gain, -42 * gain, -0.95 * gain);
    impulseJigglePart(scrotum, -10 * gain, 44 * gain, 1.05 * gain);
    impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), -12 * gain, 38 * gain, 0.9 * gain);
    impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), 12 * gain, 34 * gain, 0.9 * gain);
  }
  const bPhallus = page.querySelector<SVGElement>('[data-pt-jiggle="bladder-phallus"]');
  if (bPhallus) {
    impulseJigglePart(bPhallus, 22 * gain, 30 * gain, 0.85 * gain);
  }
}

function awakenPulseZoneTurnEvent(zone: Element): void {
  if (AWAKENED_PT_EVENT_ZONES.has(zone)) return;
  const artwork = zone.querySelector(".pt-artwork");
  if (!artwork || artwork.childElementCount === 0) return;
  const root = zone.closest(".pulse-tabbed-root");
  if (!isPulseMotionLive(root)) return;
  AWAKENED_PT_EVENT_ZONES.add(zone);
  const page = zone.closest(".pt-page");

  // Trigger real viscoelastic soft-body jiggle when physiological turn-delta events arrive!
  if (zone.matches(".pt-zone-womb.evt-thrust-in, .pt-zone-womb.evt-fill-surge, .pt-zone-womb.evt-conceived-now")) {
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), 0, -56, 1.45);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="vag-shaft"]'), 0, -68, -1.1);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), 0, 34, 1.35);
    if (page) {
      impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), -18, -54, 1.35);
      impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), 18, -54, 1.35);
    }
  } else if (zone.matches(".pt-zone-anal.evt-thrust-in, .pt-zone-anal.evt-fill-surge, .pt-zone-anal.evt-prostate-spike")) {
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), -38, 62, 1.65);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), 38, 56, 1.65);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="anal"]'), 0, -48, 1.2);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), -22, -36, 1.1);
    if (page) {
      impulseJigglePart(page.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), 22, -58, -1.25);
    }
  } else if (zone.matches(".pt-zone-breast.evt-letdown")) {
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), -16, 64, 1.55);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), 16, 60, 1.55);
  } else if (zone.matches(".pt-zone-male.evt-ejaculated")) {
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), 20, -72, -1.55);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), -14, -48, 1.35);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]'), -18, -42, 1.2);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]'), 18, -38, 1.2);
  } else if (zone.matches(".pt-zone-bladder.evt-bladder-surge")) {
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), 0, 56, 1.5);
    impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="bladder-phallus"]'), 28, 38, 1.1);
  }
}

function awakenPulseTurnEvents(host: Element): void {
  const roots = host.matches?.(".pulse-tabbed-root")
    ? [host]
    : Array.from(host.querySelectorAll(".pulse-tabbed-root"));
  for (const root of roots) {
    for (const zone of Array.from(root.querySelectorAll(".pt-bio-zone"))) {
      awakenPulseZoneTurnEvent(zone);
    }
  }
}
function svgMetricsFor(el: Element): {
  svg: SVGSVGElement | null;
  sx: number;
  sy: number;
  vbX: number;
  vbY: number;
  rect: DOMRect | null;
} {
  const svg = el.closest("svg") as SVGSVGElement | null;
  if (!svg) return { svg: null, sx: 1, sy: 1, vbX: 0, vbY: 0, rect: null };
  const rect = svg.getBoundingClientRect();
  const vb = svg.viewBox?.baseVal;
  const vbX = vb ? vb.x : 0;
  const vbY = vb ? vb.y : 0;
  const vbW = vb && vb.width > 0 ? vb.width : rect.width || 100;
  const vbH = vb && vb.height > 0 ? vb.height : rect.height || 100;
  return {
    svg,
    sx: rect.width > 0 ? vbW / rect.width : 1,
    sy: rect.height > 0 ? vbH / rect.height : 1,
    vbX,
    vbY,
    rect,
  };
}

function triggerSvgTouchRipple(svg: SVGSVGElement | null, clientX: number, clientY: number): void {
  if (!svg || prefersReducedMotion()) return;
  const ripple = svg.querySelector<SVGCircleElement>(".pt-touch-ripple");
  if (!ripple) return;
  const { sx, sy, vbX, vbY, rect } = svgMetricsFor(svg);
  if (!rect || rect.width <= 0 || rect.height <= 0) return;
  const cx = vbX + (clientX - rect.left) * sx;
  const cy = vbY + (clientY - rect.top) * sy;
  ripple.setAttribute("cx", cx.toFixed(1));
  ripple.setAttribute("cy", cy.toFixed(1));
  ripple.classList.remove("is-rippling");
  void ripple.getBoundingClientRect();
  ripple.classList.add("is-rippling");
}

// -- Horizontal Character Tab Bar Scroll & Lumiverse Swipe Isolation --
//
// Lumiverse's message list and mobile drawer listen for touch/pointer swipes
// on ancestors. Inline on* attributes in templates are stripped by sanitization,
// and overflow-x bars with hidden scrollbars don't respond to vertical mouse
// wheels or desktop mouse drags without JS. Bind directly on every .pt-tab-bar
// (and .sim-tracker-tabs strip) on every mount/warm-swap.

function updateTabBarFadeClasses(bar: HTMLElement): void {
  const maxScroll = Math.max(0, bar.scrollWidth - bar.clientWidth);
  const hasOverflow = maxScroll > 2;
  bar.classList.toggle("has-overflow", hasOverflow);
  bar.classList.toggle("can-scroll-left", hasOverflow && bar.scrollLeft > 4);
  bar.classList.toggle("can-scroll-right", hasOverflow && bar.scrollLeft < maxScroll - 4);
}

function bindHorizontalTabBars(host: Element): void {
  const bars = Array.from(host.querySelectorAll<HTMLElement>(".pt-tab-bar"));
  for (const bar of bars) {
    updateTabBarFadeClasses(bar);
    if (BOUND_PT_TAB_BARS.has(bar)) continue;
    BOUND_PT_TAB_BARS.add(bar);

    let touchStartX = 0;
    let touchStartY = 0;
    let touchAxis: "none" | "x" | "y" = "none";
    let mouseDown = false;
    let mousePointerId: number | null = null;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let didDrag = false;
    let suppressClickUntil = 0;

    const isOverflowing = () => bar.scrollWidth > bar.clientWidth + 2;

    bar.addEventListener("scroll", () => updateTabBarFadeClasses(bar), { passive: true });

    // Mobile touch swipe interception: stop Lumiverse from hijacking horizontal
    // swipes over an overflowing tab strip while still allowing vertical scroll.
    bar.addEventListener("touchstart", (event) => {
      if (!isOverflowing()) return;
      const t = event.touches[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchAxis = "none";
      event.stopPropagation();
    }, { passive: true });

    bar.addEventListener("touchmove", (event) => {
      if (!isOverflowing()) return;
      const t = event.touches[0];
      if (!t) return;
      const dx = Math.abs(t.clientX - touchStartX);
      const dy = Math.abs(t.clientY - touchStartY);
      if (touchAxis === "none" && (dx > 5 || dy > 5)) {
        touchAxis = dx >= dy * 0.85 ? "x" : "y";
      }
      if (touchAxis !== "y") {
        // Horizontal swipe (or undecided micro-move): keep native bar scroll,
        // block Lumiverse ancestor swipe-drawer / message-swipe listeners.
        event.stopPropagation();
      }
    }, { passive: true });

    bar.addEventListener("touchend", (event) => {
      if (isOverflowing() && touchAxis !== "y") event.stopPropagation();
      touchAxis = "none";
    }, { passive: true });

    bar.addEventListener("touchcancel", () => {
      touchAxis = "none";
    }, { passive: true });

    // Desktop mouse wheel -> horizontal scroll
    bar.addEventListener("wheel", (event) => {
      if (!isOverflowing()) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (delta === 0) return;
      const next = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, bar.scrollLeft + delta));
      if (next !== bar.scrollLeft || Math.abs(event.deltaX) > 0) {
        bar.scrollLeft = next;
        event.preventDefault();
        event.stopPropagation();
        updateTabBarFadeClasses(bar);
      }
    }, { passive: false });

    // Pointer swipe isolation (all pointer types) + desktop mouse drag-to-scroll
    bar.addEventListener("pointerdown", (event) => {
      if (!isOverflowing()) return;
      event.stopPropagation();
      if (event.pointerType === "touch" || event.button !== 0) return;
      mouseDown = true;
      mousePointerId = event.pointerId;
      dragStartX = event.clientX;
      dragStartScroll = bar.scrollLeft;
      didDrag = false;
    });

    bar.addEventListener("pointermove", (event) => {
      if (isOverflowing()) event.stopPropagation();
      if (!mouseDown || event.pointerId !== mousePointerId) return;
      const dx = event.clientX - dragStartX;
      if (!didDrag && Math.abs(dx) > 5) {
        didDrag = true;
        bar.classList.add("is-dragging");
        try { bar.setPointerCapture(event.pointerId); } catch { /* ignore */ }
      }
      if (didDrag) {
        bar.scrollLeft = dragStartScroll - dx;
        event.preventDefault();
        updateTabBarFadeClasses(bar);
      }
    });

    const endMouseDrag = (event: PointerEvent) => {
      if (isOverflowing()) event.stopPropagation();
      if (!mouseDown || (mousePointerId !== null && event.pointerId !== mousePointerId)) return;
      if (didDrag) {
        suppressClickUntil = performance.now() + 220;
        bar.classList.remove("is-dragging");
        try { bar.releasePointerCapture(event.pointerId); } catch { /* ignore */ }
      }
      mouseDown = false;
      mousePointerId = null;
      didDrag = false;
    };

    bar.addEventListener("pointerup", endMouseDrag);
    bar.addEventListener("pointercancel", endMouseDrag);

    // Suppress accidental tab selection right after mouse drag-scrolling;
    // on normal click, gently scroll the selected tab into view.
    bar.addEventListener("click", (event) => {
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const tab = (event.target as Element | null)?.closest?.(".pt-tab") as HTMLElement | null;
      if (tab && bar.contains(tab) && isOverflowing()) {
        tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
      }
    }, true);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => updateTabBarFadeClasses(bar));
      ro.observe(bar);
    }
    window.requestAnimationFrame(() => updateTabBarFadeClasses(bar));
  }
}

type ElementWithFxTimers = Element & { __ptFxTimers?: Map<string, number> };

function triggerZoneTransientClass(el: Element | null, className: string, durationMs = 780): void {
  if (!el) return;
  const hostEl = el as ElementWithFxTimers;
  const timers = hostEl.__ptFxTimers || new Map<string, number>();
  hostEl.__ptFxTimers = timers;
  const existing = timers.get(className);
  if (existing !== undefined) window.clearTimeout(existing);
  el.classList.remove(className);
  // Force reflow (works on both HTMLElement and SVGElement) to restart one-shot keyframes
  void el.getBoundingClientRect();
  el.classList.add(className);
  timers.set(
    className,
    window.setTimeout(() => {
      el.classList.remove(className);
      timers.delete(className);
    }, durationMs),
  );
}

function sustainTransientClass(el: Element | null, className: string, durationMs = 3800): void {
  if (!el) return;
  const hostEl = el as ElementWithFxTimers;
  const timers = hostEl.__ptFxTimers || new Map<string, number>();
  hostEl.__ptFxTimers = timers;
  const existing = timers.get(className);
  if (existing !== undefined) window.clearTimeout(existing);
  if (!el.classList.contains(className)) {
    el.classList.add(className);
  }
  timers.set(
    className,
    window.setTimeout(() => {
      el.classList.remove(className);
      timers.delete(className);
    }, durationMs),
  );
}
function showZoneHud(zone: Element | null, text: string, autoHideMs?: number, tension?: number): void {
  if (!zone) return;
  const hud = zone.querySelector<HTMLElement>(".pt-part-hud");
  if (!hud) return;
  const flagged = hud as HTMLElement & { __ptHudTimer?: number };
  if (flagged.__ptHudTimer !== undefined) {
    window.clearTimeout(flagged.__ptHudTimer);
    flagged.__ptHudTimer = undefined;
  }
  hud.textContent = text;
  hud.classList.add("is-visible");
  if (tension !== undefined) {
    hud.classList.add("is-dragging-hud");
    hud.style.setProperty("--hud-tension", Math.max(0, Math.min(1, tension)).toFixed(3));
  } else {
    hud.classList.remove("is-dragging-hud");
    hud.style.removeProperty("--hud-tension");
  }
  if (autoHideMs) {
    hud.classList.add("is-reflex");
    flagged.__ptHudTimer = window.setTimeout(() => {
      hud.classList.remove("is-visible", "is-reflex", "is-dragging-hud");
      hud.style.removeProperty("--hud-tension");
      flagged.__ptHudTimer = undefined;
    }, autoHideMs);
  } else {
    hud.classList.remove("is-reflex");
  }
}

function hideZoneHud(zone: Element | null): void {
  if (!zone) return;
  const hud = zone.querySelector<HTMLElement>(".pt-part-hud");
  if (!hud || hud.classList.contains("is-reflex")) return;
  hud.classList.remove("is-visible", "is-dragging-hud");
  hud.style.removeProperty("--hud-tension");
}

function describeCycleDay(day: number): { phase: string; shortPhase: string; risk: string; accentVar: string } {
  if (day <= 5) return { phase: "Menstruation", shortPhase: "Period", risk: "Low", accentVar: "var(--cy-men)" };
  if (day <= 13) return { phase: "Follicular", shortPhase: "Follicular", risk: day >= 11 ? "Rising" : "Low", accentVar: "var(--cy-fol)" };
  if (day <= 16) return { phase: "Ovulation", shortPhase: "Ovulating", risk: "Peak", accentVar: "var(--cy-ovu)" };
  return { phase: "Luteal", shortPhase: "Luteal", risk: day <= 18 ? "Fading" : "Low", accentVar: "var(--cy-lut)" };
}
function bindPulseThreadInteractions(host: Element | null): void {
  if (!host) return;
  bindBodyView(host);
  // Always re-bind freshly rendered tab bars, SFX state, and viewport visibility observer
  bindHorizontalTabBars(host);
  syncOrganSfxCheckboxes(host);
  observePulseRoots(host);
  awakenPulseTurnEvents(host);
  if (BOUND_PT_INTERACTION_HOSTS.has(host)) return;
  BOUND_PT_INTERACTION_HOSTS.add(host);

  host.addEventListener("change", (event) => {
    const input = event.target as HTMLInputElement | null;
    if (!input || !host.contains(input)) return;
    if (input.classList.contains("pt-char-radio") && input.checked) {
      const root = input.closest(".pulse-tabbed-root");
      if (!root) return;
      const radios = Array.from(root.querySelectorAll<HTMLInputElement>(".pt-char-radio"));
      const idx = radios.indexOf(input);
      if (idx >= 0) {
        const rerender = PULSE_HOST_RERENDERS.get(host);
        if (rerender) {
          rerender(idx);
          return;
        }
      }
    } else if (input.classList.contains("pt-tab-radio") && input.checked) {
      const root = input.closest(".pulse-tabbed-root");
      if (!root) return;
      const radios = Array.from(root.querySelectorAll<HTMLInputElement>(".pt-tab-radio"));
      const idx = radios.indexOf(input);
      const pages = Array.from(root.querySelectorAll(".pt-page"));
      if (idx >= 0 && pages[idx]) {
        awakenPulsePageSettle(pages[idx], 0.85);
      }
    } else if (input.classList.contains("pt-xray-toggle")) {
      const root = input.closest(".pulse-tabbed-root");
      if (!root) return;
      syncPulseArtworkMode(root);
      const radios = Array.from(root.querySelectorAll<HTMLInputElement>(".pt-tab-radio"));
      const idx = Math.max(0, radios.findIndex((r) => r.checked));
      const pages = Array.from(root.querySelectorAll(".pt-page"));
      if (pages[idx]) {
        awakenPulsePageSettle(pages[idx], 0.72);
      }
    } else if (input.classList.contains("pt-motion-toggle")) {
      const root = input.closest(".pulse-tabbed-root");
      if (!root) return;
      if (input.checked) {
        awakenPulseTurnEvents(root);
      } else {
        for (const state of Array.from(ACTIVE_JIGGLES)) {
          if (state.root !== root || state.grabbed) continue;
          clearJiggleTransform(state);
          ACTIVE_JIGGLES.delete(state);
        }
      }
    }
  });

  interface MaleStrokeState {
    charge: number;
    intensity: number;
    strokes: number;
    lastTs: number;
    cooldownUntil: number;
  }

  interface BreastPullState {
    charge: number;
    pulls: number;
    lastTs: number;
    cooldownUntil: number;
  }

  const maleStimMap = new WeakMap<Element, MaleStrokeState>();
  const breastStimMap = new WeakMap<Element, BreastPullState>();

  const getMaleStim = (zone: Element): MaleStrokeState => {
    let st = maleStimMap.get(zone);
    if (!st) {
      st = { charge: 0, intensity: 0, strokes: 0, lastTs: 0, cooldownUntil: 0 };
      maleStimMap.set(zone, st);
    }
    return st;
  };

  const getBreastStim = (unit: Element): BreastPullState => {
    let st = breastStimMap.get(unit);
    if (!st) {
      st = { charge: 0, pulls: 0, lastTs: 0, cooldownUntil: 0 };
      breastStimMap.set(unit, st);
    }
    return st;
  };

  // Active drag/flick state for interactive soft-body jiggle parts
  let activeDrag: {
    state: JiggleSpringState;
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastTs: number;
    velX: number;
    velY: number;
    scaleX: number;
    scaleY: number;
    leverX: number;
    leverY: number;
    peakTension: number;
    strokeDir: -1 | 0 | 1;
    extremumVal: number;
    prevExtremumVal: number;
    turnSvgX: number;
    turnSvgY: number;
    turnDirX: number;
    turnDirY: number;
    initialPullCounted: boolean;
    tugged: Set<JiggleSpringState>;
    moved: boolean;
  } | null = null;

  // Active rotary scrub / 3D gimbal drag for the 28-day Cycle Chronometer
  let activeRingDrag: {
    ring: HTMLElement;
    pointerId: number;
    strongEl: HTMLElement | null;
    spanEl: HTMLElement | null;
    origStrong: string;
    origSpan: string;
    origAccent: string;
    lastDay: number;
  } | null = null;

  let suppressActionClickUntil = 0;

  // Desktop hover-brush velocity tracker
  let lastBrushX = 0;
  let lastBrushY = 0;
  let lastBrushTs = 0;
  const lastPartBrushAt = new WeakMap<SVGElement, number>();

  const triggerMaleSemenShoot = (state: JiggleSpringState, stim: MaleStrokeState, now: number) => {
    const zone = state.zone;
    const svg = state.el.closest("svg");
    if (!zone) return;
    stim.charge = 0.24;
    stim.strokes = 1;
    stim.cooldownUntil = now + 1750;

    triggerZoneTransientClass(zone, "is-shooting-semen", 2650);
    sustainTransientClass(zone, "is-leaking-semen", 4600);
    triggerZoneTransientClass(zone, "pt-fx-twitch", 1400);
    showZoneHud(zone, "Climax · Shooting Semen!", 2400, 1);

    const penisEl = svg?.querySelector<SVGElement>('[data-pt-jiggle="penis"]') || state.el;
    playMaleClimaxShootFoley(penisEl);
    const scrotumEl = svg?.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]') || null;
    const testisL = svg?.querySelector<SVGElement>('[data-pt-jiggle="testis-l"]') || null;
    const testisR = svg?.querySelector<SVGElement>('[data-pt-jiggle="testis-r"]') || null;

    // 4 synchronized orgasmic contractions matching the 4 ballistic semen spurts
    const pulses: Array<[number, number]> = [
      [0, 1.0],
      [220, 0.84],
      [450, 0.66],
      [700, 0.48],
    ];
    for (const [delayMs, gain] of pulses) {
      const firePulse = () => {
        if (!penisEl.isConnected) return;
        const sideKick = (Math.random() - 0.5) * 18 * gain;
        impulseJigglePart(penisEl, sideKick, -64 * gain, -1.65 * gain);
        const ps = getOrCreateJiggleState(penisEl);
        if (ps) {
          ps.vTipY = Math.max(-75, ps.vTipY - 26 * gain);
        }
        impulseJigglePart(scrotumEl, -sideKick * 0.4, -38 * gain, 0.95 * gain);
        impulseJigglePart(testisL, -16 * gain, -28 * gain, 0.85 * gain);
        impulseJigglePart(testisR, 16 * gain, -28 * gain, 0.85 * gain);
      };
      if (delayMs === 0) {
        firePulse();
      } else {
        window.setTimeout(firePulse, delayMs);
      }
    }
  };

  const recordMaleStroke = (
    state: JiggleSpringState,
    ampSvg: number,
    vertSpeedSvg: number,
    now: number,
  ): "none" | "leak" | "shoot" => {
    const zone = state.zone;
    if (!zone) return "none";
    const stim = getMaleStim(zone);
    const gapMs = stim.lastTs > 0 ? now - stim.lastTs : 0;
    if (gapMs > 6800) {
      stim.charge = 0;
      stim.intensity = 0;
      stim.strokes = 0;
    } else if (gapMs > 450) {
      const dec = Math.exp(-(gapMs - 450) / 4200);
      stim.charge *= dec;
      stim.intensity *= dec;
    }
    stim.lastTs = now;

    const vigor = Math.min(1, (vertSpeedSvg / 142) * 0.72 + (Math.min(12, ampSvg) / 8.5) * 0.28);
    stim.intensity = stim.strokes === 0 ? vigor : stim.intensity * 0.42 + vigor * 0.58;
    stim.strokes += 1;
    stim.charge += 0.14 + vigor * 0.125;

    const svg = state.el.closest("svg");
    if (svg) {
      impulseJigglePart(
        svg.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'),
        (Math.random() - 0.5) * 8,
        -10 - vigor * 14,
        0.26 + vigor * 0.25,
      );
    }

    if (now < stim.cooldownUntil) {
      return zone.classList.contains("is-shooting-semen") ? "shoot" : "leak";
    }

    // Vigorous repeated stroking -> pressurized multi-rope semen shoot (~4 fast half-strokes)
    if (stim.charge >= 1.0 && (stim.intensity >= 0.54 || stim.strokes >= 10)) {
      triggerMaleSemenShoot(state, stim, now);
      return "shoot";
    }

    // Gentle/moderate repeated stroking -> glistening pre-cum & semen leak (~2-3 strokes)
    if (stim.strokes >= 3 || stim.charge >= 0.48) {
      if (stim.intensity < 0.54 && stim.strokes < 10) {
        stim.charge = Math.min(stim.charge, 0.88);
      }
      sustainTransientClass(zone, "is-leaking-semen", 3900);
      zone.style.setProperty("--male-leak-level", Math.min(1, 0.45 + stim.charge * 0.6).toFixed(2));
      playMaleStrokeAccentFoley(state.el, vigor, "leak");
      return "leak";
    }
    playMaleStrokeAccentFoley(state.el, vigor, "none");
    return "none";
  };

  const recordBreastPull = (
    state: JiggleSpringState,
    ampSvg: number,
    speedSvg: number,
    now: number,
  ): "none" | "leak" | "express" => {
    const zone = state.zone;
    const svg = state.el.closest("svg");
    if (!zone || !svg) return "none";

    const stim = getBreastStim(state.el);
    const gapMs = stim.lastTs > 0 ? now - stim.lastTs : 0;
    if (gapMs > 7500) {
      stim.charge = 0;
      stim.pulls = 0;
    } else if (gapMs > 500) {
      stim.charge *= Math.exp(-(gapMs - 500) / 5200);
    }
    stim.lastTs = now;

    const vigor = Math.min(1, (speedSvg / 135) * 0.64 + (Math.min(11, ampSvg) / 7.5) * 0.36);
    stim.pulls += 1;
    stim.charge += 0.16 + vigor * 0.10;

    // Sympathetic oxytocin cross-stimulation to the sibling breast
    const siblingKind = state.kind === "breast-l" ? "breast-r" : "breast-l";
    const siblingEl = svg.querySelector<SVGElement>(`[data-pt-jiggle="${siblingKind}"]`);
    let siblingStim: BreastPullState | null = null;
    if (siblingEl) {
      siblingStim = getBreastStim(siblingEl);
      const sibGap = siblingStim.lastTs > 0 ? now - siblingStim.lastTs : 0;
      if (sibGap > 7500) {
        siblingStim.charge = 0;
        siblingStim.pulls = 0;
      } else if (sibGap > 500) {
        siblingStim.charge *= Math.exp(-(sibGap - 500) / 5200);
      }
      siblingStim.lastTs = now;
      siblingStim.charge = Math.min(1.1, siblingStim.charge + (0.09 + vigor * 0.05));
    }

    if (stim.charge >= 1.0 && now >= stim.cooldownUntil) {
      stim.charge = 0.52;
      stim.pulls = 3;
      stim.cooldownUntil = now + 1850;
      triggerZoneTransientClass(state.el, "is-expressing-milk", 3000);
      sustainTransientClass(state.el, "is-leaking-milk", 5400);
      sustainTransientClass(zone, "is-easter-lactating", 5400);
      triggerZoneTransientClass(zone, "pt-fx-letdown", 1200);
      if (siblingEl) {
        sustainTransientClass(siblingEl, "is-leaking-milk", 4800);
      }
      showZoneHud(zone, "Letdown · Expressing Milk!", 2250, 1);
      playBreastPullAccentFoley(state.el, state.kind, vigor, "express");

      // Rhythmic letdown pulses + coupled womb oxytocin contraction
      const page = state.el.closest(".pt-page");
      const wombZone = page?.querySelector(".pt-zone-womb") || null;
      if (wombZone) {
        triggerZoneTransientClass(wombZone, "pt-fx-oxytocin", 1100);
        showZoneHud(wombZone, "Coupled · Oxytocin Letdown", 1300);
        impulseJigglePart(wombZone.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), 0, -28, 0.95);
      }
      for (const [delayMs, gain] of [[0, 1.0], [720, 0.85], [1440, 0.70], [2160, 0.55]] as Array<[number, number]>) {
        const pulse = () => {
          if (!state.el.isConnected) return;
          const sgn = state.kind === "breast-l" ? -1 : 1;
          if (state.grabbed) {
            state.y += 1.6 * gain;
            state.sq = softClamp(state.sq + 0.045 * gain, state.preset.maxSq);
          }
          state.vTipX = Math.max(-45, Math.min(45, state.vTipX + sgn * 8 * gain));
          state.vTipY = Math.max(-55, Math.min(55, state.vTipY + 24 * gain));
          impulseJigglePart(state.el, sgn * 14 * gain, 36 * gain, 1.05 * gain);
          if (siblingEl) {
            impulseJigglePart(siblingEl, -sgn * 9 * gain, 22 * gain, 0.65 * gain);
          }
        };
        if (delayMs === 0) pulse();
        else window.setTimeout(pulse, delayMs);
      }
      return "express";
    }

    if (stim.pulls >= 3 || stim.charge >= 0.56) {
      sustainTransientClass(state.el, "is-leaking-milk", 4700);
      sustainTransientClass(zone, "is-easter-lactating", 4700);
      if (siblingEl && siblingStim && siblingStim.charge >= 0.50) {
        sustainTransientClass(siblingEl, "is-leaking-milk", 4400);
      }
      playBreastPullAccentFoley(state.el, state.kind, vigor, "leak");
      return "leak";
    }
    playBreastPullAccentFoley(state.el, state.kind, vigor, "none");
    return "none";
  };
  const updateRingScrubAt = (ring: HTMLElement, clientX: number, clientY: number, isDraggingRing: boolean) => {
    const rect = ring.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return 1;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 90 + 360) % 360;
    const day = Math.max(1, Math.min(28, Math.floor(deg / (360 / 28)) + 1));
    const info = describeCycleDay(day);
    ring.style.setProperty("--scrub-deg", `${deg.toFixed(1)}deg`);
    const tiltX = Math.max(-1, Math.min(1, -dy / (rect.height / 2))) * (isDraggingRing ? 11 : 6);
    const tiltY = Math.max(-1, Math.min(1, dx / (rect.width / 2))) * (isDraggingRing ? 11 : 6);
    ring.style.setProperty("--ring-rx", `${tiltX.toFixed(2)}deg`);
    ring.style.setProperty("--ring-ry", `${tiltY.toFixed(2)}deg`);
    ring.classList.add("is-scrubbing");
    showZoneHud(
      ring.closest(".pt-bio-zone"),
      `Day ${day} · ${info.phase} · ${info.risk} Risk`,
      undefined,
      isDraggingRing ? day / 28 : undefined,
    );
    if (activeRingDrag && activeRingDrag.ring === ring) {
      if (activeRingDrag.lastDay !== day) {
        activeRingDrag.lastDay = day;
        playOrganSound("dial-tick", ring, { gain: 0.28, rate: 0.86 + (day / 28) * 0.14 });
      }
      ring.style.setProperty("--cycle-accent", info.accentVar);
      if (activeRingDrag.strongEl) activeRingDrag.strongEl.textContent = String(day);
      if (activeRingDrag.spanEl) activeRingDrag.spanEl.textContent = info.shortPhase;
    }
    return day;
  };

  const triggerDeepDragReflex = (state: JiggleSpringState) => {
    const zone = state.zone;
    const page = state.el.closest(".pt-page");
    switch (state.kind) {
      case "breast-l":
      case "breast-r":
        triggerZoneTransientClass(zone, "pt-fx-letdown", 880);
        if (page) {
          const wombZone = page.querySelector(".pt-zone-womb");
          if (wombZone) {
            triggerZoneTransientClass(wombZone, "pt-fx-oxytocin", 900);
            showZoneHud(wombZone, "Coupled · Oxytocin Pulse", 1050);
            impulseJigglePart(wombZone.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), 0, -24, 0.85);
          }
        }
        break;
      case "womb":
      case "vag-shaft":
        triggerZoneTransientClass(zone, "pt-fx-cervix", 820);
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        if (page) {
          const breastZone = page.querySelector(".pt-zone-breast");
          if (breastZone) {
            triggerZoneTransientClass(breastZone, "pt-fx-oxytocin", 900);
            showZoneHud(breastZone, "Coupled · Oxytocin Surge", 1050);
            impulseJigglePart(breastZone.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), -10, -26, 0.8);
            impulseJigglePart(breastZone.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), 10, -26, 0.8);
          }
        }
        break;
      case "ovary-l":
      case "ovary-r":
        triggerZoneTransientClass(zone, "pt-fx-ovary", 860);
        break;
      case "vagina":
      case "vulva":
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        break;
      case "penis":
      case "scrotum":
      case "testis-l":
      case "testis-r":
        triggerZoneTransientClass(zone, "pt-fx-twitch", 780);
        break;
      case "prostate":
      case "anal-shaft":
        triggerZoneTransientClass(zone, "pt-fx-prostate", 880);
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        if (page) {
          const maleZone = page.querySelector(".pt-zone-male");
          if (maleZone) {
            triggerZoneTransientClass(maleZone, "pt-fx-twitch", 880);
            showZoneHud(maleZone, "Coupled · Arousal Twitch", 1050);
            impulseJigglePart(maleZone.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), 14, -38, -1.0);
          }
        }
        break;
      case "anal":
      case "glute-l":
      case "glute-r":
      case "rosette":
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        break;
      case "bladder":
      case "bladder-phallus":
      case "kidney-l":
      case "kidney-r":
        triggerZoneTransientClass(zone, "pt-fx-strain", 800);
        break;
      default:
        break;
    }
  };

  // Stop mobile ancestor swipe gestures when touching an interactive organ or cycle dial
  host.addEventListener("touchstart", (event) => {
    const target = event.target as Element | null;
    if (target?.closest?.("[data-pt-jiggle], [data-pt-ring]")) {
      event.stopPropagation();
    }
  }, { passive: true });

  host.addEventListener("touchmove", (event) => {
    if (activeDrag || activeRingDrag) {
      event.stopPropagation();
    }
  }, { passive: true });

  host.addEventListener("pointerdown", (event) => {
    const pointer = event as PointerEvent;
    if (pointer.pointerType === "mouse" && pointer.button !== 0) return;
    const target = pointer.target as Element | null;
    if (!target || !host.contains(target)) return;
    if (isOrganSfxEnabled(target)) {
      unlockOrganAudio();
    }

    // A. Interactive Cycle Chronometer rotary press-drag scrub (mobile + desktop)
    const ring = target.closest?.("[data-pt-ring]") as HTMLElement | null;
    if (ring && host.contains(ring)) {
      pointer.stopPropagation();
      const strongEl = ring.querySelector<HTMLElement>(".pt-fertility-label strong");
      const spanEl = ring.querySelector<HTMLElement>(".pt-fertility-label span");
      activeRingDrag = {
        ring,
        pointerId: pointer.pointerId,
        strongEl,
        spanEl,
        origStrong: strongEl?.textContent || "",
        origSpan: spanEl?.textContent || "",
        origAccent: ring.style.getPropertyValue("--cycle-accent"),
        lastDay: 1,
      };
      ring.classList.add("is-grabbed");
      playOrganSound("dial-tick", ring, { gain: 0.30, rate: 0.86 });
      updateRingScrubAt(ring, pointer.clientX, pointer.clientY, true);
      try { ring.setPointerCapture(pointer.pointerId); } catch { /* ignore */ }
      return;
    }

    // B. Soft-body organ jiggle grab / poke
    const jiggleEl = target.closest?.("[data-pt-jiggle]") as SVGElement | null;
    if (!jiggleEl || !host.contains(jiggleEl)) return;

    const state = getOrCreateJiggleState(jiggleEl);
    if (!state) return;
    pointer.stopPropagation();

    const { svg, sx, sy, vbX, vbY, rect } = svgMetricsFor(jiggleEl);
    const grabSvgX = rect ? vbX + (pointer.clientX - rect.left) * sx : state.originX;
    const grabSvgY = rect ? vbY + (pointer.clientY - rect.top) * sy : state.originY;
    const leverX = grabSvgX - state.originX;
    const leverY = grabSvgY - state.originY;

    state.grabbed = true;
    state.targetX = state.x;
    state.targetY = state.y;
    state.targetRot = state.rot;
    // Subtle tactile cushion dimple on initial touch
    state.targetSq = softClamp(state.sq + 0.032, state.preset.maxSq);
    state.targetSkew = state.skew;
    jiggleEl.classList.add("is-grabbed");
    if (!isContinuumSkinned(state)) jiggleEl.classList.add("is-jiggling");
    state.zone?.classList.add("has-grabbed-part");
    triggerSvgTouchRipple(svg, pointer.clientX, pointer.clientY);
    ACTIVE_JIGGLES.add(state);
    ensureJiggleLoop();

    const tipEl = target.closest?.("[data-pt-tip]") as Element | null;
    const initialTip = tipEl?.getAttribute("data-pt-tip") || state.preset.shortName;
    showZoneHud(state.zone, initialTip);

    activeDrag = {
      state,
      pointerId: pointer.pointerId,
      startX: pointer.clientX,
      startY: pointer.clientY,
      lastX: pointer.clientX,
      lastY: pointer.clientY,
      lastTs: performance.now(),
      velX: 0,
      velY: 0,
      scaleX: sx,
      scaleY: sy,
      leverX,
      leverY,
      peakTension: 0,
      strokeDir: 0,
      extremumVal: 0,
      prevExtremumVal: 0,
      turnSvgX: 0,
      turnSvgY: 0,
      turnDirX: 0,
      turnDirY: 0,
      initialPullCounted: false,
      tugged: new Set<JiggleSpringState>(),
      moved: false,
    };
    try { jiggleEl.setPointerCapture(pointer.pointerId); } catch { /* ignore */ }
  });

  const finishInteractionDrag = (pointer: PointerEvent) => {
    if (activeRingDrag && pointer.pointerId === activeRingDrag.pointerId) {
      const rDrag = activeRingDrag;
      activeRingDrag = null;
      const { ring, strongEl, spanEl, origStrong, origSpan, origAccent, lastDay } = rDrag;
      if (isOrganSfxEnabled(ring)) unlockOrganAudio();
      ring.classList.remove("is-grabbed", "is-scrubbing");
      ring.style.removeProperty("--ring-rx");
      ring.style.removeProperty("--ring-ry");
      if (origAccent) {
        ring.style.setProperty("--cycle-accent", origAccent);
      } else {
        ring.style.removeProperty("--cycle-accent");
      }
      if (strongEl) strongEl.textContent = origStrong;
      if (spanEl) spanEl.textContent = origSpan;
      try { ring.releasePointerCapture(pointer.pointerId); } catch { /* ignore */ }
      const zone = ring.closest(".pt-bio-zone");
      triggerZoneTransientClass(zone, "pt-fx-ring-snap", 620);
      const info = describeCycleDay(lastDay);
      playOrganSound("dial-tick", ring, { gain: 0.32, rate: 0.94 });
      showZoneHud(zone, `Dial · Day ${lastDay} (${info.phase})`, 950);
      return;
    }

    if (!activeDrag || pointer.pointerId !== activeDrag.pointerId) return;
    const drag = activeDrag;
    activeDrag = null;
    const { state } = drag;
    if (isOrganSfxEnabled(state.el)) unlockOrganAudio();
    stopOrganDragAudio();
    state.grabbed = false;
    state.el.classList.remove("is-grabbed");
    state.zone?.classList.remove("has-grabbed-part");
    if (state.zoneTensionRing) state.zoneTensionRing.style.opacity = "";
    for (const neighbor of drag.tugged) {
      neighbor.tugX = 0;
      neighbor.tugY = 0;
    }
    try { state.el.releasePointerCapture(pointer.pointerId); } catch { /* ignore */ }

    const zone = state.zone;
    const svg = state.el.closest("svg") as SVGSVGElement | null;
    if (drag.moved) {
      suppressActionClickUntil = performance.now() + 260;
      // Time-decay pointer velocity since last move so hold-then-release snaps cleanly
      // from stretched potential energy while active flicks transfer full momentum.
      const idleMs = Math.max(0, performance.now() - drag.lastTs);
      const velDecay = Math.exp(-idleMs / 75);
      const fvx = Math.max(-245, Math.min(245, drag.velX * velDecay * drag.scaleX * 0.84));
      const fvy = Math.max(-245, Math.min(245, drag.velY * velDecay * drag.scaleY * 0.84));
      // Add elastic snap-back squash & surface-wave kick proportional to held stretch!
      const stretchMag = Math.hypot(state.x, state.y);
      const fsq = Math.max(-4.6, Math.min(4.6, -fvy * 0.018 + Math.abs(fvx) * 0.010 + stretchMag * 0.16));
      impulseJigglePart(state.el, fvx, fvy, fsq);
      if (state.preset.waveGain > 0 && stretchMag > 0.6) {
        state.vWaveX = Math.max(-180, Math.min(180, state.vWaveX + state.x * 9.5 * state.preset.waveGain));
        state.vWaveY = Math.max(-180, Math.min(180, state.vWaveY + state.y * 9.5 * state.preset.waveGain));
      }
      triggerSympatheticJiggle(state.el, state.kind, fvx - state.x * 16, fvy - state.y * 16, fsq);
      triggerSvgTouchRipple(svg, pointer.clientX, pointer.clientY);

      const flickSpeed = Math.hypot(fvx, fvy);
      const nowRelease = performance.now();

      // Easter egg climax-on-flick if male member was stroked right to the edge
      if (state.kind === "penis" && zone) {
        const mStim = getMaleStim(zone);
        if (mStim.charge >= 0.74 && flickSpeed >= 72 && nowRelease >= mStim.cooldownUntil) {
          triggerMaleSemenShoot(state, mStim, nowRelease);
          return;
        }
      }

      if (drag.peakTension >= 0.64 || flickSpeed > 65) {
        triggerDeepDragReflex(state);
      }
      playOrganReleaseSlapFoley(state.el, state.kind, zone, drag.peakTension, flickSpeed, true);

      if (state.kind === "penis" && zone?.classList.contains("is-shooting-semen")) {
        showZoneHud(zone, "Climax · Shooting Semen!", 1900, 1);
      } else if (state.kind === "penis" && zone?.classList.contains("is-leaking-semen")) {
        showZoneHud(zone, "Easter Egg · Semen Leaking", 1650);
      } else if (
        (state.kind === "breast-l" || state.kind === "breast-r")
        && state.el.classList.contains("is-expressing-milk")
      ) {
        showZoneHud(zone, "Letdown · Expressing Milk!", 1900, 1);
      } else if (
        (state.kind === "breast-l" || state.kind === "breast-r")
        && state.el.classList.contains("is-leaking-milk")
      ) {
        const svgEl = state.el.closest("svg");
        const bothLeaking = svgEl
          ? svgEl.querySelectorAll(".pt-breast-unit.is-leaking-milk").length >= 2
          : false;
        showZoneHud(
          zone,
          bothLeaking ? "Both Breasts · Milk Leaking" : `Easter Egg · ${state.preset.shortName} Leaking`,
          1650,
        );
      } else {
        const releaseLabel = flickSpeed > 58 ? `Flick · ${state.preset.shortName}` : state.preset.hudLabel;
        showZoneHud(zone, releaseLabel, 1050);
      }
    } else {
      const rect = state.el.getBoundingClientRect();
      const relX = rect.width > 0 ? ((pointer.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) : 0;
      const relY = rect.height > 0 ? ((pointer.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) : 0;
      const isUpwardOrgan = state.kind === "penis" || state.kind === "vag-shaft" || state.kind === "anal-shaft";
      const isGroundedPad = state.kind === "vulva" || state.kind === "rosette";
      const pokeX = isGroundedPad
        ? -relX * 22
        : -relX * 76 + (Math.random() - 0.5) * 20;
      const pokeY = isUpwardOrgan
        ? (-92 - relY * 28)
        : isGroundedPad
          ? (38 - relY * 14)
          : (96 - relY * 32);
      const pokeSq = isUpwardOrgan ? -2.2 : isGroundedPad ? 2.4 : 2.8;
      impulseJigglePart(state.el, pokeX, pokeY, pokeSq);
      triggerSympatheticJiggle(state.el, state.kind, pokeX, pokeY, pokeSq);
      playOrganReleaseSlapFoley(state.el, state.kind, zone, 0.52, 62, false);
    }
  };

  host.addEventListener("pointerup", (event) => finishInteractionDrag(event as PointerEvent));
  host.addEventListener("pointercancel", (event) => finishInteractionDrag(event as PointerEvent));

  host.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    const xrayBtn = target?.closest?.("[data-pt-toggle-xray]") as HTMLElement | null;
    const sfxBtn = target?.closest?.("[data-pt-toggle-sfx]") as HTMLElement | null;
    if (!sfxBtn && !xrayBtn && performance.now() < suppressActionClickUntil) {
      event.stopPropagation();
      return;
    }
    if (xrayBtn && host.contains(xrayBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const root = xrayBtn.closest(".pulse-tabbed-root");
      const xrayCb = root?.querySelector<HTMLInputElement>(".pt-xray-toggle");
      if (xrayCb) {
        xrayCb.checked = !xrayCb.checked;
        if (xrayCb.checked) xrayCb.setAttribute("checked", "");
        else xrayCb.removeAttribute("checked");
        if (root) syncPulseArtworkMode(root);
      }
      unlockOrganAudio();
      playOrganSound("dial-tick", xrayBtn, { gain: 0.30, rate: xrayCb?.checked ? 1.02 : 0.88 });
      return;
    }
    if (sfxBtn && host.contains(sfxBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const root = sfxBtn.closest(".pulse-tabbed-root");
      const currentCb = root?.querySelector<HTMLInputElement>(".pt-sfx-toggle");
      const nextEnabled = !(currentCb ? currentCb.checked : isOrganSfxEnabled(sfxBtn));
      writeStoredSfxPreference(nextEnabled);
      if (nextEnabled) {
        setGlobalOrganSfxEnabled(true);
      }
      syncOrganSfxCheckboxes(document, nextEnabled);
      const panelSfx = byId<HTMLInputElement>("sst-lumi-sfx");
      if (panelSfx) panelSfx.checked = nextEnabled;
      if (nextEnabled) {
        unlockOrganAudio();
        playOrganSound("dial-tick", sfxBtn, { gain: 0.34, rate: 0.92 });
      }
      return;
    }

    const actionEl = target?.closest?.("[data-pt-action]") as Element | null;
    if (!actionEl || !host.contains(actionEl)) return;
    const zone = actionEl.closest(".pt-bio-zone");
    const page = actionEl.closest(".pt-page");
    const action = actionEl.getAttribute("data-pt-action") || "";
    unlockOrganAudio();
    playActionReflexFoley(action, actionEl);
    switch (action) {
      case "clench-vag": {
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        showZoneHud(zone, "Reflex · Peristaltic Clench", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="vulva"]'), 0, 26, 1.45);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="vagina"]'), 0, -34, 1.25);
        }
        break;
      }
      case "pulse-cervix":
        triggerZoneTransientClass(zone, "pt-fx-cervix", 820);
        showZoneHud(zone, "Reflex · Cervical Spasm", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), 0, -48, 1.35);
        }
        if (page) {
          const breastZone = page.querySelector(".pt-zone-breast");
          if (breastZone) {
            triggerZoneTransientClass(breastZone, "pt-fx-oxytocin", 900);
            showZoneHud(breastZone, "Coupled · Oxytocin Surge", 1100);
            impulseJigglePart(breastZone.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), -18, -48, 1.3);
            impulseJigglePart(breastZone.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), 18, -48, 1.3);
          }
        }
        break;
      case "pulse-ovary":
        triggerZoneTransientClass(zone, "pt-fx-ovary", 860);
        showZoneHud(zone, "Reflex · Follicular Pulse", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="ovary-l"]'), -24, 34, 1.1);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="ovary-r"]'), 24, 34, 1.1);
        }
        break;
      case "pulse-breast":
        triggerZoneTransientClass(zone, "pt-fx-letdown", 880);
        showZoneHud(zone, "Reflex · Letdown Wave", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="breast-l"]'), -20, 62, 1.55);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="breast-r"]'), 20, 58, 1.55);
        }
        if (page) {
          const wombZone = page.querySelector(".pt-zone-womb");
          if (wombZone) {
            triggerZoneTransientClass(wombZone, "pt-fx-oxytocin", 920);
            showZoneHud(wombZone, "Coupled · Oxytocin Pulse", 1100);
            impulseJigglePart(wombZone.querySelector<SVGElement>('[data-pt-jiggle="womb"]'), 0, -42, 1.3);
          }
        }
        break;
      case "clench-anal": {
        triggerZoneTransientClass(zone, "pt-fx-clench", 760);
        showZoneHud(zone, "Reflex · Sphincter Clamp", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), 44, 28, 1.45);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), -44, 28, 1.45);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="rosette"]'), 0, -18, -1.3);
        }
        break;
      }
      case "pulse-prostate":
        triggerZoneTransientClass(zone, "pt-fx-prostate", 880);
        showZoneHud(zone, "Reflex · Prostate Shockwave", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="prostate"]'), -32, -28, 1.35);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="glute-l"]'), 28, 22, 0.95);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="glute-r"]'), -28, 22, 0.95);
        }
        if (page) {
          const maleZone = page.querySelector(".pt-zone-male");
          if (maleZone) {
            triggerZoneTransientClass(maleZone, "pt-fx-twitch", 880);
            showZoneHud(maleZone, "Coupled · Arousal Twitch", 1100);
            impulseJigglePart(maleZone.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), 28, -68, -1.6);
            impulseJigglePart(maleZone.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), -18, -38, 1.15);
          }
        }
        break;
      case "pulse-male":
        triggerZoneTransientClass(zone, "pt-fx-twitch", 780);
        showZoneHud(zone, "Reflex · Vascular Throb", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="penis"]'), 22, -66, -1.5);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="scrotum"]'), -14, 48, 1.25);
        }
        break;
      case "pulse-bladder":
        triggerZoneTransientClass(zone, "pt-fx-strain", 800);
        showZoneHud(zone, "Reflex · Detrusor Spasm", 1150);
        if (zone) {
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="bladder"]'), 0, 52, 1.45);
          impulseJigglePart(zone.querySelector<SVGElement>('[data-pt-jiggle="bladder-phallus"]'), 28, 34, 1.1);
        }
        break;
      default:
        break;
    }
  });

  host.addEventListener("pointermove", (event) => {
    const pointer = event as PointerEvent;

    // 0. Active rotary drag on Cycle Chronometer
    if (activeRingDrag && pointer.pointerId === activeRingDrag.pointerId) {
      pointer.stopPropagation();
      updateRingScrubAt(activeRingDrag.ring, pointer.clientX, pointer.clientY, true);
      return;
    }

    // 1. Active elastic drag on a soft-body jiggle part
    if (activeDrag && pointer.pointerId === activeDrag.pointerId) {
      pointer.stopPropagation();
      const now = performance.now();
      const dt = Math.max(0.006, (now - activeDrag.lastTs) / 1000);
      const instVx = (pointer.clientX - activeDrag.lastX) / dt;
      const instVy = (pointer.clientY - activeDrag.lastY) / dt;
      activeDrag.velX = activeDrag.velX * 0.48 + instVx * 0.52;
      activeDrag.velY = activeDrag.velY * 0.48 + instVy * 0.52;
      activeDrag.lastX = pointer.clientX;
      activeDrag.lastY = pointer.clientY;
      activeDrag.lastTs = now;

      const dxPx = pointer.clientX - activeDrag.startX;
      const dyPx = pointer.clientY - activeDrag.startY;
      if (!activeDrag.moved && Math.hypot(dxPx, dyPx) >= 4) {
        activeDrag.moved = true;
        startOrganDragAudio(activeDrag.state.el, activeDrag.state.kind, activeDrag.state.zone);
      }

      if (activeDrag.moved) {
        const { state, leverX, leverY } = activeDrag;
        const p = state.preset;
        const svgDx = dxPx * activeDrag.scaleX;
        const svgDy = dyPx * activeDrag.scaleY;
        state.targetX = softClamp(svgDx * 0.96, p.maxX);
        state.targetY = softClamp(svgDy * 0.96, p.maxY);

        // Blend organ preset rotational coupling with true 2D grab-point lever torque
        const leverLen = Math.max(14, Math.hypot(leverX, leverY));
        const torqueDeg = ((leverX * state.targetY - leverY * state.targetX) / leverLen) * 1.85;
        const presetDeg = state.targetX * p.rotFromX + state.targetY * p.rotFromY;
        state.targetRot = softClamp(presetDeg * 0.62 + torqueDeg * 0.38, p.maxRot);
        state.targetSkew = softClamp((state.targetX / Math.max(1, p.maxX)) * p.maxSkew * 0.78, p.maxSkew);
        state.targetSq = softClamp(-state.targetY * 0.019 + Math.abs(state.targetX) * 0.012, p.maxSq);

        applySympatheticDragTension(state, activeDrag.tugged);

        const tension = Math.min(
          1,
          Math.hypot(state.targetX / Math.max(1, p.maxX), state.targetY / Math.max(1, p.maxY)) * 0.76,
        );
        if (tension > activeDrag.peakTension) activeDrag.peakTension = tension;

        const instSpeedSvg = Math.hypot(
          activeDrag.velX * activeDrag.scaleX,
          activeDrag.velY * activeDrag.scaleY,
        );
        const instVySvg = activeDrag.velY * activeDrag.scaleY;

        let easterStatus: "none" | "leak" | "shoot" | "express" = "none";
        let arousalWetness = 0;

        // Male Genitals Easter Egg: up/down stroke detection (single held drag or repeated drags)
        if (state.kind === "penis") {
          const vertSpeedSvg = Math.abs(instVySvg);
          if (activeDrag.strokeDir === 0) {
            if (Math.abs(svgDy) >= 2.5) {
              activeDrag.strokeDir = svgDy > 0 ? 1 : -1;
              activeDrag.extremumVal = svgDy;
              activeDrag.prevExtremumVal = 0;
              easterStatus = recordMaleStroke(state, Math.abs(svgDy), vertSpeedSvg, now);
            }
          } else if ((svgDy - activeDrag.extremumVal) * activeDrag.strokeDir > 0) {
            activeDrag.extremumVal = svgDy;
          } else if ((activeDrag.extremumVal - svgDy) * activeDrag.strokeDir >= 2.8) {
            const legAmp = Math.abs(activeDrag.extremumVal - activeDrag.prevExtremumVal);
            activeDrag.prevExtremumVal = activeDrag.extremumVal;
            activeDrag.extremumVal = svgDy;
            activeDrag.strokeDir = (activeDrag.strokeDir * -1) as -1 | 1;
            easterStatus = recordMaleStroke(state, Math.max(2.8, legAmp), vertSpeedSvg, now);
          }
          if (state.zone) {
            arousalWetness = Math.min(1, getMaleStim(state.zone).charge);
          }
        } else if (
          state.kind === "vag-shaft"
          || state.kind === "vagina"
          || state.kind === "vulva"
          || state.kind === "anal-shaft"
          || state.kind === "anal"
          || state.kind === "rosette"
          || state.kind === "prostate"
        ) {
          const vertSpeedSvg = Math.hypot(
            activeDrag.velX * activeDrag.scaleX * 0.45,
            instVySvg,
          );
          if (activeDrag.strokeDir === 0) {
            if (Math.abs(svgDy) >= 2.6) {
              activeDrag.strokeDir = svgDy > 0 ? 1 : -1;
              activeDrag.extremumVal = svgDy;
              activeDrag.prevExtremumVal = 0;
              playCanalHardThrustAccent(state.el, state.kind, state.zone, activeDrag.strokeDir, vertSpeedSvg);
            }
          } else if ((svgDy - activeDrag.extremumVal) * activeDrag.strokeDir > 0) {
            activeDrag.extremumVal = svgDy;
          } else if ((activeDrag.extremumVal - svgDy) * activeDrag.strokeDir >= 2.8) {
            activeDrag.prevExtremumVal = activeDrag.extremumVal;
            activeDrag.extremumVal = svgDy;
            activeDrag.strokeDir = (activeDrag.strokeDir * -1) as -1 | 1;
            playCanalHardThrustAccent(state.el, state.kind, state.zone, activeDrag.strokeDir, vertSpeedSvg);
          }
        } else if (state.kind === "breast-l" || state.kind === "breast-r") {
          // Female Breasts Easter Egg: repeated pull-and-release or held milking tugs
          const pullDist = Math.hypot(svgDx, svgDy);
          if (!activeDrag.initialPullCounted && pullDist >= 2.6) {
            activeDrag.initialPullCounted = true;
            activeDrag.turnSvgX = svgDx;
            activeDrag.turnSvgY = svgDy;
            activeDrag.turnDirX = svgDx / pullDist;
            activeDrag.turnDirY = svgDy / pullDist;
            easterStatus = recordBreastPull(state, pullDist, instSpeedSvg, now);
          } else if (activeDrag.initialPullCounted) {
            const dTurnX = svgDx - activeDrag.turnSvgX;
            const dTurnY = svgDy - activeDrag.turnSvgY;
            const dTurn = Math.hypot(dTurnX, dTurnY);
            const proj = dTurnX * activeDrag.turnDirX + dTurnY * activeDrag.turnDirY;
            if (proj > 0) {
              activeDrag.turnSvgX = svgDx;
              activeDrag.turnSvgY = svgDy;
            } else if (dTurn >= 3.0) {
              activeDrag.turnSvgX = svgDx;
              activeDrag.turnSvgY = svgDy;
              activeDrag.turnDirX = dTurnX / dTurn;
              activeDrag.turnDirY = dTurnY / dTurn;
              easterStatus = recordBreastPull(state, dTurn, instSpeedSvg, now);
            }
          }
          arousalWetness = Math.min(1, getBreastStim(state.el).charge);
        }

        // Continuously morph drag foley gain, pitch/viscosity, and timbre with real-time drag intensity!
        if (easterStatus !== "shoot") {
          updateOrganDragAudio(state.el, state.kind, state.zone, {
            speedSvg: instSpeedSvg,
            tension,
            vySvg: instVySvg,
            arousalWetness,
          });
        }

        if (easterStatus === "shoot" || easterStatus === "express") {
          // Climax / expressing HUD already set with reflex priority
        } else if (state.kind === "penis" && state.zone) {
          const mStim = getMaleStim(state.zone);
          if (state.zone.classList.contains("is-shooting-semen")) {
            // Keep climax HUD visible
          } else if (state.zone.classList.contains("is-leaking-semen")) {
            showZoneHud(state.zone, "Stroking · Semen Leaking", undefined, Math.min(1, mStim.charge));
          } else if (mStim.strokes >= 2) {
            showZoneHud(state.zone, "Stroking · Building Arousal...", undefined, Math.min(1, mStim.charge));
          } else {
            const pct = Math.max(5, Math.min(100, Math.round(tension * 100)));
            showZoneHud(state.zone, `${p.shortName} · ${pct}% ${p.dragVerb}`, undefined, tension);
          }
        } else if ((state.kind === "breast-l" || state.kind === "breast-r") && state.zone) {
          const bStim = getBreastStim(state.el);
          if (state.el.classList.contains("is-expressing-milk")) {
            // Keep letdown HUD visible
          } else if (state.el.classList.contains("is-leaking-milk")) {
            showZoneHud(state.zone, `${p.shortName} · Milk Leaking`, undefined, Math.min(1, bStim.charge));
          } else if (bStim.pulls >= 2) {
            showZoneHud(state.zone, `${p.shortName} · Building Letdown...`, undefined, Math.min(1, bStim.charge));
          } else {
            const pct = Math.max(5, Math.min(100, Math.round(tension * 100)));
            showZoneHud(state.zone, `${p.shortName} · ${pct}% ${p.dragVerb}`, undefined, tension);
          }
        } else {
          const pct = Math.max(5, Math.min(100, Math.round(tension * 100)));
          showZoneHud(state.zone, `${p.shortName} · ${pct}% ${p.dragVerb}`, undefined, tension);
        }
      }
      return;
    }

    const target = pointer.target as Element | null;
    if (!target || !host.contains(target)) return;

    // 2. Desktop hover-brush soft jiggle (mouse only, Live toggle on)
    if (pointer.pointerType === "mouse" && pointer.buttons === 0 && !prefersReducedMotion()) {
      const now = performance.now();
      const dt = Math.max(0.01, (now - lastBrushTs) / 1000);
      const bvx = lastBrushTs ? (pointer.clientX - lastBrushX) / dt : 0;
      const bvy = lastBrushTs ? (pointer.clientY - lastBrushY) / dt : 0;
      lastBrushX = pointer.clientX;
      lastBrushY = pointer.clientY;
      lastBrushTs = now;

      const speed = Math.hypot(bvx, bvy);
      if (speed > 130 && dt < 0.16) {
        const jiggleEl = target.closest?.("[data-pt-jiggle]") as SVGElement | null;
        const motionToggle = jiggleEl?.closest?.(".pulse-tabbed-root")?.querySelector<HTMLInputElement>(".pt-motion-toggle");
        if (jiggleEl && host.contains(jiggleEl) && (!motionToggle || motionToggle.checked)) {
          const prevAt = lastPartBrushAt.get(jiggleEl) || 0;
          if (now - prevAt > 65) {
            lastPartBrushAt.set(jiggleEl, now);
            const kind = jiggleEl.getAttribute("data-pt-jiggle") || "";
            const gain = JIGGLE_PRESETS[kind]?.brushGain ?? 1.0;
            const { sx, sy } = svgMetricsFor(jiggleEl);
            const ivx = Math.max(-128, Math.min(128, bvx * sx * 0.22 * gain));
            const ivy = Math.max(-128, Math.min(128, bvy * sy * 0.22 * gain));
            const isq = Math.max(-2.4, Math.min(2.4, (-ivy * 0.016 + Math.abs(ivx) * 0.008) * gain));
            impulseJigglePart(jiggleEl, ivx, ivy, isq);
            triggerSympatheticJiggle(jiggleEl, kind, ivx * 0.72, ivy * 0.72, isq * 0.62);
          }
        }
      }
    }

    // 3. Cycle Chronometer hover preview (desktop hover when not dragging)
    const ring = target.closest?.("[data-pt-ring]") as HTMLElement | null;
    if (ring && host.contains(ring)) {
      updateRingScrubAt(ring, pointer.clientX, pointer.clientY, false);
      return;
    }

    // 4. Anatomical part HUD callout
    const tipEl = target.closest?.("[data-pt-tip]") as Element | null;
    if (tipEl && host.contains(tipEl)) {
      const tip = tipEl.getAttribute("data-pt-tip");
      if (tip) showZoneHud(tipEl.closest(".pt-bio-zone"), tip);
    }
  });

  host.addEventListener("pointerout", (event) => {
    const pointer = event as PointerEvent;
    const target = pointer.target as Element | null;
    const related = pointer.relatedTarget as Element | null;
    if (!target) return;

    const ring = target.closest?.("[data-pt-ring]") as HTMLElement | null;
    if (ring && (!activeRingDrag || activeRingDrag.ring !== ring) && (!related || !ring.contains(related))) {
      ring.classList.remove("is-scrubbing");
      ring.style.removeProperty("--ring-rx");
      ring.style.removeProperty("--ring-ry");
      hideZoneHud(ring.closest(".pt-bio-zone"));
    }

    const zone = target.closest?.(".pt-bio-zone") as Element | null;
    if (zone && !activeDrag && !activeRingDrag && (!related || !zone.contains(related))) {
      hideZoneHud(zone);
    }
  });
}

function byId<T extends Element>(id: string): T | null {
  const scoped = panelRoot?.querySelector(`#${id}`) as T | null;
  if (scoped) return scoped;
  return document.getElementById(id) as T | null;
}

const DEFAULT_PANEL_STATUS = "Waiting for tracker tag...";
const LOADING_CONFIG_STATUS = "Loading config...";
const CONFIG_ERROR_STATUS_PREFIX = "Config load failed:";

const PANEL_HTML = `
  <section id="sst-lumi-panel" class="sst-lumi-panel">
    <header class="sst-lumi-header">
      <h3>Silly Sim Tracker</h3>
      <span class="sst-lumi-status" id="sst-lumi-status">${DEFAULT_PANEL_STATUS}</span>
    </header>
    <div class="sst-lumi-controls">
      <label>Template<select id="sst-lumi-template"></select></label>
      <label>Tracker tag<input id="sst-lumi-tag" type="text" value="tracker" maxlength="30" /></label>
      <label>Identifier<input id="sst-lumi-identifier" type="text" value="sim" maxlength="30" /></label>
      <label>Preferred format<select id="sst-lumi-format"><option value="json">JSON</option><option value="yaml">YAML</option></select></label>
      <label>Retain tracker tags in prompt<input id="sst-lumi-retain" type="number" min="0" max="20" value="3" /></label>
      <label class="sst-lumi-checkbox"><input id="sst-lumi-inline" type="checkbox" />Enable inline displays</label>
      <label class="sst-lumi-checkbox"><input id="sst-lumi-hide" type="checkbox" checked />Hide tracker tags in chat</label>
      <label class="sst-lumi-checkbox"><input id="sst-lumi-sfx" type="checkbox" checked />Enable organ &amp; fluid sound effects</label>
      <label>New-chat fertility cycle start
        <select id="sst-lumi-cycle-bias">
          <option value="random">Random</option>
          <option value="menstruating">Menstruating</option>
          <option value="start_follicular">Start of Follicular</option>
          <option value="close_ovulation">Close to Ovulation</option>
          <option value="ovulating">Ovulating</option>
          <option value="start_luteal">Start of Luteal</option>
          <option value="end_luteal">End of Luteal</option>
        </select>
      </label>
      <div class="sst-lumi-actions">
        <button id="sst-lumi-save" type="button">Save Settings</button>
        <button id="sst-lumi-export" type="button">Export Preset</button>
        <button id="sst-lumi-import" type="button">Import Preset</button>
      </div>
      <div id="sst-lumi-capabilities" class="sst-lumi-capabilities">Capabilities: loading...</div>
    </div>
    <details id="sst-lumi-packs-section" class="sst-lumi-packs-section">
      <summary class="sst-lumi-packs-summary">Inline Display Packs <span id="sst-lumi-packs-count" class="sst-lumi-packs-count">(0)</span></summary>
      <div class="sst-lumi-packs-controls">
        <div id="sst-lumi-packs-list" class="sst-lumi-packs-list"></div>
        <button id="sst-lumi-import-pack" type="button" class="sst-lumi-pack-import">Import Inline Pack</button>
        <div class="sst-lumi-pack-hint">Packs apply globally whenever "Enable inline displays" is on, independent of the selected template.</div>
      </div>
    </details>
    <details id="sst-lumi-llm-section" class="sst-lumi-llm-section">
      <summary class="sst-lumi-llm-summary">Secondary LLM Generation</summary>
      <div class="sst-lumi-llm-controls">
        <label class="sst-lumi-checkbox"><input id="sst-lumi-llm-enable" type="checkbox" />Enable secondary LLM generation</label>
        <label>Connection Profile
          <select id="sst-lumi-llm-connection"><option value="">Loading connections...</option></select>
        </label>
        <label>Model
          <div id="sst-lumi-llm-model-mount" class="sst-lumi-llm-model-mount"></div>
        </label>
        <label>Context Messages<input id="sst-lumi-llm-msgcount" type="number" min="1" max="50" value="5" /></label>
        <label>Temperature<input id="sst-lumi-llm-temp" type="number" min="0" max="2" step="0.1" value="0.7" /></label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-llm-strip" type="checkbox" checked />Strip structural HTML from context</label>
        <button id="sst-lumi-llm-regenerate" type="button" class="sst-lumi-llm-regenerate" disabled>Regenerate Last Tracker</button>
        <div id="sst-lumi-llm-status" class="sst-lumi-llm-status"></div>
      </div>
    </details>
    <details id="sst-lumi-typesafe-section" class="sst-lumi-llm-section">
      <summary class="sst-lumi-llm-summary">TypeSafe AI Quick Appends (Jev)</summary>
      <div class="sst-lumi-llm-controls">
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-enable" type="checkbox" />Enable TypeSafe gate &amp; quick appends</label>
        <label>API Key
          <input id="sst-lumi-ts-key" type="password" autocomplete="off" spellcheck="false" placeholder="Key from console.typesafe.ai" />
        </label>
        <label>Model<input id="sst-lumi-ts-model" type="text" placeholder="jev-latest" /></label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-quick" type="checkbox" checked />Quick-append fast lane (minor changes skip the full LLM)</label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-verify" type="checkbox" checked />Verify full-LLM appends before applying</label>
        <label class="sst-lumi-checkbox"><input id="sst-lumi-ts-conception" type="checkbox" checked />Jev decides gray-zone conceptions (replaces the coin flip)</label>
        <label>Confidence Floor<input id="sst-lumi-ts-confidence" type="number" min="0.3" max="0.95" step="0.05" value="0.6" /></label>
        <div class="sst-lumi-pack-hint">Requires "Enable secondary LLM generation" plus the cors_proxy permission. One Jev call gates each turn: no change → no append, minor change → numeric patch without an LLM call, anything else (or low confidence) → the full secondary LLM.</div>
      </div>
    </details>
    <div id="sst-lumi-body" class="sst-lumi-body"></div>
    <div id="sst-lumi-command" class="sst-lumi-command" style="display:none"></div>
  </section>
`;

const PANEL_CSS = `
  .sst-lumi-panel { width: 100%; max-height: min(80vh, 900px); overflow: auto; border: 1px solid var(--lumiverse-border); border-radius: calc(var(--lumiverse-radius) + 2px); background: linear-gradient(180deg, var(--lumiverse-fill) 0%, var(--lumiverse-fill-subtle) 100%); color: var(--lumiverse-text); box-shadow: 0 14px 50px rgba(0, 0, 0, 0.28); }
  .sst-lumi-header { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--lumiverse-border); }
  .sst-lumi-header h3 { margin: 0; font-size: 13px; }
  .sst-lumi-status { color: var(--lumiverse-text-muted); font-size: 11px; }
  .sst-lumi-controls { padding: 10px 12px; border-bottom: 1px solid var(--lumiverse-border); display: grid; gap: 8px; }
  .sst-lumi-controls label { font-size: 11px; color: var(--lumiverse-text-muted); display: grid; gap: 5px; }
  .sst-lumi-controls input[type="text"], .sst-lumi-controls input[type="number"], .sst-lumi-controls select { font-size: 12px; padding: 6px 8px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); }
  .sst-lumi-checkbox { align-items: center; display: flex !important; gap: 8px; }
  .sst-lumi-actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .sst-lumi-actions button { font-size: 12px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; }
  .sst-lumi-capabilities { font-size: 11px; color: var(--lumiverse-text-muted); border: 1px dashed var(--lumiverse-border); border-radius: 8px; padding: 7px 8px; }
  .sst-lumi-body { padding: 12px; display: grid; gap: 8px; }
  .sst-lumi-raw { font-size: 11px; border: 1px dashed var(--lumiverse-border); border-radius: 8px; padding: 8px; color: var(--lumiverse-text-muted); white-space: pre-wrap; word-break: break-word; }
  .sst-inline-section { border: 1px solid var(--lumiverse-border); border-radius: 10px; padding: 10px; background: var(--lumiverse-fill-subtle); }
  .sst-inline-title { font-size: 11px; color: var(--lumiverse-text-muted); margin-bottom: 8px; }
  .sst-inline-item { margin-bottom: 8px; }
  .sst-lumi-command { margin: 10px 12px 12px; padding: 10px; border: 1px solid var(--lumiverse-border); border-radius: 10px; background: var(--lumiverse-fill-subtle); display: grid; gap: 8px; }
  .sst-lumi-command textarea { width: 100%; min-height: 96px; resize: vertical; font-size: 11px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill); color: var(--lumiverse-text); padding: 8px; }
  .sst-lumi-command button { width: fit-content; font-size: 11px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; }
  .sst-lumi-packs-section { border-bottom: 1px solid var(--lumiverse-border); }
  .sst-lumi-packs-summary { padding: 10px 12px; font-size: 12px; cursor: pointer; color: var(--lumiverse-text); user-select: none; }
  .sst-lumi-packs-summary:hover { background: var(--lumiverse-fill-subtle); }
  .sst-lumi-packs-count { color: var(--lumiverse-text-muted); font-size: 11px; margin-left: 4px; }
  .sst-lumi-packs-controls { padding: 0 12px 10px; display: grid; gap: 8px; }
  .sst-lumi-packs-list { display: grid; gap: 6px; }
  .sst-lumi-packs-list:empty::before { content: "No packs imported. Click below to import one."; font-size: 11px; color: var(--lumiverse-text-muted); font-style: italic; }
  .sst-lumi-pack-row { display: flex; align-items: center; gap: 8px; padding: 7px 9px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); }
  .sst-lumi-pack-row.sst-pack-disabled { opacity: 0.55; }
  .sst-lumi-pack-info { flex: 1 1 auto; min-width: 0; display: grid; gap: 2px; }
  .sst-lumi-pack-name { font-size: 12px; color: var(--lumiverse-text); font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sst-lumi-pack-meta { font-size: 10px; color: var(--lumiverse-text-muted); }
  .sst-lumi-pack-toggle { display: flex; align-items: center; gap: 4px; font-size: 10px; color: var(--lumiverse-text-muted); cursor: pointer; }
  .sst-lumi-pack-remove { font-size: 11px; padding: 3px 7px; border: 1px solid var(--lumiverse-border); border-radius: 6px; background: var(--lumiverse-fill); color: var(--lumiverse-text); cursor: pointer; }
  .sst-lumi-pack-remove:hover { color: #ff6b6b; border-color: #ff6b6b; }
  .sst-lumi-pack-import { font-size: 11px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; width: fit-content; }
  .sst-lumi-pack-hint { font-size: 10px; color: var(--lumiverse-text-muted); font-style: italic; }
  .sst-lumi-llm-section { border-bottom: 1px solid var(--lumiverse-border); }
  .sst-lumi-llm-summary { padding: 10px 12px; font-size: 12px; cursor: pointer; color: var(--lumiverse-text); user-select: none; }
  .sst-lumi-llm-summary:hover { background: var(--lumiverse-fill-subtle); }
  .sst-lumi-llm-controls { padding: 0 12px 10px; display: grid; gap: 8px; }
  .sst-lumi-llm-controls label { font-size: 11px; color: var(--lumiverse-text-muted); display: grid; gap: 5px; }
  .sst-lumi-llm-controls input[type="text"], .sst-lumi-llm-controls input[type="password"], .sst-lumi-llm-controls input[type="number"], .sst-lumi-llm-controls select { font-size: 12px; padding: 6px 8px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); }
  .sst-lumi-llm-model-mount { width: 100%; }
  .sst-tracker-generating { display: inline-flex; align-items: center; gap: 6px; margin: 8px 0 0; padding: 4px 10px; font-size: 11px; line-height: 1.4; color: var(--lumiverse-text-muted); background: color-mix(in srgb, var(--lumiverse-accent, #7c6aef) 12%, transparent); border: 1px solid color-mix(in srgb, var(--lumiverse-accent, #7c6aef) 30%, transparent); border-radius: 999px; }
  .sst-tracker-generating::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--lumiverse-accent, #7c6aef); animation: sst-tracker-generating-pulse 1.2s ease-in-out infinite; }
  @keyframes sst-tracker-generating-pulse { 0%, 100% { opacity: 0.35; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.1); } }
  .sst-lumi-llm-regenerate { font-size: 11px; padding: 5px 10px; border: 1px solid var(--lumiverse-border); border-radius: 8px; background: var(--lumiverse-fill-subtle); color: var(--lumiverse-text); cursor: pointer; width: fit-content; }
  .sst-lumi-llm-regenerate:disabled { opacity: 0.5; cursor: not-allowed; }
  .sst-lumi-llm-status { font-size: 11px; color: var(--lumiverse-text-muted); min-height: 16px; }
  .sst-lumi-llm-status.sst-generating { color: var(--lumiverse-accent, #7c6aef); }
  .sst-lumi-llm-status.sst-error { color: #ff6b6b; }
  .sst-disabled { opacity: 0.5; pointer-events: none; }
  .sst-app-side-panel { position: fixed; top: 0; bottom: 0; width: 340px; z-index: 50; pointer-events: none; }
  .sst-app-side-panel.sst-app-side-right { right: 48px; }
  .sst-app-side-panel.sst-app-side-left { left: 0; }
  .sst-side-tracker-root { width: 100%; height: 100%; position: relative; overflow-y: auto; overflow-x: hidden; box-sizing: border-box; padding: 8px; display: flex; flex-direction: column; pointer-events: none; scrollbar-width: none; -ms-overflow-style: none; }
  .sst-side-tracker-root::-webkit-scrollbar { width: 0; height: 0; display: none; }
  .sst-side-tracker-root::-webkit-scrollbar-track { background: transparent; }
  .sst-side-tracker-root::-webkit-scrollbar-thumb { background: transparent; }
  .sst-side-tracker-root > #silly-sim-tracker-container { flex: 1 1 auto; min-height: 0; min-width: 0; max-width: 100%; display: flex; flex-direction: column; width: 100%; }
  .sst-side-tracker-root .sim-tracker-tab, .sst-side-tracker-root .sim-tracker-card, .sst-side-tracker-root .pulse-tabbed-root { pointer-events: auto; }
  .sst-message-tracker-host { width: 100%; max-width: 100%; min-width: 0; }
  .sst-theme-tactical #silly-sim-tracker-container { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumiverse-accent) 15%, transparent); }
`;

function sanitizeIdentifier(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") || "sim";
}

function sanitizeTagName(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "") || "tracker";
}

function sanitizeRetainCount(value: string): number {
  const num = Number(value);
  if (Number.isNaN(num)) return 3;
  return Math.max(0, Math.min(20, Math.floor(num)));
}

// Mirror backend.ts sanitizeSecondaryLLMModel — coerce known placeholder
// strings to "" so the field doesn't silently 400 the provider with
// model:"string" when the user enables the sidecar without filling it in.
const SECONDARY_LLM_MODEL_PLACEHOLDERS = new Set(["", "string", "model", "your-model-here", "null", "undefined"]);

function sanitizeSecondaryLLMModel(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return SECONDARY_LLM_MODEL_PLACEHOLDERS.has(trimmed.toLowerCase()) ? "" : trimmed;
}

function getAllPresets(config: TrackerConfig): TemplatePreset[] {
  return mergeTemplatePresets(BUILTIN_PRESETS, runtimeSeededPresets, config.userPresets);
}

function getPresetById(config: TrackerConfig, id: string): TemplatePreset {
  return getAllPresets(config).find((preset) => preset.id === id) || BUILTIN_PRESETS[0];
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractTrackerBlock(content: string, identifier: string): string | null {
  const tagName = sanitizeTagName(configTrackerTagNameHint || "tracker");
  const tagRe = new RegExp(String.raw`<${escapeRegex(tagName)}\b([^>]*)>([\s\S]*?)<\/${escapeRegex(tagName)}>` , "ig");
  const cleanIdentifier = sanitizeIdentifier(identifier);
  let tagMatch: RegExpExecArray | null;
  while ((tagMatch = tagRe.exec(content)) !== null) {
    const attrsRaw = tagMatch[1] || "";
    const attrs = parseTagAttrs(attrsRaw);
    const foundType = sanitizeIdentifier(attrs.type || "");
    if (foundType && foundType !== cleanIdentifier) continue;
    return tagMatch[2]?.trim() || null;
  }

  if (!cleanIdentifier) return null;
  const id = escapeRegex(cleanIdentifier);
  const re = new RegExp(String.raw`(?:^|\n)\s*\`\`\`[ \t]*${id}(?=[ \t\r\n]|$)[^\n\r]*\r?\n([\s\S]*?)\r?\n?\s*\`\`\``, "i");
  return content.match(re)?.[1]?.trim() || null;
}

function parseTagAttrs(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(raw)) !== null) {
    const key = match[1];
    const value = match[2] ?? match[3] ?? match[4] ?? "";
    out[key] = value;
  }
  return out;
}

let configTrackerTagNameHint = "tracker";

function readMessageContext(payload: unknown): { content: string | null; messageId: string | null; isUser: boolean | null } | null {
  if (!payload || typeof payload !== "object") return null;
  const value = payload as Record<string, unknown>;
  const messageIdCandidate = typeof value.messageId === "string" ? value.messageId : typeof value.message_id === "string" ? value.message_id : null;
  if (typeof value.content === "string") {
    return {
      content: value.content,
      messageId: messageIdCandidate,
      isUser: typeof value.is_user === "boolean" ? value.is_user : null,
    };
  }
  const nested = value.message as Record<string, unknown> | undefined;
  return {
    content: typeof nested?.content === "string" ? nested.content : null,
    messageId:
      typeof nested?.id === "string"
        ? nested.id
        : typeof nested?.messageId === "string"
          ? nested.messageId
          : messageIdCandidate,
    isUser: typeof nested?.is_user === "boolean" ? nested.is_user : null,
  };
}

function resolveTrackerMountMode(preset: TemplatePreset): TrackerMountMode {
  const fromPreset = typeof preset.templatePosition === "string" ? preset.templatePosition : "";
  const htmlTemplate = decodeTemplateHtml(preset.htmlTemplate);
  const fromHtml = htmlTemplate
    ? (htmlTemplate.match(/<!--\s*POSITION:\s*([A-Za-z_ -]+)\s*-->/i)?.[1] || "")
    : "";
  const raw = (fromPreset || fromHtml || "BOTTOM").trim().toUpperCase();
  if (raw === "TOP") return "message_top";
  if (raw === "LEFT") return "side_left";
  if (raw === "RIGHT") return "side_right";
  return "message_bottom";
}

function setStatus(text: string): void {
  const el = byId<HTMLElement>("sst-lumi-status");
  if (el) el.textContent = text;
}

function shouldResetStatusAfterConfigLoad(): boolean {
  const text = byId<HTMLElement>("sst-lumi-status")?.textContent?.trim() || "";
  return !text || text === LOADING_CONFIG_STATUS || text.startsWith(CONFIG_ERROR_STATUS_PREFIX);
}

function renderCapabilities(
  grantedPermissions: string[],
  requestedPermissions: string[],
  ephemeralPoolStatus: Record<string, unknown> | null,
): void {
  const perms = grantedPermissions.length ? grantedPermissions.join(", ") : "none";
  const missing = requestedPermissions.filter((p) => !grantedPermissions.includes(p));
  const missingText = missing.length ? ` | missing: ${missing.join(", ")}` : "";
  const extAvail = typeof ephemeralPoolStatus?.extensionAvailableBytes === "number"
    ? ` | ephemeral available: ${ephemeralPoolStatus.extensionAvailableBytes} bytes`
    : "";
  const text = `Capabilities: ${perms}${missingText}${extAvail}`;
  const el = byId<HTMLElement>("sst-lumi-capabilities");
  if (el) el.textContent = text;
}

function renderEmpty(message: string): void {
  const body = byId<HTMLElement>("sst-lumi-body");
  if (!body) return;
  releaseBodyView(body);
  body.innerHTML = "";
  const p = document.createElement("p");
  p.className = "sst-lumi-raw";
  p.textContent = message;
  body.appendChild(p);
}

function getReactionEmoji(value: unknown): string {
  const num = Number(value);
  if (num === 1) return "❤️";
  if (num === 2) return "😡";
  return "😐";
}

function darkenColor(hex: string, amount = 20): string {
  const clean = hex.replace("#", "");
  const r = Math.max(0, parseInt(clean.slice(0, 2), 16) - amount);
  const g = Math.max(0, parseInt(clean.slice(2, 4), 16) - amount);
  const b = Math.max(0, parseInt(clean.slice(4, 6), 16) - amount);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function normalizeHexColor(value: unknown, fallback = "#6a5acd"): string {
  const clean = typeof value === "string" ? value.trim().replace(/^#/, "") : "";
  if (/^[0-9a-f]{6}$/i.test(clean)) return `#${clean}`;
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return `#${clean.split("").map((digit) => `${digit}${digit}`).join("")}`;
  }
  return fallback;
}

function adjustColorBrightness(hex: string, brightnessPercent: number): string {
  const clean = (hex || "#000000").replace("#", "");
  const factor = Math.max(0, Math.min(100, brightnessPercent)) / 100;
  const r = Math.min(255, Math.max(0, Math.floor(parseInt(clean.substring(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.floor(parseInt(clean.substring(2, 4), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.floor(parseInt(clean.substring(4, 6), 16) * factor)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const hn = h / 360;
  const sn = s / 100;
  const ln = l / 100;
  if (sn === 0) {
    const gray = Math.round(ln * 255);
    return { r: gray, g: gray, b: gray };
  }

  const hue2rgb = (p: number, q: number, t: number): number => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

function adjustHslColor(hex: string, hueShift: number, saturationAdjust: number, lightnessAdjust: number): string {
  const clean = (hex || "#000000").replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const hsl = rgbToHsl(r, g, b);

  let h = (hsl.h + hueShift) % 360;
  if (h < 0) h += 360;
  const s = Math.max(0, Math.min(100, hsl.s + saturationAdjust));
  const l = Math.max(0, Math.min(100, hsl.l + lightnessAdjust));
  const rgb = hslToRgb(h, s, l);
  return `#${rgb.r.toString(16).padStart(2, "0")}${rgb.g.toString(16).padStart(2, "0")}${rgb.b.toString(16).padStart(2, "0")}`;
}

function decodeTemplateHtml(htmlTemplate?: string): string {
  const raw = htmlTemplate || "";
  if (!/&lt;(?:!--|style|div|script|section|article|span)\b/i.test(raw)) return raw;

  return raw
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
}

function extractTemplateLogic(htmlTemplate?: string): string | null {
  const decoded = decodeTemplateHtml(htmlTemplate);
  if (!decoded) return null;
  const scriptRegex = /<script\s+type=["']text\/x-handlebars-template-logic["'][^>]*>([\s\S]*?)<\/script>/i;
  const match = decoded.match(scriptRegex);
  if (!match?.[1]) return null;
  return match[1].trim();
}

function executeTemplateLogic<T extends Record<string, unknown>>(
  input: T,
  templateType: "single" | "tabbed" | "tracker",
  preset: TemplatePreset,
): T {
  const logic = extractTemplateLogic(preset.htmlTemplate);
  if (!logic) return input;
  try {
    const fn = new Function("data", "templateType", `"use strict";\n${logic}\n; return data;`) as (data: T, templateType: string) => T;
    return fn(input, templateType);
  } catch {
    return input;
  }
}

function normalizeCharacters(data: TrackerData): Array<Record<string, unknown>> {
  if (Array.isArray(data.characters)) return data.characters;
  const out: Array<Record<string, unknown>> = [];
  for (const [key, value] of Object.entries(data)) {
    if (key === "worldData") continue;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      out.push({ name: key, ...(value as Record<string, unknown>) });
    }
  }
  return out;
}

function getDeepValue(obj: unknown, path: string): unknown {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && !Array.isArray(current)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

function findNumericPaths(obj: unknown, prefix = ""): string[] {
  const paths: string[] = [];
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (typeof value === "number") {
        paths.push(path);
      } else if (value && typeof value === "object" && !Array.isArray(value)) {
        paths.push(...findNumericPaths(value, path));
      }
    }
  }
  return paths;
}

function calculateStatChanges(currentCharacters: Array<Record<string, unknown>>, previous: TrackerData | null): Record<string, Record<string, unknown>> {
  const changes: Record<string, Record<string, unknown>> = {};
  if (!previous) {
    for (const char of currentCharacters) {
      const name = typeof char.name === "string" ? char.name : "Character";
      changes[name] = {};
    }
    return changes;
  }

  const prevChars = normalizeCharacters(previous);
  const prevByName = new Map<string, Record<string, unknown>>();
  for (const char of prevChars) {
    const name = typeof char.name === "string" ? char.name : "";
    if (name) prevByName.set(name, char);
  }

  for (const current of currentCharacters) {
    const name = typeof current.name === "string" ? current.name : "Character";
    const prev = prevByName.get(name);
    if (!prev) {
      changes[name] = {};
      continue;
    }

    const out: Record<string, unknown> = {};
    for (const path of findNumericPaths(prev)) {
      const curVal = getDeepValue(current, path);
      const prevVal = getDeepValue(prev, path);
      if (typeof curVal === "number" && typeof prevVal === "number") {
        out[`${path}Change`] = curVal - prevVal;
      }
    }
    changes[name] = out;
  }
  return changes;
}

function registerTemplateHelpers(): void {
  if (helpersRegistered) return;
  helpersRegistered = true;

  Handlebars.registerHelper("eq", (a, b) => a === b);
  Handlebars.registerHelper("eqi", (a, b) => String(a || "").toLowerCase() === String(b || "").toLowerCase());
  Handlebars.registerHelper("cycleStage", cycleStage);
  Handlebars.registerHelper("cycleStageId", cycleStageId);
  Handlebars.registerHelper("cycleStageLabel", cycleStageLabel);
  Handlebars.registerHelper("cervixState", cervixState);
  Handlebars.registerHelper("cervixStateLabel", cervixStateLabel);
  Handlebars.registerHelper("cervixOsR", cervixOsR);
  Handlebars.registerHelper("cervixOsClass", cervixOsClass);
  Handlebars.registerHelper("fertilityRiskLabel", fertilityRiskLabel);
  Handlebars.registerHelper("fertilityRiskClass", fertilityRiskClass);
  Handlebars.registerHelper("hasFertilityTracking", hasFemaleBiology);
  Handlebars.registerHelper("hasRefractoryTracking", hasMaleBiology);
  Handlebars.registerHelper("hasMaleBiology", hasMaleBiology);
  Handlebars.registerHelper("hasFemaleBiology", hasFemaleBiology);
  Handlebars.registerHelper("isConceived", isConceived);
  Handlebars.registerHelper("clampPercent", clampPercent);
  Handlebars.registerHelper("percentOf", percentOf);
  Handlebars.registerHelper("maleFertilityLabel", maleFertilityLabel);
  Handlebars.registerHelper("maleFertilityPercent", maleFertilityPercent);
  Handlebars.registerHelper("semenPercent", semenPercent);
  Handlebars.registerHelper("wombFillTop", wombFillTop);
  Handlebars.registerHelper("wombFillHeight", wombFillHeight);
  Handlebars.registerHelper("vagShaftTopY", vagShaftTopY);
  Handlebars.registerHelper("vagDepthBar", vagDepthBar);
  Handlebars.registerHelper("analShaftTopY", analShaftTopY);
  Handlebars.registerHelper("hasAnalTracking", hasAnalTracking);
  Handlebars.registerHelper("hasProstateTracking", hasProstateTracking);
  Handlebars.registerHelper("hasLactationTracking", hasLactationTracking);
  Handlebars.registerHelper("milkPercent", milkPercent);
  Handlebars.registerHelper("analFillTop", analFillTop);
  Handlebars.registerHelper("analFillHeight", analFillHeight);
  Handlebars.registerHelper("semenFillTop", semenFillTop);
  Handlebars.registerHelper("semenFillHeight", semenFillHeight);
  Handlebars.registerHelper("hasBladderTracking", hasBladderTracking);
  Handlebars.registerHelper("bladderAnatomy", bladderAnatomy);
  Handlebars.registerHelper("isPhallicBladder", isPhallicBladder);
  Handlebars.registerHelper("bladderFillTop", bladderFillTop);
  Handlebars.registerHelper("bladderFillHeight", bladderFillHeight);
  Handlebars.registerHelper("bodyFrame", bodyFrame);
  Handlebars.registerHelper("isMascFrame", isMascFrame);
  Handlebars.registerHelper("isFemFrame", isFemFrame);
  // Variadic `or` / `and` — last argument is the Handlebars options
  // object, so we peel it off before folding. Values use JS truthiness
  // so `0`, `""`, `null`, `undefined`, and `false` are all falsy.
  Handlebars.registerHelper("or", function (...args: unknown[]) {
    const values = args.slice(0, -1);
    return values.some((v) => !!v);
  });
  Handlebars.registerHelper("and", function (...args: unknown[]) {
    const values = args.slice(0, -1);
    return values.every((v) => !!v);
  });
  Handlebars.registerHelper("not", (value: unknown) => !value);
  Handlebars.registerHelper("gt", (a, b) => Number(a) > Number(b));
  Handlebars.registerHelper("gte", (a, b) => Number(a) >= Number(b));
  Handlebars.registerHelper("lt", (a, b) => Number(a) < Number(b));
  Handlebars.registerHelper("lte", (a, b) => Number(a) <= Number(b));
  Handlebars.registerHelper("abs", (a) => Math.abs(Number(a) || 0));
  Handlebars.registerHelper("multiply", (a, b) => (Number(a) || 0) * (Number(b) || 0));
  Handlebars.registerHelper("subtract", (a, b) => (Number(a) || 0) - (Number(b) || 0));
  Handlebars.registerHelper("add", (a, b) => (Number(a) || 0) + (Number(b) || 0));
  Handlebars.registerHelper("divide", (a, b) => {
    const divisor = Number(b) || 0;
    return divisor === 0 ? 0 : (Number(a) || 0) / divisor;
  });
  Handlebars.registerHelper("divideRoundUp", (a, b) => {
    const divisor = Number(b) || 0;
    return divisor === 0 ? 0 : Math.ceil((Number(a) || 0) / divisor);
  });
  Handlebars.registerHelper("tabZIndex", (i) => 5 - (Number(i) || 0));
  Handlebars.registerHelper("tabOffset", (i) => (Number(i) || 0) * 65);
  Handlebars.registerHelper("isActiveCharacterPage", (index: unknown, options: { data?: { root?: Record<string, unknown> } }) => {
    const root = options?.data?.root || {};
    const active = Number(root.activeCharacterIndex ?? 0) || 0;
    return Number(index) === active;
  });
  Handlebars.registerHelper("initials", (name) => (typeof name === "string" && name.length ? name.charAt(0).toUpperCase() : "?"));
  Handlebars.registerHelper("rawFirstLetter", (name) => (typeof name === "string" && name.length ? name.charAt(0) : "?"));
  Handlebars.registerHelper("slugifyUnderscore", (name) => (typeof name === "string" ? name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s-]+/g, "_") : ""));
  Handlebars.registerHelper("slugifyDash", (name) => (typeof name === "string" ? name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-") : ""));
  Handlebars.registerHelper("camelCase", (name) => {
    if (typeof name !== "string") return "";
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s]+/g, " ")
      .trim()
      .split(/\s+/)
      .map((part, idx) => (idx === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)))
      .join("");
  });
  Handlebars.registerHelper("adjustColorBrightness", (hexColor, brightnessPercent) =>
    adjustColorBrightness(String(hexColor || "#000000"), Number(brightnessPercent) || 100),
  );
  Handlebars.registerHelper("adjustHSL", (hexColor, hueShift, saturationAdjust, lightnessAdjust) =>
    adjustHslColor(
      String(hexColor || "#000000"),
      Number(hueShift) || 0,
      Number(saturationAdjust) || 0,
      Number(lightnessAdjust) || 0,
    ),
  );
}

function extractCardTemplate(htmlTemplate?: string): string {
  const raw = decodeTemplateHtml(htmlTemplate);
  const start = raw.indexOf("<!-- CARD_TEMPLATE_START -->");
  const end = raw.indexOf("<!-- CARD_TEMPLATE_END -->");
  if (start !== -1 && end !== -1 && end > start) {
    return raw.substring(start + "<!-- CARD_TEMPLATE_START -->".length, end).trim();
  }
  return raw.trim();
}

function splitTemplateStyles(source: string): { html: string; styles: string[] } {
  const styles: string[] = [];
  const html = source.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_match, css: string) => {
    styles.push(css);
    return "";
  });
  return { html, styles };
}

function compactTemplateCss(css: string): string {
  // Strip comments and indentation only; selectors and declarations stay
  // verbatim so this cannot alter strings, calc() spacing, or at-rules.
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

function compileTemplate(preset: TemplatePreset): Handlebars.TemplateDelegate | null {
  const rawHtml = extractCardTemplate(preset.htmlTemplate);
  if (!rawHtml) return null;
  const { html, styles } = splitTemplateStyles(rawHtml);
  // Tracker CSS is global regardless of where the <style> tag sits in the
  // rendered host. Register each unique stylesheet once instead of embedding
  // a ~115 KB <style> inside every message's tracker DOM.
  if (styles.length > 0) templateStyleInjector?.(compactTemplateCss(styles.join("\n")));
  const cached = TEMPLATE_CACHE.get(preset.id);
  if (cached?.source === html) return cached.compiled;
  try {
    const compiled = Handlebars.compile(html);
    TEMPLATE_CACHE.set(preset.id, { source: html, compiled });
    return compiled;
  } catch {
    return null;
  }
}

function bodyState(stats: CharacterStats): BodyState {
  const chest = cupScaleFor(stats);
  const hasChest = hasLactationTracking(stats) || Boolean(cupSizeLabel(stats)) || bladderAnatomy(stats) !== "male";
  const fill = Math.max(clampPercent(stats.breast_fullness_pct), milkPercent(stats)) / 100;
  const size = hasChest ? (chest.y - 0.89) / (chest.y < 0.89 ? 0.33 : 0.59) : -1;
  const pregnant = stats.preg === true || cycleStage(stats) === "pregnancy";
  const days = Number(stats.days_preg);
  const gestation = pregnant && Number.isFinite(days) ? Math.max(0, Math.min(1, days / 280)) : 0;
  const texture = String(stats.skin_texture ?? "").trim().toLowerCase();
  // Body frame and chest fields can vary independently of external anatomy.
  // Legacy records can omit sex but retain one or both reproductive groups.
  const phallus = hasMaleBiology(stats) || hasExplicitMaleReproductiveData(stats);
  const labia = hasFemaleBiology(stats) || hasExplicitFemaleReproductiveData(stats);
  return {
    phallus,
    labia,
    frame: bodyFrame(stats) === "masc" ? 1 : 0,
    chest: Math.min(1.18, size + fill * 0.2),
    abdomen: Math.min(1.2, gestation ** 1.4 + clampPercent(stats.womb_fullness_pct) * 0.0014
      + clampPercent(stats.bladder_fullness_pct) * 0.0008),
    mass: Math.max(0.65, Math.min(1.65, chest.x * chest.y * 0.85 + fill * 0.35)),
    sacMass: scrotalMass(semenPercent(stats)),
    skin: computeSkinPalette(stats).base,
    texture: texture === "smooth" || texture === "freckled" ? texture : "natural",
  };
}

function buildTemplateData(
  data: TrackerData,
  preset: TemplatePreset,
  previousData: TrackerData | null,
  messageId: string | null,
  activeCharacterIndex = 0,
): {
  renderMode: "single" | "tabbed" | "tracker";
  input: Record<string, unknown>;
  fallbackRaw: string;
} {
  const worldData = (data.worldData || {}) as Record<string, unknown>;
  const configuredMaxCharacters = Number(preset.extSettings?.maxCharacters);
  const maxCharacters = Number.isFinite(configuredMaxCharacters) && configuredMaxCharacters > 0
    ? Math.floor(configuredMaxCharacters)
    : Number.POSITIVE_INFINITY;
  const characters = normalizeCharacters(data).slice(0, maxCharacters);
  const resolvedActiveCharacterIndex = characters.length > 0
    ? Math.max(0, Math.min(characters.length - 1, Math.trunc(Number(activeCharacterIndex)) || 0))
    : 0;
  const currentDate = typeof worldData.current_date === "string" ? worldData.current_date : "Unknown Date";
  const currentTime = typeof worldData.current_time === "string" ? worldData.current_time : "Unknown Time";
  const tabbed = (preset.htmlTemplate || "").includes("sim-tracker-tabs") || preset.id.includes("tabs");
  // Positioned templates normally compile once per character. Tracker mode is
  // an explicit opt-in for layouts that need one world panel around all cards.
  const trackerLevel = preset.extSettings?.renderMode === "tracker";
  const statChanges = calculateStatChanges(characters, previousData);
  const prevCharByName = new Map<string, CharacterStats>();
  if (previousData) {
    for (const prevChar of normalizeCharacters(previousData)) {
      const pStats = prevChar as CharacterStats;
      const pName = typeof pStats.name === "string" ? pStats.name : "";
      if (!pName) continue;
      const pNested = pStats && typeof pStats === "object" && typeof pStats.stats === "object" && pStats.stats !== null;
      const mergedPrev: CharacterStats = pNested
        ? { ...pStats, ...(pStats.stats as CharacterStats) }
        : { ...pStats };
      if (pNested) delete mergedPrev.stats;
      prevCharByName.set(pName, mergedPrev);
    }
  }

  const characterPayload = characters.map((character) => {
    const stats = character as CharacterStats;
    const name = typeof stats.name === "string" ? stats.name : "Character";
    const bgColor = normalizeHexColor(stats.bg);

    const isNestedStats =
      stats && typeof stats === "object" && typeof stats.stats === "object" && stats.stats !== null;

    const templateStats: CharacterStats = isNestedStats
      ? { ...stats, ...(stats.stats as CharacterStats) }
      : { ...stats };

    // Remove the nested stats reference to avoid shadowing / confusion
    if (isNestedStats) {
      delete templateStats.stats;
    }

    const normalizedCycleStage =
      typeof templateStats.cycle_stage === "string" ? templateStats.cycle_stage.toLowerCase() : templateStats.cycle_stage;
    const normalizedSex = typeof templateStats.sex === "string" ? templateStats.sex.toLowerCase() : templateStats.sex;

    const resolvedStats = {
      ...templateStats,
      sex: normalizedSex,
      cycle_stage: normalizedCycleStage,
      ...(statChanges[name] || {}),
      internal_thought: stats.internal_thought || stats.thought || "No thought recorded.",
      relationshipStatus: stats.relationshipStatus || "Unknown Status",
      desireStatus: stats.desireStatus || "Unknown Desire",
      inactive: Boolean(stats.inactive),
      inactiveReason: Number(stats.inactiveReason || 0),
    };

    const prevStats = prevCharByName.get(name) || null;

    const body = preset.extSettings?.body3d ? bodyState(resolvedStats) : null;
    const bAnatomy = bladderAnatomy(resolvedStats);
    const frame = bodyFrame(resolvedStats);
    return {
      name,
      characterName: name,
      ...(body && {
        body3d: JSON.stringify({ ...body, idleSeed: standingSeed(messageId, name) }),
        previousBody3d: prevStats ? JSON.stringify(bodyState(prevStats)) : "",
        textureLabel: body.texture,
      }),
      currentDate,
      currentTime,
      stats: resolvedStats,
      breastGeometry: computeBreastGeometry(resolvedStats),
      maleGeometry: computeMaleGenitalElastic(
        ZERO_DEFLECTION,
        ZERO_DEFLECTION,
        ZERO_DEFLECTION,
        ZERO_DEFLECTION,
        semenPercent(resolvedStats),
      ),
      glutesGeometry: computeGlutesElastic(
        frame,
        ZERO_DEFLECTION,
        ZERO_DEFLECTION,
        clampPercent((resolvedStats as CharacterStats).anal_depth_pct) > 0,
      ),
      vulvaGeometry: computeVulvaElastic("womb", ZERO_DEFLECTION, vagDepthValue(resolvedStats) > 0),
      bladderVulvaGeometry: computeVulvaElastic("bladder", ZERO_DEFLECTION, false),
      bladderPhallusGeometry: computeBladderPhallusElastic(
        bAnatomy === "futanari" ? "futanari" : "male",
        ZERO_DEFLECTION,
      ),
      physiology: computePulsePhysiology(resolvedStats, prevStats),
      skinPalette: computeSkinPalette(resolvedStats),
      bgColor,
      darkerBgColor: darkenColor(bgColor),
      reactionEmoji: getReactionEmoji(stats.last_react),
      healthIcon: Number(stats.health) === 1 ? "🤕" : Number(stats.health) === 2 ? "💀" : null,
      showThoughtBubble: true,
    };
  });

  if (tabbed || trackerLevel) {
    return {
      renderMode: trackerLevel ? "tracker" : "tabbed",
      input: {
        characters: characterPayload,
        worldData,
        currentDate,
        currentTime,
        activeCharacterIndex: resolvedActiveCharacterIndex,
      },
      fallbackRaw: JSON.stringify(data, null, 2),
    };
  }

  return {
    renderMode: "single",
    input: {
      characters: characterPayload,
      worldData,
      currentDate,
      currentTime,
      activeCharacterIndex: resolvedActiveCharacterIndex,
    },
    fallbackRaw: JSON.stringify(data, null, 2),
  };
}

function applyThemeClass(preset: TemplatePreset): void {
  const panel = byId<HTMLElement>("sst-lumi-panel");
  if (!panel) return;
  panel.classList.remove("sst-theme-dating", "sst-theme-tactical");
  if (preset.id.includes("tactical")) panel.classList.add("sst-theme-tactical");
  else if (preset.id.includes("dating")) panel.classList.add("sst-theme-dating");
}

function renderTracker(
  data: TrackerData,
  raw: string,
  preset: TemplatePreset,
  previousData: TrackerData | null,
  messageId: string | null,
  injectSanitized: (html: string) => void,
): void {
  const body = byId<HTMLElement>("sst-lumi-body");
  if (!body) return;
  body.innerHTML = "";

  const markup = buildTrackerMarkup(data, preset, previousData, messageId);
  if (!markup.html) {
    renderEmpty(raw);
    return;
  }
  injectSanitized(markup.html);
  resetPulseLazyArtworks(body, markup.pulseArtworks);
  PULSE_HOST_RERENDERS.set(body, (activeIndex) => {
    const nextMarkup = buildTrackerMarkup(data, preset, previousData, messageId, activeIndex);
    if (!nextMarkup.html) return;
    if (swapPulseViewportMarkup(body, nextMarkup.html, nextMarkup.pulseArtworks)) {
      restorePulseUiState(body, { activeCharIndex: activeIndex });
      bindPulseThreadInteractions(body);
      return;
    }
    const prevUi = snapshotPulseUiState(body);
    body.innerHTML = "";
    injectSanitized(nextMarkup.html);
    resetPulseLazyArtworks(body, nextMarkup.pulseArtworks);
    restoreFormControlState(body);
    restorePulseUiState(body, { ...(prevUi || {}), activeCharIndex: activeIndex });
    bindPulseThreadInteractions(body);
  });
  bindPulseThreadInteractions(body);
}

function buildTrackerMarkup(
  data: TrackerData,
  preset: TemplatePreset,
  previousData: TrackerData | null,
  messageId: string | null,
  activeCharacterIndex = 0,
): { html: string | null; fallbackRaw: string; pulseArtworks?: string[] } {

  const compiled = compileTemplate(preset);
  if (!compiled) {
    return { html: null, fallbackRaw: rawJson(data) };
  }

  const prep = buildTemplateData(data, preset, previousData, messageId, activeCharacterIndex);
  try {
    let cardsHtml = "";
    if (prep.renderMode !== "single") {
      const transformed = executeTemplateLogic(prep.input, prep.renderMode, preset);
      cardsHtml = compiled(transformed);
    } else {
      const inputChars = ((prep.input.characters as Array<Record<string, unknown>>) || []);
      cardsHtml = inputChars.map((item) => compiled(executeTemplateLogic(item, "single", preset))).join("");
    }
    const wrapped = `<div id="silly-sim-tracker-container" style="width:100%;">${cardsHtml}</div>`;
    const lazy = extractPulseLazyArtworks(wrapped);
    return {
      html: lazy.html,
      fallbackRaw: prep.fallbackRaw,
      ...(lazy.pulseArtworks ? { pulseArtworks: lazy.pulseArtworks } : {}),
    };
  } catch {
    return { html: null, fallbackRaw: prep.fallbackRaw };
  }
}

function rawJson(data: TrackerData): string {
  try {
    return JSON.stringify(data, null, 2);
  } catch {
    return "{}";
  }
}

function showCommandResult(payload: Record<string, unknown>): void {
  const panel = byId<HTMLElement>("sst-lumi-command");
  if (!panel) return;

  const ok = Boolean(payload.ok);
  const message = typeof payload.message === "string" ? payload.message : "";
  const block = typeof payload.block === "string" ? payload.block : "";

  if (!message && !block) {
    panel.style.display = "none";
    panel.innerHTML = "";
    return;
  }

  const escaped = message
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

  panel.style.display = "grid";
  panel.innerHTML = `
    <div style="font-size:11px;color:${ok ? "var(--lumiverse-text)" : "#ff6b6b"};">${escaped}</div>
    ${block ? `<textarea id="sst-lumi-command-block" readonly></textarea><button id="sst-lumi-copy-block" type="button">Copy Block</button>` : ""}
  `;

  if (block) {
    const textarea = byId<HTMLTextAreaElement>("sst-lumi-command-block");
    if (textarea) textarea.value = block;
    const copyBtn = byId<HTMLElement>("sst-lumi-copy-block");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(block);
      } catch {
        if (textarea) {
          textarea.focus();
          textarea.select();
        }
      }
    });
  }
}

function mountTemplateOptions(config: TrackerConfig): void {
  const select = byId<HTMLSelectElement>("sst-lumi-template");
  if (!select) return;
  select.innerHTML = "";
  const presets = getAllPresets(config);
  for (const preset of presets) {
    const option = document.createElement("option");
    option.value = preset.id;
    option.textContent = preset.templateName;
    select.appendChild(option);
  }
  if (presets.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No templates available";
    select.appendChild(option);
  }
}

function downloadJson(filename: string, content: unknown): void {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function setup(ctx: SpindleFrontendContext) {
  // Lumiverse 1.0.6+ can explicitly release queued startup events once the
  // frontend has registered its handlers and issued its initial requests.
  const readyGate = createReadyGate(ctx);
  registerTemplateHelpers();
  ctx.dom.cleanup();

  const registeredTemplateCss = new Set<string>();
  templateStyleInjector = (css: string) => {
    if (!css || registeredTemplateCss.has(css)) return;
    registeredTemplateCss.add(css);
    ctx.dom.addStyle(css);
  };
  templateHtmlSanitizer = (target: Element, html: string) => {
    const wrapper = ctx.dom.inject(target, html, "beforeend");
    while (wrapper.firstChild) target.appendChild(wrapper.firstChild);
    ctx.dom.uninject(wrapper);
  };

  type PendingResourceRequest = {
    parts: string[];
    total: number;
    received: number;
    resolve: (value: string) => void;
    reject: (error: Error) => void;
    timer: number;
  };
  const pendingResourceRequests = new Map<string, PendingResourceRequest>();
  let nextResourceRequestId = 1;

  const requestResource = (
    resource: "body3d_module" | "body_model" | "organ_audio_samples",
    timeoutMs = 45000,
  ): Promise<string> => new Promise((resolve, reject) => {
    const requestId = nextResourceRequestId++;
    const key = `${resource}:${requestId}`;
    const timer = window.setTimeout(() => {
      pendingResourceRequests.delete(key);
      reject(new Error(`Timed out loading ${resource}`));
    }, timeoutMs);
    pendingResourceRequests.set(key, { parts: [], total: 0, received: 0, resolve, reject, timer });
    ctx.sendToBackend({ type: "get_resource", resource, requestId });
  });

  const decodeBase64Bytes = (base64: string): Uint8Array => {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  };

  configureBody3d({
    moduleLoader: async () => {
      const source = await requestResource("body3d_module");
      const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      try {
        // Static import cannot work: Spindle imports the manifest frontend as
        // a blob module, so the deferred 3D bundle has no build-time URL and
        // is delivered on demand as a storage-backed resource.
        const mod = (await import(/* @vite-ignore */ url)) as Partial<Body3dModule>;
        if (typeof mod.bindBodyView !== "function" || typeof mod.configureBodyModelLoader !== "function") {
          throw new Error("Invalid 3D module");
        }
        return mod as Body3dModule;
      } finally {
        URL.revokeObjectURL(url);
      }
    },
    modelLoader: async () => decodeBase64Bytes(await requestResource("body_model")),
  });
  setOrganAudioSampleLoader(async () => JSON.parse(await requestResource("organ_audio_samples")));

  let config: TrackerConfig = { ...DEFAULT_CONFIG };
  let removeHideStyle: (() => void) | null = null;
  let removeTagInterceptor: (() => void) | null = null;
  let tagInterceptorSignature: string | null = null;
  let previousTrackerData: TrackerData | null = null;
  let latestContent: string | null = null;
  let latestTrackerMessageId: string | null = null;
  let latestTrackerRaw: string | null = null;
  let latestTrackerSourceContent: string | null = null;
  let configReady = false;
  let pendingTrackerPayload: {
    raw: string;
    sourceContent: string;
    messageId: string | null;
    chatId: string | null;
    authoritative: boolean;
  } | null = null;
  let awaitingLatestTrackerChatId: string | null = null;
  let initialTrackerRehydrateRequested = false;
  const latestTrackerRequestsInFlight = new Map<string, { requestId: number; revision: number }>();
  let trackerSelectionRevision = 0;
  let trackerRequestId = 0;
  let trackerSelectionKey = JSON.stringify([config.trackerTagName, config.codeBlockIdentifier]);
  const trackerMessageIds = new Set<string>();
  const trackerMessageMounts = new Map<string, Element>();
  type TrackerRenderInputs = {
    data: TrackerData;
    preset: TemplatePreset;
    previousData: TrackerData | null;
    mode: TrackerMountMode;
  };
  type LatestMessageRenderIntent = TrackerRenderInputs & { messageId: string };
  const trackerMessageRenders = new Map<string, TrackerRenderInputs>();
  // Streaming may deliver the same message's tracker several times. Freeze
  // its baseline so final-chunk re-renders do not compare the payload to itself.
  const trackerComparisonBaselines = new Map<string, TrackerData | null>();
  const trackerGeneratingIndicators = new Map<string, Element>();
  let latestMessageRenderIntent: LatestMessageRenderIntent | null = null;
  let pendingGeneratingIndicatorMessageId: string | null = null;
  const inlineProcessor = createInlineTemplateProcessor({
    getConfig: () => ({
      enableInlineTemplates: config.enableInlineTemplates,
      inlinePacks: config.inlinePacks,
    }),
    getPreset: () => getPresetById(config, config.templateId),
  });
  let sideTrackerMount: Element | null = null;
  let sideAppMount: { mount: any; side: string } | null = null;
  let grantedPermissions: string[] = [];
  let requestedPermissions: string[] = [];
  let ephemeralPoolStatus: Record<string, unknown> | null = null;
  let connections: ConnectionProfile[] = [];
  let modelCombobox: SpindleModelComboboxHandle | null = null;
  let currentChatId: string | null = null;

  const removePanelStyle = ctx.dom.addStyle(PANEL_CSS);
  const mountRoot = ctx.ui.mount("settings_extensions");

  // Defensive cleanup: if a previous hot/reload cycle left stale panels,
  // remove them before injecting a fresh instance.
  const stalePanels = document.querySelectorAll("#sst-lumi-panel");
  stalePanels.forEach((node) => node.remove());

  panelRoot = ctx.dom.inject(mountRoot, PANEL_HTML, "beforeend");
  renderCapabilities([], [], null);
  mountTemplateOptions(config);

  const applyHideStyle = () => {
    if (removeHideStyle) {
      removeHideStyle();
      removeHideStyle = null;
    }
    removeHideStyle = ctx.dom.addStyle(
      `pre[data-code-lang="${config.codeBlockIdentifier}"] { display: ${config.hideSimBlocks ? "none" : "block"} !important; }`,
    );
  };

  const buildConnectionRef = (connectionId: string) =>
    connectionId
      ? ({ kind: "llm", id: connectionId } as const)
      : ({ kind: "llm" } as const);

  const ensureModelCombobox = () => {
    if (modelCombobox) return modelCombobox;
    const mount = byId<HTMLElement>("sst-lumi-llm-model-mount");
    if (!mount) return null;
    modelCombobox = ctx.components.mountModelCombobox(mount, {
      value: config.secondaryLLMModel,
      connection: buildConnectionRef(config.secondaryLLMConnectionId),
      appearance: "standard",
      placeholder: "Leave empty to use connection default",
      browseHint: "Search the connection's catalog",
      onChange: (value) => {
        config = { ...config, secondaryLLMModel: value };
      },
    });
    return modelCombobox;
  };

  const populateConnectionDropdown = () => {
    const select = byId<HTMLSelectElement>("sst-lumi-llm-connection");
    if (!select) return;
    select.innerHTML = "";
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = connections.length ? "Use default connection" : "No connections available";
    select.appendChild(emptyOption);
    for (const conn of connections) {
      const option = document.createElement("option");
      option.value = conn.id;
      option.textContent = `${conn.name} (${conn.provider}${conn.model ? " / " + conn.model : ""})${conn.is_default ? " [default]" : ""}`;
      select.appendChild(option);
    }
    if (config.secondaryLLMConnectionId) {
      select.value = config.secondaryLLMConnectionId;
    }
    ensureModelCombobox()?.update({
      connection: buildConnectionRef(config.secondaryLLMConnectionId),
    });
  };

  const setLLMStatus = (text: string, type: "" | "generating" | "error" = "") => {
    const el = byId<HTMLElement>("sst-lumi-llm-status");
    if (!el) return;
    el.textContent = text;
    el.className = "sst-lumi-llm-status" + (type ? ` sst-${type}` : "");
  };

  const hasPermission = (name: string): boolean => grantedPermissions.includes(name);

  const updateRegenerateButton = () => {
    const btn = byId<HTMLButtonElement>("sst-lumi-llm-regenerate");
    if (!btn) return;
    const llmAvailable =
      hasPermission("generation") && hasPermission("chat_mutation") && hasPermission("generation_parameters");
    btn.disabled = !(config.useSecondaryLLM && llmAvailable && currentChatId);
    btn.title = btn.disabled
      ? "Regenerate becomes available once a chat is open and the secondary LLM is enabled"
      : latestTrackerMessageId
        ? "Strip the existing tracker block and ask the secondary LLM to produce a fresh one"
        : "Run the secondary LLM against the latest assistant message";
  };

  const updatePermissionGatedControls = () => {
    const llmSection = byId<HTMLDetailsElement>("sst-lumi-llm-section");
    const llmEnable = byId<HTMLInputElement>("sst-lumi-llm-enable");
    if (llmSection) {
      const genGranted = hasPermission("generation");
      const mutGranted = hasPermission("chat_mutation");
      const paramsGranted = hasPermission("generation_parameters");
      const llmAvailable = genGranted && mutGranted && paramsGranted;
      llmSection.classList.toggle("sst-disabled", !llmAvailable);
      if (llmEnable) llmEnable.disabled = !llmAvailable;
      if (!llmAvailable) {
        const missing: string[] = [];
        if (!genGranted) missing.push("generation");
        if (!mutGranted) missing.push("chat_mutation");
        if (!paramsGranted) missing.push("generation_parameters");
        setLLMStatus(`Requires permission: ${missing.join(", ")}`, "error");
      }
    }
    updateRegenerateButton();
  };

  const applyTagInterceptor = () => {
    const signature = JSON.stringify([
      config.trackerTagName,
      config.codeBlockIdentifier,
      config.hideSimBlocks,
    ]);
    if (removeTagInterceptor && tagInterceptorSignature === signature) return;
    if (removeTagInterceptor) {
      removeTagInterceptor();
      removeTagInterceptor = null;
    }
    removeTagInterceptor = ctx.messages.registerTagInterceptor(
      {
        tagName: config.trackerTagName,
        attrs: { type: config.codeBlockIdentifier },
        removeFromMessage: config.hideSimBlocks,
      },
      (payload) => {
        const payloadChatId = payload.chatId || null;
        // Tag interception also runs for chats generating in the background.
        // Removing the raw tag is global host behavior, but rendering it is
        // only valid for the chat the user is actually viewing. In particular,
        // a background payload must never be treated as navigation: doing so
        // calls resetChatState() and uninjects the visible chat's tracker.
        if (!isActivityForActiveChat(payloadChatId)) return;
        if (typeof payload.content !== "string" || !payload.content.trim()) return;
        const sourceContent = typeof payload.fullMatch === "string" ? payload.fullMatch : payload.content;
        const messageId = payload.messageId || null;
        // The host strips all matching tags regardless of this callback.
        // Mounting history must not parse/render/report every old tracker.
        if (!configReady || awaitingLatestTrackerChatId) return;
        if (!messageId) return;
        const isSelected = messageId === latestTrackerMessageId;
        const isNewest = messageId === ctx.messages.getLatestMessageId();
        if (!isSelected && !isNewest) return;
        if (!isSelected && !payload.isStreaming) {
          if (currentChatId) requestLatestTracker(currentChatId, true);
          return;
        }
        if (isSelected && payload.content === latestTrackerRaw) {
          retryLatestMessageRenderIntent(messageId);
          return;
        }
        handleTrackerPayload(payload.content, sourceContent, messageId);
      },
    );
    tagInterceptorSignature = signature;
  };

  const syncControls = () => {
    mountTemplateOptions(config);
    const templateSelect = byId<HTMLSelectElement>("sst-lumi-template");
    const tagInput = byId<HTMLInputElement>("sst-lumi-tag");
    const identifierInput = byId<HTMLInputElement>("sst-lumi-identifier");
    const hideInput = byId<HTMLInputElement>("sst-lumi-hide");
    const inlineInput = byId<HTMLInputElement>("sst-lumi-inline");
    const sfxInput = byId<HTMLInputElement>("sst-lumi-sfx");
    const formatSelect = byId<HTMLSelectElement>("sst-lumi-format");
    const retainInput = byId<HTMLInputElement>("sst-lumi-retain");
    if (templateSelect) templateSelect.value = config.templateId;
    if (tagInput) tagInput.value = config.trackerTagName;
    if (identifierInput) identifierInput.value = config.codeBlockIdentifier;
    if (hideInput) hideInput.checked = config.hideSimBlocks;
    if (inlineInput) inlineInput.checked = config.enableInlineTemplates;
    if (sfxInput) sfxInput.checked = config.enableOrganSfx;
    if (formatSelect) formatSelect.value = config.trackerFormat;
    if (retainInput) retainInput.value = String(config.retainTrackerCount);

    const cycleBiasSelect = byId<HTMLSelectElement>("sst-lumi-cycle-bias");
    if (cycleBiasSelect) cycleBiasSelect.value = config.fertilityCycleBias;

    const llmEnable = byId<HTMLInputElement>("sst-lumi-llm-enable");
    const llmMsgCount = byId<HTMLInputElement>("sst-lumi-llm-msgcount");
    const llmTemp = byId<HTMLInputElement>("sst-lumi-llm-temp");
    const llmStrip = byId<HTMLInputElement>("sst-lumi-llm-strip");
    if (llmEnable) llmEnable.checked = config.useSecondaryLLM;
    if (llmMsgCount) llmMsgCount.value = String(config.secondaryLLMMessageCount);
    if (llmTemp) llmTemp.value = String(config.secondaryLLMTemperature);
    if (llmStrip) llmStrip.checked = config.secondaryLLMStripHTML;
    const tsEnable = byId<HTMLInputElement>("sst-lumi-ts-enable");
    const tsKey = byId<HTMLInputElement>("sst-lumi-ts-key");
    const tsModel = byId<HTMLInputElement>("sst-lumi-ts-model");
    const tsQuick = byId<HTMLInputElement>("sst-lumi-ts-quick");
    const tsVerify = byId<HTMLInputElement>("sst-lumi-ts-verify");
    const tsConception = byId<HTMLInputElement>("sst-lumi-ts-conception");
    const tsConfidence = byId<HTMLInputElement>("sst-lumi-ts-confidence");
    if (tsEnable) tsEnable.checked = config.typeSafeEnabled;
    if (tsKey) tsKey.value = config.typeSafeApiKey;
    if (tsModel) tsModel.value = config.typeSafeModel;
    if (tsQuick) tsQuick.checked = config.typeSafeQuickAppend;
    if (tsVerify) tsVerify.checked = config.typeSafeVerify;
    if (tsConception) tsConception.checked = config.typeSafeConception;
    if (tsConfidence) tsConfidence.value = String(config.typeSafeConfidenceFloor);
    populateConnectionDropdown();
    ensureModelCombobox()?.update({ value: config.secondaryLLMModel });
    updateRegenerateButton();
    renderInlinePacksList();
  };

  const renderInlinePacksList = () => {
    const list = byId<HTMLElement>("sst-lumi-packs-list");
    const countLabel = byId<HTMLElement>("sst-lumi-packs-count");
    if (!list) return;
    list.innerHTML = "";
    const packs = config.inlinePacks;
    if (countLabel) countLabel.textContent = `(${packs.length})`;
    for (let i = 0; i < packs.length; i += 1) {
      const pack = packs[i] as Record<string, unknown>;
      const enabled = pack.enabled !== false;
      const name = typeof pack.templateName === "string" && pack.templateName.trim() ? pack.templateName : "Unnamed pack";
      const author = typeof pack.templateAuthor === "string" && pack.templateAuthor.trim() ? pack.templateAuthor : "Unknown";
      const templateCount = Array.isArray(pack.inlineTemplates) ? pack.inlineTemplates.length : 0;

      const row = document.createElement("div");
      row.className = `sst-lumi-pack-row${enabled ? "" : " sst-pack-disabled"}`;

      const info = document.createElement("div");
      info.className = "sst-lumi-pack-info";
      const nameEl = document.createElement("div");
      nameEl.className = "sst-lumi-pack-name";
      nameEl.textContent = name;
      const metaEl = document.createElement("div");
      metaEl.className = "sst-lumi-pack-meta";
      metaEl.textContent = `by ${author} · ${templateCount} template${templateCount === 1 ? "" : "s"}`;
      info.append(nameEl, metaEl);

      const toggleLabel = document.createElement("label");
      toggleLabel.className = "sst-lumi-pack-toggle";
      const toggleInput = document.createElement("input");
      toggleInput.type = "checkbox";
      toggleInput.checked = enabled;
      toggleInput.addEventListener("change", () => {
        ctx.sendToBackend({ type: "toggle_inline_pack", index: i, enabled: toggleInput.checked });
      });
      const toggleText = document.createElement("span");
      toggleText.textContent = "Enabled";
      toggleLabel.append(toggleInput, toggleText);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "sst-lumi-pack-remove";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        ctx.sendToBackend({ type: "remove_inline_pack", index: i });
      });

      row.append(info, toggleLabel, removeBtn);
      list.appendChild(row);
    }
  };

  const injectIntoPanelBody = (html: string) => {
    const panelBody = byId<HTMLElement>("sst-lumi-body");
    if (!panelBody || !panelBody.isConnected) return;
    ctx.dom.inject(panelBody, html, "beforeend");
    observePulseRoots(panelBody);
  };

  const syncMountedPulseCardPriority = () => {
    const latestId = latestTrackerMessageId;
    for (const [id, mount] of trackerMessageMounts) {
      const roots = Array.from(mount.querySelectorAll(".pulse-tabbed-root"));
      for (const root of roots) {
        root.classList.toggle("is-older-card", id !== latestId);
      }
    }
  };

  const clearMessageTrackerRender = (messageId: string) => {
    const mount = trackerMessageMounts.get(messageId);
    if (mount) {
      releaseBodyView(mount);
      ctx.dom.uninject(mount);
      trackerMessageMounts.delete(messageId);
    }
    trackerMessageRenders.delete(messageId);
  };

  // Keep the latest tracker-bearing message, even when later messages contain
  // only narrative or user text. DOM order only describes the mounted window.
  const pruneNonLatestMessageTrackers = () => {
    const latestId = latestTrackerMessageId;
    for (const [id, mount] of trackerMessageMounts) {
      if (id === latestId) continue;
      releaseBodyView(mount);
      ctx.dom.uninject(mount);
      trackerMessageMounts.delete(id);
      trackerMessageRenders.delete(id);
    }
    updateRegenerateButton();
  };

  const clearLatestMessageRenderIntent = (messageId?: string | null) => {
    if (!latestMessageRenderIntent) return;
    if (messageId && latestMessageRenderIntent.messageId !== messageId) return;
    latestMessageRenderIntent = null;
  };

  const retryLatestMessageRenderIntent = (messageId: string | null) => {
    if (!messageId || !latestMessageRenderIntent || latestMessageRenderIntent.messageId !== messageId) return;
    if (latestMessageRenderIntent.mode === "side_left" || latestMessageRenderIntent.mode === "side_right") return;
    renderTrackerIntoMessage(
      latestMessageRenderIntent.messageId,
      latestMessageRenderIntent.data,
      latestMessageRenderIntent.preset,
      latestMessageRenderIntent.previousData,
      latestMessageRenderIntent.mode,
    );
    pruneNonLatestMessageTrackers();
  };

  const clearSideTrackerRender = () => {
    if (sideTrackerMount) {
      releaseBodyView(sideTrackerMount);
      sideTrackerMount.remove();
      sideTrackerMount = null;
    }
    if (sideAppMount) {
      releaseBodyView(sideAppMount.mount.root);
      try { sideAppMount.mount.destroy(); } catch { /* already cleaned up */ }
      sideAppMount = null;
    }
  };

  const bindSidePanelTabs = (rootEl: Element | null): void => {
    if (!rootEl) return;
    const wrapper = rootEl.querySelector<HTMLElement>(".sst-side-tracker-root");
    if (!wrapper) return;
    const flagged = wrapper as HTMLElement & { __sstTabsBound?: boolean };
    if (flagged.__sstTabsBound) return;
    flagged.__sstTabsBound = true;
    wrapper.addEventListener("click", (event) => {
      const target = event.target as Element | null;
      const tab = target?.closest?.(".sim-tracker-tab") as HTMLElement | null;
      if (!tab || !wrapper.contains(tab)) return;
      const charId = tab.getAttribute("data-character");
      if (charId === null) return;
      const wasActive = tab.classList.contains("active");
      wrapper.querySelectorAll<HTMLElement>(".sim-tracker-tab.active").forEach((el) => el.classList.remove("active"));
      wrapper.querySelectorAll<HTMLElement>(".sim-tracker-card.active").forEach((el) => el.classList.remove("active"));
      if (!wasActive) {
        tab.classList.add("active");
        const escaped = typeof (window as any).CSS?.escape === "function" ? (window as any).CSS.escape(charId) : charId.replace(/"/g, '\\"');
        const card = wrapper.querySelector<HTMLElement>(`.sim-tracker-card[data-character="${escaped}"]`);
        if (card) card.classList.add("active");
      }
    });
  };

  const renderTrackerInSidebar = (
    data: TrackerData,
    preset: TemplatePreset,
    previousData: TrackerData | null,
    mode: TrackerMountMode,
    messageId: string | null,
  ) => {
    const side = mode === "side_left" ? "left" : "right";
    const installSideRerender = (host: Element, sideValue: "left" | "right") => {
      PULSE_HOST_RERENDERS.set(host, (activeIndex) => {
        const nextMarkup = buildTrackerMarkup(data, preset, previousData, messageId, activeIndex);
        if (!nextMarkup.html) return;
        if (swapPulseViewportMarkup(host, nextMarkup.html, nextMarkup.pulseArtworks)) {
          restorePulseUiState(host, { activeCharIndex: activeIndex });
          bindPulseThreadInteractions(host);
          return;
        }
        const prevUi = snapshotPulseUiState(host);
        const wrapper = host.querySelector(".sst-side-tracker-root");
        if (wrapper) {
          wrapper.innerHTML = nextMarkup.html;
        } else {
          host.innerHTML = `<div class="sst-side-tracker-root sst-side-${sideValue}">${nextMarkup.html}</div>`;
        }
        resetPulseLazyArtworks(host, nextMarkup.pulseArtworks);
        restoreFormControlState(host);
        restorePulseUiState(host, { ...(prevUi || {}), activeCharIndex: activeIndex });
        bindSidePanelTabs(host);
        bindPulseThreadInteractions(host);
      });
    };

    // Use mountApp if app_manipulation permission is granted
    if (hasPermission("app_manipulation")) {
      // Reuse existing mount on the same side — just update content
      if (sideAppMount && sideAppMount.side === side) {
        const host = sideAppMount.mount.root;
        const prevUi = snapshotPulseUiState(host);
        const markup = buildTrackerMarkup(data, preset, previousData, messageId, prevUi?.activeCharIndex ?? 0);
        if (!markup.html) return;
        const wrapper = host.querySelector(".sst-side-tracker-root");
        if (wrapper) {
          wrapper.innerHTML = markup.html;
        } else {
          host.innerHTML = `<div class="sst-side-tracker-root sst-side-${side}">${markup.html}</div>`;
        }
        resetPulseLazyArtworks(host, markup.pulseArtworks);
        restoreFormControlState(host);
        restorePulseUiState(host, prevUi);
        bindSidePanelTabs(host);
        installSideRerender(host, side);
        bindPulseThreadInteractions(host);
        return;
      }

      // Switching sides or first mount — tear down old one, create new
      const markup = buildTrackerMarkup(data, preset, previousData, messageId);
      if (!markup.html) return;
      clearSideTrackerRender();

      try {
        const mount = ctx.ui.mountApp({
          className: `sst-app-side-panel sst-app-side-${side}`,
          position: side === "right" ? "end" : "start",
        });

        mount.root.innerHTML = `<div class="sst-side-tracker-root sst-side-${side}">${markup.html}</div>`;
        resetPulseLazyArtworks(mount.root, markup.pulseArtworks);
        sideAppMount = { mount, side };
        bindSidePanelTabs(mount.root);
        installSideRerender(mount.root, side);
        bindPulseThreadInteractions(mount.root);
        return;
      } catch {
        // mountApp failed — fall through to legacy
      }
    }

    // Fallback: legacy ctx.ui.mount("sidebar")
    const fallbackMarkup = buildTrackerMarkup(data, preset, previousData, messageId);
    if (!fallbackMarkup.html) return;
    clearSideTrackerRender();
    const sidebarRoot = ctx.ui.mount("sidebar");
    if (!sidebarRoot) return;
    const sideClass = mode === "side_left" ? "sst-side-left" : "sst-side-right";
    const wrapped = `<div class="sst-side-tracker-root ${sideClass}">${fallbackMarkup.html}</div>`;
    sideTrackerMount = ctx.dom.inject(sidebarRoot, wrapped, "beforeend");
    if (sideTrackerMount) resetPulseLazyArtworks(sideTrackerMount, fallbackMarkup.pulseArtworks);
    bindSidePanelTabs(sidebarRoot);
    if (sideTrackerMount) installSideRerender(sideTrackerMount, side);
    bindPulseThreadInteractions(sideTrackerMount);
  };

  const showGeneratingIndicator = (messageId: string) => {
    // Tag interceptor flag `removeFromMessage` already strips the existing
    // tracker tag from the bubble before we inject, so the indicator slots
    // into the same vertical space the new tracker will land in.
    pendingGeneratingIndicatorMessageId = messageId;
    const existing = trackerGeneratingIndicators.get(messageId);
    if (existing && existing.isConnected) return;
    const messageNode = ctx.dom.findMessageElement(messageId);
    if (!messageNode) return;
    const bubbleNode =
      (messageNode.querySelector(':scope > div[class*="bubble"]') as Element | null)
      || (messageNode.querySelector('div[class*="bubble"]') as Element | null)
      || (messageNode as Element);
    const host = `<div class="sst-tracker-generating" data-sst-generating-id="${messageId}" role="status" aria-live="polite">Generating tracker…</div>`;
    const mount = ctx.dom.inject(bubbleNode, host, "beforeend");
    trackerGeneratingIndicators.set(messageId, mount);
  };

  const hideGeneratingIndicator = (messageId: string) => {
    if (pendingGeneratingIndicatorMessageId === messageId) {
      pendingGeneratingIndicatorMessageId = null;
    }
    const mount = trackerGeneratingIndicators.get(messageId);
    if (mount) ctx.dom.uninject(mount);
    trackerGeneratingIndicators.delete(messageId);
  };

  const hideAllGeneratingIndicators = () => {
    for (const [, mount] of trackerGeneratingIndicators) ctx.dom.uninject(mount);
    trackerGeneratingIndicators.clear();
    pendingGeneratingIndicatorMessageId = null;
  };

  const retryGeneratingIndicator = (messageId: string | null) => {
    if (!messageId || pendingGeneratingIndicatorMessageId !== messageId) return;
    showGeneratingIndicator(messageId);
  };

  // Cheap deep-equality stable enough for tracker payloads (plain JSON shape).
  // Used to short-circuit re-renders when the parsed data hasn't changed —
  // critical during streaming because the tag interceptor fires per chunk.
  const sameRenderInputs = (
    a: TrackerRenderInputs | undefined,
    data: TrackerData,
    preset: TemplatePreset,
    previousData: TrackerData | null,
    mode: TrackerMountMode,
  ): boolean => {
    if (!a) return false;
    if (a.preset.id !== preset.id || a.mode !== mode) return false;
    if (a.preset.htmlTemplate !== preset.htmlTemplate) return false;
    if (JSON.stringify(a.preset.extSettings) !== JSON.stringify(preset.extSettings)) return false;
    if (JSON.stringify(a.data) !== JSON.stringify(data)) return false;
    if (JSON.stringify(a.previousData) !== JSON.stringify(previousData)) return false;
    return true;
  };

  const replaceMessageTrackerMarkup = (mount: Element, html: string, pulseArtworks?: string[]) => {
    const hostEl = mount.matches(".sst-message-tracker-host")
      ? mount
      : mount.querySelector(".sst-message-tracker-host");
    if (hostEl) {
      hostEl.innerHTML = html;
      resetPulseLazyArtworks(hostEl, pulseArtworks);
    } else {
      mount.innerHTML = html;
      resetPulseLazyArtworks(mount, pulseArtworks);
    }
  };

  const installMessageRerender = (
    mount: Element,
    data: TrackerData,
    preset: TemplatePreset,
    previousData: TrackerData | null,
    messageId: string,
    mode: TrackerMountMode,
  ) => {
    PULSE_HOST_RERENDERS.set(mount, (activeIndex) => {
      const nextMarkup = buildTrackerMarkup(data, preset, previousData, messageId, activeIndex);
      if (!nextMarkup.html) return;
      if (swapPulseViewportMarkup(mount, nextMarkup.html, nextMarkup.pulseArtworks)) {
        restorePulseUiState(mount, { activeCharIndex: activeIndex });
        bindPulseThreadInteractions(mount);
        syncMountedPulseCardPriority();
        return;
      }
      const prevUi = snapshotPulseUiState(mount);
      replaceMessageTrackerMarkup(mount, nextMarkup.html, nextMarkup.pulseArtworks);
      restoreFormControlState(mount);
      restorePulseUiState(mount, { ...(prevUi || {}), activeCharIndex: activeIndex });
      bindPulseThreadInteractions(mount);
      syncMountedPulseCardPriority();
    });
  };

  const renderTrackerIntoMessage = (
    messageId: string,
    data: TrackerData,
    preset: TemplatePreset,
    previousData: TrackerData | null,
    mode: TrackerMountMode,
  ) => {
    const cachedInputs = trackerMessageRenders.get(messageId);
    const existingMount = trackerMessageMounts.get(messageId);
    const stillMounted = !!existingMount && existingMount.isConnected;

    // Hot path: nothing to do. Identical data + same preset/mode + mount
    // still in the DOM ⇒ skip entirely. This is what cuts the per-token
    // re-render flicker during streaming.
    if (stillMounted && sameRenderInputs(cachedInputs, data, preset, previousData, mode)) {
      if (preset.extSettings?.body3d) bindBodyView(existingMount!);
      return;
    }

    // Warm path: mount is still in place, only the payload changed. Swap
    // the innerHTML so there's no detach/attach gap in the paint pipeline.
    if (stillMounted && cachedInputs && cachedInputs.preset.id === preset.id && cachedInputs.mode === mode) {
      const prevUi = snapshotPulseUiState(existingMount!);
      const markup = buildTrackerMarkup(data, preset, previousData, messageId, prevUi?.activeCharIndex ?? 0);
      if (!markup.html) return;
      replaceMessageTrackerMarkup(existingMount!, markup.html, markup.pulseArtworks);
      trackerMessageRenders.set(messageId, { data, preset, previousData, mode });
      restoreFormControlState(existingMount!);
      restorePulseUiState(existingMount!, prevUi);
      installMessageRerender(existingMount!, data, preset, previousData, messageId, mode);
      bindPulseThreadInteractions(existingMount!);
      syncMountedPulseCardPriority();
      return;
    }

    // Cold path: first mount, preset switch, mount lost to virtualization,
    // or mode change — fall through to a clean clear+inject. Also drop any
    // in-progress pill, since the real tracker is about to land here.
    hideGeneratingIndicator(messageId);
    clearMessageTrackerRender(messageId);
    const messageNode = ctx.dom.findMessageElement(messageId);
    if (!messageNode) return;

    const bubbleNode =
      (messageNode.querySelector(':scope > div[class*="bubble"]') as Element | null)
      || (messageNode.querySelector('div[class*="bubble"]') as Element | null)
      || (messageNode as Element);

    const markup = buildTrackerMarkup(data, preset, previousData, messageId);
    if (!markup.html) return;
    const host = `<div class="sst-message-tracker-host" data-sst-message-tracker-id="${messageId}">${markup.html}</div>`;
    const insertPos: InsertPosition = mode === "message_top" ? "afterbegin" : "beforeend";
    const mount = ctx.dom.inject(bubbleNode, host, insertPos);
    trackerMessageMounts.set(messageId, mount);
    trackerMessageRenders.set(messageId, { data, preset, previousData, mode });
    resetPulseLazyArtworks(mount, markup.pulseArtworks);
    restoreFormControlState(mount);
    installMessageRerender(mount, data, preset, previousData, messageId, mode);
    bindPulseThreadInteractions(mount);
    syncMountedPulseCardPriority();
  };

  const handleTrackerPayload = (raw: string, sourceContent: string, messageId: string | null = null) => {
    if (!configReady) {
      if (!pendingTrackerPayload?.authoritative) {
        pendingTrackerPayload = {
          raw,
          sourceContent,
          messageId,
          chatId: currentChatId,
          authoritative: false,
        };
      }
      return;
    }
    let comparisonData = previousTrackerData;
    if (messageId) {
      if (!trackerComparisonBaselines.has(messageId)) {
        trackerComparisonBaselines.clear();
        trackerComparisonBaselines.set(messageId, previousTrackerData);
      }
      comparisonData = trackerComparisonBaselines.get(messageId) || null;
      trackerMessageIds.add(messageId);
      latestTrackerMessageId = messageId;
      pruneNonLatestMessageTrackers();
    }
    const preset = getPresetById(config, config.templateId);
    const mountMode = resolveTrackerMountMode(preset);
    applyThemeClass(preset);
    const parsed = parseTrackerBlock(raw);
    if (!parsed) {
      setStatus("Tracker found (invalid JSON/YAML)");
      renderEmpty(raw);
      if (messageId) {
        clearLatestMessageRenderIntent(messageId);
        clearMessageTrackerRender(messageId);
      }
      return;
    }
    latestTrackerRaw = raw;
    latestTrackerSourceContent = sourceContent;
    setStatus(`Tracker updated (${preset.templateName})`);
    renderTracker(parsed, raw, preset, comparisonData, messageId, (html) => {
      injectIntoPanelBody(html);
    });
    // In-message rendering MUST use the messageId for *this* payload. The
    // previous `messageId || latestTrackerMessageId` fallback was unsafe:
    // Lumiverse's tag interceptor declares `messageId` optional, so when it
    // fires for a brand-new message without one, the new payload was
    // mounted into the *previous* message's bubble (the still-cached
    // latestTrackerMessageId). Users saw this as "the new tracker brings
    // me to the last message" — especially with identical character sets,
    // where the stale mount visually matched the new data.
    // Re-applications of an already-mounted tracker (config reload,
    // template switch) must now pass the messageId explicitly.
    if (mountMode === "side_left" || mountMode === "side_right") {
      clearLatestMessageRenderIntent();
      renderTrackerInSidebar(parsed, preset, comparisonData, mountMode, messageId);
      pruneNonLatestMessageTrackers();
      if (messageId) clearMessageTrackerRender(messageId);
    } else if (messageId) {
      latestMessageRenderIntent = {
        messageId,
        data: parsed,
        preset,
        previousData: comparisonData,
        mode: mountMode,
      };
      clearSideTrackerRender();
      renderTrackerIntoMessage(messageId, parsed, preset, comparisonData, mountMode);
      pruneNonLatestMessageTrackers();
    }

    previousTrackerData = parsed;
  };

  const handleContent = (content: string, messageId: string | null = null) => {
    const raw = extractTrackerBlock(content, config.codeBlockIdentifier);
    if (!raw) {
      let wasLatest = false;
      if (messageId && trackerMessageIds.has(messageId)) {
        trackerMessageIds.delete(messageId);
        clearLatestMessageRenderIntent(messageId);
        clearMessageTrackerRender(messageId);
        if (latestTrackerMessageId === messageId) {
          latestTrackerMessageId = null;
          wasLatest = true;
          updateRegenerateButton();
        }
      }
      if (wasLatest) {
        previousTrackerData = null;
        latestTrackerRaw = null;
        latestTrackerSourceContent = null;
        latestContent = null;
        clearSideTrackerRender();
        trackerComparisonBaselines.clear();
        setStatus("No tracker tag in active swipe/edit");
        renderEmpty("No tracker tag found in this message version.");
      }
      return;
    }
    latestContent = content;
    handleTrackerPayload(raw, content, messageId);
  };

  const persistConfig = () => {
    ctx.sendToBackend({ type: "set_config", config });
  };

  const requestLatestTracker = (chatId: string, refresh = false) => {
    if (refresh) trackerSelectionRevision += 1;
    if (latestTrackerRequestsInFlight.has(chatId)) return;
    const requestId = ++trackerRequestId;
    latestTrackerRequestsInFlight.set(chatId, { requestId, revision: trackerSelectionRevision });
    awaitingLatestTrackerChatId = chatId;
    ctx.sendToBackend({ type: "get_latest_tracker", chatId, requestId, refresh });
  };

  const refreshSelectionAfterConfigChange = () => {
    const nextKey = JSON.stringify([config.trackerTagName, config.codeBlockIdentifier]);
    if (trackerSelectionKey === nextKey) return;
    trackerSelectionKey = nextKey;
    pendingTrackerPayload = null;
    resetChatState();
    if (currentChatId) requestLatestTracker(currentChatId, true);
  };

  const requestInitialTrackerRehydrate = () => {
    if (initialTrackerRehydrateRequested) return;
    try {
      const active = ctx.getActiveChat();
      if (!active?.chatId) return;
      initialTrackerRehydrateRequested = true;
      if (!currentChatId) currentChatId = active.chatId;
      requestLatestTracker(active.chatId);
    } catch {
      // getActiveChat is best-effort; ignore if unavailable.
    }
  };

  const flushPendingTrackerPayload = () => {
    if (!configReady || awaitingLatestTrackerChatId || !pendingTrackerPayload) return;
    const pending = pendingTrackerPayload;
    pendingTrackerPayload = null;
    if (pending.chatId && currentChatId && pending.chatId !== currentChatId) return;
    handleTrackerPayload(pending.raw, pending.sourceContent, pending.messageId);
  };

  const backendUnsub = ctx.onBackendMessage((payload: unknown) => {
    const obj = payload as Record<string, unknown>;
    if (obj?.type === "resource_chunk") {
      const resource = typeof obj.resource === "string" ? obj.resource : "";
      const requestId = typeof obj.requestId === "number" ? obj.requestId : -1;
      const key = `${resource}:${requestId}`;
      const pending = pendingResourceRequests.get(key);
      if (!pending) return;
      const index = typeof obj.index === "number" ? obj.index : -1;
      const total = typeof obj.total === "number" ? obj.total : 0;
      const data = typeof obj.data === "string" ? obj.data : "";
      if (!Number.isInteger(index) || index < 0 || !Number.isInteger(total) || total <= 0 || index >= total) return;
      if (pending.total === 0) pending.total = total;
      if (pending.total !== total || pending.parts[index] !== undefined) return;
      pending.parts[index] = data;
      pending.received += 1;
      if (pending.received >= pending.total) {
        clearTimeout(pending.timer);
        pendingResourceRequests.delete(key);
        pending.resolve(pending.parts.join(""));
      }
      return;
    }
    if (obj?.type === "resource_error") {
      const resource = typeof obj.resource === "string" ? obj.resource : "";
      const requestId = typeof obj.requestId === "number" ? obj.requestId : -1;
      const key = `${resource}:${requestId}`;
      const pending = pendingResourceRequests.get(key);
      if (!pending) return;
      clearTimeout(pending.timer);
      pendingResourceRequests.delete(key);
      pending.reject(new Error(typeof obj.message === "string" ? obj.message : `Failed to load ${resource}`));
      return;
    }
    if (obj?.type === "tag_interceptor_config") {
      config = {
        ...config,
        trackerTagName: typeof obj.tagName === "string"
          ? sanitizeTagName(obj.tagName)
          : config.trackerTagName,
        codeBlockIdentifier: typeof obj.tagType === "string"
          ? sanitizeIdentifier(obj.tagType)
          : config.codeBlockIdentifier,
        hideSimBlocks: typeof obj.removeFromMessage === "boolean"
          ? obj.removeFromMessage
          : config.hideSimBlocks,
      };
      configTrackerTagNameHint = config.trackerTagName;
      applyHideStyle();
      applyTagInterceptor();
      refreshSelectionAfterConfigChange();
      requestInitialTrackerRehydrate();
      return;
    }
    if (obj?.type === "command_result" && obj.payload && typeof obj.payload === "object") {
      showCommandResult(obj.payload as Record<string, unknown>);
      const cmd = (obj.payload as Record<string, unknown>).command;
      if (typeof cmd === "string") {
        setStatus(`Handled /${cmd}`);
      }
      return;
    }
    if (obj?.type === "import_result") {
      const ok = Boolean(obj.ok);
      const message = typeof obj.message === "string" ? obj.message : ok ? "Import complete" : "Import failed";
      setStatus(message);
      return;
    }
    if (obj?.type === "config_error") {
      const message = typeof obj.message === "string" && obj.message.trim() ? obj.message.trim() : "Unknown error";
      const operation = obj.operation === "save" ? "Config save failed:" : CONFIG_ERROR_STATUS_PREFIX;
      setStatus(`${operation} ${message}`);
      return;
    }
    if (obj?.type === "config_saved") {
      setStatus("Settings saved");
      return;
    }
    if (obj?.type === "connections_list" && Array.isArray(obj.connections)) {
      connections = obj.connections as ConnectionProfile[];
      populateConnectionDropdown();
      if (connections.length) {
        setLLMStatus(`${connections.length} connection(s) available`);
      } else {
        const reason = typeof obj.error === "string" ? obj.error : "";
        setLLMStatus(reason || "No connections available", reason ? "error" : "");
      }
      return;
    }
    if (obj?.type === "secondary_generation_started") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId)) return;
      setLLMStatus("Generating tracker data...", "generating");
      setStatus("Secondary LLM generating...");
      const startedId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (startedId) showGeneratingIndicator(startedId);
      return;
    }
    if (obj?.type === "secondary_generation_complete") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId)) return;
      setLLMStatus(obj.via === "typesafe-fast-lane" ? "Tracker appended via TypeSafe quick path" : "Generation complete");
      const content = typeof obj.content === "string" ? obj.content : null;
      const messageId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (messageId) hideGeneratingIndicator(messageId);
      if (content) handleContent(content, messageId);
      return;
    }
    if (obj?.type === "secondary_generation_skipped") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId)) return;
      setLLMStatus("No tracker changes needed (TypeSafe gate)");
      setStatus("Tracker unchanged — TypeSafe gate found no state changes.");
      const skippedId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (skippedId) hideGeneratingIndicator(skippedId);
      return;
    }
    if (obj?.type === "secondary_generation_error") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!isActivityForActiveChat(responseChatId)) return;
      const msg = typeof obj.message === "string" ? obj.message : "Generation failed";
      setLLMStatus(msg, "error");
      const errorId = typeof obj.messageId === "string" ? obj.messageId : null;
      if (errorId) hideGeneratingIndicator(errorId);
      return;
    }
    if (obj?.type === "tracker_history_latest") {
      const responseChatId = typeof obj.chatId === "string" ? obj.chatId : null;
      if (!responseChatId) return;
      const request = latestTrackerRequestsInFlight.get(responseChatId);
      if (!request || (typeof obj.requestId === "number" && request.requestId !== obj.requestId)) return;
      latestTrackerRequestsInFlight.delete(responseChatId);
      if (responseChatId !== currentChatId) return;
      if (request.revision !== trackerSelectionRevision) {
        // A live edit, swipe, or navigation superseded this snapshot. Coalesce
        // any number of intervening changes into one fresh lookup.
        requestLatestTracker(responseChatId, true);
        return;
      }
      awaitingLatestTrackerChatId = null;
      pendingTrackerPayload = null;
      const entry = obj.entry as { messageId?: unknown; payload?: unknown; previousPayload?: unknown } | null;
      if (entry && typeof entry.payload === "string" && entry.payload.trim()) {
        const msgId = typeof entry.messageId === "string" ? entry.messageId : null;
        const previous = typeof entry.previousPayload === "string"
          ? parseTrackerBlock(entry.previousPayload)
          : null;
        const unchanged = msgId === latestTrackerMessageId && entry.payload === latestTrackerRaw
          && JSON.stringify(trackerComparisonBaselines.get(msgId || "") ?? null) === JSON.stringify(previous);
        if (unchanged) {
          retryLatestMessageRenderIntent(msgId);
          return;
        }
        latestContent = null;
        trackerComparisonBaselines.clear();
        if (msgId) trackerComparisonBaselines.set(msgId, previous);
        pendingTrackerPayload = {
          raw: entry.payload,
          sourceContent: entry.payload,
          messageId: msgId,
          chatId: responseChatId,
          authoritative: true,
        };
        flushPendingTrackerPayload();
      } else {
        // An authoritative empty result must not flush a historical tag that
        // happened to mount during startup.
        resetChatState();
        renderEmpty("No tracker tag found in this chat.");
      }
      return;
    }
    if (obj?.type === "permission_changed") {
      const allGranted = Array.isArray(obj.allGranted)
        ? obj.allGranted.filter((p): p is string => typeof p === "string")
        : grantedPermissions;
      grantedPermissions = allGranted;
      renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
      updatePermissionGatedControls();
      return;
    }
    if (obj?.type !== "config" || !obj.config || typeof obj.config !== "object") return;
    const incoming = obj.config as Record<string, unknown>;
    grantedPermissions = Array.isArray(obj.grantedPermissions)
      ? obj.grantedPermissions.filter((p): p is string => typeof p === "string")
      : grantedPermissions;
    requestedPermissions = Array.isArray(obj.requestedPermissions)
      ? obj.requestedPermissions.filter((p): p is string => typeof p === "string")
      : requestedPermissions;
    runtimeSeededPresets = Array.isArray(obj.seededPresets)
      ? (obj.seededPresets as TemplatePreset[])
      : runtimeSeededPresets;
    ephemeralPoolStatus = obj.ephemeralPoolStatus && typeof obj.ephemeralPoolStatus === "object"
      ? (obj.ephemeralPoolStatus as Record<string, unknown>)
      : null;
    config = {
      trackerTagName: typeof incoming.trackerTagName === "string" ? sanitizeTagName(incoming.trackerTagName) : DEFAULT_CONFIG.trackerTagName,
      codeBlockIdentifier: typeof incoming.codeBlockIdentifier === "string" ? sanitizeIdentifier(incoming.codeBlockIdentifier) : DEFAULT_CONFIG.codeBlockIdentifier,
      hideSimBlocks: typeof incoming.hideSimBlocks === "boolean" ? incoming.hideSimBlocks : DEFAULT_CONFIG.hideSimBlocks,
      templateId: typeof incoming.templateId === "string" ? incoming.templateId : DEFAULT_CONFIG.templateId,
      trackerFormat: incoming.trackerFormat === "yaml" ? "yaml" : "json",
      retainTrackerCount: typeof incoming.retainTrackerCount === "number" ? incoming.retainTrackerCount : DEFAULT_CONFIG.retainTrackerCount,
      enableInlineTemplates:
        typeof incoming.enableInlineTemplates === "boolean"
          ? incoming.enableInlineTemplates
          : DEFAULT_CONFIG.enableInlineTemplates,
      enableOrganSfx:
        typeof incoming.enableOrganSfx === "boolean"
          ? incoming.enableOrganSfx
          : DEFAULT_CONFIG.enableOrganSfx,
      userPresets: Array.isArray(incoming.userPresets) ? (incoming.userPresets as TemplatePreset[]) : [],
      inlinePacks: Array.isArray(incoming.inlinePacks) ? (incoming.inlinePacks as Array<Record<string, unknown>>) : [],
      useSecondaryLLM: typeof incoming.useSecondaryLLM === "boolean" ? incoming.useSecondaryLLM : DEFAULT_CONFIG.useSecondaryLLM,
      secondaryLLMConnectionId: typeof incoming.secondaryLLMConnectionId === "string" ? incoming.secondaryLLMConnectionId : DEFAULT_CONFIG.secondaryLLMConnectionId,
      secondaryLLMModel: typeof incoming.secondaryLLMModel === "string" ? incoming.secondaryLLMModel : DEFAULT_CONFIG.secondaryLLMModel,
      secondaryLLMMessageCount: typeof incoming.secondaryLLMMessageCount === "number" ? incoming.secondaryLLMMessageCount : DEFAULT_CONFIG.secondaryLLMMessageCount,
      secondaryLLMTemperature: typeof incoming.secondaryLLMTemperature === "number" ? incoming.secondaryLLMTemperature : DEFAULT_CONFIG.secondaryLLMTemperature,
      secondaryLLMStripHTML: typeof incoming.secondaryLLMStripHTML === "boolean" ? incoming.secondaryLLMStripHTML : DEFAULT_CONFIG.secondaryLLMStripHTML,
      fertilityCycleBias:
        typeof incoming.fertilityCycleBias === "string" && (FERTILITY_CYCLE_BIAS_VALUES as readonly string[]).includes(incoming.fertilityCycleBias)
          ? (incoming.fertilityCycleBias as FertilityCycleBias)
          : DEFAULT_CONFIG.fertilityCycleBias,
      typeSafeEnabled: typeof incoming.typeSafeEnabled === "boolean" ? incoming.typeSafeEnabled : DEFAULT_CONFIG.typeSafeEnabled,
      typeSafeApiKey: typeof incoming.typeSafeApiKey === "string" ? incoming.typeSafeApiKey : DEFAULT_CONFIG.typeSafeApiKey,
      typeSafeModel: typeof incoming.typeSafeModel === "string" && incoming.typeSafeModel.trim() ? incoming.typeSafeModel.trim() : DEFAULT_CONFIG.typeSafeModel,
      typeSafeQuickAppend: typeof incoming.typeSafeQuickAppend === "boolean" ? incoming.typeSafeQuickAppend : DEFAULT_CONFIG.typeSafeQuickAppend,
      typeSafeVerify: typeof incoming.typeSafeVerify === "boolean" ? incoming.typeSafeVerify : DEFAULT_CONFIG.typeSafeVerify,
      typeSafeConception: typeof incoming.typeSafeConception === "boolean" ? incoming.typeSafeConception : DEFAULT_CONFIG.typeSafeConception,
      typeSafeConfidenceFloor:
        typeof incoming.typeSafeConfidenceFloor === "number" && Number.isFinite(incoming.typeSafeConfidenceFloor)
          ? Math.min(0.95, Math.max(0.3, incoming.typeSafeConfidenceFloor))
          : DEFAULT_CONFIG.typeSafeConfidenceFloor,
    };
    setGlobalOrganSfxEnabled(config.enableOrganSfx);
    syncOrganSfxCheckboxes(document, config.enableOrganSfx);
    configReady = true;
    if (configRetryTimer) {
      clearTimeout(configRetryTimer);
      configRetryTimer = null;
    }
    syncControls();
    configTrackerTagNameHint = config.trackerTagName;
    applyHideStyle();
    applyTagInterceptor();
    refreshSelectionAfterConfigChange();
    applyThemeClass(getPresetById(config, config.templateId));
    renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
    updatePermissionGatedControls();
    if (latestContent) {
      handleContent(latestContent, latestTrackerMessageId);
    } else if (latestTrackerRaw) {
      handleTrackerPayload(latestTrackerRaw, latestTrackerSourceContent || latestTrackerRaw, latestTrackerMessageId);
    }
    if (shouldResetStatusAfterConfigLoad()) {
      setStatus(DEFAULT_PANEL_STATUS);
    }
    requestInitialTrackerRehydrate();
    flushPendingTrackerPayload();
    inlineProcessor.processAll();
  });

  const runInlinePass = (messageId: string | null) => {
    if (messageId) inlineProcessor.processMessage(messageId);
    else inlineProcessor.processAll();
  };

  const extractChatId = (payload: unknown): string | null => {
    if (!payload || typeof payload !== "object") return null;
    const obj = payload as Record<string, unknown>;
    const direct = typeof obj.chatId === "string" ? obj.chatId : typeof obj.chat_id === "string" ? obj.chat_id : null;
    if (direct) return direct;
    const nested = obj.message as Record<string, unknown> | undefined;
    return typeof nested?.chatId === "string" ? nested.chatId : typeof nested?.chat_id === "string" ? nested.chat_id : null;
  };

  const handleChatSwitch = (chatId: string | null) => {
    if (!chatId || chatId === currentChatId) return;
    trackerSelectionRevision += 1;
    currentChatId = chatId;
    awaitingLatestTrackerChatId = chatId;
    pendingTrackerPayload = null;
    updateRegenerateButton();
    resetChatState();
    renderEmpty("When a message includes a tracker tag, cards will appear here.");
    requestLatestTracker(chatId);
    // Wait two frames for Lumiverse to finish painting the new chat's
    // messages before running the inline-template sweep.
    if (configReady) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        inlineProcessor.processAll();
      }));
    }
  };

  const isActivityForActiveChat = (activityChatId: string | null): boolean => {
    let hostActiveChatId: string | null = null;
    try {
      const active = ctx.getActiveChat();
      hostActiveChatId = active?.chatId || null;
    } catch {
      // Fall back to the last explicit CHAT_SWITCHED event on older hosts.
    }

    // Synchronize to the host's actual selection, never to the chat named by
    // an arbitrary generation/message event (which may be a queued chat).
    if (hostActiveChatId && hostActiveChatId !== currentChatId) {
      handleChatSwitch(hostActiveChatId);
    }

    const activeChatId = hostActiveChatId || currentChatId;
    if (!activeChatId) {
      // Startup fallback for hosts where getActiveChat() is unavailable and
      // CHAT_SWITCHED has not fired yet.
      if (activityChatId) handleChatSwitch(activityChatId);
      return true;
    }
    return !activityChatId || activityChatId === activeChatId;
  };

  const onEvent = (payload: unknown) => {
    if (!isActivityForActiveChat(extractChatId(payload))) return;
    const context = readMessageContext(payload);
    if (!context || context.isUser === true) return;
    // Live updates may render immediately. Older edits use chat order from
    // the backend rather than stealing selection from a newer tracker.
    if (context.content !== null && context.messageId
      && (context.messageId === latestTrackerMessageId || context.messageId === ctx.messages.getLatestMessageId())) {
      handleContent(context.content, context.messageId);
    }
    if (currentChatId) requestLatestTracker(currentChatId, true);
    runInlinePass(context.messageId);
  };

  const onSwipe = (payload: unknown) => {
    if (!isActivityForActiveChat(extractChatId(payload))) return;
    const context = readMessageContext(payload);
    if (!context || context.isUser === true) return;
    if (context.messageId) inlineProcessor.clearMessage(context.messageId);
    // A swipe on an older message should not tear down the visible tracker.
    // The authoritative lookup also finds the previous tracker when the
    // selected swipe is empty or no longer contains tracker data.
    if (context.messageId && context.messageId === latestTrackerMessageId) {
      clearMessageTrackerRender(context.messageId);
      clearSideTrackerRender();
      clearLatestMessageRenderIntent();
      latestTrackerRaw = null;
      latestTrackerSourceContent = null;
      latestContent = null;
    }
    if (currentChatId) requestLatestTracker(currentChatId, true);
    runInlinePass(context.messageId);
  };

  const onMessageRendered = (payload: unknown) => {
    if (!isActivityForActiveChat(extractChatId(payload))) return;
    const context = readMessageContext(payload);
    if (!context || context.isUser === true) return;
    retryLatestMessageRenderIntent(context.messageId);
    retryGeneratingIndicator(context.messageId);
    runInlinePass(context.messageId);
  };

  const onMessageDeleted = (payload: unknown) => {
    if (!isActivityForActiveChat(extractChatId(payload))) return;
    const context = readMessageContext(payload);
    if (!context || !context.messageId) return;
    // Tear down any local tracker render and forget the message so the
    // regenerate button and the side panel don't reference a ghost.
    if (trackerMessageIds.has(context.messageId)) {
      trackerMessageIds.delete(context.messageId);
      clearLatestMessageRenderIntent(context.messageId);
      clearMessageTrackerRender(context.messageId);
    }
    trackerComparisonBaselines.delete(context.messageId);
    hideGeneratingIndicator(context.messageId);
    inlineProcessor.clearMessage(context.messageId);
    if (latestTrackerMessageId === context.messageId) {
      latestTrackerMessageId = null;
      previousTrackerData = null;
      trackerComparisonBaselines.clear();
      latestTrackerRaw = null;
      latestTrackerSourceContent = null;
      latestContent = null;
      clearSideTrackerRender();
      updateRegenerateButton();
    }
    // The backend drops the deleted entry and resolves the preceding tracker,
    // including trackers outside the currently mounted virtualized window.
    if (currentChatId) requestLatestTracker(currentChatId, true);
  };

  // Virtualization replay is handled host-side: the wrapper returned by
  // ctx.dom.inject() is preserved across scroll-away/scroll-back and moved
  // back into the remounted bubble with its identity, form state, and
  // listeners intact. We keep the latest render intent around so
  // CHARACTER_MESSAGE_RENDERED can finish the first attach as soon as the
  // newest bubble mounts, then trust the host to keep it attached.

  const resetChatState = () => {
    previousTrackerData = null;
    trackerComparisonBaselines.clear();
    latestTrackerMessageId = null;
    latestTrackerRaw = null;
    latestTrackerSourceContent = null;
    latestContent = null;
    latestMessageRenderIntent = null;
    trackerMessageIds.clear();
    updateRegenerateButton();
    for (const mount of trackerMessageMounts.values()) {
      releaseBodyView(mount);
      ctx.dom.uninject(mount);
    }
    trackerMessageMounts.clear();
    trackerMessageRenders.clear();
    hideAllGeneratingIndicators();
    clearSideTrackerRender();
    inlineProcessor.destroy();
  };

  const generationUnsub = ctx.events.on("GENERATION_ENDED", onEvent);
  const messageUnsub = ctx.events.on("MESSAGE_SENT", onEvent);
  const messageEditedUnsub = ctx.events.on("MESSAGE_EDITED", onEvent);
  const messageSwipedUnsub = ctx.events.on("MESSAGE_SWIPED", onSwipe);
  // SWIPE_EDITED is coarser than MESSAGE_SWIPED and fires when another
  // extension rewrites the swipe array via chat.updateMessage(). The
  // payload carries the full post-mutation message, so we can reuse
  // the swipe pipeline to re-process whatever the new content is.
  const swipeEditedUnsub = ctx.events.on("SWIPE_EDITED", onSwipe);
  const messageDeletedUnsub = ctx.events.on("MESSAGE_DELETED", onMessageDeleted);
  const messageRenderedUnsub = ctx.events.on("CHARACTER_MESSAGE_RENDERED", onMessageRendered);
  // Spindle emits CHAT_SWITCHED with `{ chatId: string | null }` on
  // navigation. Subscribing directly means the panel notices a chat change
  // even when no message activity follows it (e.g. opening an empty chat
  // or jumping between two chats without sending anything).
  const chatSwitchedUnsub = ctx.events.on("CHAT_SWITCHED", (payload: unknown) => {
    if (!payload || typeof payload !== "object") return;
    const obj = payload as Record<string, unknown>;
    const chatId = typeof obj.chatId === "string" ? obj.chatId : null;
    handleChatSwitch(chatId);
  });

  const stopInlineObserver = inlineProcessor.observeDocument();

  const permissionUnsub = ctx.events.on("PERMISSION_CHANGED", (detail: unknown) => {
    if (!detail || typeof detail !== "object") return;
    const ev = detail as Record<string, unknown>;
    const allGranted = Array.isArray(ev.allGranted)
      ? ev.allGranted.filter((p): p is string => typeof p === "string")
      : null;
    if (allGranted) {
      grantedPermissions = allGranted;
      renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
      updatePermissionGatedControls();
    }
  });

  const saveButton = byId<HTMLElement>("sst-lumi-save");
  const templateSelect = byId<HTMLSelectElement>("sst-lumi-template");
  templateSelect?.addEventListener("change", () => {
    config = { ...config, templateId: templateSelect.value || DEFAULT_CONFIG.templateId };
    const preset = getPresetById(config, config.templateId);
    applyThemeClass(preset);
    const identifierInput = byId<HTMLInputElement>("sst-lumi-identifier");
    if (identifierInput && preset.extSettings?.codeBlockIdentifier) {
      identifierInput.value = String(preset.extSettings.codeBlockIdentifier);
    }
    if (latestContent) {
      handleContent(latestContent, latestTrackerMessageId);
    } else if (latestTrackerRaw) {
      handleTrackerPayload(latestTrackerRaw, latestTrackerSourceContent || latestTrackerRaw, latestTrackerMessageId);
    }
    inlineProcessor.processAll();
    setStatus(`Previewing template: ${preset.templateName}. Click Save Settings to keep it.`);
  });

  const panelSfxToggle = byId<HTMLInputElement>("sst-lumi-sfx");
  panelSfxToggle?.addEventListener("change", () => {
    const next = Boolean(panelSfxToggle.checked);
    config = { ...config, enableOrganSfx: next };
    setGlobalOrganSfxEnabled(next);
    writeStoredSfxPreference(next);
    syncOrganSfxCheckboxes(document, next);
    if (next) {
      unlockOrganAudio();
      playOrganSound("dial-tick", panelSfxToggle, { gain: 0.34, rate: 0.92 });
    }
  });

  saveButton?.addEventListener("click", () => {
    const templateSelectLocal = byId<HTMLSelectElement>("sst-lumi-template");
    const tagInput = byId<HTMLInputElement>("sst-lumi-tag");
    const identifierInput = byId<HTMLInputElement>("sst-lumi-identifier");
    const hideInput = byId<HTMLInputElement>("sst-lumi-hide");
    const inlineInput = byId<HTMLInputElement>("sst-lumi-inline");
    const sfxInput = byId<HTMLInputElement>("sst-lumi-sfx");
    const formatSelect = byId<HTMLSelectElement>("sst-lumi-format");
    const retainInput = byId<HTMLInputElement>("sst-lumi-retain");
    const cycleBiasSelect = byId<HTMLSelectElement>("sst-lumi-cycle-bias");

    const selectedTemplate = templateSelectLocal?.value || DEFAULT_CONFIG.templateId;
    const preset = getPresetById(config, selectedTemplate);
    const fallbackId = preset.extSettings?.codeBlockIdentifier;

    const llmEnable = byId<HTMLInputElement>("sst-lumi-llm-enable");
    const llmConnection = byId<HTMLSelectElement>("sst-lumi-llm-connection");
    const llmMsgCount = byId<HTMLInputElement>("sst-lumi-llm-msgcount");
    const llmTemp = byId<HTMLInputElement>("sst-lumi-llm-temp");
    const llmStrip = byId<HTMLInputElement>("sst-lumi-llm-strip");
    const tsEnable = byId<HTMLInputElement>("sst-lumi-ts-enable");
    const tsKey = byId<HTMLInputElement>("sst-lumi-ts-key");
    const tsModel = byId<HTMLInputElement>("sst-lumi-ts-model");
    const tsQuick = byId<HTMLInputElement>("sst-lumi-ts-quick");
    const tsVerify = byId<HTMLInputElement>("sst-lumi-ts-verify");
    const tsConception = byId<HTMLInputElement>("sst-lumi-ts-conception");
    const tsConfidence = byId<HTMLInputElement>("sst-lumi-ts-confidence");

    config = {
      ...config,
      templateId: selectedTemplate,
      trackerTagName: sanitizeTagName(tagInput?.value || "tracker"),
      codeBlockIdentifier: sanitizeIdentifier(identifierInput?.value || fallbackId || "sim"),
      hideSimBlocks: Boolean(hideInput?.checked),
      enableInlineTemplates: Boolean(inlineInput?.checked),
      enableOrganSfx: Boolean(sfxInput?.checked),
      trackerFormat: formatSelect?.value === "yaml" ? "yaml" : "json",
      retainTrackerCount: sanitizeRetainCount(retainInput?.value || "3"),
      useSecondaryLLM: Boolean(llmEnable?.checked),
      secondaryLLMConnectionId: llmConnection?.value || "",
      secondaryLLMModel: sanitizeSecondaryLLMModel(modelCombobox?.getValue() ?? ""),
      secondaryLLMMessageCount: Math.max(1, Math.min(50, Math.floor(Number(llmMsgCount?.value) || 5))),
      secondaryLLMTemperature: Math.max(0, Math.min(2, Number(llmTemp?.value) || 0.7)),
      secondaryLLMStripHTML: Boolean(llmStrip?.checked),
      fertilityCycleBias: (FERTILITY_CYCLE_BIAS_VALUES as readonly string[]).includes(cycleBiasSelect?.value || "")
        ? (cycleBiasSelect!.value as FertilityCycleBias)
        : DEFAULT_CONFIG.fertilityCycleBias,
      typeSafeEnabled: Boolean(tsEnable?.checked),
      typeSafeApiKey: (tsKey?.value || "").trim(),
      typeSafeModel: (tsModel?.value || "").trim() || DEFAULT_CONFIG.typeSafeModel,
      typeSafeQuickAppend: Boolean(tsQuick?.checked),
      typeSafeVerify: Boolean(tsVerify?.checked),
      typeSafeConception: Boolean(tsConception?.checked),
      typeSafeConfidenceFloor: Math.min(0.95, Math.max(0.3, Number(tsConfidence?.value) || DEFAULT_CONFIG.typeSafeConfidenceFloor)),
    };
    setGlobalOrganSfxEnabled(config.enableOrganSfx);
    writeStoredSfxPreference(config.enableOrganSfx);
    syncOrganSfxCheckboxes(document, config.enableOrganSfx);
    persistConfig();
    configTrackerTagNameHint = config.trackerTagName;
    applyTagInterceptor();
    inlineProcessor.processAll();
    setStatus("Saving settings...");
  });

  const exportButton = byId<HTMLElement>("sst-lumi-export");
  exportButton?.addEventListener("click", () => {
    const preset = getPresetById(config, config.templateId);
    downloadJson(`${preset.templateName.replace(/\s+/g, "_").toLowerCase()}_preset.json`, preset);
    setStatus("Preset exported");
  });

  const pickAndImport = async (statusPrefix: string) => {
    try {
      const files = await ctx.uploads.pickFile({
        accept: ["application/json", ".json"],
        multiple: false,
        maxSizeBytes: 3 * 1024 * 1024,
      });
      const file = files[0];
      if (!file) return;
      const text = new TextDecoder().decode(file.bytes);
      ctx.sendToBackend({
        type: "import_preset_file",
        fileName: file.name,
        text,
      });
      setStatus(`${statusPrefix} ${file.name}...`);
    } catch {
      setStatus("Import cancelled");
    }
  };

  const importPackButton = byId<HTMLElement>("sst-lumi-import-pack");
  importPackButton?.addEventListener("click", () => {
    void pickAndImport("Importing pack");
  });

  const importButton = byId<HTMLElement>("sst-lumi-import");
  importButton?.addEventListener("click", () => {
    void pickAndImport("Importing");
  });

  const llmConnectionSelect = byId<HTMLSelectElement>("sst-lumi-llm-connection");
  llmConnectionSelect?.addEventListener("change", () => {
    ensureModelCombobox()?.update({
      connection: buildConnectionRef(llmConnectionSelect.value),
    });
  });

  const llmRegenerateBtn = byId<HTMLButtonElement>("sst-lumi-llm-regenerate");
  llmRegenerateBtn?.addEventListener("click", () => {
    if (!currentChatId) {
      setLLMStatus("Open a chat first to regenerate", "error");
      return;
    }
    setLLMStatus("Regenerating tracker...", "generating");
    ctx.sendToBackend({
      type: "regenerate_secondary_tracker",
      chatId: currentChatId,
      // Hint the message we last rendered a tracker for, if any. Backend
      // falls back to the latest assistant message when this is absent
      // or stale, so a missing hint is fine.
      messageId: latestTrackerMessageId ?? undefined,
    });
  });

  void ctx.permissions.getGranted().then((granted) => {
    grantedPermissions = granted;
    renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
  }).catch(() => {
    renderCapabilities(grantedPermissions, requestedPermissions, ephemeralPoolStatus);
  });

  ensureModelCombobox();
  ctx.sendToBackend({ type: "get_config" });
  ctx.sendToBackend({ type: "get_connections" });
  updatePermissionGatedControls();
  setStatus(LOADING_CONFIG_STATUS);
  renderEmpty("When a message includes a tracker tag, cards will appear here.");

  // Retry config request after a short delay in case the backend is still
  // initializing following an extension update or host restart.
  let configRetryTimer: ReturnType<typeof setTimeout> | null = null;
  const scheduleConfigRetry = () => {
    if (configReady) return;
    configRetryTimer = setTimeout(() => {
      if (!configReady) {
        ctx.sendToBackend({ type: "get_config" });
        scheduleConfigRetry();
      }
    }, 2000);
  };
  scheduleConfigRetry();
  readyGate.release();

  return () => {
    readyGate.dispose();
    panelRoot = null;
    if (modelCombobox) {
      modelCombobox.destroy();
      modelCombobox = null;
    }
    backendUnsub();
    generationUnsub();
    messageUnsub();
    messageEditedUnsub();
    messageSwipedUnsub();
    swipeEditedUnsub();
    messageDeletedUnsub();
    messageRenderedUnsub();
    chatSwitchedUnsub();
    stopInlineObserver();
    permissionUnsub();
    if (removeHideStyle) removeHideStyle();
    if (removeTagInterceptor) removeTagInterceptor();
    clearSideTrackerRender();
    for (const mount of trackerMessageMounts.values()) {
      releaseBodyView(mount);
      ctx.dom.uninject(mount);
    }
    trackerMessageMounts.clear();
    trackerMessageRenders.clear();
    hideAllGeneratingIndicators();
    inlineProcessor.destroy();
    disposeBodyViews();
    resetBody3d();
    setOrganAudioSampleLoader(null);
    templateStyleInjector = null;
    templateHtmlSanitizer = null;
    for (const pending of pendingResourceRequests.values()) clearTimeout(pending.timer);
    pendingResourceRequests.clear();
    disposePulseVisibilityObserver();
    removePanelStyle();
    ctx.dom.cleanup();
    if (configRetryTimer) {
      clearTimeout(configRetryTimer);
      configRetryTimer = null;
    }
  };
}
