import bentoStyleTracker from "../tracker-card-templates/bento-style-tracker.json";
import datingCardTemplate from "../tracker-card-templates/dating-card-template.json";
import tacticalHudSidebarTabs from "../tracker-card-templates/tactical-hud-sidebar-tabs.json";
import rpgSidebarPreset from "../tracker-card-templates/rpg-sidebar-preset.json";
import narrativeWeaveSimTracker from "../tracker-card-templates/narrative-weave-simtracker.json";

export type TemplateField = {
  key: string;
  description: string;
};

export type TemplatePreset = {
  id: string;
  templateName: string;
  templateAuthor?: string;
  trackerDesc?: string;
  htmlTemplate?: string;
  sysPrompt?: string;
  displayInstructions?: string;
  inlineTemplatesEnabled?: boolean;
  inlineTemplates?: unknown[];
  templatePosition?: string;
  customFields?: TemplateField[];
  extSettings?: {
    codeBlockIdentifier?: string;
    /** Compile once with `worldData` and the normalized `characters` array. */
    renderMode?: string;
    /** Optional display cap applied after character normalization. */
    maxCharacters?: number;
    [key: string]: unknown;
  };
};

const PRESETS: TemplatePreset[] = [
  {
    id: "bento-style-tracker",
    ...bentoStyleTracker,
  },
  {
    id: "dating-card-template",
    ...datingCardTemplate,
  },
  {
    id: "tactical-hud-sidebar-tabs",
    ...tacticalHudSidebarTabs,
  },
  {
    id: "rpg-sidebar-preset",
    ...rpgSidebarPreset,
  },
  {
    id: "narrative-weave-simtracker",
    ...narrativeWeaveSimTracker,
  },
  // Pulse Thread Tracker and Pulse Thread 3D are seeded into extension
  // storage from tracker-card-templates/*.json and delivered by the backend.
  // Keeping their ~500 KB HTML out of the frontend entry bundle is required:
  // the extension frontend is evaluated eagerly on Home as well as in chat.
];

export function getTemplatePresets(): TemplatePreset[] {
  return PRESETS;
}

/**
 * Combine template sources without showing the same preset more than once.
 * Sources are ordered by precedence, so bundled presets take priority over
 * their storage-seeded copies.
 */
export function mergeTemplatePresets(...sources: readonly TemplatePreset[][]): TemplatePreset[] {
  const seenIds = new Set<string>();
  const presets: TemplatePreset[] = [];

  for (const source of sources) {
    for (const preset of source) {
      if (seenIds.has(preset.id)) continue;
      seenIds.add(preset.id);
      presets.push(preset);
    }
  }

  return presets;
}

export function getTemplatePresetById(id: string): TemplatePreset {
  return PRESETS.find((preset) => preset.id === id) || PRESETS[0];
}
