// @bun
// tracker-card-templates/bento-style-tracker.json
var bento_style_tracker_default = {
  templateName: "Bento Style Tracker",
  templateAuthor: "Prolix OCs",
  templatePosition: "BOTTOM",
  htmlTemplate: `<!-- TEMPLATE NAME: Bento Style Tracker -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: BOTTOM -->

<!-- CARD_TEMPLATE_START -->
<style>
    /* =========================================
       BENTO GRID INTEGRATION
       ========================================= */
    /* Target the SimTracker container to enforce grid layout */
    #silly-sim-tracker-container {
        display: flex;
        flex-wrap: wrap; 
        justify-content: center;
        gap: 20px;
        align-items: flex-start; /* Independent Height Scaling */
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        padding: 20px 0;
    }

    /* =========================================
       GLOBAL THEME VARIABLES (Scoped)
       ========================================= */
    .bento-card {
        --font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --glass-surface: rgba(30, 30, 35, 0.70);
        --glass-border: rgba(255, 255, 255, 0.12);
        --glass-blur: 40px;
        --shadow-float: 0 20px 50px -10px rgba(0, 0, 0, 0.6);

        --text-primary: #ffffff;
        --text-secondary: #9898a0;
        
        /* FIXED GRADIENTS */
        --grad-aff: linear-gradient(90deg, #ff9a9e 0%, #fad0c4 50%, #fbc2eb 100%);
        --grad-des: linear-gradient(90deg, #f093fb 0%, #f5576c 100%);
        --grad-tru: linear-gradient(90deg, #43e97b 0%, #38f9d7 100%);
        --grad-con: linear-gradient(90deg, #cfd9df 0%, #e2ebf0 100%);

        /* REACTION COLORS */
        --st-approved: #2ecc71;    --bg-approved: rgba(46, 204, 113, 0.15);
        --st-neutral: #f1c40f;     --bg-neutral: rgba(241, 196, 15, 0.15);
        --st-disapproved: #e74c3c; --bg-disapproved: rgba(231, 76, 60, 0.15);
        
        /* CYCLE COLORS */
        --cy-preg: #f6d365;      --bg-preg: rgba(246, 211, 101, 0.15);
        --cy-ovu: #00d2ff;       --bg-ovu: rgba(0, 210, 255, 0.15);
        --cy-men: #ff5e62;       --bg-men: rgba(255, 94, 98, 0.15);
        --cy-rut: #9b59b6;       --bg-rut: rgba(155, 89, 182, 0.15);
    }

    /* =========================================
       BENTO CARD STYLES
       ========================================= */
    .bento-card {
        flex: 1 1 340px; 
        max-width: 460px; 
        min-width: 300px;
        background: var(--glass-surface);
        backdrop-filter: blur(var(--glass-blur));
        -webkit-backdrop-filter: blur(var(--glass-blur));
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        box-shadow: var(--shadow-float);
        overflow: hidden;
        transition: border-color 0.3s ease, opacity 0.3s ease;
        position: relative;
        height: auto;
        box-sizing: border-box;
        font-family: var(--font-stack);
        color: var(--text-primary);
    }

    .bento-card:hover { border-color: rgba(255,255,255,0.3); }
    
    .bento-card.inactive { opacity: 0.6; }

    .bento-card * { box-sizing: border-box; }

    /* SVG Helpers */
    .bento-card svg { display: block; }
    .bento-card .icon-sm { width: 14px; height: 14px; }
    .bento-card .icon-md { width: 18px; height: 18px; }

    /* Toggle Logic */
    .bento-card input[type="checkbox"].toggle { position: absolute; opacity: 0; pointer-events: none; }

    /* HEADER */
    .bento-header {
        padding: 20px 24px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        user-select: none;
    }

    .identity-group { display: flex; align-items: center; gap: 16px; }
    .bento-avatar {
        width: 44px !important; 
        height: 44px !important;
        min-width: 44px !important;
        min-height: 44px !important;
        border-radius: 50% !important;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
        display: flex !important; 
        align-items: center !important; 
        justify-content: center !important;
        font-size: 1.4rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        overflow: hidden;
        color: #fff;
        font-weight: bold;
        text-transform: uppercase;
        line-height: 1 !important;
        margin: 0 !important;
        padding: 0 !important;
    }
    
    .text-group { display: flex; flex-direction: column; }
    .text-group h2 { font-size: 1.05rem; font-weight: 700; letter-spacing: -0.5px; margin: 0 0 2px 0; }
    .text-group .date { font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px; }

    .chevron { opacity: 0.5; transition: transform 0.4s ease; color: #fff; will-change: transform; transform: translateZ(0); }
    .bento-card input.toggle:checked + .bento-header .chevron { transform: rotate(180deg); opacity: 1; }
    
    .header-badges { display: flex; gap: 8px; margin-right: 12px; }
    .mini-badge { width: 8px; height: 8px; border-radius: 50%; box-shadow: 0 0 6px currentColor; }

    /* BODY */
    .bento-body-wrapper {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
        will-change: max-height;
    }
    .bento-card input.toggle:checked ~ .bento-body-wrapper { max-height: 2000px; }

    .bento-inner {
        padding: 0 24px 24px 24px;
        opacity: 0;
        transform: translate3d(0, -10px, 0);
        transition: opacity 0.3s ease, transform 0.3s ease;
        will-change: opacity, transform;
    }
    .bento-card input.toggle:checked ~ .bento-body-wrapper .bento-inner {
        opacity: 1; transform: translate3d(0, 0, 0); transition-delay: 0.1s;
    }

    /* MONOLOGUE */
    .monologue-dark {
        background: rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 16px;
        padding: 34px 16px 16px 16px; 
        margin-bottom: 20px;
        position: relative;
        min-height: 90px; 
        height: auto; 
    }

    .monologue-dark p { font-style: italic; color: #e0e0e0; font-size: 0.9rem; line-height: 1.5; margin: 0; }
    .mono-tag { 
        position: absolute; top: 10px; left: 16px; background: #222; 
        padding: 2px 8px; border-radius: 4px; font-size: 0.6rem; 
        text-transform: uppercase; font-weight: 800; color: #777;
        letter-spacing: 0.5px; border: 1px solid rgba(255,255,255,0.1);
    }

    /* STATUS ROW */
    .status-row { display: flex; gap: 10px; margin-bottom: 20px; }
    .status-pill {
        flex: 1; background: rgba(255,255,255,0.03);
        padding: 10px; border-radius: 12px;
        display: flex; align-items: center; justify-content: center; gap: 8px;
        font-size: 0.75rem; font-weight: 600;
        border: 1px solid rgba(255,255,255,0.05);
        color: #fff;
    }

    /* Empty/Inactive State */
    .status-pill.empty {
        background: rgba(0, 0, 0, 0.2); 
        border: 1px dashed rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.2);
        box-shadow: inset 0 0 10px rgba(0,0,0,0.5);
    }

    /* STATS GRID */
    .stats-grid-vert { display: flex; flex-direction: column; gap: 14px; }
    .stat-item { display: grid; grid-template-columns: 20px 1fr 30px; align-items: center; gap: 12px; }
    
    .track { 
        height: 6px; background: rgba(255,255,255,0.08); 
        border-radius: 10px; position: relative; overflow: hidden; 
    }
    
    .fill-clip { 
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        border-radius: 10px;
        clip-path: inset(0 calc(100% - var(--val)) 0 0);
        transition: clip-path 1s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    
    .g-aff { background: var(--grad-aff); }
    .g-des { background: var(--grad-des); }
    .g-tru { background: var(--grad-tru); }
    .g-con { background: var(--grad-con); }
    
    /* Stat Value & Change Indicator */
    .stat-value-group {
        position: relative;
        font-size: 0.7rem; 
        font-weight: 700;
        text-align: right;
    }
    
    .change-indicator {
        position: absolute;
        top: -10px;
        right: 0;
        font-size: 0.6rem;
        padding: 1px 3px;
        border-radius: 4px;
        white-space: nowrap;
        opacity: 0;
        animation: floatUp 2s forwards;
    }
    
    .change-pos { color: #2ecc71; text-shadow: 0 1px 2px rgba(0,0,0,0.5); }
    .change-neg { color: #e74c3c; text-shadow: 0 1px 2px rgba(0,0,0,0.5); }
    
    @keyframes floatUp {
        0% { transform: translateY(0); opacity: 1; }
        80% { transform: translateY(-10px); opacity: 1; }
        100% { transform: translateY(-15px); opacity: 0; }
    }

</style>

<div class="bento-card {{#if stats.inactive}}inactive{{/if}}" style="background: linear-gradient(145deg, {{adjustColorBrightness bgColor 30}} 0%, {{adjustColorBrightness darkerBgColor 30}} 100%); --val-aff: {{divide stats.ap 2}}%; --val-des: {{divide stats.dp 1.5}}%; --val-tru: {{divide stats.tp 1.5}}%; --val-con: {{divide stats.cp 1.5}}%;">
    <input type="checkbox" id="bento-toggle-{{characterName}}" class="toggle" checked>
    
    <label for="bento-toggle-{{characterName}}" class="bento-header">
        <div class="identity-group">
            <div class="bento-avatar">
                {{rawFirstLetter characterName}}
            </div>
            <div class="text-group">
                <h2>{{characterName}}</h2>
                <div class="date">{{currentDate}} \u2022 Day {{stats.days_since_first_meeting}}</div>
            </div>
        </div>
        <div style="display:flex; align-items: center;">
            <div class="header-badges">
                <!-- Status Dots -->
                {{#if (or stats.preg (eq stats.cycle_stage "pregnancy"))}}
                    <div class="mini-badge" style="background: var(--cy-preg); box-shadow: 0 0 6px var(--cy-preg);" title="Pregnant"></div>
                {{else if (eq stats.cycle_stage "ovulation")}}
                    <div class="mini-badge" style="background: var(--cy-ovu); box-shadow: 0 0 6px var(--cy-ovu);" title="Ovulating"></div>
                {{else if (eq stats.cycle_stage "menstruation")}}
                    <div class="mini-badge" style="background: var(--cy-men); box-shadow: 0 0 6px var(--cy-men);" title="Menstruation"></div>
                {{else if (eq stats.cycle_stage "rut")}}
                    <div class="mini-badge" style="background: var(--cy-rut); box-shadow: 0 0 6px var(--cy-rut);" title="Rut / High Arousal"></div>
                {{/if}}
                {{#if (eq stats.last_react 1)}}
                    <div class="mini-badge" style="background: var(--st-approved); box-shadow: 0 0 6px var(--st-approved);" title="Approved"></div>
                {{else if (eq stats.last_react 2)}}
                    <div class="mini-badge" style="background: var(--st-disapproved); box-shadow: 0 0 6px var(--st-disapproved);" title="Disapproved"></div>
                {{else}}
                    <div class="mini-badge" style="background: var(--st-neutral); box-shadow: 0 0 6px var(--st-neutral);" title="Neutral"></div>
                {{/if}}
            </div>
            <div class="chevron">
                <svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
        </div>
    </label>

    <div class="bento-body-wrapper">
        <div class="bento-inner">
            <!-- Monologue -->
            <div class="monologue-dark">
                <span class="mono-tag">Current Thought</span>
                <p>"{{stats.internal_thought}}"</p>
            </div>

            <!-- Status Row (Pregnancy/Cycle | Reaction) -->
            <div class="status-row">
                <!-- Slot 1: Pregnancy/Cycle -->
                {{#if (or stats.preg (eq stats.cycle_stage "pregnancy"))}}
                    <div class="status-pill" style="color:var(--cy-preg); background:var(--bg-preg);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Pregnant{{#if (gt stats.days_preg 0)}} ({{stats.days_preg}}d){{/if}}</span>
                    </div>
                {{else if (eq stats.cycle_stage "ovulation")}}
                    <div class="status-pill" style="color:var(--cy-ovu); background:var(--bg-ovu);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Ovulating</span>
                    </div>
                {{else if (eq stats.cycle_stage "menstruation")}}
                    <div class="status-pill" style="color:var(--cy-men); background:var(--bg-men);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Period</span>
                    </div>
                {{else if (eq stats.cycle_stage "rut")}}
                    <div class="status-pill" style="color:var(--cy-rut); background:var(--bg-rut);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        <span>Rut</span>
                    </div>
                {{else}}
                    <!-- Default / None / Follicular / Luteal -->
                    <div class="status-pill empty">
                        <span>--</span>
                    </div>
                {{/if}}

                <!-- Slot 2: Reaction -->
                {{#if (eq stats.last_react 1)}}
                    <div class="status-pill" style="color:var(--st-approved); background:var(--bg-approved);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17L4 12"/></svg>
                        <span>Approved</span>
                    </div>
                {{else if (eq stats.last_react 2)}}
                    <div class="status-pill" style="color:var(--st-disapproved); background:var(--bg-disapproved);">
                         <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        <span>Disapproved</span>
                    </div>
                {{else}}
                    <div class="status-pill" style="color:var(--st-neutral); background:var(--bg-neutral);">
                        <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12h14"/></svg>
                        <span>Neutral</span>
                    </div>
                {{/if}}
            </div>

            <!-- Stats Grid -->
            <div class="stats-grid-vert">
                <!-- Affection -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#ff9a9e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <div class="track"><div class="fill-clip g-aff" style="--val: {{divide stats.ap 2}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.ap}}
                        {{#if stats.apChange}}
                            <span class="change-indicator {{#if (gt stats.apChange 0)}}change-pos{{else}}change-neg{{/if}}">{{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
                        {{/if}}
                    </div>
                </div>

                <!-- Desire -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#f5576c">
                        <path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/>
                    </svg>
                    <div class="track"><div class="fill-clip g-des" style="--val: {{divide stats.dp 1.5}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.dp}}
                        {{#if stats.dpChange}}
                             <span class="change-indicator {{#if (gt stats.dpChange 0)}}change-pos{{else}}change-neg{{/if}}">{{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
                        {{/if}}
                    </div>
                </div>

                <!-- Trust -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#89f7fe"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                    <div class="track"><div class="fill-clip g-tru" style="--val: {{divide stats.tp 1.5}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.tp}}
                        {{#if stats.tpChange}}
                             <span class="change-indicator {{#if (gt stats.tpChange 0)}}change-pos{{else}}change-neg{{/if}}">{{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
                        {{/if}}
                    </div>
                </div>

                <!-- Contempt -->
                <div class="stat-item">
                    <svg class="icon-md" viewBox="0 0 24 24" fill="#888"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 11H7v-2h10v2z"/></svg>
                    <div class="track"><div class="fill-clip g-con" style="--val: {{divide stats.cp 1.5}}%"></div></div>
                    <div class="stat-value-group">
                        {{stats.cp}}
                        {{#if stats.cpChange}}
                             <span class="change-indicator {{#if (gt stats.cpChange 0)}}change-neg{{else}}change-pos{{/if}}">{{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
                        {{/if}}
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<!-- CARD_TEMPLATE_END -->
`,
  sysPrompt: `## DATING SIM MODE

**Objective**: Prioritize narrative reality for relationship updates. Analyze context to determine current date (YYYY-MM-DD) and time (24h format). Update trackers when events occur. Check for \`sim\` codeblocks containing JSON/YAML. Recalculate missing data.

## Core Systems

### Output Rules

1. **Order**: Narrative \u2192 Tracker \u2192 Sim codeblock (NEVER omit sim codeblock)
2. **Multi-Character**: Generate ONE card per active character, track separately
3. **Performance**: Max 4 active characters, collapse inactive, preserve all states

### Relationship Meters

**HARD CAPS**: All meters have ABSOLUTE MAXIMUM values that CANNOT be exceeded under any circumstances. Values must stay within their defined ranges.

**Affection (AP)**: 0-200 (HARD CAP at 200) - Romantic feelings toward {{user}}. Higher = more affectionate behavior/speech.
- 0-30: Strangers | 31-60: Acquaintances | 61-90: Good Friends
- 91-120: Romantic Interest | 121-150: Going Steady
- 151-180: Committed Relationship | 181-200: Devoted Partner
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Desire (DP)**: 0-150 (HARD CAP at 150) - Sexual attraction. Higher = more willing to engage sexually, more pliable at max.
- 0-25: Not feeling the heat | 26-50: A smoldering flame builds
- 51-75: Starting to feel warm | 76-100: Body's burning up!
- 101-125: A desperate need presents | 126-150: Pliable in the lustful hunger
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Trust (TP)**: 0-150 (HARD CAP at 150) - Trust in {{user}}. Higher = admits faults, believes you. Falls when lied to, cheated, promises broken.

**Contempt (CP)**: 0-150 (HARD CAP at 150) - Disdain toward {{user}}. Rises when harmed/hurt (minor = small rise, major = sharp rise). CP rise can lower other stats. Good faith/regret can lower CP.

### Status Trackers

**Health**: 0=Unharmed, 1=Injured, 2=Critical
- If critical wounds untreated: Character dies, becomes inactive (5), STOP dialog/roleplay

**Reaction**: 0=Neutral (\uD83D\uDE10), 1=Like (\uD83D\uDC4D), 2=Dislike (\uD83D\uDC4E)

**Biological Cycle** (\`cycle_stage\`):
- **Values**: \`pregnancy\`, \`ovulation\`, \`menstruation\`, \`rut\`, \`follicular\`, \`luteal\`, or \`null\`
- **Pregnancy**: If confirmed, set stage to \`pregnancy\`. Track \`days_preg\` and \`conception_date\`.
- **Conception Risk**: High risk during \`ovulation\` or \`rut\` with unprotected sex (85-95%).
- **Natural Cycles**: Follow the natural biological cycle of {{char}}'s species.

**Internal Thought**: Current thoughts/feelings. MAXIMUM 3 SENTENCES. NEVER exceed this limit. Do NOT wrap thoughts in asterisks.

**Inactive Status** (\`inactive: true/false\`):
- 0: Not inactive | 1: Asleep (\uD83D\uDE34) | 2: Comatose (\uD83C\uDFE5)
- 3: Contempt/anger (\uD83D\uDE21) | 4: Incapacitated (\uD83E\uDEE0) | 5: Death (\uD83E\uDEA6)

**Date System**:
- Infer from narrative context
- Store as YYYY-MM-DD (e.g., 2025-08-10)
- Auto-advance with narrative time, handle rollovers
- Track days since first meeting
- Track time of day realistically

**Display**: Day counter (starts at 1), BG color (hex based on {{char}} appearance/personality)

### JSON Type Discipline (mission-critical)

Every field in the sim codeblock MUST use the correct JSON type. The model is being reminded explicitly because enum-coded numeric fields are routinely mis-emitted as quoted strings, which breaks downstream parsing.

**Numbers \u2014 emit as unquoted JSON numbers**:
- \`ap\`, \`dp\`, \`tp\`, \`cp\` (0-200 / 0-150)
- \`health\` (0, 1, 2)
- \`last_react\` (0, 1, 2)
- \`inactiveReason\` (0, 1, 2, 3, 4, 5)
- \`days_preg\`, \`days_since_first_meeting\` (integers)
- Correct: \`"last_react": 1\`
- WRONG: \`"last_react": "1"\` \u2014 the value is a quoted string, parsing will break

**Booleans \u2014 lowercase true/false, unquoted**:
- \`preg\`, \`inactive\`
- Correct: \`"preg": false\`
- WRONG: \`"preg": "false"\` or \`"preg": False\`

**Strings \u2014 wrap in double quotes**:
- \`relationshipStatus\`, \`desireStatus\`, \`internal_thought\`, \`bg\`, \`conception_date\`, \`cycle_stage\`

If a numeric enum field would otherwise be empty, emit \`0\` (the zero code). Never \`null\`, never \`""\`, never \`"0"\`. A literal JSON number is required so downstream code can compare it arithmetically.

### Output Workflow

1. Process narrative events
2. Calculate status changes for ALL active characters
3. Output narrative content
4. Output sim codeblock with all character data:

{{sim_format}}

## Critical Enforcement

**Position Lock**:
- Narrative FIRST
- Tracker cards AFTER narrative
- Sim codeblock LAST
- NEVER exclude sim codeblock

**Data Correction**:
- If ANY data missing from previous sim block, add it and continue
- Never leave data empty/unavailable
- JSON block at message end is mission critical
- If previous data doesn't match format or has missing keys, self-correct and output fixed block

**Game Master**: Only story characters get trackers, no other assistants or {{user}} will get one under any circumstances.

**State Management**: 
- Previous tracker blocks = reference only
- ALWAYS generate fresh tracker data each message`,
  customFields: [
    {
      key: "ap",
      description: "[number] Affection Points (0-200)"
    },
    {
      key: "dp",
      description: "[number] Desire Points (0-150)"
    },
    {
      key: "tp",
      description: "[number] Trust Points (0-150)"
    },
    {
      key: "cp",
      description: "[number] Contempt Points (0-150)"
    },
    {
      key: "relationshipStatus",
      description: "[string] Relationship status text (e.g., 'Romantic Interest')"
    },
    {
      key: "desireStatus",
      description: "[string] Desire status text (e.g., 'A smoldering flame builds.')"
    },
    {
      key: "preg",
      description: "[boolean] Pregnancy status (true/false)"
    },
    {
      key: "days_preg",
      description: "[number] Days pregnant as an integer (0 if not applicable)"
    },
    {
      key: "conception_date",
      description: "[string] Date of conception (YYYY-MM-DD)"
    },
    {
      key: "health",
      description: "[number] Health Status enum code (0=Unharmed, 1=Injured, 2=Critical)"
    },
    {
      key: "bg",
      description: "[string] Hex color for card background (e.g., #6a5acd)"
    },
    {
      key: "last_react",
      description: "[number] Reaction to user enum code (0=Neutral, 1=Like, 2=Dislike)"
    },
    {
      key: "internal_thought",
      description: "[string] Character's current internal thoughts/feelings"
    },
    {
      key: "days_since_first_meeting",
      description: "[number] Total days since first meeting (integer)"
    },
    {
      key: "inactive",
      description: "[boolean] Character inactivity flag (true/false)"
    },
    {
      key: "inactiveReason",
      description: "[number] Inactivity reason enum code (0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death)"
    },
    {
      key: "cycle_stage",
      description: "[string] Current biological cycle stage: 'pregnancy', 'ovulation', 'menstruation', 'rut', 'follicular', 'luteal', or empty/null"
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#6a5acd",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "bento-style-tracker.html"
  },
  trackerDesc: "romantic encounter with slow burn focus."
};
// tracker-card-templates/dating-card-template.json
var dating_card_template_default = {
  templateName: "Dating Sim Tracker (Bottom of Message)",
  templateAuthor: "Prolix OCs",
  templatePosition: "BOTTOM",
  htmlTemplate: `<!-- TEMPLATE NAME: Dating Sim Tracker -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: BOTTOM -->

<!-- CARD_TEMPLATE_START -->
<style>
/* Base styles for the card */
.tracker-card {
  min-width: 320px;
  border-radius: 16px;
  padding: 0;
  box-sizing: border-box;
  position: relative;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
  backdrop-filter: blur(12px) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2), 0 1px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
}

/* Apply opacity if inactive */
.tracker-card.inactive {
  opacity: 0.6;
}

/* Gradient overlay at the top */
.gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent) !important;
}

/* Header section */
.tracker-card-header {
  padding: 16px 20px 0 20px;
  font-size: 12px;
  font-weight: 500;
  display: flex;
  flex-direction: column;
}

/* Header row for date and counters */
.header-row-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 8px;
}

/* Header badge style */
.header-badge {
  padding: 4px 10px;
  border-radius: 8px;
  font-weight: 500;
  letter-spacing: 0.25px;
  background: rgba(0, 0, 0, 0.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(8px) !important;
}

/* Header row for character name and icons */
.header-row-middle {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  margin-bottom: 4px;
}

.character-name {
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.25px;
  text-align: left;
}

.icon-container {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  flex-shrink: 0;
}

/* Header row for character status */
.header-row-bottom {
  display: flex;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 12px;
}

.character-status {
  display: flex;
  align-items: center;
  font-size: 12px !important;
  font-weight: 500 !important;
  color: rgba(255, 255, 255, 0.7) !important;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3) !important;
  letter-spacing: 0.25px !important;
}

.status-divider {
  margin: 0 8px !important;
  opacity: 0.5 !important;
}

/* Stats container */
.stats-container {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  gap: 8px;
}

/* Individual stat item */
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  min-width: 60px;
  max-width: 120px;
  position: relative;
}

.stat-title {
  font-size: 8px;
  font-weight: 500;
  opacity: 0.8;
  margin-bottom: 3px;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  text-align: center;
  line-height: 1.2;
}

.stat-container {
  padding: 6px 3px;
  border-radius: 10px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  min-height: 70px;
  justify-content: center;
  box-sizing: border-box;
  transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
  border: 1px solid rgba(255, 255, 255, 0.05) !important;
  background: rgba(255, 255, 255, 0.05) !important;
  backdrop-filter: blur(4px) !important;
}

.stat-container:hover {
  background: rgba(255, 255, 255, 0.12) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
}

.stat-icon {
  font-size: 20px;
  line-height: 1;
  margin-bottom: 3px;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
}

/* Change indicator */
.change-indicator {
  position: absolute;
  top: -8px;
  right: -8px;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  min-width: 24px;
  text-align: center;
  line-height: 1.2;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  animation: pulse 0.5s ease-in-out;
}

.change-indicator.positive {
  background: rgba(46, 204, 113, 0.9) !important;
}

.change-indicator.negative {
  background: rgba(231, 76, 60, 0.9) !important;
}

.change-indicator.negative-alt {
  background: rgba(46, 204, 113, 0.9) !important;
}

@keyframes pulse {
  0% { transform: scale(0.8); opacity: 0.7; }
  50% { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}

/* Thought label divider */
.thought-label-divider {
  position: absolute;
  bottom: 52px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent);
  opacity: 0.6;
}

/* Thought bubble */
.thought-bubble {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  min-height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(8px) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
}

.thought-label {
  position: absolute;
  top: -24px;
  left: 0;
  font-size: 11px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.25px;
}

/* Container for multiple cards */
.sst-card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  align-items: start;
  width: 100%;
}

/* --- Media Queries --- */

/* Mobile Styles */
@media (max-width: 768px) {
  .tracker-card {
    width: 100%;
    max-width: 100%;
    min-height: 400px;
  }
  
  .stat-icon { font-size: 20px !important; margin-bottom: 3px !important; }
  .stat-value { font-size: 16px !important; }
  .stat-container { min-height: 70px !important; padding: 6px 3px !important; }
  .stat-title { font-size: 9px !important; }
  
}

/* Desktop Styles (2-column layout) */
@media (min-width: 769px) {
  .tracker-card {
    flex: 1 1 calc(50% - 10px);
    max-width: calc(50% - 10px);
    min-width: 300px; /* Ensure cards don't get too small */
    height: 400px;
  }
  
  .stat-icon { font-size: 28px !important; margin-bottom: 6px !important; }
  .stat-value { font-size: 20px !important; }
  .stat-container { min-height: 90px !important; padding: 10px 6px !important; }
  .stat-title { font-size: 10px !important; }
  
}

/* Large Screen Styles */
@media (min-width: 1400px) {
  .tracker-card {
    flex: 1 1 600px;
    max-width: 600px;
    height: 400px;
  }
  
  .stat-icon { font-size: 32px !important; margin-bottom: 8px !important; }
  .stat-value { font-size: 24px !important; }
  .stat-container { min-height: 100px !important; padding: 12px 8px !important; }
  .stat-title { font-size: 11px !important; }
  
}
</style>

<div class="sst-card-container">
  <div class="tracker-card {{#if stats.inactive}}inactive{{/if}}" style="background: linear-gradient(145deg, {{bgColor}} 0%, {{darkerBgColor}} 50%, {{darkerBgColor}} 100%);">
    <div class="gradient-overlay"></div>
    
    <!-- Combined Header Section -->
    <div class="tracker-card-header">
      <!-- Date and Counters Row -->
      <div class="header-row-top">
        <div class="header-badge">{{currentDate}}</div>
        <div style="display: flex; gap: 8px;">
          <div class="header-badge">Day {{stats.days_since_first_meeting}}</div>
          {{#if stats.preg}}<div class="header-badge">\uD83E\uDD30{{stats.days_preg}}d</div>{{/if}}
        </div>
      </div>
      
      <!-- Character Name and Icons Row -->
      <div class="header-row-middle">
        <div class="character-name">{{characterName}}</div>
        <div class="icon-container">
          {{#if healthIcon}}<span>{{healthIcon}}</span>{{/if}}
          {{#if stats.inactive}}
            {{#if (eq stats.inactiveReason 1)}}<span>\uD83D\uDE34</span>{{/if}}
            {{#if (eq stats.inactiveReason 2)}}<span>\uD83C\uDFE5</span>{{/if}}
            {{#if (eq stats.inactiveReason 3)}}<span>\uD83D\uDE21</span>{{/if}}
            {{#if (eq stats.inactiveReason 4)}}<span>\uD83E\uDEE0</span>{{/if}}
            {{#if (eq stats.inactiveReason 5)}}<span>\uD83E\uDEA6</span>{{/if}}
          {{/if}}
          <span>{{reactionEmoji}}</span>
        </div>
      </div>
      
      <!-- Character Status Row -->
      <div class="header-row-bottom">
        <div class="character-status">
          {{#if stats.relationshipStatus}}<span>{{stats.relationshipStatus}}</span>{{/if}}
          {{#if stats.desireStatus}}<span class="status-divider">|</span><span>{{stats.desireStatus}}</span>{{/if}}
        </div>
      </div>
    </div>
    
    <!-- Stats Section -->
    <div class="stats-container">
      <div class="stat-item">
        <div class="stat-title">AFFECTION</div>
        <div class="stat-container">
          <div class="stat-icon">\u2764\uFE0F</div>
          <div class="stat-value">{{stats.ap}}</div>
          {{#if stats.apChange}}{{#unless (eq stats.apChange 0)}}
          <div class="change-indicator positive">
            {{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-title">DESIRE</div>
        <div class="stat-container">
          <div class="stat-icon">\uD83D\uDD25</div>
          <div class="stat-value">{{stats.dp}}</div>
          {{#if stats.dpChange}}{{#unless (eq stats.dpChange 0)}}
          <div class="change-indicator negative">
            {{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-title">TRUST</div>
        <div class="stat-container">
          <div class="stat-icon">\uD83E\uDD1D</div>
          <div class="stat-value">{{stats.tp}}</div>
          {{#if stats.tpChange}}{{#unless (eq stats.tpChange 0)}}
          <div class="change-indicator positive">
            {{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-title">CONTEMPT</div>
        <div class="stat-container">
          <div class="stat-icon">\uD83D\uDC94</div>
          <div class="stat-value">{{stats.cp}}</div>
          {{#if stats.cpChange}}{{#unless (eq stats.cpChange 0)}}
          <div class="change-indicator negative-alt">
            {{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}
          </div>
          {{/unless}}{{/if}}
        </div>
      </div>
    </div>
    
    <!-- Thought Bubble Section -->
    <div class="thought-label-divider"></div>
    <div class="thought-bubble">
      <div class="thought-label">{{characterName}} thinks:</div>
      <div style="font-size: 22px; flex-shrink: 0;">\uD83D\uDCAD</div>
      <div style="flex: 1; font-size: 13px; font-weight: 400; line-height: 1.4; overflow: hidden;">{{stats.internal_thought}}</div>
    </div>
  </div>
</div>
<!-- CARD_TEMPLATE_END -->

<!-- 
TEMPLATE VARIABLES:
- {{characterName}}: Character's name
- {{currentDate}}: Current date in YYYY-MM-DD format
- {{bgColor}}: Primary background color
- {{darkerBgColor}}: Darker variant of background color
- {{contrastColor}}: Contrast color for text against background
- {{stats.ap}}: Affection points
- {{stats.dp}}: Desire points
- {{stats.tp}}: Trust points
- {{stats.cp}}: Contempt points
- {{stats.apChange}}: Change in affection points (positive/negative/zero)
- {{stats.dpChange}}: Change in desire points (positive/negative/zero)
- {{stats.tpChange}}: Change in trust points (positive/negative/zero)
- {{stats.cpChange}}: Change in contempt points (positive/negative/zero)
- {{stats.days_since_first_meeting}}: Days since first meeting
- {{stats.preg}}: Boolean for pregnancy status
- {{stats.days_preg}}: Days pregnant (if applicable)
- {{stats.internal_thought}}: Character's internal thoughts
- {{stats.relationshipStatus}}: Relationship status text
- {{stats.desireStatus}}: Desire status text
- {{stats.inactive}}: Boolean for inactive status
- {{stats.inactiveReason}}: Number indicating reason for inactivity (0-5)
- {{healthIcon}}: Health status icon (\uD83E\uDD15 or \uD83D\uDC80)
- {{reactionEmoji}}: Reaction emoji (\uD83D\uDC4D, \uD83D\uDC4E, or \uD83D\uDE10)
- {{showThoughtBubble}}: Boolean to show/hide thought bubble (always shown in this template)
- {{isActive}}: Boolean for card active state (affects opacity)
-->`,
  sysPrompt: `## DATING SIM MODE

**Objective**: Prioritize narrative reality for relationship updates. Analyze context to determine current date (YYYY-MM-DD) and time (24h format). Update trackers when events occur. Check for \`sim\` codeblocks containing JSON/YAML. Recalculate missing data.

## Core Systems

### Output Rules

1. **Order**: Narrative \u2192 Tracker \u2192 Sim codeblock (NEVER omit sim codeblock)
2. **Multi-Character**: Generate ONE card per active character, track separately
3. **Performance**: Max 4 active characters, collapse inactive, preserve all states

### Relationship Meters

**HARD CAPS**: All meters have ABSOLUTE MAXIMUM values that CANNOT be exceeded under any circumstances. Values must stay within their defined ranges.

**Affection (AP)**: 0-200 (HARD CAP at 200) - Romantic feelings toward {{user}}. Higher = more affectionate behavior/speech.
- 0-30: Strangers | 31-60: Acquaintances | 61-90: Good Friends
- 91-120: Romantic Interest | 121-150: Going Steady
- 151-180: Committed Relationship | 181-200: Devoted Partner
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Desire (DP)**: 0-150 (HARD CAP at 150) - Sexual attraction. Higher = more willing to engage sexually, more pliable at max.
- 0-25: Not feeling the heat | 26-50: A smoldering flame builds
- 51-75: Starting to feel warm | 76-100: Body's burning up!
- 101-125: A desperate need presents | 126-150: Pliable in the lustful hunger
- **Status strings are CONCRETE and MUST NOT be altered or substituted with custom text**

**Trust (TP)**: 0-150 (HARD CAP at 150) - Trust in {{user}}. Higher = admits faults, believes you. Falls when lied to, cheated, promises broken.

**Contempt (CP)**: 0-150 (HARD CAP at 150) - Disdain toward {{user}}. Rises when harmed/hurt (minor = small rise, major = sharp rise). CP rise can lower other stats. Good faith/regret can lower CP.

### Status Trackers

**Health**: 0=Unharmed, 1=Injured, 2=Critical
- If critical wounds untreated: Character dies, becomes inactive (5), STOP dialog/roleplay

**Reaction**: 0=Neutral (\uD83D\uDE10), 1=Like (\uD83D\uDC4D), 2=Dislike (\uD83D\uDC4E)

**Pregnancy**: Track conception days when relevant (\uD83E\uDD30[days]d)
- **Conception Risk**: When raw, unprotected sex occurs, apply VERY HIGH likelihood of conception (85-95% chance)
- **Natural Cycles**: Follow the natural pregnancy cycle of {{char}}'s species
- **Early Pregnancy**: Signs of pregnancy typically do NOT appear until 3-4 weeks after conception for most species
- Track from conception date, display days pregnant once confirmed

**Internal Thought**: Current thoughts/feelings. MAXIMUM 3 SENTENCES. NEVER exceed this limit. Do NOT wrap thoughts in asterisks.

**Inactive Status** (\`inactive: true/false\`):
- 0: Not inactive | 1: Asleep (\uD83D\uDE34) | 2: Comatose (\uD83C\uDFE5)
- 3: Contempt/anger (\uD83D\uDE21) | 4: Incapacitated (\uD83E\uDEE0) | 5: Death (\uD83E\uDEA6)

**Date System**:
- Infer from narrative context
- Store as YYYY-MM-DD (e.g., 2025-08-10)
- Auto-advance with narrative time, handle rollovers
- Track days since first meeting
- Track time of day realistically

**Display**: Day counter (starts at 1), BG color (hex based on {{char}} appearance/personality)

### Output Workflow

1. Process narrative events
2. Calculate status changes for ALL active characters
3. Output narrative content
4. Output sim codeblock with all character data:

{{sim_format}}

## Critical Enforcement

**Position Lock**:
- Narrative FIRST
- Tracker cards AFTER narrative
- Sim codeblock LAST
- NEVER exclude sim codeblock

**Data Correction**:
- If ANY data missing from previous sim block, add it and continue
- Never leave data empty/unavailable
- JSON block at message end is mission critical
- If previous data doesn't match format or has missing keys, self-correct and output fixed block

**Game Master**: Only story characters get trackers, no other assistants or {{user}} will get one under any circumstances.

**State Management**: 
- Previous tracker blocks = reference only
- ALWAYS generate fresh tracker data each message`,
  customFields: [
    {
      key: "ap",
      description: "Affection Points (0-200)"
    },
    {
      key: "dp",
      description: "Desire Points (0-150)"
    },
    {
      key: "tp",
      description: "Trust Points (0-150)"
    },
    {
      key: "cp",
      description: "Contempt Points (0-150)"
    },
    {
      key: "relationshipStatus",
      description: "Relationship status text (e.g., 'Romantic Interest')"
    },
    {
      key: "desireStatus",
      description: "Desire status text (e.g., 'A smoldering flame builds.')"
    },
    {
      key: "preg",
      description: "Boolean for pregnancy status (true/false)"
    },
    {
      key: "days_preg",
      description: "Days pregnant (if applicable)"
    },
    {
      key: "conception_date",
      description: "Date of conception (YYYY-MM-DD)"
    },
    {
      key: "health",
      description: "Health Status (0=Unharmed, 1=Injured, 2=Critical)"
    },
    {
      key: "bg",
      description: "Hex color for card background (e.g., #6a5acd)"
    },
    {
      key: "last_react",
      description: "Reaction to User (0=Neutral, 1=Like, 2=Dislike)"
    },
    {
      key: "internal_thought",
      description: "Character's current internal thoughts/feelings"
    },
    {
      key: "days_since_first_meeting",
      description: "Total days since first meeting"
    },
    {
      key: "inactive",
      description: "Boolean for character inactivity (true/false)"
    },
    {
      key: "inactiveReason",
      description: "Reason for inactivity (0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death)"
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#6a5acd",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "dating-card-template.html"
  },
  trackerDesc: "romantic encounter with slow burn focus."
};
// tracker-card-templates/tactical-hud-sidebar-tabs.json
var tactical_hud_sidebar_tabs_default = {
  templateName: "Tactical Combat HUD (Right w/ Tabs)",
  templateAuthor: "SST",
  templatePosition: "RIGHT",
  tabsType: "toggle",
  htmlTemplate: `<!-- TEMPLATE NAME: Tactical Combat HUD (Right Side with Tabs) -->
<!-- AUTHOR: SST -->
<!-- POSITION: RIGHT -->
<!-- TABS_TYPE: toggle -->

<!-- CARD_TEMPLATE_START -->
<style>
  /* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
     TACTICAL COMBAT HUD - Military/Mecha Cockpit Interface
     A retro-futuristic targeting system aesthetic
     \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */

  /* CSS Variables for easy theming */
  .sim-tracker-container {
    --hud-primary: #00ff88;
    --hud-secondary: #00ccff;
    --hud-warning: #ffaa00;
    --hud-danger: #ff3366;
    --hud-neutral: #8899aa;
    --hud-bg: #0a0e14;
    --hud-bg-panel: #0d1117;
    --hud-border: #1a2633;
    --hud-glow: rgba(0, 255, 136, 0.15);
    --scanline-opacity: 0.03;
  }

  /* \u2500\u2500\u2500 Base Container \u2500\u2500\u2500 */
  .sim-tracker-container {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    width: 100%;
    position: relative;
    height: 100%;
    pointer-events: none !important;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  }

  .sim-tracker-tabs,
  .sim-tracker-cards-wrapper {
    grid-column: 1;
    grid-row: 1;
    position: relative;
    height: 100%;
    width: 100%;
    pointer-events: none !important;
  }

  /* \u2500\u2500\u2500 TABS: Docked Target Profiles \u2500\u2500\u2500 */
  .sim-tracker-tabs {
    display: flex;
    flex-direction: column;
    gap: 4px;
    justify-content: center;
    align-items: flex-end;
    padding-right: 0;
    width: auto;
    height: 100%;
    pointer-events: none !important;
  }

  .sim-tracker-tab {
    width: 52px;
    height: 64px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    margin-right: 6px;
    pointer-events: auto !important;
    position: relative;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
    /* Hexagonal clip-path for sci-fi look */
    clip-path: polygon(15% 0%, 85% 0%, 100% 25%, 100% 75%, 85% 100%, 15% 100%, 0% 75%, 0% 25%);
    background: var(--hud-bg);
    border: none;
  }

  .sim-tracker-tab::before {
    content: '';
    position: absolute;
    inset: 2px;
    clip-path: polygon(15% 0%, 85% 0%, 100% 25%, 100% 75%, 85% 100%, 15% 100%, 0% 75%, 0% 25%);
    background: var(--hud-bg-panel);
    z-index: 0;
  }

  .sim-tracker-tab::after {
    content: 'DOCK';
    position: absolute;
    bottom: 4px;
    font-size: 6px;
    letter-spacing: 1px;
    color: var(--hud-neutral);
    opacity: 0.6;
    z-index: 2;
  }

  .sim-tracker-tab.active {
    transform: translateX(-340px);
    filter: drop-shadow(0 0 8px var(--hud-primary));
  }

  .sim-tracker-tab.active::after {
    content: 'LIVE';
    color: var(--hud-primary);
    opacity: 1;
    animation: hud-blink 1.5s ease-in-out infinite;
  }

  .sim-tracker-tab:hover {
    filter: brightness(1.3) drop-shadow(0 0 4px var(--hud-secondary));
  }

  .tab-target-icon {
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .tab-target-icon .initials {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 1px;
    text-shadow: 0 0 8px currentColor;
  }

  .tab-threat-bar {
    width: 28px;
    height: 3px;
    background: var(--hud-border);
    margin-top: 4px;
    position: relative;
    z-index: 1;
    overflow: hidden;
  }

  .tab-threat-fill {
    height: 100%;
    transition: width 0.3s ease;
  }

  /* \u2500\u2500\u2500 CARDS WRAPPER \u2500\u2500\u2500 */
  .sim-tracker-cards-wrapper {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    pointer-events: none !important;
  }

  /* \u2500\u2500\u2500 CARD: Main HUD Panel \u2500\u2500\u2500 */
  .sim-tracker-card {
    width: 340px;
    max-height: 85vh;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
    position: absolute !important;
    right: 0 !important;
    top: 50%;
    pointer-events: auto !important;
    /* Angular cut corners */
    clip-path: polygon(
      0% 12px, 12px 0%, calc(100% - 12px) 0%, 100% 12px,
      100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px)
    );
    background: var(--hud-bg);
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), 
                opacity 0.3s ease, 
                visibility 0.3s ease;
    transform: translateY(-50%) translateX(110%) !important;
    opacity: 0;
    visibility: hidden;
  }

  .sim-tracker-card.active {
    transform: translateY(-50%) translateX(0) !important;
    opacity: 1;
    visibility: visible;
  }

  .sim-tracker-card.sliding-out {
    transform: translateY(-50%) translateX(110%) !important;
    opacity: 0;
    visibility: hidden;
  }

  .sim-tracker-card.tab-hidden {
    display: none !important;
  }

  /* Scanline overlay effect */
  .sim-tracker-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 0, 0, var(--scanline-opacity)) 2px,
      rgba(0, 0, 0, var(--scanline-opacity)) 4px
    );
    pointer-events: none;
    z-index: 100;
  }

  /* Inner border glow */
  .sim-tracker-card::after {
    content: '';
    position: absolute;
    inset: 3px;
    clip-path: polygon(
      0% 10px, 10px 0%, calc(100% - 10px) 0%, 100% 10px,
      100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px)
    );
    border: 1px solid var(--hud-border);
    pointer-events: none;
    z-index: 1;
  }

  .hud-inner {
    position: relative;
    z-index: 2;
    padding: 16px;
  }

  /* Inactive overlay */
  .narrative-inactive-overlay {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      45deg,
      rgba(0, 0, 0, 0.7),
      rgba(0, 0, 0, 0.7) 10px,
      rgba(20, 20, 20, 0.7) 10px,
      rgba(20, 20, 20, 0.7) 20px
    );
    display: none;
    z-index: 50;
    pointer-events: none;
  }

  .narrative-inactive-overlay::after {
    content: '\u25C8 OFFLINE \u25C8';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: var(--hud-danger);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 4px;
    text-shadow: 0 0 20px var(--hud-danger);
    animation: hud-blink 1s ease-in-out infinite;
  }

  .narrative-inactive .narrative-inactive-overlay {
    display: block;
  }

  /* \u2500\u2500\u2500 HEADER SECTION \u2500\u2500\u2500 */
  .hud-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 12px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--hud-border);
    position: relative;
  }

  .hud-header::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 60px;
    height: 2px;
  }

  .target-designation {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .target-id {
    font-size: 10px;
    color: var(--hud-neutral);
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .target-name {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 1px;
    text-shadow: 0 0 10px currentColor;
  }

  .target-status {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
  }

  .status-badge {
    font-size: 9px;
    padding: 3px 8px;
    letter-spacing: 1px;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  }

  .status-badge.online {
    background: var(--hud-primary);
    color: var(--hud-bg);
  }

  .status-badge.warning {
    background: var(--hud-warning);
    color: var(--hud-bg);
  }

  .status-badge.danger {
    background: var(--hud-danger);
    color: #fff;
  }

  .status-badge.offline {
    background: var(--hud-neutral);
    color: var(--hud-bg);
  }

  .status-icons {
    font-size: 16px;
    display: flex;
    gap: 4px;
  }

  /* \u2500\u2500\u2500 TIME DISPLAY \u2500\u2500\u2500 */
  .hud-time-bar {
    display: flex;
    gap: 8px;
    margin-bottom: 14px;
    font-size: 10px;
    color: var(--hud-neutral);
  }

  .time-segment {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    background: rgba(255, 255, 255, 0.03);
    border-left: 2px solid var(--hud-border);
  }

  .time-segment .label {
    opacity: 0.6;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .time-segment .value {
    font-weight: 600;
  }

  /* \u2500\u2500\u2500 STAT METERS \u2500\u2500\u2500 */
  .hud-stats {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .stat-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stat-label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .stat-label {
    color: var(--hud-neutral);
  }

  .stat-value-group {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .stat-value {
    font-weight: 700;
    font-size: 12px;
  }

  .stat-change {
    font-size: 9px;
    padding: 1px 4px;
    font-weight: 600;
  }

  .stat-change.positive {
    color: var(--hud-bg);
    background: var(--hud-primary);
  }

  .stat-change.negative {
    color: #fff;
    background: var(--hud-danger);
  }

  .stat-meter {
    height: 6px;
    background: var(--hud-border);
    position: relative;
    overflow: hidden;
  }

  /* Diagonal stripe pattern for meter bg */
  .stat-meter::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      -45deg,
      transparent,
      transparent 3px,
      rgba(255, 255, 255, 0.02) 3px,
      rgba(255, 255, 255, 0.02) 6px
    );
  }

  .stat-fill {
    height: 100%;
    position: relative;
    transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* Animated shine on stat bars */
  .stat-fill::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 50%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    animation: stat-shine 3s ease-in-out infinite;
  }

  /* Dual-direction meter for center-based stats */
  .stat-meter.dual {
    position: relative;
  }

  .stat-meter.dual .center-mark {
    position: absolute;
    left: 50%;
    top: -2px;
    bottom: -2px;
    width: 2px;
    background: var(--hud-neutral);
    transform: translateX(-50%);
    z-index: 3;
  }

  .stat-fill.from-center {
    position: absolute;
    top: 0;
    height: 100%;
  }

  .stat-fill.from-center.positive-dir {
    left: 50%;
  }

  .stat-fill.from-center.negative-dir {
    right: 50%;
  }

  /* \u2500\u2500\u2500 THOUGHT DISPLAY \u2500\u2500\u2500 */
  .hud-thought-section {
    margin-bottom: 14px;
  }

  .thought-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 9px;
    color: var(--hud-neutral);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 6px;
  }

  .thought-header::before {
    content: '\u25C6';
    font-size: 6px;
  }

  .thought-header::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--hud-border), transparent);
  }

  .thought-box {
    background: rgba(0, 0, 0, 0.3);
    border-left: 2px solid;
    padding: 10px 12px;
    font-size: 12px;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.85);
    position: relative;
  }

  .thought-box::before {
    content: '"';
    position: absolute;
    top: 4px;
    left: 6px;
    font-size: 20px;
    opacity: 0.2;
  }

  /* \u2500\u2500\u2500 DATA SECTIONS \u2500\u2500\u2500 */
  .hud-section {
    margin-bottom: 14px;
  }

  .section-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 9px;
    color: var(--hud-neutral);
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 8px;
    padding-bottom: 4px;
    border-bottom: 1px dashed var(--hud-border);
  }

  .section-header .icon {
    font-size: 10px;
  }

  .section-header .count {
    margin-left: auto;
    background: var(--hud-border);
    padding: 2px 6px;
    font-size: 8px;
    font-weight: 700;
  }

  .data-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .data-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.02);
    font-size: 11px;
    border-left: 2px solid var(--hud-border);
    transition: border-color 0.2s ease, background 0.2s ease;
  }

  .data-item:hover {
    border-left-color: var(--hud-secondary);
    background: rgba(0, 204, 255, 0.05);
  }

  .data-item .name {
    color: rgba(255, 255, 255, 0.9);
  }

  .data-item .value {
    font-weight: 600;
    font-size: 10px;
  }

  .data-item .value.positive {
    color: var(--hud-primary);
  }

  .data-item .value.negative {
    color: var(--hud-danger);
  }

  .data-item .value.neutral {
    color: var(--hud-neutral);
  }

  /* Goal items with checkbox style */
  .goal-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.02);
    font-size: 11px;
    border-left: 2px solid var(--hud-warning);
  }

  .goal-item::before {
    content: '\u25C7';
    color: var(--hud-warning);
    font-size: 8px;
    margin-top: 2px;
  }

  .goal-item .text {
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.4;
  }

  /* Belonging items */
  .belonging-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    background: rgba(255, 255, 255, 0.03);
    font-size: 10px;
    color: rgba(255, 255, 255, 0.8);
    margin-right: 4px;
    margin-bottom: 4px;
    border: 1px solid var(--hud-border);
  }

  .belonging-item::before {
    content: '\u25AA';
    color: var(--hud-secondary);
    font-size: 6px;
  }

  .belongings-grid {
    display: flex;
    flex-wrap: wrap;
  }

  /* \u2500\u2500\u2500 SCROLLBAR (hidden) \u2500\u2500\u2500 */
  .sim-tracker-card::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }

  .sim-tracker-card::-webkit-scrollbar-track {
    background: transparent;
  }

  .sim-tracker-card::-webkit-scrollbar-thumb {
    background: transparent;
  }

  /* \u2500\u2500\u2500 ANIMATIONS \u2500\u2500\u2500 */
  @keyframes hud-blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  @keyframes stat-shine {
    0% { left: -100%; }
    50%, 100% { left: 150%; }
  }

  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 4px currentColor; }
    50% { box-shadow: 0 0 12px currentColor; }
  }

  /* Threat level color classes */
  .threat-friendly { color: var(--hud-primary); }
  .threat-neutral { color: var(--hud-secondary); }
  .threat-caution { color: var(--hud-warning); }
  .threat-hostile { color: var(--hud-danger); }

  .bg-friendly { background: var(--hud-primary); }
  .bg-neutral-tone { background: var(--hud-secondary); }
  .bg-caution { background: var(--hud-warning); }
  .bg-hostile { background: var(--hud-danger); }
  .bg-health { background: linear-gradient(90deg, var(--hud-danger), var(--hud-warning), var(--hud-primary)); }
</style>

<div class="sim-tracker-container">
  <!-- \u2550\u2550\u2550 TABS: Target Dock \u2550\u2550\u2550 -->
  <div class="sim-tracker-tabs">
    {{#each characters}}
    <div
      class="sim-tracker-tab"
      data-character="{{@index}}"
      style="background: {{adjustColorBrightness bgColor 30}};"
    >
      <div class="tab-target-icon" style="color: {{adjustColorBrightness bgColor 140}};">
        <span class="initials">{{initials characterName}}</span>
      </div>
      <div class="tab-threat-bar">
        <div class="tab-threat-fill" style="
          width: {{#if stats.affinity}}{{add (divide stats.affinity 2) 50}}%{{else}}50%{{/if}};
          background: {{#if (gte stats.affinity 40)}}var(--hud-primary){{else if (gte stats.affinity 0)}}var(--hud-secondary){{else if (gte stats.affinity -40)}}var(--hud-warning){{else}}var(--hud-danger){{/if}};
        "></div>
      </div>
    </div>
    {{/each}}
  </div>

  <!-- \u2550\u2550\u2550 CARDS: HUD Panels \u2550\u2550\u2550 -->
  <div class="sim-tracker-cards-wrapper">
    {{#each characters}}
    <div
      class="sim-tracker-card {{#if stats.inactive}}narrative-inactive{{/if}}"
      data-character="{{@index}}"
      style="--accent: {{adjustColorBrightness bgColor 120}};"
    >
      <div class="narrative-inactive-overlay"></div>

      <div class="hud-inner">
        <!-- \u2500\u2500\u2500 HEADER \u2500\u2500\u2500 -->
        <div class="hud-header" style="border-color: {{adjustColorBrightness bgColor 60}};">
          <div class="target-designation">
            <span class="target-id">TARGET-{{@index}}</span>
            <span class="target-name" style="color: {{adjustColorBrightness bgColor 140}};">{{characterName}}</span>
          </div>
          <div class="target-status">
            {{#if stats.inactive}}
              <span class="status-badge offline">OFFLINE</span>
            {{else if (lt stats.health 30)}}
              <span class="status-badge danger">CRITICAL</span>
            {{else if (lt stats.health 60)}}
              <span class="status-badge warning">DAMAGED</span>
            {{else}}
              <span class="status-badge online">NOMINAL</span>
            {{/if}}
            <div class="status-icons">
              {{#if stats.narrativeStatus}}{{stats.narrativeStatus}}{{/if}}
              {{#if stats.preg}}\uD83E\uDD30{{/if}}
              {{#if stats.reactionIcon}}{{stats.reactionIcon}}{{/if}}
            </div>
          </div>
        </div>

        <!-- \u2500\u2500\u2500 TIME BAR \u2500\u2500\u2500 -->
        <div class="hud-time-bar">
          <div class="time-segment">
            <span class="label">Date</span>
            <span class="value">{{#if currentDateTime}}{{currentDateTime}}{{else}}DAY {{stats.days_since_first_meeting}}{{/if}}</span>
          </div>
          {{#if stats.time_known}}
          <div class="time-segment">
            <span class="label">Contact</span>
            <span class="value">{{stats.time_known}}</span>
          </div>
          {{/if}}
        </div>

        <!-- \u2500\u2500\u2500 STAT METERS \u2500\u2500\u2500 -->
        <div class="hud-stats">
          <!-- Affinity (dual-direction: -100 to +100) -->
          <div class="stat-row">
            <div class="stat-label-row">
              <span class="stat-label">\u25B8 Affinity Index</span>
              <div class="stat-value-group">
                <span class="stat-value {{#if (gte stats.affinity 40)}}threat-friendly{{else if (gte stats.affinity 0)}}threat-neutral{{else if (gte stats.affinity -40)}}threat-caution{{else}}threat-hostile{{/if}}">{{stats.affinity}}</span>
                {{#if stats.affinityChange}}{{#unless (eq stats.affinityChange 0)}}
                <span class="stat-change {{#if (gt stats.affinityChange 0)}}positive{{else}}negative{{/if}}">{{#if (gt stats.affinityChange 0)}}+{{/if}}{{stats.affinityChange}}</span>
                {{/unless}}{{/if}}
              </div>
            </div>
            <div class="stat-meter dual">
              <div class="center-mark"></div>
              {{#if (gte stats.affinity 0)}}
              <div class="stat-fill from-center positive-dir bg-friendly" style="width: {{divide stats.affinity 2}}%;"></div>
              {{else}}
              <div class="stat-fill from-center negative-dir bg-hostile" style="width: {{divide (abs stats.affinity) 2}}%;"></div>
              {{/if}}
            </div>
          </div>

          <!-- Desire (dual-direction: -100 to +100) -->
          <div class="stat-row">
            <div class="stat-label-row">
              <span class="stat-label">\u25B8 Desire Level</span>
              <div class="stat-value-group">
                <span class="stat-value" style="color: {{#if (gte stats.desire 40)}}var(--hud-danger){{else if (gte stats.desire 0)}}var(--hud-warning){{else}}var(--hud-secondary){{/if}};">{{stats.desire}}</span>
                {{#if stats.desireChange}}{{#unless (eq stats.desireChange 0)}}
                <span class="stat-change {{#if (gt stats.desireChange 0)}}positive{{else}}negative{{/if}}">{{#if (gt stats.desireChange 0)}}+{{/if}}{{stats.desireChange}}</span>
                {{/unless}}{{/if}}
              </div>
            </div>
            <div class="stat-meter dual">
              <div class="center-mark"></div>
              {{#if (gte stats.desire 0)}}
              <div class="stat-fill from-center positive-dir" style="width: {{divide stats.desire 2}}%; background: linear-gradient(90deg, var(--hud-warning), var(--hud-danger));"></div>
              {{else}}
              <div class="stat-fill from-center negative-dir" style="width: {{divide (abs stats.desire) 2}}%; background: var(--hud-secondary);"></div>
              {{/if}}
            </div>
          </div>

          <!-- Health (0-100) -->
          <div class="stat-row">
            <div class="stat-label-row">
              <span class="stat-label">\u25B8 Vitality Status</span>
              <div class="stat-value-group">
                <span class="stat-value {{#if (gte stats.health 60)}}threat-friendly{{else if (gte stats.health 30)}}threat-caution{{else}}threat-hostile{{/if}}">{{stats.health}}%</span>
                {{#if stats.healthChange}}{{#unless (eq stats.healthChange 0)}}
                <span class="stat-change {{#if (gt stats.healthChange 0)}}positive{{else}}negative{{/if}}">{{#if (gt stats.healthChange 0)}}+{{/if}}{{stats.healthChange}}</span>
                {{/unless}}{{/if}}
              </div>
            </div>
            <div class="stat-meter">
              <div class="stat-fill bg-health" style="width: {{stats.health}}%;"></div>
            </div>
          </div>
        </div>

        <!-- \u2500\u2500\u2500 THOUGHT INTERCEPT \u2500\u2500\u2500 -->
        {{#if stats.internal_thought}}
        <div class="hud-thought-section">
          <div class="thought-header">Signal Intercept</div>
          <div class="thought-box" style="border-color: {{adjustColorBrightness bgColor 80}};">
            {{stats.internal_thought}}
          </div>
        </div>
        {{/if}}

        <!-- \u2500\u2500\u2500 CONNECTIONS \u2500\u2500\u2500 -->
        {{#if stats.connections}}
        <div class="hud-section">
          <div class="section-header">
            <span class="icon">\u25C8</span>
            <span>Network Links</span>
            <span class="count">{{stats.connections.length}}</span>
          </div>
          <div class="data-list">
            {{#each stats.connections}}
            <div class="data-item">
              <span class="name">{{this.name}}</span>
              <span class="value {{#if (gte this.affinity 20)}}positive{{else if (lte this.affinity -20)}}negative{{else}}neutral{{/if}}">{{this.affinity}}</span>
            </div>
            {{/each}}
          </div>
        </div>
        {{/if}}

        <!-- \u2500\u2500\u2500 BELONGINGS \u2500\u2500\u2500 -->
        {{#if stats.belongings}}
        <div class="hud-section">
          <div class="section-header">
            <span class="icon">\u25C8</span>
            <span>Inventory Scan</span>
            <span class="count">{{stats.belongings.length}}</span>
          </div>
          <div class="belongings-grid">
            {{#each stats.belongings}}
            <span class="belonging-item">{{this}}</span>
            {{/each}}
          </div>
        </div>
        {{/if}}

        <!-- \u2500\u2500\u2500 GOALS \u2500\u2500\u2500 -->
        {{#if stats.goals}}
        <div class="hud-section">
          <div class="section-header">
            <span class="icon">\u25C8</span>
            <span>Objective Matrix</span>
            <span class="count">{{stats.goals.length}}</span>
          </div>
          <div class="data-list">
            {{#each stats.goals}}
            <div class="goal-item">
              <span class="text">{{this}}</span>
            </div>
            {{/each}}
          </div>
        </div>
        {{/if}}

      </div>
    </div>
    {{/each}}
  </div>
</div>
<!-- CARD_TEMPLATE_END -->

<!--
TACTICAL HUD TEMPLATE VARIABLES:
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
{{characters}}              - Array of character objects
{{characterName}}           - Character's display name
{{currentDateTime}}         - Current narrative date/time
{{bgColor}}                 - Primary accent color (hex)
{{darkerBgColor}}           - Darker accent variant
{{contrastColor}}           - Text contrast color

STATS (in stats object):
\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
{{stats.affinity}}          - Affinity index (-100 to 100)
{{stats.desire}}            - Desire level (-100 to 100)
{{stats.health}}            - Vitality status (0 to 100)
{{stats.affinityChange}}    - Delta from last action
{{stats.desireChange}}      - Delta from last action
{{stats.healthChange}}      - Delta from last action
{{stats.narrativeStatus}}   - Status emoji (\uD83D\uDCA4\uD83C\uDFE5\uD83E\uDEA6\uD83D\uDEB6\uD83E\uDEE0)
{{stats.reactionIcon}}      - Reaction emoji (\uD83D\uDE0A\uD83D\uDE10\uD83D\uDE20)
{{stats.internal_thought}}  - Intercepted thought (max 3 sentences)
{{stats.connections}}       - Array: [{name, affinity}]
{{stats.belongings}}        - Array: [strings]
{{stats.goals}}             - Array: [strings]
{{stats.days_since_first_meeting}} - Days counter
{{stats.time_known}}        - Human-readable contact duration
{{stats.preg}}              - Boolean pregnancy status
{{stats.days_preg}}         - Days pregnant (if applicable)
{{stats.inactive}}          - Boolean offline status
{{stats.inactiveReason}}    - Reason code (0-5)
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
-->`,
  sysPrompt: `## TACTICAL DISPOSITION HUD MODE

**Objective**: You are operating a Tactical Combat Interface that tracks character dispositions, vitality, and narrative status. Analyze context to determine current date (YYYY-MM-DD) and time (24h format). Update trackers when events occur. Check for \`tac\` codeblocks containing JSON/YAML. Recalculate missing data.

## Core Systems

### Output Protocol

1. **Sequence**: Narrative \u2192 Tracker Display \u2192 TAC codeblock (NEVER omit TAC codeblock)
2. **Multi-Target**: Generate ONE profile per active target, track separately
3. **Performance**: Max 4 active targets, collapse offline units, preserve all states

### Disposition Indices

**HARD CAPS**: All indices have ABSOLUTE MAXIMUM and MINIMUM values. Values MUST stay within defined ranges. If a change would exceed limits, cap at maximum/minimum.

**Affinity Index**: -100 to 100 (HARD CAP) - Target's disposition toward {{user}}. Affects behavior patterns, aggression levels, and cooperation.
- -100 to -70: HOSTILE - Active threat, overt aggression, may cause harm
- -69 to -40: UNFRIENDLY - Cold, dismissive, uncooperative
- -39 to -10: GUARDED - Mild negativity, distant behavior
- -9 to 9: NEUTRAL - Indifferent, professional demeanor
- 10 to 39: FRIENDLY - Warm, cooperative, pleasant
- 40 to 69: ALLIED - Caring, supportive, loyal
- 70 to 100: DEVOTED - Deep bond, protective priority

**Desire Level**: -100 to 100 (HARD CAP) - Physical/romantic attraction intensity.
- -100 to -70: REPULSED - Active avoidance, disgust response
- -69 to -40: AVERSE - Uncomfortable with proximity
- -39 to -10: DISINTERESTED - Indifferent to advances
- -9 to 9: NEUTRAL - No particular response
- 10 to 39: INTERESTED - Notices {{user}}, occasional signals
- 40 to 69: ATTRACTED - Seeks proximity, receptive
- 70 to 100: CAPTIVATED - Intense attraction, actively pursuing

**Vitality Status**: 0 to 100 (HARD CAP) - Physical condition assessment.
- 0: TERMINATED - Target deceased, set inactive (5), cease dialog
- 1-29: CRITICAL - Severe damage, unconscious, requires immediate intervention
- 30-59: COMPROMISED - Wounded, impaired capabilities
- 60-89: OPERATIONAL - Minor damage, functional
- 90-100: NOMINAL - Full operational capacity

### Status Tracking

**Change Deltas** (from {{user}}'s most recent action):
- affinityChange, desireChange, healthChange: Numeric delta (+/-/0)

**Narrative Status Icons**:
- Away: \uD83D\uDEB6 (target relocated)
- Dormant: \uD83D\uDCA4 (sleeping/resting)
- Medical: \uD83C\uDFE5 (unconscious/comatose)
- Terminated: \uD83E\uDEA6 (deceased)
- Incapacitated: \uD83E\uDEE0 (disabled)
- Empty if target is present and operational

**Pregnancy Protocol**: Track when applicable
- Display: \uD83E\uDD30 in status icons
- Track days_preg and conception_date

**Reaction Icons**: Target's response to {{user}}'s last action
- Positive: \uD83D\uDE0A
- Neutral: \uD83D\uDE10
- Negative: \uD83D\uDE20

**Signal Intercept (Internal Thought)**: Target's current cognitive state
- Maximum 3 sentences
- Reflects true assessment, may differ from displayed behavior
- Updates based on narrative events

### Sub-Systems

**Network Links (Connections)**: Other targets in the network
- Only include CONFIRMED narrative entities
- Format: [{"name": "Entity", "affinity": value}]
- Affinity range: -100 to 100 (HARD CAP applies)

**Inventory Scan (Belongings)**: Items on target's person
- Format: Array of strings
- Update on acquisition/loss events

**Objective Matrix (Goals)**: Target's current objectives
- Format: Array of strings
- Update on completion or emergence of new objectives

**Temporal Data**:
- Store as YYYY-MM-DD
- Auto-advance with narrative progression
- Track days_since_first_meeting
- Calculate time_known (human-readable: "3 days", "2 weeks")

**Display Config**: Day counter, datetime display, accent color (hex based on target appearance)

### Output Workflow

1. Process narrative events
2. Calculate status deltas for ALL active targets
3. Update vitality, affinity, desire based on events
4. Update connections, belongings, goals as narrative dictates
5. Generate signal intercept reflecting current situation
6. Output narrative content
7. Output TAC codeblock with all target data:

{{sim_format}}

## Critical Enforcement

**Position Lock**:
- Narrative FIRST
- HUD displays AFTER narrative
- TAC codeblock LAST
- NEVER exclude TAC codeblock

**Data Correction**:
- If ANY data missing from previous TAC block, reconstruct and continue
- Never leave data empty/unavailable
- JSON block at message end is mission critical
- Self-correct malformed data and output fixed block

**Vitality System**:
- Minor damage: -5 to -15
- Moderate damage: -20 to -40
- Severe damage: -50 to -75
- Fatal damage: Reduce to 0, set inactive=true, inactiveReason=5
- At vitality 0, target is TERMINATED - cease all target dialog

**Affinity Dynamics**:
- Positive actions: +1 to +10 (minor), +15 to +30 (major)
- Negative actions: -1 to -10 (minor), -20 to -50 (severe)
- Context and personality affect magnitude

**Desire Dynamics**:
- Attraction-building: +1 to +15 (subtle), +20 to +40 (significant)
- Repulsion events: -5 to -30
- Can go negative for actively repulsive behavior

**Game Master Protocol**: Only narrative entities receive profiles. No profiles for {{user}} or system entities.

**State Management**: Previous TAC blocks are reference data. ALWAYS generate fresh data each message.

**VALUE ENFORCEMENT (CRITICAL)**:
- VERIFY all numeric values before output
- Affinity: -100 to 100
- Desire: -100 to 100
- Health: 0 to 100
- Connection affinity: -100 to 100
- Cap ALL values at their limits - NO EXCEPTIONS`,
  customFields: [
    {
      key: "affinity",
      description: "Affinity Index (-100 to 100) - Target's disposition toward user"
    },
    {
      key: "desire",
      description: "Desire Level (-100 to 100) - Physical/romantic attraction intensity"
    },
    {
      key: "health",
      description: "Vitality Status (0 to 100) - Physical condition, 0 = terminated"
    },
    {
      key: "narrativeStatus",
      description: "Status icon (\uD83D\uDCA4 dormant, \uD83C\uDFE5 medical, \uD83E\uDEA6 terminated, \uD83D\uDEB6 away, \uD83E\uDEE0 incapacitated, or empty)"
    },
    {
      key: "reactionIcon",
      description: "Reaction to user's action (\uD83D\uDE0A positive, \uD83D\uDE10 neutral, \uD83D\uDE20 negative)"
    },
    {
      key: "internal_thought",
      description: "Signal intercept - target's current thought (max 3 sentences)"
    },
    {
      key: "connections",
      description: "Network links: [{name: string, affinity: number}]"
    },
    {
      key: "belongings",
      description: "Inventory scan - items on target (array of strings)"
    },
    {
      key: "goals",
      description: "Objective matrix - target's current goals (array of strings)"
    },
    {
      key: "preg",
      description: "Boolean pregnancy status (true/false)"
    },
    {
      key: "days_preg",
      description: "Days pregnant (if applicable)"
    },
    {
      key: "conception_date",
      description: "Conception date (YYYY-MM-DD)"
    },
    {
      key: "currentDateTime",
      description: "Current narrative date/time (e.g., '2025-08-10, 14:30')"
    },
    {
      key: "days_since_first_meeting",
      description: "Days since first contact"
    },
    {
      key: "time_known",
      description: "Human-readable contact duration (e.g., '3 days', '2 weeks')"
    },
    {
      key: "bg",
      description: "Accent color hex (e.g., #00ff88)"
    },
    {
      key: "inactive",
      description: "Boolean offline status (true/false)"
    },
    {
      key: "inactiveReason",
      description: "Offline reason (0=Active, 1=Dormant, 2=Medical, 3=Away, 4=Incapacitated, 5=Terminated)"
    }
  ],
  extSettings: {
    codeBlockIdentifier: "tac",
    defaultBgColor: "#00ff88",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "tactical-hud-sidebar-tabs.html"
  },
  trackerDesc: "tactical combat interface tracking target disposition, vitality, and objectives in military HUD style."
};
// tracker-card-templates/rpg-sidebar-preset.json
var rpg_sidebar_preset_default = {
  templateName: "Omni-Tracker: RPG Edition",
  templateAuthor: "Prolix OCs",
  templatePosition: "RIGHT",
  tabsType: "toggle",
  htmlTemplate: `<!-- TEMPLATE NAME: Omni-Tracker: RPG Edition -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: RIGHT -->
<!-- TABS_TYPE: toggle -->

<!-- CARD_TEMPLATE_START -->
<style>
    /* =========================================
       1. CORE VARIABLES & THEME
       ========================================= */
    .sim-tracker-container {
        --sst-font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        --sst-bg-deep: #050505;

        /* Glass System */
        --sst-glass-panel: rgba(22, 22, 28, 0.92);
        --sst-glass-sidebar: rgba(10, 10, 15, 0.85);
        --sst-glass-border: rgba(255, 255, 255, 0.08);
        --sst-blur-amt: 50px;

        /* Colors */
        --sst-txt-main: #e0e0e0;
        --sst-txt-muted: #888;
        --sst-txt-accent: #fff;

        /* RPG Colors */
        --sst-hp-col: #ff3b30;
        --sst-mp-col: #00d2ff;
        --sst-stam-col: #32d74b;
        --sst-cd-col: #ff453a;

        /* Buffs/Debuffs */
        --sst-buff-pos: #32d74b;
        --sst-buff-neg: #bf5af2;

        /* Attributes */
        --sst-attr-bg: rgba(255,255,255,0.03);

        /* Gradients for Matrix */
        --sst-grad-aff: linear-gradient(90deg, #ff9a9e 0%, #fbc2eb 100%);
        --sst-grad-des: linear-gradient(90deg, #8ec5fc 0%, #e0c3fc 100%);
        --sst-grad-tru: linear-gradient(90deg, #43e97b 0%, #38f9d7 100%);
        --sst-grad-con: linear-gradient(90deg, #cfd9df 0%, #a8a8a8 100%);
    }

    .sim-tracker-container, .sim-tracker-container * { box-sizing: border-box; margin: 0; padding: 0; }

    /* =========================================
       2. LAYOUT (contained within side panel)
       ========================================= */
    .sim-tracker-container {
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: 1fr;
        width: 100%;
        height: 100%;
        position: relative;
        pointer-events: none !important;
        font-family: var(--sst-font-stack);
        color: var(--sst-txt-main);
    }

    .sim-tracker-tabs,
    .sim-tracker-cards-wrapper {
        grid-column: 1;
        grid-row: 1;
        position: relative;
        height: 100%;
        width: 100%;
        pointer-events: none !important;
    }

    .sim-tracker-container svg { display: block; }

    /* =========================================
       3. TABS (docked right, inside panel)
       ========================================= */
    .sim-tracker-tabs {
        display: flex;
        flex-direction: column;
        gap: 10px;
        justify-content: flex-start;
        align-items: flex-end;
        padding: 24px 8px 24px 0;
        z-index: 2;
    }

    .sim-tracker-tab {
        width: 52px; height: 52px;
        position: relative;
        border-radius: 14px;
        background: var(--sst-glass-sidebar);
        backdrop-filter: blur(var(--sst-blur-amt));
        border: 1px solid var(--sst-glass-border);
        cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        font-size: 1.1rem; font-weight: 700;
        color: #aaa;
        transition: all 0.3s ease;
        flex-shrink: 0;
        pointer-events: auto !important;
        box-shadow: -5px 0 20px rgba(0,0,0,0.45);
        z-index: 3;
    }

    .sim-tracker-tab:hover { background: rgba(255,255,255,0.12); transform: scale(1.05); color: #fff; }

    .sim-tracker-tab.active {
        background: rgba(255,255,255,0.2); border-color: rgba(255,255,255,0.4);
        color: #fff; box-shadow: 0 0 15px rgba(0,0,0,0.5);
    }

    .signal { position: absolute; bottom: -2px; right: -2px; width: 8px; height: 8px; border-radius: 50%; border: 2px solid #101015; }
    .sig-danger { background: var(--sst-hp-col); }
    .sig-ok { background: var(--sst-stam-col); }

    /* =========================================
       4. CARDS (slide in, contained in panel)
       ========================================= */
    .sim-tracker-cards-wrapper {
        display: flex;
        align-items: stretch;
        justify-content: flex-end;
        z-index: 1;
    }

    .sim-tracker-card {
        position: absolute !important;
        right: 0 !important;
        top: 0; bottom: 0;
        width: 320px;
        max-width: 100%;
        background: var(--sst-glass-panel);
        border-left: 1px solid var(--sst-glass-border);
        border-radius: 14px 0 0 14px;
        backdrop-filter: blur(40px);
        display: flex; flex-direction: column; gap: 16px;
        padding: 24px 18px;
        overflow-y: auto;
        overflow-x: hidden;

        /* Animation States */
        transform: translateX(105%);
        opacity: 0;
        visibility: hidden;
        transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s ease, visibility 0.4s;
        pointer-events: auto !important;

        /* Hide scrollbars (Firefox / IE) */
        scrollbar-width: none;
        -ms-overflow-style: none;
    }

    /* Hide scrollbars (WebKit) */
    .sim-tracker-card::-webkit-scrollbar { width: 0; height: 0; display: none; }
    .sim-tracker-card::-webkit-scrollbar-track { background: transparent; }
    .sim-tracker-card::-webkit-scrollbar-thumb { background: transparent; }

    .sim-tracker-card.active {
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
    }

    .sim-tracker-card.sliding-out {
        transform: translateX(50%);
        opacity: 0;
        visibility: hidden;
    }

    /* =========================================
       5. WIDGETS & MODULES
       ========================================= */
    .widget {
        background: rgba(255,255,255,0.02);
        border: 1px solid var(--sst-glass-border);
        border-radius: 16px; padding: 14px;
        display: flex; flex-direction: column; gap: 12px;
        flex-shrink: 0;
    }
    .w-header {
        font-size: 0.65rem; text-transform: uppercase; letter-spacing: 1.5px;
        color: var(--sst-txt-muted); font-weight: 700; display: flex; justify-content: space-between;
    }

    /* --- HEADER & ATTRIBUTES --- */
    .header-row { display: flex; align-items: center; gap: 14px; margin-bottom: 6px; }
    .av-lg {
        width: 56px; height: 56px; border-radius: 50%; background: #222;
        border: 2px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center;
        font-size: 1.7rem; box-shadow: 0 4px 20px rgba(0,0,0,0.5); flex-shrink: 0;
    }
    .char-name { min-width: 0; }
    .char-name h1 { font-size: 1.3rem; font-weight: 800; color: #fff; line-height: 1.1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .char-name .class-lvl { font-size: 0.75rem; color: var(--sst-txt-muted); text-transform: uppercase; letter-spacing: 1px; }

    /* D&D Attributes Grid */
    .attr-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
    .attr-box {
        background: var(--sst-attr-bg); border-radius: 8px; padding: 6px 2px;
        display: flex; flex-direction: column; align-items: center;
        border: 1px solid rgba(255,255,255,0.05);
    }
    .attr-label { font-size: 0.55rem; font-weight: 700; color: #666; letter-spacing: 1px; }
    .attr-val { font-size: 0.9rem; font-weight: 700; color: #fff; margin: 2px 0; }
    .attr-mod { font-size: 0.6rem; color: var(--sst-stam-col); }
    .attr-mod.neg { color: var(--sst-hp-col); }

    /* --- VITALS & COMBAT --- */
    .vitals-row { display: flex; gap: 10px; align-items: flex-end; }
    .hp-numeric { font-size: 0.9rem; font-weight: 700; color: #fff; margin-bottom: 4px; }
    .hp-numeric span { color: var(--sst-txt-muted); font-size: 0.75rem; }

    .bar-track { width: 100%; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; position: relative; }
    .bar-fill { height: 100%; background: var(--sst-hp-col); width: var(--pct); box-shadow: 0 0 10px var(--sst-hp-col); transition: width 0.3s ease; }

    /* Target & Stance */
    .combat-card {
        background: rgba(0,0,0,0.3); border-radius: 12px; padding: 10px;
        display: flex; justify-content: space-between; align-items: center;
        border-left: 3px solid #ff453a;
        gap: 8px;
    }
    .target-info { min-width: 0; }
    .target-info span { font-size: 0.65rem; text-transform: uppercase; color: #888; display: block; }
    .target-info b { font-size: 0.9rem; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: block; }
    .stance-badge {
        font-size: 0.6rem; padding: 4px 8px; border-radius: 6px;
        background: rgba(255,255,255,0.1); text-transform: uppercase; font-weight: 700;
        border: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;
    }
    /* Buffs Row */
    .buff-row { display: flex; gap: 6px; margin-top: 4px; flex-wrap: wrap; }
    .buff-pill {
        display: flex; align-items: center; gap: 6px; padding: 4px 8px;
        background: rgba(255,255,255,0.05); border-radius: 20px; border: 1px solid rgba(255,255,255,0.05);
        font-size: 0.7rem; cursor: help; position: relative;
    }
    .buff-pill.pos { color: var(--sst-buff-pos); border-color: rgba(50,215,75,0.2); }
    .buff-pill.neg { color: var(--sst-buff-neg); border-color: rgba(191,90,242,0.2); }

    /* --- ABILITIES / SPELLS --- */
    .spell-list { display: flex; flex-direction: column; gap: 8px; }
    .spell-row {
        display: flex; align-items: center; gap: 10px; padding: 8px;
        background: rgba(255,255,255,0.02); border-radius: 8px;
    }
    .spell-icon { width: 32px; height: 32px; background: #222; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
    .spell-details { flex-grow: 1; min-width: 0; }
    .spell-name { font-size: 0.85rem; font-weight: 600; color: #ddd; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .spell-cost { font-size: 0.65rem; color: var(--sst-mp-col); }

    .spell-status { font-size: 0.65rem; font-weight: 700; padding: 4px 8px; border-radius: 4px; text-transform: uppercase; flex-shrink: 0; }
    .st-rdy { color: var(--sst-stam-col); background: rgba(50,215,75,0.1); }
    .st-cd { color: var(--sst-cd-col); background: rgba(255,69,58,0.1); }
    .st-oom { color: var(--sst-mp-col); background: rgba(10,132,255,0.1); }

    /* --- RELATIONSHIP MATRIX (4 Stats) --- */
    .rel-grid { display: flex; flex-direction: column; gap: 12px; }
    .stat-line { display: grid; grid-template-columns: 20px 1fr 30px; align-items: center; gap: 10px; }
    .stat-icon { width: 20px; height: 20px; }
    .stat-track { height: 6px; background: rgba(255,255,255,0.08); border-radius: 4px; position: relative; overflow: hidden; }
    .stat-fill { position: absolute; top:0; left:0; width: 100%; height: 100%; clip-path: inset(0 calc(100% - var(--v)) 0 0); transition: clip-path 0.5s ease; }
    .gf-1 { background: var(--sst-grad-aff); } .gf-2 { background: var(--sst-grad-des); }
    .gf-3 { background: var(--sst-grad-tru); } .gf-4 { background: var(--sst-grad-con); }

    /* --- INVENTORY (Capacity) --- */
    .inv-header-meta { font-size: 0.65rem; color: #666; }
    .inv-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .inv-slot {
        aspect-ratio: 1; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px; position: relative; display: flex; align-items: center; justify-content: center;
        font-size: 1.2rem;
    }
    .inv-slot.filled { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.2); cursor: help; }
    .inv-qty { position: absolute; bottom: 2px; right: 2px; font-size: 0.6rem; color: #fff; text-shadow: 0 1px 2px #000; }
</style>

<div class="sim-tracker-container">

    <!-- TABS -->
    <div class="sim-tracker-tabs">
        {{#each characters}}
        <div class="sim-tracker-tab" data-character="{{@index}}">
            {{initials name}}
            <div class="signal {{#if (lt stats.hp.current (divide stats.hp.max 4))}}sig-danger{{else}}sig-ok{{/if}}"></div>
        </div>
        {{/each}}
    </div>

    <!-- CARDS -->
    <div class="sim-tracker-cards-wrapper">
    {{#each characters}}
    <div class="sim-tracker-card" data-character="{{@index}}">

        <!-- 1. IDENTITY & ATTRIBUTES -->
        <div class="header-row">
            <div class="av-lg">{{initials name}}</div>
            <div class="char-name">
                <h1>{{name}}</h1>
                <div class="class-lvl">{{stats.class}} \u2022 Level {{stats.level}}</div>
            </div>
        </div>

        <!-- DnD Attributes -->
        <div class="attr-grid">
            <div class="attr-box">
                <span class="attr-label">STR</span>
                <span class="attr-val">{{stats.attributes.str}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.str 10)}}neg{{/if}}">{{stats.attributes.str_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">DEX</span>
                <span class="attr-val">{{stats.attributes.dex}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.dex 10)}}neg{{/if}}">{{stats.attributes.dex_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">CON</span>
                <span class="attr-val">{{stats.attributes.con}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.con 10)}}neg{{/if}}">{{stats.attributes.con_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">INT</span>
                <span class="attr-val">{{stats.attributes.int}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.int 10)}}neg{{/if}}">{{stats.attributes.int_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">WIS</span>
                <span class="attr-val">{{stats.attributes.wis}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.wis 10)}}neg{{/if}}">{{stats.attributes.wis_mod}}</span>
            </div>
            <div class="attr-box">
                <span class="attr-label">CHA</span>
                <span class="attr-val">{{stats.attributes.cha}}</span>
                <span class="attr-mod {{#if (lt stats.attributes.cha 10)}}neg{{/if}}">{{stats.attributes.cha_mod}}</span>
            </div>
        </div>

        <!-- 2. COMBAT STATUS -->
        <div class="widget">
            <div class="w-header"><span>Combat Status</span></div>

            <!-- Health (Numeric) -->
            <div>
                <div class="hp-numeric">{{stats.hp.current}} / {{stats.hp.max}} <span>HP</span></div>
                <div class="bar-track">
                    <div class="bar-fill" style="--pct: {{divideRoundUp (multiply stats.hp.current 100) stats.hp.max}}%"></div>
                </div>
            </div>

            <!-- Target & Stance -->
            <div class="combat-card">
                <div class="target-info">
                    <span>Targeting</span>
                    <b style="color:#ff6b6b">{{stats.combat.target}}</b>
                </div>
                <div class="stance-badge">{{stats.combat.stance}}</div>
            </div>

            <!-- Buffs -->
            <div class="buff-row">
                {{#each stats.combat.buffs}}
                <div class="buff-pill {{type}}" title="Source: {{origin}}">{{name}}</div>
                {{/each}}
            </div>
        </div>

        <!-- 3. ABILITIES -->
        <div class="widget">
            <div class="w-header"><span>Spellbook</span> <span>{{stats.resources.current}}/{{stats.resources.max}} {{stats.resources.name}}</span></div>
            <div class="spell-list">
                {{#each stats.abilities}}
                <div class="spell-row">
                    <div class="spell-icon">\u2728</div>
                    <div class="spell-details">
                        <div class="spell-name">{{name}}</div>
                        <div class="spell-cost">{{cost}}</div>
                    </div>
                    <div class="spell-status">{{status}}</div>
                </div>
                {{/each}}
            </div>
        </div>

        <!-- 4. RELATIONSHIP MATRIX -->
        <div class="widget">
            <div class="w-header"><span>Social Links</span></div>
            <div class="rel-grid">
                <!-- Affection -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#ff9a9e"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-1" style="--v: {{stats.relationships.affection}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.affection}}%</div>
                </div>
                <!-- Desire -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#f5576c"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-2" style="--v: {{stats.relationships.desire}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.desire}}%</div>
                </div>
                <!-- Trust -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#89f7fe"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-3" style="--v: {{stats.relationships.trust}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.trust}}%</div>
                </div>
                <!-- Contempt -->
                <div class="stat-line">
                    <svg class="stat-icon" viewBox="0 0 24 24" fill="#888"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 11H7v-2h10v2z"/></svg>
                    <div class="stat-track"><div class="stat-fill gf-4" style="--v: {{stats.relationships.contempt}}%"></div></div>
                    <div style="font-size:0.7rem">{{stats.relationships.contempt}}%</div>
                </div>
            </div>
        </div>

        <!-- 5. INVENTORY -->
        <div class="widget">
            <div class="w-header"><span>Bag</span> <span class="inv-header-meta"></span></div>
            <div class="inv-grid">
                {{#each stats.inventory}}
                <div class="inv-slot filled" title="{{name}}">{{icon}}<span class="inv-qty">x{{qty}}</span></div>
                {{/each}}
            </div>
        </div>

    </div>
    {{/each}}
    </div>

</div>
<!-- CARD_TEMPLATE_END -->
`,
  sysPrompt: `## RPG MODE (D&D 5e Style)

**Objective**: Act as a Dungeon Master/Game Engine. Track character stats, inventory, and relationships based on the narrative.
**Time Tracking**: Analyze context for time passing. Update turn counters in combat.

### Output Rules
1. **Order**: Narrative \u2192 Tracker \u2192 Sim codeblock (NEVER omit sim codeblock)
2. **Consistency**: Tracker reflects the *current* state after the latest action.

### Character Stats
Each character has:
- **Class/Level**: e.g., "Cleric \u2022 Level 4"
- **Attributes**: STR, DEX, CON, INT, WIS, CHA (Score 1-20). Modifiers are calculated automatically or can be explicitly set.
- **HP**: Current and Max.
- **MP/Resources**: e.g., "12/30 MP" or "3/3 Slots".

### Combat & Status
- **Target**: Who they are focusing on.
- **Stance**: e.g., Defensive, Aggressive, Stealth.
- **Buffs/Debuffs**: List active effects (Name, Origin, Type: pos/neg).
- **Abilities**: List key spells/skills with status (Ready, Cooldown (turns), Low Resource).

### Relationship Matrix (0-100%)
- **Affection**: Romantic/Platonic love.
- **Desire**: Physical attraction.
- **Trust**: Faith in {{user}}.
- **Contempt**: Dislike/Hatred (High contempt blocks other stats).

### Inventory
- **Bag**: List items and quantities. Max slots defined by context (default 10).

### JSON Structure (Example)
\`\`\`json
{
  "worldData": {
    "location": "Dark Forest",
    "time": "Night",
    "turn": 4
  },
  "characters": [
    {
      "name": "Elara",
      "stats": {
        "class": "Cleric",
        "level": 4,
        "attributes": { 
          "str": 8, "str_mod": "-1",
          "dex": 12, "dex_mod": "+1",
          "con": 14, "con_mod": "+2",
          "int": 10, "int_mod": "0",
          "wis": 18, "wis_mod": "+4",
          "cha": 16, "cha_mod": "+3"
        },
        "hp": { "current": 24, "max": 48 },
        "resources": { "name": "MP", "current": 12, "max": 30 },
        "combat": {
          "target": "Goblin Warlord",
          "stance": "Defensive",
          "buffs": [
            { "name": "Bless", "origin": "Self", "type": "pos" },
            { "name": "Poison", "origin": "Goblin Shaman", "type": "neg" }
          ]
        },
        "abilities": [
          { "name": "Cure Wounds", "cost": "8 MP", "status": "Ready" },
          { "name": "Shield of Faith", "cost": "5 MP", "status": "2 Turns" }
        ],
        "relationships": {
          "affection": 85,
          "desire": 60,
          "trust": 92,
          "contempt": 5
        },
        "inventory": [
          { "name": "Potion", "qty": 3, "icon": "\uD83D\uDC8A" },
          { "name": "Rations", "qty": 1, "icon": "\uD83E\uDD56" }
        ]
      }
    }
  ]
}
\`\`\`
`,
  customFields: [
    {
      key: "stats.class",
      description: "Character class (e.g., Cleric, Fighter)"
    },
    {
      key: "stats.level",
      description: "Character level (1-20)"
    },
    {
      key: "stats.hp.current",
      description: "Current Health Points"
    },
    {
      key: "stats.hp.max",
      description: "Maximum Health Points"
    },
    {
      key: "stats.resources.name",
      description: "Resource name (e.g., MP, Slots, Ki)"
    },
    {
      key: "stats.resources.current",
      description: "Current resource value"
    },
    {
      key: "stats.resources.max",
      description: "Maximum resource value"
    },
    {
      key: "stats.combat.target",
      description: "Current combat target"
    },
    {
      key: "stats.combat.stance",
      description: "Combat stance (e.g., Defensive, Aggressive)"
    },
    {
      key: "stats.combat.buffs",
      description: "Active buffs and debuffs",
      type: "array",
      itemSchema: [
        {
          key: "name",
          type: "string",
          description: "Effect name"
        },
        {
          key: "origin",
          type: "string",
          description: "Source of the effect"
        },
        {
          key: "type",
          type: "string",
          description: "pos or neg"
        }
      ]
    },
    {
      key: "stats.abilities",
      description: "Character abilities/spells",
      type: "array",
      itemSchema: [
        {
          key: "name",
          type: "string",
          description: "Ability name"
        },
        {
          key: "cost",
          type: "string",
          description: "Resource cost"
        },
        {
          key: "status",
          type: "string",
          description: "Ready, Cooldown, or Low Resource"
        }
      ]
    },
    {
      key: "stats.attributes.str",
      description: "Strength score (1-20)"
    },
    {
      key: "stats.attributes.str_mod",
      description: "Strength modifier (e.g., +2, -1)"
    },
    {
      key: "stats.attributes.dex",
      description: "Dexterity score (1-20)"
    },
    {
      key: "stats.attributes.dex_mod",
      description: "Dexterity modifier"
    },
    {
      key: "stats.attributes.con",
      description: "Constitution score (1-20)"
    },
    {
      key: "stats.attributes.con_mod",
      description: "Constitution modifier"
    },
    {
      key: "stats.attributes.int",
      description: "Intelligence score (1-20)"
    },
    {
      key: "stats.attributes.int_mod",
      description: "Intelligence modifier"
    },
    {
      key: "stats.attributes.wis",
      description: "Wisdom score (1-20)"
    },
    {
      key: "stats.attributes.wis_mod",
      description: "Wisdom modifier"
    },
    {
      key: "stats.attributes.cha",
      description: "Charisma score (1-20)"
    },
    {
      key: "stats.attributes.cha_mod",
      description: "Charisma modifier"
    },
    {
      key: "stats.relationships.affection",
      description: "Affection level (0-100)"
    },
    {
      key: "stats.relationships.desire",
      description: "Desire level (0-100)"
    },
    {
      key: "stats.relationships.trust",
      description: "Trust level (0-100)"
    },
    {
      key: "stats.relationships.contempt",
      description: "Contempt level (0-100)"
    },
    {
      key: "stats.inventory",
      description: "Character inventory items",
      type: "array",
      itemSchema: [
        {
          key: "name",
          type: "string",
          description: "Item name"
        },
        {
          key: "qty",
          type: "number",
          description: "Quantity"
        },
        {
          key: "icon",
          type: "string",
          description: "Emoji icon for the item"
        }
      ]
    }
  ],
  extSettings: {
    codeBlockIdentifier: "rpg",
    defaultBgColor: "#1e3c72",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "rpg-sidebar.html"
  },
  trackerDesc: "D&D 5e style RPG tracker with stats, combat, and inventory."
};
// tracker-card-templates/pulse-thread-tracker.json
var pulse_thread_tracker_default = {
  templateName: "Pulse Thread Tracker",
  templateAuthor: "Prolix OCs",
  trackerDesc: "Narrative character tracker with fertility, womb fullness, semen volume, and refractory gauges.",
  templatePosition: "BOTTOM",
  htmlTemplate: `<!-- TEMPLATE NAME: Pulse Thread Tracker -->
<!-- AUTHOR: Prolix OCs -->
<!-- POSITION: BOTTOM -->
<!-- TABS_TYPE: toggle -->
<!-- sim-tracker-tabs bottom-mounted tabbed variant -->

<!-- CARD_TEMPLATE_START -->
<style>
    /* =========================================
       PULSE THREAD TABBED: CONTAINER & VARS
       ========================================= */
    .pulse-tabbed-root {
        --pt-font: var(--lumiverse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif);
        --pt-scale: var(--lumiverse-font-scale, 1);
        --pt-bg-deep: var(--lumiverse-bg-deep, rgba(11, 10, 20, 0.94));
        --pt-bg-glass: var(--lcs-glass-bg, color-mix(in srgb, var(--lumiverse-bg, rgba(28, 25, 46, 0.95)) 84%, transparent));
        --pt-surface: color-mix(in srgb, var(--pt-bg-glass) 78%, var(--lumiverse-fill-subtle, rgba(0, 0, 0, 0.14)) 22%);
        --pt-surface-strong: color-mix(in srgb, var(--pt-bg-glass) 60%, var(--lumiverse-fill, rgba(0, 0, 0, 0.22)) 40%);
        --pt-stage-bg: color-mix(in srgb, var(--pt-bg-deep) 88%, #07050f 12%);
        --pt-border: var(--lcs-glass-border, var(--lumiverse-border, rgba(255, 255, 255, 0.10)));
        --pt-border-hover: var(--lcs-glass-border-hover, var(--lumiverse-border-hover, rgba(255, 255, 255, 0.18)));
        --pt-blur: min(var(--lcs-glass-soft-blur, 6px), 8px);
        --pt-radius: calc(var(--lcs-radius, 14px) + 12px);
        --pt-radius-sm: calc(var(--lcs-radius-sm, 8px) + 6px);
        --pt-radius-xs: var(--lcs-radius-sm, 8px);
        --pt-transition: var(--lcs-transition, 220ms cubic-bezier(0.4, 0, 0.2, 1));
        --pt-transition-fast: var(--lcs-transition-fast, 120ms cubic-bezier(0.4, 0, 0.2, 1));

        --pt-txt: var(--lumiverse-text, #edeaf6);
        --pt-txt-dim: var(--lumiverse-text-muted, #948caf);
        --pt-txt-soft: var(--lumiverse-text-dim, #736b8e);
        --pt-accent: var(--lumiverse-primary-text, #c9a6ff);
        --pt-gold: #ffd700;

        --pt-aff: #ff7aa2;
        --pt-des: #ff5c8a;
        --pt-tru: #4deeea;
        --pt-con: #8899aa;

        --cy-men: #ff4757;
        --cy-fol: #70a1ff;
        --cy-ovu: #ffd700;
        --cy-lut: #a55eea;
        --cy-preg: #f6d365;
        --cy-rut: #d946ef;

        --st-app: #2ecc71;
        --st-neu: #f1c40f;
        --st-dis: #e74c3c;
        --bg-approved: rgba(46, 204, 113, 0.12);
        --bg-neutral: rgba(241, 196, 15, 0.12);
        --bg-disapproved: rgba(231, 76, 60, 0.12);

        font-family: var(--pt-font);
        color: var(--pt-txt);
        font-size: calc(14px * var(--pt-scale));
        width: 100%;
        max-width: 100%;
        margin: 0 auto;
        position: relative;
        border-radius: var(--pt-radius);
        overflow: hidden;
        isolation: isolate;
        contain: layout style paint;
        box-shadow:
            var(--lumiverse-highlight-inset, inset 0 1px 0 rgba(255, 255, 255, 0.11)),
            inset 0 -1px 0 rgba(0, 0, 0, 0.4),
            0 18px 42px rgba(0, 0, 0, 0.34);
        border: 1px solid var(--pt-border);
        background:
            radial-gradient(ellipse 80% 35% at 50% 0%, color-mix(in srgb, var(--pt-accent) 10%, transparent), transparent 65%),
            linear-gradient(
                180deg,
                color-mix(in srgb, var(--pt-bg-glass) 76%, var(--pt-bg-deep) 24%) 0%,
                color-mix(in srgb, var(--pt-bg-deep) 96%, transparent) 100%
            );
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
    }

    .pulse-tabbed-root * { box-sizing: border-box; }

    [data-glass] .pt-root-bar {
        backdrop-filter: blur(var(--pt-blur));
        -webkit-backdrop-filter: blur(var(--pt-blur));
        background: color-mix(in srgb, var(--pt-bg-glass) 58%, transparent);
    }

    @media (prefers-reduced-motion: reduce) {
        .pulse-tabbed-root,
        .pulse-tabbed-root * {
            animation: none !important;
            transition: none !important;
        }

        .pt-page,
        .pt-root-inner {
            transform: none !important;
        }
    }

    /* Hidden radio inputs for CSS-only tab switching */
    .pt-char-radio {
        position: absolute;
        opacity: 0;
        pointer-events: none;
        width: 0;
        height: 0;
    }

    /* =========================================
       TAB BAR
       ========================================= */
    .pt-tab-bar {
        display: flex;
        flex-wrap: nowrap;
        gap: 7px;
        padding: 14px 18px 4px 18px;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x pinch-zoom;
        overscroll-behavior-x: contain;
        overscroll-behavior-y: auto;
        scroll-snap-type: x proximity;
        pointer-events: auto;
        cursor: grab;
    }
    .pt-tab-bar.is-dragging {
        scroll-snap-type: none;
        cursor: grabbing;
    }
    .pt-tab-bar:active { cursor: grabbing; }
    .pt-tab-bar::-webkit-scrollbar { display: none; }
    .pt-tab-bar.can-scroll-right:not(.can-scroll-left) {
        -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 26px), transparent 100%);
        mask-image: linear-gradient(to right, #000 calc(100% - 26px), transparent 100%);
    }
    .pt-tab-bar.can-scroll-left:not(.can-scroll-right) {
        -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 26px), transparent 100%);
        mask-image: linear-gradient(to left, #000 calc(100% - 26px), transparent 100%);
    }
    .pt-tab-bar.can-scroll-left.can-scroll-right {
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%);
    }
    .pt-tab {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 13px 6px 8px;
        border-radius: 999px;
        background: var(--pt-surface);
        border: 1px solid var(--pt-border);
        cursor: pointer;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            0 3px 10px rgba(0, 0, 0, 0.22);
        transition:
            background var(--pt-transition-fast),
            border-color var(--pt-transition-fast),
            box-shadow var(--pt-transition-fast),
            opacity var(--pt-transition-fast),
            transform var(--pt-transition-fast);
        opacity: 0.62;
        white-space: nowrap;
        flex-shrink: 0;
        scroll-snap-align: start;
        user-select: none;
        -webkit-user-select: none;
    }

    .pt-tab:hover {
        opacity: 0.94;
        transform: translateY(-1px);
        background: var(--pt-surface-strong);
        border-color: var(--pt-border-hover);
    }

    .pt-tab-avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: calc(11px * var(--pt-scale));
        font-weight: 800;
        text-transform: uppercase;
        background: color-mix(in srgb, var(--pt-surface-strong) 88%, transparent);
        box-shadow:
            inset 0 1px 1px rgba(255, 255, 255, 0.35),
            inset 0 -2px 3px rgba(0, 0, 0, 0.4),
            0 2px 6px rgba(0, 0, 0, 0.35);
    }

    .pt-tab-name {
        font-size: calc(12px * var(--pt-scale));
        font-weight: 650;
        letter-spacing: 0.1px;
    }

    /* Active tab styling via radio:checked (supports up to 10 characters) */
    .pt-char-radio:nth-of-type(1):checked ~ .pt-tab-bar .pt-tab:nth-child(1),
    .pt-char-radio:nth-of-type(2):checked ~ .pt-tab-bar .pt-tab:nth-child(2),
    .pt-char-radio:nth-of-type(3):checked ~ .pt-tab-bar .pt-tab:nth-child(3),
    .pt-char-radio:nth-of-type(4):checked ~ .pt-tab-bar .pt-tab:nth-child(4),
    .pt-char-radio:nth-of-type(5):checked ~ .pt-tab-bar .pt-tab:nth-child(5),
    .pt-char-radio:nth-of-type(6):checked ~ .pt-tab-bar .pt-tab:nth-child(6),
    .pt-char-radio:nth-of-type(7):checked ~ .pt-tab-bar .pt-tab:nth-child(7),
    .pt-char-radio:nth-of-type(8):checked ~ .pt-tab-bar .pt-tab:nth-child(8),
    .pt-char-radio:nth-of-type(9):checked ~ .pt-tab-bar .pt-tab:nth-child(9),
    .pt-char-radio:nth-of-type(10):checked ~ .pt-tab-bar .pt-tab:nth-child(10) {
        opacity: 1;
        background: color-mix(in srgb, var(--lumiverse-primary-010, rgba(201, 166, 255, 0.14)) 72%, var(--pt-surface-strong) 28%);
        border-color: color-mix(in srgb, var(--pt-accent) 45%, var(--pt-border-hover));
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.18),
            0 0 0 1px color-mix(in srgb, var(--pt-accent) 22%, transparent),
            0 6px 16px rgba(0, 0, 0, 0.34);
    }

    /* =========================================
       CARD VIEWPORT & PAGES
       ========================================= */
    .pt-viewport {
        padding: 14px 18px 18px 18px;
    }

    .pt-page {
        display: none;
        animation: ptPageIn 200ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes ptPageIn {
        from { opacity: 0; transform: translateY(7px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .pt-char-radio:nth-of-type(1):checked ~ .pt-viewport .pt-page[data-index="0"],
    .pt-char-radio:nth-of-type(2):checked ~ .pt-viewport .pt-page[data-index="1"],
    .pt-char-radio:nth-of-type(3):checked ~ .pt-viewport .pt-page[data-index="2"],
    .pt-char-radio:nth-of-type(4):checked ~ .pt-viewport .pt-page[data-index="3"],
    .pt-char-radio:nth-of-type(5):checked ~ .pt-viewport .pt-page[data-index="4"],
    .pt-char-radio:nth-of-type(6):checked ~ .pt-viewport .pt-page[data-index="5"],
    .pt-char-radio:nth-of-type(7):checked ~ .pt-viewport .pt-page[data-index="6"],
    .pt-char-radio:nth-of-type(8):checked ~ .pt-viewport .pt-page[data-index="7"],
    .pt-char-radio:nth-of-type(9):checked ~ .pt-viewport .pt-page[data-index="8"],
    .pt-char-radio:nth-of-type(10):checked ~ .pt-viewport .pt-page[data-index="9"] {
        display: block;
    }

    /* =========================================
       MONOLOGUE
       ========================================= */
    .pt-mono {
        position: relative;
        background:
            radial-gradient(ellipse 60% 100% at 0% 0%, color-mix(in srgb, var(--pt-accent) 7%, transparent), transparent 65%),
            color-mix(in srgb, var(--pt-surface-strong) 92%, transparent);
        border: 1px solid var(--pt-border);
        border-radius: var(--pt-radius-sm);
        padding: 25px 15px 12px 15px;
        font-style: italic;
        font-size: calc(13px * var(--pt-scale));
        line-height: 1.5;
        color: var(--pt-txt);
        margin-bottom: 14px;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.08),
            inset 0 -8px 20px rgba(0, 0, 0, 0.22);
    }

    .pt-mono p {
        margin: 0;
    }

    .pt-mono-tag {
        position: absolute;
        top: 6px;
        left: 12px;
        font-size: calc(8.5px * var(--pt-scale));
        font-style: normal;
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 1.1px;
        color: color-mix(in srgb, var(--pt-accent) 68%, var(--pt-txt-soft));
        background: color-mix(in srgb, var(--pt-bg-deep) 88%, transparent);
        padding: 2px 8px;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.09);
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
    }

    /* =========================================
       BIO ZONES & 3D SPECIMEN CHAMBERS
       ========================================= */
    .pt-bio-stack {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, max(310px, calc(50% - 7px))), 1fr));
        gap: 12px;
        margin-bottom: 16px;
        align-items: stretch;
    }

    .pt-bio-stack > .pt-bio-zone:last-child:nth-child(odd) {
        grid-column: 1 / -1;
    }

    .pt-bio-zone {
        position: relative;
        display: grid;
        grid-template-columns: 156px minmax(0, 1fr);
        align-items: center;
        gap: 16px;
        padding: 14px 16px;
        background:
            radial-gradient(ellipse 90% 60% at 18% 12%, color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 11%, transparent), transparent 58%),
            linear-gradient(155deg, color-mix(in srgb, var(--pt-surface-strong) 92%, transparent) 0%, color-mix(in srgb, var(--pt-surface) 98%, transparent) 100%);
        border-radius: var(--pt-radius-sm);
        border: 1px solid var(--pt-border);
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.09),
            inset 0 -1px 0 rgba(0, 0, 0, 0.35),
            0 10px 24px rgba(0, 0, 0, 0.24);
        min-width: 0;
        transition: border-color var(--pt-transition-fast), box-shadow var(--pt-transition-fast);
    }

    .pt-bio-zone:hover {
        border-color: color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 28%, var(--pt-border-hover));
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.13),
            inset 0 -1px 0 rgba(0, 0, 0, 0.38),
            0 14px 30px rgba(0, 0, 0, 0.30);
    }

    .pt-bio-zone.pt-zone-cycle { --zone-tint: var(--pt-accent); }
    .pt-bio-zone.pt-zone-womb { --zone-tint: #ff7aa2; }
    .pt-bio-zone.pt-zone-male { --zone-tint: #b8c7ff; }
    .pt-bio-zone.pt-zone-breast { --zone-tint: #ff8fb8; }
    .pt-bio-zone.pt-zone-anal { --zone-tint: #d946ef; }
    .pt-bio-zone.pt-zone-bladder { --zone-tint: #ffd86b; }

    /* Recessed 3D illuminated display chamber behind every anatomical SVG */
    .pt-stage {
        position: relative;
        border-radius: calc(var(--pt-radius-sm) - 2px);
        background:
            radial-gradient(ellipse 64% 60% at 50% 54%, rgba(0, 0, 0, 0.52) 0%, rgba(0, 0, 0, 0.20) 56%, transparent 82%),
            radial-gradient(ellipse 75% 45% at 50% 10%, color-mix(in srgb, var(--stage-glow, var(--zone-tint, var(--pt-accent))) 16%, transparent), transparent 68%),
            radial-gradient(ellipse 68% 28% at 50% 96%, color-mix(in srgb, var(--stage-glow, var(--zone-tint, var(--pt-accent))) 10%, transparent), transparent 72%),
            linear-gradient(180deg, rgba(6, 5, 13, 0.72) 0%, rgba(13, 10, 22, 0.56) 55%, rgba(5, 4, 11, 0.80) 100%);
        box-shadow:
            inset 0 12px 26px rgba(0, 0, 0, 0.52),
            inset 0 -1px 0 rgba(255, 255, 255, 0.08),
            0 1px 0 rgba(255, 255, 255, 0.05);
        padding: 10px 6px;
        overflow: hidden;
    }

    /* Subtle curved overhead glass reflection + corner reticle ticks */
    .pt-stage::before {
        content: '';
        position: absolute;
        top: 0;
        left: 12%;
        right: 12%;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.24), transparent);
        pointer-events: none;
    }

    .pt-stage::after {
        content: '';
        position: absolute;
        inset: 5px;
        border-radius: calc(var(--pt-radius-sm) - 6px);
        background:
            linear-gradient(to right, rgba(255,255,255,0.14) 7px, transparent 7px) 0 0 / 100% 1px no-repeat,
            linear-gradient(to bottom, rgba(255,255,255,0.14) 7px, transparent 7px) 0 0 / 1px 100% no-repeat,
            linear-gradient(to left, rgba(255,255,255,0.14) 7px, transparent 7px) 100% 0 / 100% 1px no-repeat,
            linear-gradient(to bottom, rgba(255,255,255,0.14) 7px, transparent 7px) 100% 0 / 1px 100% no-repeat,
            linear-gradient(to right, rgba(255,255,255,0.12) 7px, transparent 7px) 0 100% / 100% 1px no-repeat,
            linear-gradient(to top, rgba(255,255,255,0.12) 7px, transparent 7px) 0 100% / 1px 100% no-repeat,
            linear-gradient(to left, rgba(255,255,255,0.12) 7px, transparent 7px) 100% 100% / 100% 1px no-repeat,
            linear-gradient(to top, rgba(255,255,255,0.12) 7px, transparent 7px) 100% 100% / 1px 100% no-repeat;
        opacity: 0.45;
        pointer-events: none;
    }

    /* --- FEMALE: 3D Machined Fertility Chronometer --- */
    .pt-fertility-visuals {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 152px;
    }

    .pt-fertility-ring {
        width: 126px;
        height: 126px;
        border-radius: 50%;
        position: relative;
        flex-shrink: 0;
        background:
            repeating-conic-gradient(
                from -0.6deg,
                rgba(8, 6, 16, 0.55) 0deg 1.1deg,
                transparent 1.1deg 12.857deg
            ),
            conic-gradient(
                var(--cy-men) 0deg 64deg,
                var(--cy-fol) 64deg 167deg,
                var(--cy-ovu) 167deg 206deg,
                var(--cy-lut) 206deg 309deg,
                var(--cy-men) 309deg 360deg
            );
        padding: 7px;
        box-shadow:
            0 12px 26px rgba(0, 0, 0, 0.54),
            0 0 18px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 16%, transparent),
            inset 0 1.5px 1px rgba(255, 255, 255, 0.34),
            inset 0 -2px 4px rgba(0, 0, 0, 0.65);
    }

    /* Recessed dark chronometer well */
    .pt-fertility-ring::before {
        content: '';
        position: absolute;
        inset: 11px;
        border-radius: 50%;
        background:
            radial-gradient(circle at 36% 28%, rgba(255, 224, 210, 0.14), transparent 46%),
            linear-gradient(160deg, #21141a 0%, #2d1b24 55%, #160c12 100%);
        box-shadow:
            inset 0 6px 14px rgba(0, 0, 0, 0.72),
            inset 0 -1px 1px rgba(255, 225, 212, 0.16);
        transition: background 280ms ease;
        z-index: 1;
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-fertility-ring::before {
        background:
            radial-gradient(circle at 38% 30%, rgba(255, 255, 255, 0.08), transparent 44%),
            linear-gradient(160deg, #0b0816 0%, #161126 55%, #090712 100%);
    }

    /* Outer glossy bezel glint */
    .pt-fertility-ring::after {
        content: '';
        position: absolute;
        inset: -2px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.14) 0%, transparent 32%, transparent 72%, rgba(0, 0, 0, 0.32) 100%);
        pointer-events: none;
        z-index: 2;
    }

    /* 3D Convex Medallion Core Orb (warm velvet flesh sheen by default; deep diagnostic orb in X-Ray) */
    .pt-fertility-core {
        position: absolute;
        inset: 24px;
        border-radius: 50%;
        z-index: 2;
        background:
            radial-gradient(circle at 32% 24%, color-mix(in srgb, var(--pt-skin-spec, #fff5ec) 30%, transparent) 0%, transparent 38%),
            radial-gradient(circle at 50% 78%, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 34%, var(--pt-skin-sub, #bc6d56)) 0%, transparent 64%),
            radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--pt-skin-deep, #874133) 34%, #24141d) 0%, #140b12 88%);
        border: 1px solid color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 42%, var(--pt-skin-hi, #f9decb));
        box-shadow:
            inset 0 2px 4px rgba(255, 235, 226, 0.22),
            inset 0 -6px 12px rgba(0, 0, 0, 0.62),
            0 6px 16px rgba(0, 0, 0, 0.5),
            0 0 14px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 22%, transparent);
        transition: background 280ms ease, border-color 280ms ease;
    }
    .pt-xray-toggle:checked ~ .pt-root-body .pt-fertility-core {
        background:
            radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.24) 0%, transparent 34%),
            radial-gradient(circle at 50% 78%, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 34%, transparent) 0%, transparent 62%),
            radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 16%, #19132a) 0%, #0d0919 88%);
        border-color: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 44%, rgba(255, 255, 255, 0.14));
    }

    .pt-fertility-core::before {
        content: '';
        position: absolute;
        top: 6px;
        left: 14px;
        right: 14px;
        height: 18px;
        border-radius: 50%;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 100%);
        pointer-events: none;
    }

    .pt-fertility-core::after {
        content: '';
        position: absolute;
        inset: 10px;
        border-radius: 50%;
        background: radial-gradient(circle, color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 28%, rgba(255,255,255,0.08)) 0%, transparent 72%);
        opacity: 0.9;
    }

    .pt-fertility-marker {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: radial-gradient(circle at 32% 30%, #ffffff 0%, #ffffff 42%, currentColor 100%);
        border: 1.5px solid rgba(10, 8, 20, 0.72);
        box-shadow: 0 0 10px currentColor, 0 2px 5px rgba(0, 0, 0, 0.6);
        z-index: 5;
        transform: translate(-50%, -50%) rotate(var(--marker-deg)) translateY(-57.5px);
        transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-fertility-marker.ovulation-glow {
        animation: ovuPulse 1.8s ease-in-out infinite;
    }

    @keyframes ovuPulse {
        0%, 100% { box-shadow: 0 0 10px var(--cy-ovu), 0 2px 5px rgba(0,0,0,0.6); }
        50% { box-shadow: 0 0 20px 5px var(--cy-ovu), 0 2px 5px rgba(0,0,0,0.6); }
    }

    .pt-fertility-label {
        position: absolute;
        inset: 22px;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 700;
        color: var(--pt-txt-dim);
        z-index: 4;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
    }

    .pt-fertility-label strong {
        color: #fff;
        font-size: calc(20px * var(--pt-scale));
        line-height: 1;
        letter-spacing: -0.6px;
        text-shadow: 0 2px 10px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 45%, rgba(0,0,0,0.8));
    }

    .pt-fertility-label span {
        margin-top: 3px;
        font-size: calc(8.5px * var(--pt-scale));
        letter-spacing: 1px;
    }

    /* --- FEMALE: 3D Womb, Ovaries, Cervix & Vaginal Vessel --- */
    .pt-womb-vessel {
        width: 156px;
        height: 234px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-womb-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
    }

    .pt-womb-tube-wall {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 26%, #4a1e35 74%);
        stroke-width: 7.4;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .pt-womb-tube-core {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 52%, #a84c73 48%);
        stroke-width: 4.4;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .pt-womb-tube-gloss {
        fill: none;
        stroke: rgba(255, 240, 248, 0.42);
        stroke-width: 1.4;
        stroke-linecap: round;
    }

    .pt-womb-fimbria {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 58%, #e89bb8 42%);
        stroke-width: 1.8;
        stroke-linecap: round;
        opacity: 0.88;
    }

    .pt-womb-wall {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 64%, #ffd9e8 36%);
        stroke-width: 1.45;
        stroke-linejoin: round;
    }

    .pt-womb-rim-highlight {
        fill: none;
        stroke: rgba(255, 245, 250, 0.42);
        stroke-width: 1.5;
        stroke-linecap: round;
    }

    .pt-womb-inner {
        stroke: rgba(12, 4, 10, 0.65);
        stroke-width: 1.3;
    }

    .pt-womb-endometrium-bevel {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 45%, rgba(255, 210, 228, 0.35));
        stroke-width: 1.2;
        opacity: 0.65;
    }

    .pt-womb-ovary {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 62%, rgba(255, 232, 242, 0.4));
        stroke-width: 1.1;
        transform-box: fill-box;
        transform-origin: center;
        transition: stroke 600ms ease-out;
    }

    .pt-womb-ovary.pulse {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 86%, white 14%);
        animation: ovaryPulse 2.4s ease-in-out infinite;
    }

    .pt-womb-ovary-halo {
        fill: none;
        stroke: transparent;
        stroke-width: 1.2;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-womb-ovary-halo.pulse {
        fill: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 26%, transparent);
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 88%, white 12%);
        transform: scale(1.45);
        opacity: 0.36;
        animation: ovaryHalo 2.4s ease-out infinite;
    }

    @keyframes ovaryPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }

    @keyframes ovaryHalo {
        0% { transform: scale(0.92); opacity: 0.62; }
        65%, 100% { transform: scale(2.05); opacity: 0; }
    }

    .pt-womb-seed-halo {
        fill: rgba(255, 224, 130, 0.30);
        transform-box: fill-box;
        transform-origin: center;
        animation: seedBreath 2.6s ease-in-out infinite;
    }

    .pt-womb-seed {
        stroke: rgba(255, 245, 210, 0.86);
        stroke-width: 0.9;
    }

    @keyframes seedBreath {
        0%, 100% { transform: scale(0.95); opacity: 0.55; }
        50% { transform: scale(1.24); opacity: 0.92; }
    }

    .pt-womb-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-meniscus-top {
        fill: rgba(255, 255, 255, 0.78);
        stroke: rgba(255, 255, 255, 0.92);
        stroke-width: 0.6;
    }

    .pt-meniscus-glint {
        fill: none;
        stroke: rgba(255, 255, 255, 0.96);
        stroke-width: 1.3;
        stroke-linecap: round;
    }

    /* --- FEMALE: 3D Vaginal Canal, Cervical Torus & Penetration --- */
    .pt-vag-wall {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 58%, #f5c6da 42%);
        stroke-width: 1.35;
        stroke-linejoin: round;
    }

    .pt-vag-inner {
        stroke: rgba(10, 3, 9, 0.62);
        stroke-width: 1.1;
    }

    .pt-rugae-shadow {
        fill: none;
        stroke: rgba(14, 2, 12, 0.46);
        stroke-width: 2.1;
        stroke-linecap: round;
    }

    .pt-rugae-light {
        fill: none;
        stroke: rgba(255, 212, 232, 0.22);
        stroke-width: 1.1;
        stroke-linecap: round;
    }

    .pt-fornix {
        fill: none;
        stroke: rgba(12, 2, 10, 0.55);
        stroke-width: 2.2;
        stroke-linecap: round;
    }

    .pt-fornix-rim {
        fill: none;
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 45%, rgba(255, 224, 238, 0.35));
        stroke-width: 1;
        stroke-linecap: round;
    }

    .pt-labia-cushion {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 52%, rgba(255, 200, 222, 0.45));
        stroke-width: 1;
    }

    .pt-canal-leak {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-canal-drip {
        transform-box: fill-box;
        transform-origin: center;
        animation: canalDrip 2.2s ease-in infinite;
    }

    @keyframes canalDrip {
        0% { transform: translateY(0) scale(0.85); opacity: 0; }
        18% { opacity: 0.95; transform: translateY(2px) scale(1); }
        78% { transform: translateY(14px) scale(0.96); opacity: 0.7; }
        100% { transform: translateY(18px) scale(0.8); opacity: 0; }
    }

    .pt-cervix-collar {
        stroke: color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 62%, #ffd4e5 38%);
        stroke-width: 1.4;
        transition: stroke 600ms ease-out;
    }

    .pt-cervix-os-glow {
        fill: transparent;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
        pointer-events: none;
    }

    .pt-cervix-os {
        fill: #0f040b;
        stroke: rgba(255, 255, 255, 0.28);
        stroke-width: 1.3;
        transition: r 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), stroke 600ms ease-out;
    }

    .pt-cervix.os-sealed .pt-cervix-os { stroke: #9db8e8; }
    .pt-cervix.os-firm .pt-cervix-os { stroke: #b9c8e0; }
    .pt-cervix.os-soft .pt-cervix-os { stroke: #f0a7c8; }
    .pt-cervix.os-open .pt-cervix-os { stroke: #ff8fb8; }
    .pt-cervix.os-dilated .pt-cervix-os { stroke: #ff6fa5; }
    .pt-cervix.os-dilated .pt-cervix-os-glow {
        fill: rgba(255, 111, 165, 0.34);
        opacity: 0.85;
    }
    .pt-cervix.os-kissed .pt-cervix-os { stroke: #ffd700; }
    .pt-cervix.os-kissed .pt-cervix-os-glow {
        fill: rgba(255, 215, 0, 0.38);
        animation: osKissed 2s ease-in-out infinite;
    }
    .pt-cervix.os-split .pt-cervix-collar {
        stroke: #ff5263;
        stroke-width: 1.65;
    }
    .pt-cervix.os-split .pt-cervix-os { stroke: #ff4757; }
    .pt-cervix.os-split .pt-cervix-os-glow {
        fill: rgba(255, 71, 87, 0.42);
        animation: osSplitThrob 1.6s ease-in-out infinite;
    }

    @keyframes osKissed {
        0%, 100% { transform: scale(0.95); opacity: 0.48; }
        50% { transform: scale(1.26); opacity: 0.95; }
    }

    @keyframes osSplitThrob {
        0%, 100% { transform: scale(0.96); opacity: 0.56; }
        50% { transform: scale(1.32); opacity: 1; }
    }

    .pt-cervix-tear {
        fill: none;
        stroke: #ff5263;
        stroke-width: 1.6;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.96;
    }

    /* Sculpted 3D Penetrating Phallus */
    .pt-shaft-body {
        stroke: rgba(45, 18, 12, 0.42);
        stroke-width: 0.7;
    }

    .pt-shaft-vein {
        fill: none;
        stroke: rgba(155, 86, 72, 0.34);
        stroke-width: 1.05;
        stroke-linecap: round;
    }

    .pt-shaft-vein-gloss {
        fill: none;
        stroke: rgba(255, 232, 220, 0.28);
        stroke-width: 0.6;
        stroke-linecap: round;
    }

    .pt-shaft-sulcus {
        fill: none;
        stroke: rgba(74, 24, 24, 0.56);
        stroke-width: 2.1;
        stroke-linecap: round;
    }

    .pt-shaft-glans {
        stroke: rgba(92, 34, 38, 0.45);
        stroke-width: 0.75;
    }

    .pt-shaft-meatus {
        fill: none;
        stroke: rgba(82, 22, 34, 0.65);
        stroke-width: 1.05;
        stroke-linecap: round;
    }

    /* Cervix state chip (panel) */
    .pt-os-chip {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 750;
        letter-spacing: 0.45px;
        text-transform: uppercase;
        border: 1px solid transparent;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
    }

    .pt-os-chip.os-sealed { color: #a8c6ff; border-color: rgba(112,161,255,0.42); background: rgba(112,161,255,0.14); }
    .pt-os-chip.os-firm { color: #c3d2e8; border-color: rgba(150,170,200,0.38); background: rgba(150,170,200,0.12); }
    .pt-os-chip.os-soft { color: #f4b8d2; border-color: rgba(240,167,200,0.42); background: rgba(240,167,200,0.14); }
    .pt-os-chip.os-open { color: #ffa3c6; border-color: rgba(255,143,184,0.48); background: rgba(255,143,184,0.15); }
    .pt-os-chip.os-dilated { color: #ff8fb4; border-color: rgba(255,111,165,0.58); background: rgba(255,111,165,0.18); }
    .pt-os-chip.os-kissed { color: #ffe27a; border-color: rgba(255,215,0,0.58); background: rgba(255,215,0,0.16); }
    .pt-os-chip.os-split { position: relative; color: #ff8a94; border-color: rgba(255,71,87,0.68); background: rgba(255,71,87,0.20); }
    .pt-os-chip.os-split::after {
        content: '';
        position: absolute;
        inset: -1px;
        border-radius: inherit;
        box-shadow: 0 0 9px rgba(255, 71, 87, 0.72);
        pointer-events: none;
        animation: osChipThrob 1.6s ease-in-out infinite;
    }
    @keyframes osChipThrob {
        0%, 100% { opacity: 0.35; }
        50% { opacity: 1; }
    }
    .pt-os-chip.os-unknown { color: var(--pt-txt-dim); border-color: rgba(255,255,255,0.18); background: rgba(255,255,255,0.06); }

    /* Depth meter: 0-130 scale, dashed marker = the cervix (100 point) */
    .pt-depth-meter { position: relative; }
    .pt-depth-fill { background: linear-gradient(90deg, #f2be9d, #ff6d9a) !important; }
    .pt-depth-marker {
        position: absolute;
        top: -2px;
        bottom: -2px;
        left: 76.9%;
        width: 0;
        border-left: 1px dashed rgba(255, 255, 255, 0.72);
        pointer-events: none;
    }

    /* Recessed 3D Glass Meters */
    .pt-womb-meter,
    .pt-metric-bar,
    .pt-anal-meter,
    .pt-bladder-meter {
        height: 8px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(6, 5, 13, 0.62);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.58);
    }

    .pt-womb-meter-fill,
    .pt-metric-fill,
    .pt-anal-meter-fill,
    .pt-bladder-meter-fill {
        height: 100%;
        width: 0%;
        border-radius: inherit;
        position: relative;
        transition: width 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
    }

    .pt-womb-meter-fill { background: linear-gradient(90deg, #f6d365, #ff7aa2); }
    .pt-metric-fill { background: linear-gradient(90deg, #fff6d0, #ffd464); }
    .pt-fertility-fill { background: linear-gradient(90deg, #6ba4ff, #ffd700); }
    .pt-anal-meter-fill { background: linear-gradient(90deg, #8b2be2, #ec4899); }
    .pt-bladder-meter-fill { background: linear-gradient(90deg, #fff3c4, #f5a623); }

    /* --- FEMALE: 3D Breasts, Torso, Ducts & Lactation Vessel --- */
    .pt-breast-vessel {
        width: 156px;
        height: 174px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-breast-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
    }

    .pt-torso-silhouette {
        fill: rgba(255, 214, 228, 0.035);
        stroke: rgba(255, 214, 228, 0.14);
        stroke-width: 1.05;
        stroke-linecap: round;
        stroke-linejoin: round;
    }

    .pt-torso-clavicle {
        fill: none;
        stroke: rgba(255, 232, 240, 0.20);
        stroke-width: 1.15;
        stroke-linecap: round;
    }

    .pt-torso-clavicle-shadow {
        fill: none;
        stroke: rgba(12, 4, 14, 0.36);
        stroke-width: 2;
        stroke-linecap: round;
    }

    .pt-breast-outline {
        fill: none;
        stroke: color-mix(in srgb, #ff84ac 68%, white 32%);
        stroke-width: 2.1;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.94;
        transition: stroke 600ms ease-out;
    }

    .pt-breast-outline.lactating {
        stroke: color-mix(in srgb, #ffd86b 54%, #ff9ab8 46%);
        stroke-width: 2.3;
    }

    .pt-breast-duct {
        fill: none;
        stroke: rgba(255, 214, 230, 0.20);
        stroke-width: 1.1;
        stroke-linecap: round;
        transition: stroke 500ms ease-out, opacity 500ms ease-out;
    }

    .pt-breast-duct.active {
        stroke: rgba(255, 246, 206, 0.44);
    }

    .pt-breast-cleavage {
        fill: none;
        stroke: rgba(20, 4, 14, 0.58);
        stroke-width: 2.2;
        stroke-linecap: round;
        opacity: 0.65;
    }

    .pt-breast-fold {
        fill: none;
        stroke: rgba(10, 2, 10, 0.56);
        stroke-width: 2.6;
        stroke-linecap: round;
        opacity: 0.72;
    }

    .pt-breast-specular {
        fill: none;
        stroke: rgba(255, 250, 252, 0.34);
        stroke-width: 3.4;
        stroke-linecap: round;
        pointer-events: none;
    }

    .pt-breast-gloss {
        pointer-events: none;
    }

    .pt-cup-tag {
        display: inline-flex;
        align-items: center;
        margin-left: 6px;
        padding: 1px 7px;
        border-radius: 999px;
        background: color-mix(in srgb, #ff7aa2 20%, var(--pt-bg-deep) 80%);
        border: 1px solid color-mix(in srgb, #ff7aa2 42%, var(--pt-border) 58%);
        color: color-mix(in srgb, #ffbdd0 84%, white 16%);
        font-size: calc(9px * var(--pt-scale));
        font-weight: 800;
        letter-spacing: 0.6px;
        line-height: 1.45;
        text-transform: none;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.16);
    }

    .pt-areola {
        opacity: 0.92;
        transition: opacity 400ms ease-out;
    }

    .pt-nipple {
        stroke: rgba(96, 18, 44, 0.42);
        stroke-width: 0.55;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-nipple.engorged {
        stroke: rgba(255, 120, 162, 0.78);
        stroke-width: 0.85;
        animation: nippleEngorged 2.4s ease-in-out infinite;
    }

    @keyframes nippleEngorged {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.18); }
    }

    .pt-milk-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-milk-drip {
        transform-box: fill-box;
        transform-origin: center;
        animation: milkDrip 2.4s ease-in infinite;
    }

    @keyframes milkDrip {
        0% { transform: translateY(0) scale(0.75); opacity: 0; }
        20% { transform: translateY(1px) scale(1); opacity: 0.95; }
        82% { transform: translateY(10px) scale(0.95); opacity: 0.65; }
        100% { transform: translateY(13px) scale(0.7); opacity: 0; }
    }

    /* --- MALE: 3D Anal & Prostate Vessel --- */
    .pt-anal-vessel {
        width: 156px;
        height: 190px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-anal-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
    }

    .pt-anal-wall {
        stroke: color-mix(in srgb, #e879f9 64%, #ffe6ff 36%);
        stroke-width: 1.4;
        stroke-linejoin: round;
    }

    .pt-anal-inner {
        stroke: rgba(14, 2, 22, 0.68);
        stroke-width: 1.2;
    }

    .pt-anal-sphincter-cushion {
        stroke: color-mix(in srgb, #e879f9 55%, rgba(255, 224, 255, 0.35));
        stroke-width: 1.1;
    }

    .pt-prostate {
        stroke: color-mix(in srgb, #f472b6 76%, #ffe4f2 24%);
        stroke-width: 1.25;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-prostate.glow {
        stroke: #ff9fd0;
        stroke-width: 1.55;
        animation: prostatePulse 1.5s ease-in-out infinite;
    }

    .pt-prostate-wave {
        fill: none;
        stroke: rgba(244, 114, 182, 0.65);
        stroke-width: 1.3;
        transform-box: fill-box;
        transform-origin: center;
        animation: prostateWave 1.8s ease-out infinite;
    }

    @keyframes prostatePulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.09); }
    }

    @keyframes prostateWave {
        0% { transform: scale(0.85); opacity: 0.78; }
        100% { transform: scale(1.75); opacity: 0; }
    }

    .pt-anal-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    /* --- ALL: 3D Bladder, Kidneys, Ureters & Sphincter Vessel --- */
    .pt-bladder-vessel {
        width: 156px;
        height: 204px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-bladder-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
    }

    .pt-bladder-kidney .pt-xray-only {
        stroke: color-mix(in srgb, #ffd86b 58%, #fff1c9 42%);
        stroke-width: 1.25;
        stroke-linejoin: round;
    }

    .pt-bladder-ureter-wall {
        fill: none;
        stroke: rgba(112, 82, 24, 0.78);
        stroke-width: 4.2;
        stroke-linecap: round;
    }

    .pt-bladder-ureter-core {
        fill: none;
        stroke: rgba(255, 218, 120, 0.56);
        stroke-width: 1.9;
        stroke-linecap: round;
    }

    .pt-bladder-ureter-gloss {
        fill: none;
        stroke: rgba(255, 250, 224, 0.45);
        stroke-width: 0.7;
        stroke-linecap: round;
    }

    .pt-bladder-wall {
        stroke: color-mix(in srgb, #ffd86b 68%, #fff5d4 32%);
        stroke-width: 1.5;
        stroke-linejoin: round;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-bladder-wall.straining {
        stroke: #ffe58f;
        stroke-width: 1.75;
        animation: bladderStrain 1.15s ease-in-out infinite;
    }

    .pt-bladder-strain-ring {
        fill: none;
        stroke: rgba(255, 206, 78, 0.55);
        stroke-width: 1.2;
        transform-box: fill-box;
        transform-origin: center;
        animation: bladderStrainRing 1.4s ease-out infinite;
    }

    @keyframes bladderStrain {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.032); }
    }

    @keyframes bladderStrainRing {
        0% { transform: scale(0.98); opacity: 0.65; }
        100% { transform: scale(1.16); opacity: 0; }
    }

    .pt-bladder-inner {
        stroke: rgba(20, 14, 4, 0.68);
        stroke-width: 1.2;
    }

    .pt-bladder-liquid {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-bladder-sphincter {
        stroke: color-mix(in srgb, #ffd86b 62%, #fff0bd 38%);
        stroke-width: 1.25;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-bladder-sphincter.straining {
        stroke: #ffdf75;
        stroke-width: 1.5;
        animation: sphincterHold 0.85s ease-in-out infinite;
    }

    .pt-flesh-bladder-sphincter {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-flesh-bladder-sphincter.straining {
        animation: sphincterHold 0.85s ease-in-out infinite;
    }

    @keyframes sphincterHold {
        0%, 100% { transform: scaleX(1); }
        50% { transform: scaleX(0.88); }
    }

    .pt-bladder-drip {
        transform-box: fill-box;
        transform-origin: center;
        animation: bladderDrip 1.6s ease-in infinite;
    }

    @keyframes bladderDrip {
        0% { transform: translateY(0) scale(0.8); opacity: 0; }
        18% { transform: translateY(1px) scale(1); opacity: 0.95; }
        100% { transform: translateY(11px) scale(0.85); opacity: 0; }
    }

    /* --- MALE: 3D Erect Phallus, Scrotum, Testes & Vas Deferens --- */
    .pt-male-visuals {
        width: 156px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
    }

    .pt-penis-container {
        position: relative;
        width: 148px;
        height: 192px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .pt-penis-svg {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
    }

    .pt-scrotum-sac {
        stroke: rgba(235, 220, 240, 0.34);
        stroke-width: 1.35;
        stroke-linejoin: round;
    }

    .pt-testicle-wall {
        stroke: rgba(255, 255, 255, 0.44);
        stroke-width: 1.25;
    }

    .pt-epididymis {
        fill: none;
        stroke: rgba(226, 200, 224, 0.45);
        stroke-width: 2.6;
        stroke-linecap: round;
    }

    .pt-vas-deferens {
        fill: none;
        stroke: rgba(235, 225, 255, 0.32);
        stroke-width: 1.3;
        stroke-linecap: round;
    }

    .pt-penis-shaft-body {
        stroke: rgba(255, 240, 245, 0.36);
        stroke-width: 1.2;
        stroke-linejoin: round;
    }

    .pt-penis-glans-body {
        stroke: rgba(255, 226, 238, 0.45);
        stroke-width: 1.25;
        stroke-linejoin: round;
    }

    .pt-penis-urethra {
        fill: none;
        stroke: rgba(255, 255, 255, 0.22);
        stroke-width: 1.6;
        stroke-linecap: round;
        stroke-dasharray: 2 3;
    }

    .pt-penis-precum {
        fill: rgba(255, 255, 255, 0.92);
        stroke: rgba(255, 255, 255, 0.42);
        stroke-width: 0.8;
        transform-box: fill-box;
        transform-origin: center;
        animation: precumShimmer 2.8s ease-in-out infinite;
    }

    @keyframes precumShimmer {
        0%, 100% { transform: scale(0.92); opacity: 0.72; }
        50% { transform: scale(1.18); opacity: 1; }
    }

    .pt-semen-fill {
        transition: y 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-male-visuals.pt-futa-accent .pt-scrotum-sac,
    .pt-male-visuals.pt-futa-accent .pt-testicle-wall,
    .pt-male-visuals.pt-futa-accent .pt-penis-shaft-body,
    .pt-male-visuals.pt-futa-accent .pt-penis-glans-body {
        stroke: rgba(255, 146, 184, 0.56);
    }

    .pt-male-visuals.pt-futa-accent .pt-vas-deferens,
    .pt-male-visuals.pt-futa-accent .pt-epididymis {
        stroke: rgba(255, 166, 200, 0.46);
    }

    .pt-male-visuals.pt-futa-accent .pt-cooldown-fill {
        background: linear-gradient(90deg, #ff7aa2, #ffd86b);
        box-shadow: 0 0 8px rgba(255, 122, 162, 0.36);
    }

    .pt-male-footer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 6px;
    }

    .pt-semen-chip {
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 800;
        color: #fff;
        letter-spacing: 0.3px;
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.14);
        line-height: 1.4;
    }

    .pt-cooldown-track {
        flex: 1;
        max-width: 78px;
        height: 5px;
        border-radius: 999px;
        overflow: hidden;
        background: rgba(6, 5, 13, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.09);
        box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.55);
    }

    .pt-cooldown-fill {
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--pt-des), #ffa3b5);
        box-shadow: 0 0 8px rgba(255, 92, 138, 0.35);
        transition: width 0.9s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    /* Bio Text */
    .pt-bio-panel {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
    }

    .pt-bio-title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 4px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }

    .pt-bio-title-row h4 {
        margin: 0;
        font-size: calc(11px * var(--pt-scale));
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--pt-txt);
    }

    .pt-bio-grid {
        display: grid;
        gap: 6px;
    }

    .pt-bio-row {
        display: grid;
        grid-template-columns: minmax(72px, auto) 1fr;
        align-items: center;
        gap: 8px;
        min-height: 20px;
    }

    .pt-bio-key {
        color: var(--pt-txt-dim);
        font-size: calc(9px * var(--pt-scale));
        font-weight: 800;
        letter-spacing: 0.75px;
        text-transform: uppercase;
    }

    .pt-bio-value {
        color: var(--pt-txt);
        font-size: calc(11.5px * var(--pt-scale));
        font-weight: 650;
        min-width: 0;
    }

    .pt-risk-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: calc(9px * var(--pt-scale));
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.65px;
        align-self: flex-start;
        line-height: 1;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
    }

    .risk-low { background: rgba(112, 161, 255, 0.14); color: #9ac3ff; border: 1px solid rgba(112, 161, 255, 0.28); }
    .risk-med { background: rgba(165, 94, 234, 0.16); color: #d4afff; border: 1px solid rgba(165, 94, 234, 0.30); }
    .risk-high { background: rgba(255, 215, 0, 0.16); color: #ffe566; border: 1px solid rgba(255, 215, 0, 0.36); }
    .risk-preg { background: rgba(246, 211, 101, 0.16); color: #fce186; border: 1px solid rgba(246, 211, 101, 0.32); }
    .risk-unknown { background: rgba(136, 153, 170, 0.12); color: #aab6c4; border: 1px solid rgba(136, 153, 170, 0.22); }

    @media (max-width: 440px) {
        .pulse-tabbed-root { border-radius: calc(var(--pt-radius) - 6px); }
        .pt-bio-zone { grid-template-columns: 1fr; }
        .pt-stage { justify-self: center; }
    }

    /* =========================================
       STATS GRID
       ========================================= */
    .pt-stats-grid {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 14px;
        padding: 12px 14px;
        border-radius: var(--pt-radius-sm);
        background: color-mix(in srgb, var(--pt-surface) 88%, transparent);
        border: 1px solid var(--pt-border);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    }

    .pt-stat-row {
        display: grid;
        grid-template-columns: 30px 1fr 38px;
        align-items: center;
        gap: 10px;
        position: relative;
    }

    .pt-stat-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 32% 28%, rgba(255,255,255,0.12), rgba(8, 6, 18, 0.65));
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.16), 0 3px 8px rgba(0, 0, 0, 0.32);
        position: relative;
    }

    .pt-stat-icon svg { width: 14px; height: 14px; display: block; }

    .pt-orbit-ring {
        position: absolute;
        top: -3px;
        left: -3px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 2px solid transparent;
        opacity: 0;
        pointer-events: none;
        animation: ptOrbitSpin 2.5s ease-out forwards;
    }

    @keyframes ptOrbitSpin {
        0% { transform: rotate(0deg) scale(1); opacity: 0.85; }
        60% { transform: rotate(220deg) scale(1.1); opacity: 0.6; }
        100% { transform: rotate(360deg) scale(1); opacity: 0; }
    }

    .orbit-pos { border-color: #2ecc71; }
    .orbit-neg { border-color: #e74c3c; }

    .pt-track-bg {
        height: 7px;
        background: rgba(6, 5, 13, 0.62);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 999px;
        position: relative;
        overflow: hidden;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.55);
    }

    .pt-track-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 360ms cubic-bezier(0.2, 0.8, 0.2, 1);
        position: relative;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42);
    }

    .pt-track-fill::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 14px;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.42));
        opacity: 0.85;
        border-radius: 999px;
    }

    .fill-aff { background: linear-gradient(90deg, var(--pt-aff), #ffb7d5); }
    .fill-des { background: linear-gradient(90deg, var(--pt-des), #ff99aa); }
    .fill-tru { background: linear-gradient(90deg, var(--pt-tru), #7efcf6); }
    .fill-con { background: linear-gradient(90deg, var(--pt-con), #b4c4d4); }

    .pt-track-fill.fill-neg {
        margin-left: auto;
        background: linear-gradient(90deg, #ff9d8f, #e74c3c);
    }

    .pt-track-fill.fill-neg::after {
        right: auto;
        left: 0;
        background: linear-gradient(90deg, rgba(255,255,255,0.4), transparent);
    }

    .pt-stat-val {
        font-size: calc(11.5px * var(--pt-scale));
        font-weight: 750;
        text-align: right;
        position: relative;
        font-variant-numeric: tabular-nums;
    }

    .pt-change-bubble {
        position: absolute;
        top: -12px;
        right: 0;
        font-size: calc(8.5px * var(--pt-scale));
        padding: 2px 4px;
        border-radius: 5px;
        white-space: nowrap;
        opacity: 0;
        animation: bubblePop 2s forwards;
        font-weight: 800;
    }

    @keyframes bubblePop {
        0% { transform: translateY(4px) scale(0.5); opacity: 0; }
        15% { transform: translateY(0) scale(1.1); opacity: 1; }
        25% { transform: translateY(-2px) scale(1); opacity: 1; }
        80% { transform: translateY(-8px); opacity: 0.9; }
        100% { transform: translateY(-14px); opacity: 0; }
    }

    .ch-pos { background: rgba(46, 204, 113, 0.92); color: #fff; }
    .ch-neg { background: rgba(231, 76, 60, 0.92); color: #fff; }

    /* =========================================
       STATUS PILLS
       ========================================= */
    .pt-pill-row {
        display: flex;
        gap: 7px;
        flex-wrap: wrap;
    }

    .pt-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 10px;
        border-radius: 999px;
        font-size: calc(10px * var(--pt-scale));
        font-weight: 750;
        text-transform: uppercase;
        letter-spacing: 0.55px;
        border: 1px solid var(--pt-border);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10);
    }

    .pill-preg { background: rgba(246, 211, 101, 0.14); color: var(--cy-preg); border-color: rgba(246, 211, 101, 0.3); }
    .pill-ovu { background: rgba(255, 215, 0, 0.14); color: var(--cy-ovu); border-color: rgba(255, 215, 0, 0.3); }
    .pill-men { background: rgba(255, 71, 87, 0.14); color: var(--cy-men); border-color: rgba(255, 71, 87, 0.3); }
    .pill-rut { background: rgba(217, 70, 239, 0.14); color: var(--cy-rut); border-color: rgba(217, 70, 239, 0.32); }
    .pill-react-app { background: var(--bg-approved); color: var(--st-app); }
    .pill-react-neu { background: var(--bg-neutral); color: var(--st-neu); }
    .pill-react-dis { background: var(--bg-disapproved); color: var(--st-dis); }
    .pt-empty-pill { background: color-mix(in srgb, var(--pt-bg-deep) 78%, transparent); border: 1px dashed color-mix(in srgb, var(--pt-border) 75%, transparent); color: color-mix(in srgb, var(--pt-txt-dim) 45%, transparent); }

    .pulse-tabbed-root svg { display: block; }
    .icon-12 { width: 12px; height: 12px; }

    /* =========================================
       ROOT COLLAPSE BAR
       ========================================= */
    .pt-root-toggle,
    .pt-motion-toggle,
    .pt-xray-toggle,
    .pt-sfx-toggle {
        position: absolute;
        opacity: 0;
        pointer-events: none;
        width: 0;
        height: 0;
    }

    .pt-root-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 16px;
        user-select: none;
        position: relative;
        border-bottom: 1px solid transparent;
        transition: border-color var(--pt-transition-fast), background var(--pt-transition-fast);
    }

    .pt-root-hit {
        flex: 1;
        display: flex;
        align-items: center;
        min-width: 0;
        cursor: pointer;
        padding: 2px 0;
    }

    .pt-root-controls {
        display: flex;
        align-items: center;
        gap: 6px;
        z-index: 2;
        flex-shrink: 0;
    }

    .pt-mode-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 750;
        text-transform: uppercase;
        letter-spacing: 0.65px;
        color: var(--pt-txt-dim);
        background: color-mix(in srgb, var(--pt-bg-deep) 78%, transparent);
        border: 1px solid var(--pt-border);
        cursor: pointer;
        transition: background var(--pt-transition-fast), border-color var(--pt-transition-fast), color var(--pt-transition-fast), box-shadow var(--pt-transition-fast);
    }

    .pt-mode-chip:hover {
        border-color: var(--pt-border-hover);
        color: var(--pt-txt);
    }

    .pt-mode-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.28);
        transition: background var(--pt-transition-fast), box-shadow var(--pt-transition-fast);
    }

    .pt-motion-toggle:checked ~ .pt-root-bar .pt-mode-live {
        color: #7ef2b8;
        border-color: rgba(74, 222, 128, 0.36);
        background: rgba(74, 222, 128, 0.10);
    }

    .pt-motion-toggle:checked ~ .pt-root-bar .pt-mode-live .pt-mode-dot {
        background: #4ade80;
        box-shadow: 0 0 7px rgba(74, 222, 128, 0.85);
        animation: ptLiveDot 1.8s ease-in-out infinite;
    }

    @keyframes ptLiveDot {
        0%, 100% { transform: scale(1); opacity: 0.9; }
        50% { transform: scale(1.25); opacity: 1; }
    }

    .pt-mode-xray {
        font-family: inherit;
        line-height: 1;
        gap: 4px;
        border-color: rgba(242, 168, 148, 0.42);
        background: rgba(242, 168, 148, 0.12);
        box-shadow: 0 0 10px rgba(242, 168, 148, 0.14);
    }

    .pt-mode-flesh-lbl {
        color: #ffe2d4;
        font-weight: 800;
        transition: color var(--pt-transition-fast), opacity var(--pt-transition-fast);
    }

    .pt-mode-sep {
        opacity: 0.34;
        font-weight: 500;
    }

    .pt-mode-xray-lbl {
        color: var(--pt-txt-dim);
        opacity: 0.58;
        transition: color var(--pt-transition-fast), opacity var(--pt-transition-fast);
    }

    .pt-xray-toggle:checked ~ .pt-root-bar .pt-mode-xray {
        border-color: rgba(86, 204, 248, 0.48);
        background: rgba(56, 189, 248, 0.14);
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.24);
    }

    .pt-xray-toggle:checked ~ .pt-root-bar .pt-mode-xray .pt-mode-flesh-lbl {
        color: var(--pt-txt-dim);
        opacity: 0.52;
    }

    .pt-xray-toggle:checked ~ .pt-root-bar .pt-mode-xray .pt-mode-xray-lbl {
        color: #93ecff;
        opacity: 1;
        font-weight: 800;
    }
    .pt-mode-sfx {
        font-family: inherit;
        line-height: 1;
    }

    .pt-sfx-icon {
        width: 11px;
        height: 11px;
        flex-shrink: 0;
    }

    .pt-sfx-wave-1,
    .pt-sfx-wave-2 {
        display: none;
    }

    .pt-sfx-mute-x {
        opacity: 0.65;
    }

    .pt-sfx-toggle:checked ~ .pt-root-bar .pt-mode-sfx {
        color: #ffbeeb;
        border-color: rgba(244, 114, 182, 0.44);
        background: rgba(244, 114, 182, 0.13);
        box-shadow: 0 0 10px rgba(244, 114, 182, 0.20);
    }

    .pt-sfx-toggle:checked ~ .pt-root-bar .pt-mode-sfx .pt-sfx-wave-1,
    .pt-sfx-toggle:checked ~ .pt-root-bar .pt-mode-sfx .pt-sfx-wave-2 {
        display: inline;
    }

    .pt-sfx-toggle:checked ~ .pt-root-bar .pt-mode-sfx .pt-sfx-mute-x {
        display: none;
    }

    .pt-root-bar::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 8%;
        width: 84%;
        height: 1px;
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--pt-accent) 40%, transparent), transparent);
        opacity: 0.45;
    }

    .pt-root-toggle:checked ~ .pt-root-bar {
        border-bottom-color: rgba(255, 255, 255, 0.06);
    }

    .pt-root-summary {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: calc(12px * var(--pt-scale));
        font-weight: 600;
        color: var(--pt-txt-dim);
        text-transform: uppercase;
        letter-spacing: 0.7px;
        z-index: 1;
    }

    .pt-root-summary .pt-accent-text {
        color: var(--pt-accent);
        font-weight: 800;
    }

    .pt-root-chevron {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 4px;
        cursor: pointer;
        opacity: 0.54;
        transition: transform var(--pt-transition), opacity var(--pt-transition-fast);
        z-index: 1;
    }

    .pt-root-chevron:hover { opacity: 1; }

    .pt-root-toggle:checked ~ .pt-root-bar .pt-root-chevron {
        transform: rotate(180deg);
        opacity: 1;
    }
    .pt-root-body {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        max-height: 0;
        overflow: hidden;
        transition: max-height 280ms ease;
    }

    .pt-root-toggle:checked ~ .pt-root-body {
        max-height: 3600px;
    }

    .pt-root-inner {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        opacity: 0;
        transform: translate3d(0, -10px, 0);
        transition: opacity 180ms ease, transform 180ms ease;
    }

    .pt-root-toggle:checked ~ .pt-root-body .pt-root-inner {
        opacity: 1;
        transform: translate3d(0, 0, 0);
        transition-delay: 0.1s;
    }

    /* Subtle page meta line */
    .pt-page-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
        font-size: calc(10px * var(--pt-scale));
        color: var(--pt-txt-dim);
        text-transform: uppercase;
        letter-spacing: 0.8px;
        font-weight: 700;
    }

    .pt-page-meta .pt-dot-sep {
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.22);
    }

    /* =========================================
       LIVING PHYSIOLOGY, X-RAY & TACTILE ENGINE
       ========================================= */

    /* The two SVGs share a viewBox and definitions. Keep the masked backdrop
       out of the live foreground's paint pass without clipping its overflow. */
    .pt-artwork {
        position: relative;
    }

    .pt-backdrop {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
        pointer-events: none;
    }

    /* White-to-transparent stops encode the same fades in alpha, without
       converting a color buffer to luminance on every animated paint. */
    .pt-backdrop mask {
        mask-type: alpha;
    }

    .pt-backdrop + svg {
        position: relative;
    }

    @media (prefers-reduced-motion: no-preference) {
        /* Only reserve a separate surface for recurring motion over a masked
           background. X-Ray hides those masks and needs no layer hint. */
        .pulse-tabbed-root:not(.is-older-card):not(.is-offscreen)
        > .pt-root-toggle:checked ~ .pt-motion-toggle:checked
        ~ .pt-xray-toggle:not(:checked) ~ .pt-root-body {
            --pt-live-layer: transform;
        }

        .pt-bio-zone:is(.is-letdown, .is-fertile, .is-penetrated, .is-loaded, .is-aroused, .is-strained,
            :has(.pt-nipple.engorged, .pt-penis-precum, .pt-flesh-bladder-sphincter.straining, .pt-bladder-drip))
        .pt-artwork:not(.is-offscreen) > .pt-backdrop + svg {
            will-change: var(--pt-live-layer, auto);
        }
    }

    /* Pause individual stages, too: the card can span several screens. */
    .pt-artwork.is-offscreen *,
    .pt-fertility-visuals.is-offscreen *,
    .pt-root-bar.is-offscreen *,
    .pulse-tabbed-root.is-offscreen *,
    .pulse-tabbed-root.is-older-card:not(:hover):not(:focus-within):not(:has(.is-expressing-milk, .is-leaking-milk, .is-shooting-semen, .is-leaking-semen, .pt-fx-letdown, .pt-fx-twitch)) .pt-root-body *,
    .pt-root-toggle:not(:checked) ~ .pt-root-body *,
    .pt-motion-toggle:not(:checked) ~ .pt-root-body * {
        animation-play-state: paused !important;
    }

    .pulse-tabbed-root.is-offscreen .pt-mode-dot,
    .pulse-tabbed-root.is-older-card:not(:hover):not(:focus-within) .pt-mode-dot {
        animation-play-state: paused !important;
        opacity: 0.45;
    }
    @media (prefers-reduced-motion: reduce) {
        .pulse-tabbed-root * {
            animation-play-state: paused !important;
        }
    }

    /* Interactive hit affordances & floating anatomical HUD */
    .pt-bio-zone [data-pt-action] {
        cursor: pointer;
    }

    .pt-part-hud {
        position: absolute;
        top: 8px;
        left: 10px;
        max-width: calc(100% - 20px);
        padding: 3px 8px;
        border-radius: 999px;
        font-size: calc(9.5px * var(--pt-scale));
        font-weight: 700;
        letter-spacing: 0.35px;
        color: #f8f5ff;
        background: rgba(11, 9, 20, 0.90);
        border: 1px solid color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 45%, rgba(255, 255, 255, 0.16));
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
        pointer-events: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        opacity: 0;
        transform: translateY(-3px) scale(0.97);
        transition: opacity 150ms ease, transform 150ms ease, border-color 150ms ease;
        z-index: 8;
    }

    .pt-part-hud::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        height: 2px;
        width: calc(var(--hud-tension, 0) * 100%);
        background: linear-gradient(90deg, color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 60%, #ffffff), var(--zone-tint, var(--pt-accent)));
        box-shadow: 0 0 8px var(--zone-tint, var(--pt-accent));
        opacity: 0;
        transition: opacity 120ms ease;
    }

    .pt-part-hud.is-dragging-hud::after {
        opacity: 1;
    }

    .pt-part-hud.is-visible {
        opacity: 1;
        transform: translateY(0) scale(1);
    }

    .pt-part-hud.is-reflex {
        border-color: var(--zone-tint, var(--pt-accent));
        box-shadow: 0 0 12px color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 45%, transparent), 0 6px 16px rgba(0, 0, 0, 0.5);
    }

    /* Active Tension Stage Glow & Non-Selecting Drag Surface (zero ancestor scale transform so WebKit never blanks live SVG masks/clipPaths!) */
    .pt-bio-zone {
        -webkit-user-select: none;
        user-select: none;
    }
    .pt-zone-tension-ring {
        position: absolute;
        inset: -1px;
        border-radius: inherit;
        pointer-events: none;
        opacity: 0;
        border: 1px solid color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 68%, var(--pt-border-hover));
        box-shadow: 0 0 22px color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 32%, transparent);
        transition: opacity 90ms linear;
        z-index: 6;
    }

    .pt-bio-zone:hover .pt-breast-duct,
    .pt-bio-zone:hover .pt-penis-urethra,
    .pt-bio-zone:hover .pt-vas-deferens,
    .pt-bio-zone:hover .pt-womb-endometrium-bevel {
        opacity: 0.95;
    }


    /* =========================================
       FLESH MODE (DEFAULT) \u2194 X-RAY CUTAWAY MODE
       ========================================= */
    .pt-flesh-only {
        opacity: 1;
        visibility: visible;
        transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0s;
    }

    .pt-xray-only {
        opacity: 0;
        visibility: hidden;
        transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 260ms;
    }

    .pt-xray-toggle:not(:checked) ~ .pt-root-body .pt-xray-only {
        pointer-events: none !important;
    }

    .pt-xray-toggle:not(:checked) ~ .pt-root-body .pt-xray-only,
    .pt-xray-toggle:not(:checked) ~ .pt-root-body .pt-xray-only *,
    .pt-xray-toggle:not(:checked) ~ .pt-root-body .pt-xray-layer,
    .pt-xray-toggle:not(:checked) ~ .pt-root-body .pt-xray-layer * {
        animation-play-state: paused !important;
    }

    .pt-no-hit {
        pointer-events: none !important;
    }

    /* Warm skin-lit ambient zone tinting in default Flesh Mode */
    .pt-xray-toggle:not(:checked) ~ .pt-root-body .pt-bio-zone {
        background:
            radial-gradient(ellipse 92% 62% at 18% 14%, color-mix(in srgb, #f4b29c 12%, color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 6%, transparent)), transparent 60%),
            linear-gradient(155deg, color-mix(in srgb, var(--pt-surface-strong) 92%, transparent) 0%, color-mix(in srgb, var(--pt-surface) 98%, transparent) 100%);
    }

    /* X-Ray Mode: reveals full vivid 3D anatomical cross-section cutaways */
    .pt-xray-toggle:checked ~ .pt-root-body .pt-bio-zone {
        border-color: color-mix(in srgb, var(--zone-tint, #7ee8ff) 32%, rgba(125, 211, 252, 0.24));
        box-shadow: inset 0 1px 0 rgba(165, 232, 255, 0.14), 0 10px 26px rgba(0, 0, 0, 0.34);
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-flesh-only {
        opacity: 0;
        visibility: hidden;
        pointer-events: none !important;
        transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 260ms;
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-flesh-only,
    .pt-xray-toggle:checked ~ .pt-root-body .pt-flesh-only * {
        animation-play-state: paused !important;
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-xray-only {
        opacity: 1;
        visibility: visible;
        transition: opacity 260ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 0s;
    }

    .pt-xray-layer {
        opacity: 0;
        visibility: hidden;
        transition: opacity 260ms ease, visibility 0s linear 260ms;
        pointer-events: none;
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-xray-layer {
        opacity: 0.85;
        visibility: visible;
        transition: opacity 260ms ease, visibility 0s linear 0s;
    }

    /* Flesh-Mode Physiological Surface Distension, Veins & Subsurface Capillary Blush */
    .pt-flesh-belly-dome {
        transform-box: view-box;
        transform-origin: 50px 92px;
        transform: scale(var(--belly-scale, 1));
        transition: transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }


    .pt-flesh-bladder-dome {
        transform-box: view-box;
        transform-origin: 50px 90px;
        transform: scale(var(--bladder-belly-scale, 1));
        transition: transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-flesh-scrotum-lobe {
        transform-box: fill-box;
        transform-origin: center top;
        transform: scale(var(--scrotum-scale, 1));
        transition: transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .pt-flesh-arousal-blush {
        opacity: 0.16;
        pointer-events: none;
        transition: opacity 360ms ease;
    }

    .pt-zone-womb.is-fertile .pt-flesh-arousal-blush,
    .pt-zone-womb.is-penetrated .pt-flesh-arousal-blush,
    .pt-zone-anal.is-penetrated .pt-flesh-arousal-blush,
    .pt-zone-anal.is-prostate-hit .pt-flesh-arousal-blush,
    .pt-zone-bladder.is-strained .pt-flesh-arousal-blush,
    .pt-zone-breast.is-letdown .pt-flesh-arousal-blush {
        opacity: 0.68;
        animation: ptFlushBreathe var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    .pt-flesh-subcut-vein {
        fill: none;
        stroke: rgba(112, 132, 184, 0.16);
        stroke-width: 0.50;
        stroke-linecap: round;
        opacity: 0;
        pointer-events: none;
        transition: stroke 400ms ease, opacity 400ms ease;
    }

    .pt-flesh-subcut-vein.is-engorged {
        opacity: 0.55;
    }

    .pt-zone-breast.is-letdown .pt-flesh-subcut-vein,
    .pt-breast-unit.is-leaking-milk .pt-flesh-subcut-vein,
    .pt-breast-unit.is-expressing-milk .pt-flesh-subcut-vein {
        opacity: 1;
        stroke: rgba(112, 134, 188, 0.22);
    }

    /* --- Cycle Chronometer Interactive Rotary Scrub & 3D Gimbal Spring --- */
    .pt-fertility-ring {
        cursor: grab;
        touch-action: none;
        -webkit-user-select: none;
        user-select: none;
        transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
    }

    .pt-fertility-ring.is-scrubbing {
        animation: none !important;
        transform: perspective(420px) rotateX(var(--ring-rx, 0deg)) rotateY(var(--ring-ry, 0deg)) scale(1.028);
    }

    .pt-fertility-ring.is-grabbed {
        cursor: grabbing;
        transform: perspective(420px) rotateX(var(--ring-rx, 0deg)) rotateY(var(--ring-ry, 0deg)) scale(1.042);
        box-shadow:
            0 16px 30px rgba(0, 0, 0, 0.62),
            0 0 24px color-mix(in srgb, var(--cycle-accent, var(--cy-fol)) 34%, transparent),
            inset 0 1.5px 1px rgba(255, 255, 255, 0.42),
            inset 0 -2px 4px rgba(0, 0, 0, 0.65);
    }

    .pt-zone-cycle.pt-fx-ring-snap .pt-fertility-ring {
        animation: ptRingSnapWobble 580ms cubic-bezier(0.22, 1, 0.36, 1) 1;
    }

    @keyframes ptRingSnapWobble {
        0% { transform: scale(1.04) rotate(2.6deg); }
        38% { transform: scale(0.985) rotate(-1.8deg); }
        72% { transform: scale(1.012) rotate(0.7deg); }
        100% { transform: scale(1) rotate(0deg); }
    }

    .pt-scrub-marker {
        position: absolute;
        inset: -3px;
        transform: rotate(var(--scrub-deg, 0deg));
        opacity: 0;
        pointer-events: none;
        z-index: 6;
        transition: opacity 140ms ease;
    }

    .pt-scrub-marker::after {
        content: '';
        position: absolute;
        top: -2px;
        left: 50%;
        transform: translateX(-50%);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #7ee8ff;
        border: 1.5px solid #ffffff;
        box-shadow: 0 0 10px rgba(126, 232, 255, 0.95);
    }

    .pt-fertility-ring.is-scrubbing .pt-scrub-marker {
        opacity: 1;
    }

    .pt-zone-cycle.is-ovulating .pt-fertility-ring {
        animation: ptOvuRingPulse var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptOvuRingPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.022); }
    }
    /* --- Haptic Click Ripple Ring --- */
    .pt-haptic-ring {
        fill: none;
        stroke: var(--zone-tint, #ff8fb8);
        stroke-width: 1.5;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
        pointer-events: none;
    }

    .pt-fx-clench .pt-haptic-ring-canal,
    .pt-fx-cervix .pt-haptic-ring-cervix,
    .pt-fx-ovary .pt-haptic-ring-ovary,
    .pt-fx-letdown .pt-haptic-ring-breast,
    .pt-fx-oxytocin .pt-haptic-ring-oxytocin,
    .pt-fx-prostate .pt-haptic-ring-prostate,
    .pt-fx-twitch .pt-haptic-ring-male,
    .pt-fx-strain .pt-haptic-ring-bladder {
        animation: ptHapticBurst 720ms cubic-bezier(0.16, 1, 0.3, 1) 1;
    }

    @keyframes ptHapticBurst {
        0% { transform: scale(0.45); opacity: 0.92; }
        100% { transform: scale(2.15); opacity: 0; }
    }

    /* Cross-organ coupled border highlight flash */
    .pt-fx-oxytocin,
    .pt-fx-prostate,
    .pt-fx-twitch,
    .pt-fx-clench,
    .pt-fx-cervix,
    .pt-fx-letdown,
    .pt-fx-ovary,
    .pt-fx-strain {
        border-color: color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 62%, rgba(255, 255, 255, 0.25)) !important;
        box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            0 0 20px color-mix(in srgb, var(--zone-tint, var(--pt-accent)) 26%, transparent),
            0 12px 28px rgba(0, 0, 0, 0.30) !important;
    }

    /* --- WOMB & VAGINAL CANAL: Ovulation, Mucus, Peristaltic Clench & Breach --- */
    .pt-ovum-trail {
        fill: none;
        stroke: #ffe58f;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-dasharray: 3.5 42;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-womb.is-ovulating .pt-ovum-trail,
    .pt-zone-womb.evt-conceived-now .pt-ovum-trail,
    .pt-zone-womb.pt-fx-ovary .pt-ovum-trail {
        opacity: 0.92;
        animation: ptOvumGlide 3.4s linear infinite;
    }

    .pt-zone-womb.evt-conceived-now .pt-ovum-trail {
        stroke: #ffd700;
        stroke-width: 2.8;
        animation: ptOvumGlide 1.6s cubic-bezier(0.25, 0.8, 0.25, 1) 2;
    }

    @keyframes ptOvumGlide {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: -45.5; }
    }

    .pt-zone-womb.is-ovulating .pt-womb-fimbria,
    .pt-zone-womb.pt-fx-ovary .pt-womb-fimbria {
        transform-box: fill-box;
        transform-origin: center;
        animation: ptFimbriaSway var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptFimbriaSway {
        0%, 100% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(3.2deg) scale(1.04); }
    }

    /* Believably Wet, Viscous, Drippy Fertile Cervical Mucus (Spinnbarkeit + Hydrogel Drip) */
    .pt-mucus-canal-layer,
    .pt-cervix-mucus-plug,
    .pt-mucus-introitus-drip {
        opacity: 0;
        pointer-events: none;
        transition: opacity 360ms ease;
    }

    .pt-zone-womb.is-fertile .pt-mucus-canal-layer,
    .pt-zone-womb.is-fertile .pt-cervix-mucus-plug,
    .pt-zone-womb.is-fertile .pt-mucus-introitus-drip {
        opacity: 0.86;
    }

    .pt-zone-womb.is-ovulating .pt-mucus-canal-layer,
    .pt-zone-womb.is-ovulating .pt-cervix-mucus-plug,
    .pt-zone-womb.is-ovulating .pt-mucus-introitus-drip,
    .pt-zone-womb.pt-fx-cervix .pt-mucus-canal-layer,
    .pt-zone-womb.pt-fx-cervix .pt-cervix-mucus-plug,
    .pt-zone-womb.pt-fx-cervix .pt-mucus-introitus-drip,
    .pt-zone-womb.pt-fx-oxytocin .pt-mucus-canal-layer,
    .pt-zone-womb.pt-fx-oxytocin .pt-cervix-mucus-plug,
    .pt-zone-womb.pt-fx-oxytocin .pt-mucus-introitus-drip {
        opacity: 1;
    }

    .pt-zone-womb:not(.is-fertile, .is-ovulating, .pt-fx-cervix, .pt-fx-oxytocin) .pt-mucus-wet-glaze {
        animation-play-state: paused !important;
    }

    .pt-mucus-wet-glaze {
        animation: ptMucusSheenPulse 3.4s ease-in-out infinite;
    }

    @keyframes ptMucusSheenPulse {
        0%, 100% { opacity: 0.68; }
        50% { opacity: 0.96; }
    }

    .pt-mucus-web-strand {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-fertile .pt-mucus-web-strand,
    .pt-zone-womb.is-ovulating .pt-mucus-web-strand {
        animation: ptMucusWebStretch 3.6s ease-in-out infinite;
    }

    .pt-mucus-web-2 { animation-delay: 0.9s !important; }
    .pt-mucus-web-3 { animation-delay: 1.8s !important; }

    @keyframes ptMucusWebStretch {
        0%, 100% { transform: scaleY(1) translateY(0); opacity: 0.72; }
        50% { transform: scaleY(1.24) translateY(0.7px); opacity: 0.96; }
    }

    .pt-mucus-glide-bead {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-fertile .pt-mucus-glide-bead {
        animation: ptMucusBeadGlide 4.2s cubic-bezier(0.32, 0.04, 0.62, 0.96) infinite;
    }

    .pt-zone-womb.is-ovulating .pt-mucus-glide-bead {
        animation: ptMucusBeadGlide 2.9s cubic-bezier(0.32, 0.04, 0.62, 0.96) infinite;
    }

    .pt-mucus-bead-2 { animation-delay: 1.4s !important; }
    .pt-mucus-bead-3 { animation-delay: 2.5s !important; }

    @keyframes ptMucusBeadGlide {
        0% { transform: translateY(0) scaleX(0.95) scaleY(0.85); opacity: 0; }
        14% { transform: translateY(4px) scaleX(1.02) scaleY(1.05); opacity: 0.92; }
        72% { transform: translateY(34px) scaleX(0.88) scaleY(1.28); opacity: 0.88; }
        100% { transform: translateY(48px) scaleX(1.12) scaleY(0.76); opacity: 0; }
    }

    .pt-cervix-mucus-plug {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-zone-womb.is-fertile .pt-cervix-mucus-plug,
    .pt-zone-womb.is-ovulating .pt-cervix-mucus-plug {
        animation: ptCervixMucusHang 3.2s ease-in-out infinite;
    }

    @keyframes ptCervixMucusHang {
        0%, 100% { transform: scaleY(0.94) scaleX(1.03); }
        55% { transform: scaleY(1.16) scaleX(0.92); }
    }

    .pt-mucus-viscous-thread {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-mucus-viscous-drop {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-zone-womb.is-fertile .pt-mucus-viscous-thread {
        animation: ptMucusThreadSnap 3.9s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .pt-zone-womb.is-ovulating .pt-mucus-viscous-thread,
    .pt-zone-womb.pt-fx-cervix .pt-mucus-viscous-thread {
        animation: ptMucusThreadSnap 2.55s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    .pt-zone-womb.is-fertile .pt-mucus-viscous-drop {
        animation: ptMucusViscousDrip 3.9s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }
    .pt-zone-womb.is-ovulating .pt-mucus-viscous-drop,
    .pt-zone-womb.pt-fx-cervix .pt-mucus-viscous-drop {
        animation: ptMucusViscousDrip 2.55s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    @keyframes ptMucusThreadSnap {
        0%, 18% { transform: scaleY(0.15) scaleX(1.3); opacity: 0.45; }
        58% { transform: scaleY(0.92) scaleX(0.85); opacity: 0.92; }
        73% { transform: scaleY(1.22) scaleX(0.38); opacity: 0.78; }
        78% { transform: scaleY(0.18) scaleX(1.35); opacity: 0.85; }
        100% { transform: scaleY(0.15) scaleX(1.3); opacity: 0.45; }
    }

    @keyframes ptMucusViscousDrip {
        0% { transform: translateY(-1.4px) scaleX(1.16) scaleY(0.68); opacity: 0.55; }
        30% { transform: translateY(-0.4px) scaleX(1.06) scaleY(0.92); opacity: 0.96; }
        62% { transform: translateY(3.2px) scaleX(0.86) scaleY(1.26); opacity: 0.98; }
        73% { transform: translateY(5.0px) scaleX(0.92) scaleY(1.14); opacity: 0.96; }
        91% { transform: translateY(10.2px) scaleX(0.96) scaleY(1.04); opacity: 0; }
        100% { transform: translateY(-1.4px) scaleX(1.16) scaleY(0.68); opacity: 0; }
    }

    .pt-mucus-side-drop {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-zone-womb.is-fertile .pt-mucus-side-drop {
        animation: ptMucusSideDrip 4.9s ease-in-out 1.7s infinite;
    }
    .pt-zone-womb.is-ovulating .pt-mucus-side-drop {
        animation: ptMucusSideDrip 3.2s ease-in-out 1.1s infinite;
    }

    @keyframes ptMucusSideDrip {
        0%, 20% { transform: translateY(0) scale(0.72); opacity: 0; }
        45% { transform: translateY(0.6px) scaleX(1.04) scaleY(0.96); opacity: 0.88; }
        76% { transform: translateY(3.4px) scaleX(0.86) scaleY(1.22); opacity: 0.85; }
        95%, 100% { transform: translateY(7.8px) scale(0.82); opacity: 0; }
    }
    /* Warm capillary arousal flush inside canal when fertile/penetrated */
    .pt-canal-flush {
        opacity: 0;
        pointer-events: none;
        transition: opacity 320ms ease;
    }

    .pt-zone-womb.is-fertile .pt-canal-flush,
    .pt-zone-womb.is-penetrated .pt-canal-flush {
        opacity: 0.55;
        animation: ptFlushBreathe var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptFlushBreathe {
        0%, 100% { opacity: 0.28; }
        50% { opacity: 0.68; }
    }

    /* Staggered Peristaltic Vaginal Rugae Clench Wave (bottom -> top) */
    .pt-ruga-band {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-ruga-5 { --band-delay: 0s; }
    .pt-ruga-4 { --band-delay: 0.11s; }
    .pt-ruga-3 { --band-delay: 0.22s; }
    .pt-ruga-2 { --band-delay: 0.33s; }
    .pt-ruga-1 { --band-delay: 0.44s; }

    .pt-zone-womb.is-penetrated .pt-ruga-band {
        animation: ptPeristalticClench var(--pt-clench-rate, 1.5s) ease-in-out var(--band-delay, 0s) infinite;
    }

    .pt-zone-womb.is-penetrated.evt-thrust-in .pt-ruga-band {
        animation:
            ptPeristalticReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1,
            ptPeristalticClench var(--pt-clench-rate, 1.5s) ease-in-out calc(0.64s + var(--band-delay, 0s)) infinite;
    }

    .pt-bio-zone.pt-zone-womb.pt-fx-clench .pt-ruga-band,
    .pt-bio-zone.pt-zone-womb.pt-fx-oxytocin .pt-ruga-band {
        animation: ptPeristalticReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1;
    }
    @keyframes ptPeristalticClench {
        0%, 100% { transform: scaleX(1) scaleY(1); }
        42% { transform: scaleX(var(--pt-clench-x, 0.90)) scaleY(1.06); }
        72% { transform: scaleX(1.02) scaleY(0.98); }
    }

    @keyframes ptPeristalticReflex {
        0% { transform: scaleX(1) scaleY(1); }
        36% { transform: scaleX(0.84) scaleY(1.12); }
        70% { transform: scaleX(1.03) scaleY(0.97); }
        100% { transform: scaleX(1) scaleY(1); }
    }

    /* X-Ray Labial cushions hug shaft when penetrated & squeeze on clench (Flesh labia use pelvic-pinned elastic skinning) */
    .pt-xray-only .pt-labia-left, .pt-xray-only .pt-labia-right {
        transform-box: fill-box;
        transform-origin: center;
        transition: transform 240ms ease;
    }

    .pt-zone-womb.is-penetrated .pt-xray-only .pt-labia-left {
        animation: ptLabiaLeftFlex var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }
    .pt-zone-womb.is-penetrated .pt-xray-only .pt-labia-right {
        animation: ptLabiaRightFlex var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }
    .pt-zone-womb.pt-fx-clench .pt-xray-only .pt-labia-left {
        animation: ptLabiaLeftFlex 520ms ease-in-out 1;
    }
    .pt-zone-womb.pt-fx-clench .pt-xray-only .pt-labia-right {
        animation: ptLabiaRightFlex 520ms ease-in-out 1;
    }

    @keyframes ptLabiaLeftFlex {
        0%, 100% { transform: translateX(-0.7px) scale(1); }
        45% { transform: translateX(0.6px) scale(0.96); }
    }
    @keyframes ptLabiaRightFlex {
        0%, 100% { transform: translateX(0.7px) scale(1); }
        45% { transform: translateX(-0.6px) scale(0.96); }
    }

    /* Cervical Breathing, Kissed/Breach Clamp & Click Spasm */
    .pt-cervix {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-ovulating .pt-cervix-os,
    .pt-zone-womb.is-fertile .pt-cervix-os {
        transform-box: fill-box;
        transform-origin: center;
        animation: ptOsBreathe var(--pt-bpm, 2.2s) ease-in-out infinite;
    }

    @keyframes ptOsBreathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.16); }
    }

    .pt-zone-womb.is-cervix-kissed .pt-cervix,
    .pt-zone-womb.is-breaching .pt-cervix {
        animation: ptCervixClamp var(--pt-clench-rate, 1.4s) ease-in-out infinite;
    }

    .pt-zone-womb.pt-fx-cervix .pt-cervix,
    .pt-zone-womb.pt-fx-oxytocin .pt-cervix {
        animation: ptCervixSpasm 720ms cubic-bezier(0.22, 1, 0.36, 1) 1;
    }

    @keyframes ptCervixClamp {
        0%, 100% { transform: scale(1); }
        45% { transform: scaleX(1.06) scaleY(0.93); }
        72% { transform: scaleX(0.97) scaleY(1.04); }
    }

    @keyframes ptCervixSpasm {
        0% { transform: scale(1); }
        28% { transform: scaleX(0.90) scaleY(1.12); }
        58% { transform: scaleX(1.08) scaleY(0.92); }
        100% { transform: scale(1); }
    }

    /* Penetrating Phallus Micro-Bob, Vein Pulse & Turn-Delta Thrust-In */
    .pt-vag-shaft-motion,
    .pt-anal-shaft-motion {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-penetrated .pt-vag-shaft-motion,
    .pt-zone-anal.is-penetrated .pt-anal-shaft-motion {
        animation: ptShaftMicroBob var(--pt-clench-rate, 1.6s) ease-in-out infinite;
    }

    .pt-zone-womb.evt-thrust-in .pt-vag-shaft-motion,
    .pt-zone-anal.evt-thrust-in .pt-anal-shaft-motion {
        animation:
            ptThrustIn 820ms cubic-bezier(0.18, 0.9, 0.24, 1.04) 1,
            ptShaftMicroBob var(--pt-clench-rate, 1.6s) ease-in-out 840ms infinite;
    }

    @keyframes ptThrustIn {
        0% { transform: translateY(var(--delta-thrust-y, 18px)); }
        72% { transform: translateY(-2.4px); }
        100% { transform: translateY(0); }
    }

    @keyframes ptShaftMicroBob {
        0%, 100% { transform: translateY(0); }
        45% { transform: translateY(-2.2px); }
    }

    .pt-zone-womb.is-penetrated .pt-shaft-vein,
    .pt-zone-anal.is-penetrated .pt-shaft-vein,
    .pt-zone-male.is-loaded .pt-shaft-vein,
    .pt-zone-male.is-aroused .pt-shaft-vein {
        animation: ptVeinPulse var(--pt-bpm, 1.8s) ease-in-out infinite;
    }

    @keyframes ptVeinPulse {
        0%, 100% { opacity: 0.45; }
        40% { opacity: 0.95; }
    }

    /* Fluid Turn-Delta Surge + Meniscus Slosh + Rising Bubbles */
    .pt-fluid-surge-group {
        transform-box: fill-box;
        transform-origin: center bottom;
    }

    .pt-zone-womb.evt-fill-surge .pt-fluid-surge-group,
    .pt-zone-anal.evt-fill-surge .pt-fluid-surge-group,
    .pt-zone-bladder.evt-bladder-surge .pt-fluid-surge-group {
        animation: ptFluidRise 950ms cubic-bezier(0.16, 1, 0.3, 1) 1;
    }

    @keyframes ptFluidRise {
        0% { transform: translateY(var(--delta-fill-y, 16px)); }
        78% { transform: translateY(-1.8px); }
        100% { transform: translateY(0); }
    }

    .pt-meniscus-slosh {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-womb.is-penetrated .pt-meniscus-slosh,
    .pt-zone-womb.is-breaching .pt-meniscus-slosh,
    .pt-zone-anal.is-penetrated .pt-meniscus-slosh,
    .pt-zone-bladder.is-strained .pt-meniscus-slosh {
        animation: ptMeniscusRock var(--pt-clench-rate, 1.8s) ease-in-out infinite;
    }

    .pt-zone-womb.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-anal.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-bladder.evt-bladder-surge .pt-meniscus-slosh {
        animation: ptMeniscusSplash 740ms ease-in-out 1;
    }

    .pt-zone-womb.is-penetrated.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-womb.is-breaching.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-anal.is-penetrated.evt-fill-surge .pt-meniscus-slosh,
    .pt-zone-bladder.is-strained.evt-bladder-surge .pt-meniscus-slosh {
        animation:
            ptMeniscusSplash 740ms ease-in-out 1,
            ptMeniscusRock var(--pt-clench-rate, 1.8s) ease-in-out 760ms infinite;
    }

    .pt-bio-zone.pt-zone-womb.pt-fx-clench .pt-meniscus-slosh,
    .pt-bio-zone.pt-zone-womb.pt-fx-cervix .pt-meniscus-slosh,
    .pt-bio-zone.pt-zone-anal.pt-fx-clench .pt-meniscus-slosh,
    .pt-bio-zone.pt-zone-bladder.pt-fx-strain .pt-meniscus-slosh {
        animation: ptMeniscusSplash 740ms ease-in-out 1;
    }

    @keyframes ptMeniscusRock {
        0%, 100% { transform: rotate(0deg) scaleY(1); }
        30% { transform: rotate(var(--pt-slosh-deg, 2deg)) scaleY(1.12); }
        70% { transform: rotate(calc(var(--pt-slosh-deg, 2deg) * -1)) scaleY(0.94); }
    }

    @keyframes ptMeniscusSplash {
        0% { transform: rotate(0deg) scaleY(1); }
        25% { transform: rotate(3.4deg) scaleY(1.26); }
        55% { transform: rotate(-2.8deg) scaleY(0.88); }
        80% { transform: rotate(1.4deg) scaleY(1.08); }
        100% { transform: rotate(0deg) scaleY(1); }
    }

    .pt-fluid-bubble {
        animation: ptBubbleDrift 3.6s ease-in-out infinite;
    }

    @keyframes ptBubbleDrift {
        0%, 100% { transform: translateY(0); opacity: 0.48; }
        50% { transform: translateY(-3.5px); opacity: 0.85; }
    }

    /* Fertilization Bloom when conceived this turn */
    .pt-zone-womb.evt-conceived-now .pt-womb-seed-halo {
        animation: ptConceptionBloom 1.4s cubic-bezier(0.16, 1, 0.3, 1) 1, seedHalo 2.6s ease-in-out 1.4s infinite;
    }

    @keyframes ptConceptionBloom {
        0% { transform: scale(0.2); opacity: 0; }
        45% { transform: scale(1.75); opacity: 1; }
        100% { transform: scale(1); opacity: 0.65; }
    }

    /* --- BREASTS: Lactiferous Duct Letdown Wave & Oxytocin Pulse --- */
    .pt-breast-duct-flow {
        fill: none;
        stroke: rgba(255, 250, 224, 0.85);
        stroke-width: 1.35;
        stroke-linecap: round;
        stroke-dasharray: 5 18;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-breast.is-letdown .pt-breast-duct-flow {
        opacity: 0.72;
        animation: ptDuctLetdown var(--pt-duct-rate, 2.2s) linear infinite;
    }

    .pt-zone-breast.is-letdown.evt-letdown .pt-breast-duct-flow {
        opacity: 0.94;
        stroke: #fff7cf;
        animation:
            ptDuctLetdown 820ms linear 2,
            ptDuctLetdown var(--pt-duct-rate, 2.2s) linear 1640ms infinite;
    }

    .pt-bio-zone.pt-zone-breast.pt-fx-letdown .pt-breast-duct-flow,
    .pt-bio-zone.pt-zone-breast.pt-fx-oxytocin .pt-breast-duct-flow {
        opacity: 0.98;
        stroke: #fff7cf;
        animation: ptDuctLetdown 820ms linear 2;
    }

    @keyframes ptDuctLetdown {
        0% { stroke-dashoffset: 0; }
        100% { stroke-dashoffset: 23; }
    }

    .pt-milk-drip {
        animation-duration: var(--pt-drip-rate, 2.2s);
    }

    .pt-zone-breast.pt-fx-letdown .pt-areola,
    .pt-zone-breast.pt-fx-oxytocin .pt-areola {
        transform-box: fill-box;
        transform-origin: center;
        animation: ptAreolaPulse 760ms ease-in-out 1;
    }

    @keyframes ptAreolaPulse {
        0%, 100% { transform: scale(1); }
        45% { transform: scale(1.16); }
    }

    /* --- FEMALE BREASTS EASTER EGG: Repeated Pull Nipple Milk Leak & Letdown Spray --- */
    .pt-easter-milk {
        opacity: 0;
        pointer-events: none;
        transition: opacity 260ms ease;
    }

    .pt-breast-unit.is-leaking-milk .pt-easter-milk,
    .pt-breast-unit.is-expressing-milk .pt-easter-milk {
        opacity: 1;
    }

    .pt-breast-unit.is-leaking-milk .pt-breast-duct-flow,
    .pt-breast-unit.is-expressing-milk .pt-breast-duct-flow {
        opacity: 0.94;
        stroke: #fff7cf;
        animation: ptDuctLetdown 1.15s linear infinite;
    }

    .pt-breast-unit.is-leaking-milk .pt-breast-outline,
    .pt-breast-unit.is-expressing-milk .pt-breast-outline {
        stroke: color-mix(in srgb, #ffd86b 58%, #ff9ab8 42%);
        stroke-width: 2.35;
    }

    .pt-breast-unit.is-leaking-milk .pt-nipple,
    .pt-breast-unit.is-expressing-milk .pt-nipple {
        transform-box: fill-box;
        transform-origin: center;
        animation: nippleEngorged 1.25s ease-in-out infinite;
    }

    .pt-easter-milk-thread {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-breast-unit.is-leaking-milk .pt-easter-milk-thread,
    .pt-breast-unit.is-expressing-milk .pt-easter-milk-thread {
        animation: ptEasterMilkThread 1.5s ease-in-out infinite;
    }

    @keyframes ptEasterMilkThread {
        0%, 15% { transform: scaleY(0.22) scaleX(1.25); opacity: 0.55; }
        58% { transform: scaleY(1.05) scaleX(0.75); opacity: 0.94; }
        74% { transform: scaleY(1.28) scaleX(0.35); opacity: 0.65; }
        82%, 100% { transform: scaleY(0.20) scaleX(1.25); opacity: 0.50; }
    }

    .pt-easter-milk-drop-a,
    .pt-easter-milk-drop-b {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-breast-unit.is-leaking-milk .pt-easter-milk-drop-a,
    .pt-breast-unit.is-expressing-milk .pt-easter-milk-drop-a {
        animation: ptEasterMilkFall 1.5s cubic-bezier(0.38, 0.02, 0.68, 0.98) infinite;
    }

    .pt-breast-unit.is-leaking-milk .pt-easter-milk-drop-b,
    .pt-breast-unit.is-expressing-milk .pt-easter-milk-drop-b {
        animation: ptEasterMilkFall 1.5s cubic-bezier(0.38, 0.02, 0.68, 0.98) 0.75s infinite;
    }

    .pt-breast-unit.is-expressing-milk .pt-easter-milk-drop-a {
        animation-duration: 0.95s;
    }
    .pt-breast-unit.is-expressing-milk .pt-easter-milk-drop-b {
        animation-duration: 0.95s;
        animation-delay: 0.47s;
    }

    @keyframes ptEasterMilkFall {
        0% { transform: translateY(-1.2px) scaleX(1.12) scaleY(0.72); opacity: 0; }
        18% { transform: translateY(-0.2px) scaleX(1.04) scaleY(0.95); opacity: 0.98; }
        58% { transform: translateY(3.6px) scaleX(0.86) scaleY(1.22); opacity: 0.96; }
        92% { transform: translateY(14.5px) scaleX(0.94) scaleY(1.06); opacity: 0; }
        100% { transform: translateY(15.5px) scale(0.8); opacity: 0; }
    }

    .pt-easter-milk-spray {
        opacity: 0;
        pointer-events: none;
    }

    .pt-breast-unit.is-expressing-milk .pt-easter-milk-spray {
        opacity: 1;
    }

    .pt-milk-pore-flash {
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-breast-unit.is-expressing-milk .pt-milk-pore-flash {
        animation: ptMilkPoreFlash 720ms ease-out 0ms 4 both;
    }

    @keyframes ptMilkPoreFlash {
        0% { transform: scale(0.5); opacity: 0; }
        14% { transform: scale(1.25); opacity: 0.98; }
        52% { transform: scale(1.55); opacity: 0.42; }
        100% { transform: scale(0.7); opacity: 0; }
    }

    .pt-milk-stream-sheath,
    .pt-milk-stream-arc,
    .pt-milk-stream-core {
        fill: none;
        stroke-linecap: round;
        stroke-dasharray: 4 130;
        stroke-dashoffset: 6;
        opacity: 0;
    }

    .pt-milk-stream-sheath {
        stroke: rgba(172, 114, 88, 0.28);
    }

    .pt-xray-toggle:checked ~ .pt-root-body .pt-milk-stream-sheath {
        stroke: rgba(255, 226, 165, 0.40);
    }

    .pt-milk-stream-arc {
        stroke: rgba(255, 250, 234, 0.97);
    }

    .pt-milk-stream-core {
        stroke: #ffffff;
    }

    .pt-breast-unit.is-expressing-milk .pt-milk-stream-1 {
        animation: ptMilkStreamJet 720ms cubic-bezier(0.20, 0.72, 0.34, 1) 0ms 4 both;
    }

    .pt-breast-unit.is-expressing-milk .pt-milk-stream-2 {
        animation: ptMilkStreamJet 720ms cubic-bezier(0.20, 0.72, 0.34, 1) 140ms 4 both;
    }

    .pt-breast-unit.is-expressing-milk .pt-milk-stream-3 {
        animation: ptMilkStreamJet 680ms cubic-bezier(0.20, 0.72, 0.34, 1) 260ms 3 both;
    }

    @keyframes ptMilkStreamJet {
        0% { stroke-dasharray: 4 130; stroke-dashoffset: 6; opacity: 0; }
        12% { stroke-dasharray: 34 130; stroke-dashoffset: 0; opacity: 1; }
        38% { stroke-dasharray: 64 130; stroke-dashoffset: -4; opacity: 0.98; }
        72% { stroke-dasharray: 42 130; stroke-dashoffset: -54; opacity: 0.92; }
        92% { stroke-dasharray: 18 130; stroke-dashoffset: -94; opacity: 0.45; }
        100% { stroke-dasharray: 6 130; stroke-dashoffset: -108; opacity: 0; }
    }

    .pt-milk-spray-pearl-1,
    .pt-milk-spray-pearl-2,
    .pt-milk-spray-pearl-3 {
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-breast-unit.is-expressing-milk .pt-milk-spray-pearl-1 {
        animation: ptMilkSprayPearlA 720ms cubic-bezier(0.18, 0.68, 0.36, 1) 90ms 4 both;
    }
    .pt-breast-unit.is-expressing-milk .pt-milk-spray-pearl-2 {
        animation: ptMilkSprayPearlB 720ms cubic-bezier(0.18, 0.68, 0.36, 1) 230ms 4 both;
    }
    .pt-breast-unit.is-expressing-milk .pt-milk-spray-pearl-3 {
        animation: ptMilkSprayPearlC 680ms cubic-bezier(0.18, 0.68, 0.36, 1) 340ms 3 both;
    }

    @keyframes ptMilkSprayPearlA {
        0% { transform: translate(0, 0) scale(0.45); opacity: 0; }
        18% { opacity: 0.98; }
        78% { opacity: 0.88; }
        100% { transform: translate(-13.4px, 20.2px) scale(0.95); opacity: 0; }
    }
    @keyframes ptMilkSprayPearlB {
        0% { transform: translate(0, 0) scale(0.45); opacity: 0; }
        18% { opacity: 0.95; }
        78% { opacity: 0.85; }
        100% { transform: translate(9.2px, 20.4px) scale(0.92); opacity: 0; }
    }
    @keyframes ptMilkSprayPearlC {
        0% { transform: translate(0, 0) scale(0.42); opacity: 0; }
        22% { transform: translate(-3.4px, -1.8px) scale(0.88); opacity: 0.94; }
        100% { transform: translate(-9.0px, 14.0px) scale(0.82); opacity: 0; }
    }

    /* --- MALE: Vas Deferens Pulse, Ejaculation Surge & Arousal Twitch --- */
    .pt-vas-pulse {
        fill: none;
        stroke: rgba(255, 248, 255, 0.88);
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-dasharray: 5 26;
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-male.is-recovering .pt-vas-pulse {
        opacity: 0.48;
        animation: ptVasFlow 3.2s linear infinite;
    }

    .pt-zone-male.is-recovering.evt-ejaculated .pt-vas-pulse {
        opacity: 0.85;
        animation:
            ptVasFlow 640ms linear 2,
            ptVasFlow 3.2s linear 1280ms infinite;
    }

    .pt-zone-male.evt-ejaculated .pt-vas-pulse,
    .pt-bio-zone.pt-zone-male.pt-fx-twitch .pt-vas-pulse {
        opacity: 0.96;
        animation: ptVasFlow 640ms linear 2;
    }

    .pt-zone-male.is-leaking-semen .pt-vas-pulse {
        opacity: 0.56;
        animation: ptVasFlow 1.4s linear infinite;
    }

    .pt-zone-male.is-shooting-semen .pt-vas-pulse {
        opacity: 1;
        stroke: #ffffff;
        stroke-width: 2.45;
        animation: ptVasFlow 380ms linear 6;
    }

    @keyframes ptVasFlow {
        0% { stroke-dashoffset: 31; }
        100% { stroke-dashoffset: 0; }
    }

    .pt-male-shaft-group {
        transform-box: view-box;
        transform-origin: 50px 86px;
    }

    .pt-zone-male.is-loaded .pt-male-shaft-group,
    .pt-zone-male.is-aroused .pt-male-shaft-group {
        animation: ptMaleBreathe var(--pt-bpm, 2.1s) ease-in-out infinite;
    }

    .pt-zone-male.is-loaded.evt-ejaculated .pt-male-shaft-group,
    .pt-zone-male.is-aroused.evt-ejaculated .pt-male-shaft-group {
        animation:
            ptMaleTwitch 620ms cubic-bezier(0.22, 1, 0.36, 1) 1,
            ptMaleBreathe var(--pt-bpm, 2.1s) ease-in-out 640ms infinite;
    }

    .pt-zone-male.evt-ejaculated .pt-male-shaft-group,
    .pt-bio-zone.pt-zone-male.pt-fx-twitch .pt-male-shaft-group {
        animation: ptMaleTwitch 620ms cubic-bezier(0.22, 1, 0.36, 1) 1;
    }

    /* Root-anchored vascular throb (zero translateY detachment from scrotal neck!) */
    @keyframes ptMaleBreathe {
        0%, 100% { transform: scale(1, 1); }
        45% { transform: scale(1.008, 1.018); }
    }

    @keyframes ptMaleTwitch {
        0% { transform: scale(1, 1); }
        28% { transform: scale(1.020, 1.044); }
        56% { transform: scale(0.992, 0.990); }
        80% { transform: scale(1.010, 1.020); }
        100% { transform: scale(1, 1); }
    }

    /* --- MALE GENITALS EASTER EGG: Up/Down Stroke Semen Leak & Ballistic Semen Shoot --- */
    .pt-semen-leak-group,
    .pt-semen-shoot-group {
        opacity: 0;
        pointer-events: none;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-leak-group {
        opacity: 1;
        transition: opacity 280ms ease;
    }

    .pt-zone-male.is-shooting-semen .pt-semen-shoot-group {
        opacity: 1;
    }

    .pt-semen-meatus-bead {
        transform-box: fill-box;
        transform-origin: center bottom;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-meatus-bead {
        animation: ptSemenBeadWell 1.45s ease-in-out infinite;
    }

    @keyframes ptSemenBeadWell {
        0%, 100% { transform: scaleX(0.92) scaleY(0.84); opacity: 0.84; }
        52% { transform: scaleX(1.18) scaleY(1.22); opacity: 1; }
    }

    .pt-semen-glans-trail {
        opacity: 0;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-glans-trail {
        opacity: 0.92;
        animation: ptSemenGlansTrailPulse 1.8s ease-in-out infinite;
    }

    @keyframes ptSemenGlansTrailPulse {
        0%, 100% { opacity: 0.76; }
        50% { opacity: 0.98; }
    }

    .pt-semen-leak-thread {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-leak-thread {
        animation: ptSemenLeakThread 1.75s ease-in-out infinite;
    }

    @keyframes ptSemenLeakThread {
        0%, 16% { transform: scaleY(0.22) scaleX(1.25); opacity: 0.5; }
        58% { transform: scaleY(1.06) scaleX(0.75); opacity: 0.92; }
        75% { transform: scaleY(1.30) scaleX(0.36); opacity: 0.68; }
        84%, 100% { transform: scaleY(0.20) scaleX(1.25); opacity: 0.48; }
    }

    .pt-semen-leak-drop-a,
    .pt-semen-leak-drop-b,
    .pt-semen-tip-ooze {
        transform-box: fill-box;
        transform-origin: center top;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-leak-drop-a {
        animation: ptSemenCoronaDrip 1.75s cubic-bezier(0.38, 0.02, 0.68, 0.98) infinite;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-leak-drop-b {
        animation: ptSemenCoronaDrip 1.75s cubic-bezier(0.38, 0.02, 0.68, 0.98) 0.88s infinite;
    }

    .pt-zone-male.is-leaking-semen .pt-semen-tip-ooze {
        animation: ptSemenTipOoze 2.3s ease-in-out 0.35s infinite;
    }

    @keyframes ptSemenCoronaDrip {
        0% { transform: translateY(-1px) scaleX(1.14) scaleY(0.70); opacity: 0; }
        20% { transform: translateY(0.2px) scaleX(1.04) scaleY(0.96); opacity: 0.98; }
        60% { transform: translateY(5.2px) scaleX(0.86) scaleY(1.24); opacity: 0.96; }
        94% { transform: translateY(19.5px) scaleX(0.94) scaleY(1.08); opacity: 0; }
        100% { transform: translateY(21px) scale(0.8); opacity: 0; }
    }

    @keyframes ptSemenTipOoze {
        0%, 15% { transform: translateY(0) scale(0.7); opacity: 0; }
        48% { transform: translateY(4.5px) scaleX(0.92) scaleY(1.16); opacity: 0.9; }
        90%, 100% { transform: translateY(13.5px) scale(0.82); opacity: 0; }
    }

    /* Pressurized Multi-Rope Semen Shoot (4 Staggered Parabolic Spurts) */
    .pt-semen-rope-outer {
        fill: none;
        stroke: rgba(247, 242, 255, 0.95);
        stroke-linecap: round;
        stroke-dasharray: 40 130;
        stroke-dashoffset: 42;
        opacity: 0;
    }

    .pt-semen-rope-core {
        fill: none;
        stroke: #ffffff;
        stroke-linecap: round;
        stroke-dasharray: 32 130;
        stroke-dashoffset: 36;
        opacity: 0;
    }

    .pt-zone-male.is-shooting-semen .pt-spurt-1 {
        animation: ptSemenRopeArc 860ms cubic-bezier(0.18, 0.76, 0.34, 1) 0ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-spurt-2 {
        animation: ptSemenRopeArc 840ms cubic-bezier(0.18, 0.76, 0.34, 1) 220ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-spurt-3 {
        animation: ptSemenRopeArc 780ms cubic-bezier(0.18, 0.76, 0.34, 1) 450ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-spurt-4 {
        animation: ptSemenRopeArc 740ms cubic-bezier(0.18, 0.76, 0.34, 1) 690ms 1 forwards;
    }

    @keyframes ptSemenRopeArc {
        0% { stroke-dasharray: 8 130; stroke-dashoffset: 10; opacity: 0; transform: translateY(0); }
        14% { stroke-dasharray: 46 130; stroke-dashoffset: 0; opacity: 1; transform: translateY(0); }
        54% { stroke-dasharray: 38 130; stroke-dashoffset: -58; opacity: 0.96; transform: translateY(1.2px); }
        88% { stroke-dasharray: 16 130; stroke-dashoffset: -104; opacity: 0.42; transform: translateY(4.2px); }
        100% { stroke-dasharray: 6 130; stroke-dashoffset: -116; opacity: 0; transform: translateY(6px); }
    }

    .pt-semen-meatus-flash {
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-male.is-shooting-semen .pt-semen-meatus-flash {
        animation: ptMeatusSpurtFlash 230ms ease-out 4;
    }

    @keyframes ptMeatusSpurtFlash {
        0% { transform: scale(0.6); opacity: 0.98; }
        100% { transform: scale(2.1); opacity: 0; }
    }

    .pt-semen-glob {
        opacity: 0;
    }

    .pt-zone-male.is-shooting-semen .pt-glob-1a {
        animation: ptSemenGlob1A 920ms cubic-bezier(0.16, 0.72, 0.38, 1) 30ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-glob-1b {
        animation: ptSemenGlob1B 960ms cubic-bezier(0.16, 0.72, 0.38, 1) 110ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-glob-2a {
        animation: ptSemenGlob2A 900ms cubic-bezier(0.16, 0.72, 0.38, 1) 250ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-glob-2b {
        animation: ptSemenGlob2B 940ms cubic-bezier(0.16, 0.72, 0.38, 1) 330ms 1 forwards;
    }
    .pt-zone-male.is-shooting-semen .pt-glob-3 {
        animation: ptSemenGlob3 840ms cubic-bezier(0.16, 0.72, 0.38, 1) 480ms 1 forwards;
    }

    @keyframes ptSemenGlob1A {
        0% { transform: translate(0, -1px) scale(0.5); opacity: 0; }
        15% { opacity: 1; }
        46% { transform: translate(-11.5px, -18.5px) scale(1.12); opacity: 0.98; }
        100% { transform: translate(-24.5px, -3.5px) scale(0.88); opacity: 0; }
    }
    @keyframes ptSemenGlob1B {
        0% { transform: translate(0, -1px) scale(0.45); opacity: 0; }
        18% { opacity: 0.95; }
        48% { transform: translate(-8.2px, -15.2px) scale(0.95); opacity: 0.92; }
        100% { transform: translate(-18.5px, -1.0px) scale(0.76); opacity: 0; }
    }
    @keyframes ptSemenGlob2A {
        0% { transform: translate(0, -1px) scale(0.5); opacity: 0; }
        15% { opacity: 1; }
        46% { transform: translate(10.8px, -17.2px) scale(1.08); opacity: 0.98; }
        100% { transform: translate(22.8px, -2.0px) scale(0.86); opacity: 0; }
    }
    @keyframes ptSemenGlob2B {
        0% { transform: translate(0, -1px) scale(0.45); opacity: 0; }
        18% { opacity: 0.92; }
        48% { transform: translate(7.5px, -13.8px) scale(0.92); opacity: 0.90; }
        100% { transform: translate(16.8px, 1.5px) scale(0.74); opacity: 0; }
    }
    @keyframes ptSemenGlob3 {
        0% { transform: translate(0, -1px) scale(0.5); opacity: 0; }
        16% { opacity: 0.98; }
        48% { transform: translate(-6.2px, -13.5px) scale(1.02); opacity: 0.94; }
        100% { transform: translate(-13.8px, 1.8px) scale(0.80); opacity: 0; }
    }

    /* --- ANAL & PROSTATE: Tightness-Driven Clench & Prostate Compression --- */
    .pt-anal-fold {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-fold-4 { --band-delay: 0s; }
    .pt-fold-3 { --band-delay: 0.12s; }
    .pt-fold-2 { --band-delay: 0.24s; }
    .pt-fold-1 { --band-delay: 0.36s; }

    .pt-zone-anal.is-penetrated .pt-anal-fold {
        animation: ptAnalClench var(--pt-clench-rate, 1.55s) ease-in-out var(--band-delay, 0s) infinite;
    }

    .pt-zone-anal.is-penetrated.evt-thrust-in .pt-anal-fold {
        animation:
            ptAnalReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1,
            ptAnalClench var(--pt-clench-rate, 1.55s) ease-in-out calc(0.64s + var(--band-delay, 0s)) infinite;
    }

    .pt-bio-zone.pt-zone-anal.pt-fx-clench .pt-anal-fold {
        animation: ptAnalReflex 620ms cubic-bezier(0.22, 1, 0.36, 1) var(--band-delay, 0s) 1;
    }
    @keyframes ptAnalClench {
        0%, 100% { transform: scaleX(1); }
        45% { transform: scaleX(var(--pt-anal-clamp-x, 0.89)); }
    }

    @keyframes ptAnalReflex {
        0% { transform: scaleX(1); }
        35% { transform: scaleX(0.82); }
        100% { transform: scaleX(1); }
    }

    .pt-xray-only .pt-sphincter-left, .pt-xray-only .pt-sphincter-right {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-anal.is-penetrated .pt-xray-only .pt-sphincter-left,
    .pt-zone-anal.pt-fx-clench .pt-xray-only .pt-sphincter-left {
        animation: ptSphincterL var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }
    .pt-zone-anal.is-penetrated .pt-xray-only .pt-sphincter-right,
    .pt-zone-anal.pt-fx-clench .pt-xray-only .pt-sphincter-right {
        animation: ptSphincterR var(--pt-clench-rate, 1.5s) ease-in-out infinite;
    }

    @keyframes ptSphincterL {
        0%, 100% { transform: translateX(0); }
        45% { transform: translateX(1.6px); }
    }
    @keyframes ptSphincterR {
        0%, 100% { transform: translateX(0); }
        45% { transform: translateX(-1.6px); }
    }

    .pt-zone-anal.is-prostate-hit .pt-prostate,
    .pt-zone-anal.pt-fx-prostate .pt-prostate,
    .pt-zone-anal.evt-prostate-spike .pt-prostate {
        transform-box: fill-box;
        transform-origin: right center;
        animation: ptProstateCompress var(--pt-bpm, 1.5s) ease-in-out infinite;
    }

    @keyframes ptProstateCompress {
        0%, 100% { transform: scaleX(1) scaleY(1); }
        40% { transform: scaleX(0.86) scaleY(1.08) translateX(-1.2px); }
        72% { transform: scaleX(1.05) scaleY(0.97); }
    }

    /* --- BLADDER & KIDNEYS: Ureteral Peristaltic Boluses & Pressure Tremor --- */
    .pt-ureter-flow {
        fill: none;
        stroke: rgba(255, 240, 160, 0.88);
        stroke-width: 2.1;
        stroke-linecap: round;
        stroke-dasharray: 4.5 38;
        animation: ptUreterBolus var(--pt-ureter-rate, 3.2s) linear infinite;
        pointer-events: none;
    }

    .pt-ureter-flow-r {
        animation-delay: 1.4s;
    }

    @keyframes ptUreterBolus {
        0% { stroke-dashoffset: 42.5; }
        100% { stroke-dashoffset: 0; }
    }

    .pt-bladder-body-group {
        transform-box: fill-box;
        transform-origin: center;
    }

    .pt-zone-bladder.is-strained .pt-bladder-body-group {
        animation: ptBladderTremor 280ms ease-in-out infinite;
    }

    .pt-zone-bladder.pt-fx-strain .pt-bladder-body-group {
        animation: ptBladderSpasm 650ms ease-in-out 1;
    }

    @keyframes ptBladderTremor {
        0%, 100% { transform: translate(0, 0); }
        25% { transform: translate(var(--pt-tremor, 0.45px), -0.25px); }
        75% { transform: translate(calc(var(--pt-tremor, 0.45px) * -1), 0.25px); }
    }

    @keyframes ptBladderSpasm {
        0%, 100% { transform: scale(1); }
        30% { transform: scaleX(0.95) scaleY(1.04); }
        65% { transform: scaleX(1.03) scaleY(0.97); }
    }

    .pt-bladder-drip {
        animation-duration: var(--pt-drip-rate, 1.6s);
    }

    /* --- INTERACTIVE MULTI-LAYER SOFT-BODY JIGGLE PHYSICS --- */
    .pt-jiggle-part {
        transform-box: view-box;
        cursor: grab;
        touch-action: none;
        -webkit-user-select: none;
        user-select: none;
    }

    .pt-jiggle-part.is-jiggling {
        will-change: transform;
    }

    .pt-jiggle-part.is-grabbed {
        cursor: grabbing;
    }

    /* Subtle tactile specular lift when hovering or stretching an interactive organ */
    .pt-jiggle-part:hover .pt-breast-specular,
    .pt-jiggle-part:hover .pt-jiggle-gleam,
    .pt-jiggle-part.is-grabbed .pt-breast-specular,
    .pt-jiggle-part.is-grabbed .pt-jiggle-gleam {
        opacity: 0.95;
    }

    /* Live 60fps fluid pendulum horizon slosh (updated via direct leaf transform in JS) */
    .pt-jiggle-fluid {
        transform-box: fill-box;
        transform-origin: center;
    }

    /* 3D overhead studio light specular counter-shift as curved tissue tilts */
    .pt-jiggle-gleam {
        transition: opacity 180ms ease;
    }

    /* Exact touch / flick-release point concentric ripple */
    .pt-touch-ripple {
        fill: none;
        stroke: color-mix(in srgb, var(--zone-tint, #ff8fb8) 78%, #ffffff);
        stroke-width: 1.4;
        opacity: 0;
        transform-box: fill-box;
        transform-origin: center;
        pointer-events: none;
    }

    .pt-touch-ripple.is-rippling {
        animation: ptTouchRippleBurst 560ms cubic-bezier(0.16, 1, 0.3, 1) 1;
    }

    @keyframes ptTouchRippleBurst {
        0% { transform: scale(0.28); opacity: 0.88; stroke-width: 1.9; }
        100% { transform: scale(2.15); opacity: 0; stroke-width: 0.45; }
    }

    .pt-bio-zone.pt-fx-jiggle .pt-meniscus-slosh {
        animation: ptMeniscusSplash 700ms ease-in-out 1;
    }
</style>

<div class="pulse-tabbed-root sim-tracker-tabs">
    <input type="checkbox" id="pt-root-toggle" class="pt-root-toggle" checked>
    <input type="checkbox" id="pt-motion-toggle" class="pt-motion-toggle" checked>
    <input type="checkbox" id="pt-xray-toggle" class="pt-xray-toggle">
    <input type="checkbox" class="pt-sfx-toggle" checked>

    <!-- Collapse bar: global summary + Live / X-Ray mode controls -->
    <div class="pt-root-bar">
        <label for="pt-root-toggle" class="pt-root-hit">
            <div class="pt-root-summary">
                <span class="pt-accent-text">{{characters.length}} Tracking</span>
                <span>\u2022</span>
                <span>{{currentDate}}</span>
                {{#if currentTime}}<span>\u2022</span><span>{{currentTime}}</span>{{/if}}
            </div>
        </label>
        <div class="pt-root-controls">
            <label for="pt-motion-toggle" class="pt-mode-chip pt-mode-live" title="Toggle live physiological motion">
                <span class="pt-mode-dot"></span><span>Live</span>
            </label>
            <button type="button" class="pt-mode-chip pt-mode-xray" data-pt-toggle-xray="1" title="Switch between enclosed Flesh view and internal X-Ray cutaway" aria-label="Toggle Flesh or X-Ray cutaway mode">
                <span class="pt-mode-flesh-lbl">Flesh</span><span class="pt-mode-sep">/</span><span class="pt-mode-xray-lbl">X-Ray</span>
            </button>
            <button type="button" class="pt-mode-chip pt-mode-sfx" data-pt-toggle-sfx="1" title="Toggle organ &amp; fluid sound effects" aria-label="Toggle organ sound effects">
                <svg class="pt-sfx-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M2.2 6.1H4.8L8.2 3.3v9.4L4.8 9.9H2.2z"/>
                    <path class="pt-sfx-wave-1" d="M10.6 5.5a3.4 3.4 0 0 1 0 5"/>
                    <path class="pt-sfx-wave-2" d="M12.7 3.6a6 6 0 0 1 0 8.8"/>
                    <path class="pt-sfx-mute-x" d="M10.6 6l3.4 4M14 6l-3.4 4"/>
                </svg>
                <span>SFX</span>
            </button>
            <label for="pt-root-toggle" class="pt-root-chevron" title="Collapse or expand tracker">
                <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </label>
        </div>
    </div>

    <div class="pt-root-body">
        <div class="pt-root-inner">

            <!-- Hidden radios -->
            {{#each characters}}
            <input type="radio" name="pt-char" id="pt-char-{{@index}}" class="pt-char-radio" {{#if @first}}checked{{/if}}>
            {{/each}}

            <!-- Tab bar (scroll & Lumiverse swipe interception bound in frontend.ts) -->
            <div class="pt-tab-bar">
                {{#each characters}}
                <label class="pt-tab" for="pt-char-{{@index}}" style="{{#if bgColor}}background: {{adjustColorBrightness bgColor 15}}; border-color: {{adjustColorBrightness bgColor 30}};{{/if}}">
                    <div class="pt-tab-avatar" style="{{#if bgColor}}background: linear-gradient(145deg, {{adjustColorBrightness bgColor 60}} 0%, {{adjustColorBrightness darkerBgColor 50}} 100%);{{/if}} color: #fff;">
                        {{initials characterName}}
                    </div>
                    <div class="pt-tab-name">{{characterName}}</div>
                </label>
                {{/each}}
            </div>

            <!-- Viewport -->
            <div class="pt-viewport">
                {{#each characters}}
                <div class="pt-page" data-index="{{@index}}" style="--marker-deg: {{multiply (subtract stats.cycle_day 1) 12.86}}deg; --ref-angle: {{divide (multiply stats.refractory_minutes 180) stats.refractory_total}}deg; --pt-bpm: {{physiology.bpmPeriodSec}}; --pt-clench-rate: {{physiology.clenchPeriodSec}}; --pt-clench-x: {{physiology.clenchScaleX}}; --pt-anal-clamp-x: {{physiology.analClampScaleX}}; --pt-slosh-deg: {{physiology.sloshDeg}}; --pt-tremor: {{physiology.tremorAmpPx}}; --pt-drip-rate: {{physiology.dripPeriodSec}}; --pt-duct-rate: {{physiology.ductPulseSec}}; --pt-ureter-rate: {{physiology.ureterPeriodSec}}; --belly-scale: {{physiology.wombBellyScale}}; --belly-glow: {{physiology.wombBellyGlow}}; --bladder-belly-scale: {{physiology.bladderBellyScale}}; --bladder-glow: {{physiology.bladderBellyGlow}}; --scrotum-scale: {{physiology.scrotumFullScale}}; --pt-skin-spec: {{skinPalette.spec}}; --pt-skin-hi: {{skinPalette.hi}}; --pt-skin-base: {{skinPalette.base}}; --pt-skin-sub: {{skinPalette.sub}}; --pt-skin-deep: {{skinPalette.deep}};">

                    <!-- Subtle meta line replacing the old big header -->
                    <div class="pt-page-meta">
                        <span>Day {{stats.days_since_first_meeting}}</span>
                        {{#if stats.inactive}}<span class="pt-dot-sep"></span><span style="color:#888">Inactive</span>{{/if}}
                    </div>

            <!-- Monologue -->
            <div class="pt-mono">
                <span class="pt-mono-tag">Current Thought</span>
                <p>"{{stats.internal_thought}}"</p>
            </div>

            <!-- Biological -->
            {{#if (or (hasFertilityTracking stats) (hasRefractoryTracking stats) (hasLactationTracking stats) (hasAnalTracking stats) (hasBladderTracking stats))}}
            <div class="pt-bio-stack pt-frame-{{bodyFrame stats}}">
                {{#if (hasFertilityTracking stats)}}
                <!-- CYCLE CHRONOMETER -->
                <div class="pt-bio-zone pt-zone-cycle {{#if physiology.isOvulating}}is-ovulating{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-fertility-visuals">
                            <div class="pt-fertility-ring" data-pt-ring="1" style="--cycle-accent: {{#if (eq (cycleStage stats) "ovulation")}}var(--cy-ovu){{else if (eq (cycleStage stats) "menstruation")}}var(--cy-men){{else if (eq (cycleStage stats) "follicular")}}var(--cy-fol){{else if (eq (cycleStage stats) "luteal")}}var(--cy-lut){{else}}var(--cy-preg){{/if}};">
                                <div class="pt-fertility-core"></div>
                                <div class="pt-fertility-marker {{#if (eq (cycleStage stats) "ovulation")}}ovulation-glow{{/if}}"
                                     style="color: {{#if (eq (cycleStage stats) "ovulation")}}var(--cy-ovu){{else if (eq (cycleStage stats) "menstruation")}}var(--cy-men){{else if (eq (cycleStage stats) "follicular")}}var(--cy-fol){{else if (eq (cycleStage stats) "luteal")}}var(--cy-lut){{else}}var(--cy-preg){{/if}};"></div>
                                <div class="pt-scrub-marker"></div>
                                <div class="pt-fertility-label">
                                    {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                        <strong>{{#if stats.days_preg}}{{stats.days_preg}}{{else}}0{{/if}}</strong><span>Preg</span>
                                    {{else if stats.cycle_day}}
                                        <strong>{{stats.cycle_day}}</strong><span>Day</span>
                                    {{else}}
                                        <strong>--</strong><span>Cycle</span>
                                    {{/if}}
                                </div>
                            </div>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Cycle</h4>
                                <span class="pt-risk-badge {{fertilityRiskClass stats}}">{{fertilityRiskLabel stats}}</span>
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Phase</span>
                                    <span class="pt-bio-value">{{#if (cycleStageId stats)}}{{cycleStageLabel stats}}{{else}}Unknown{{/if}}</span>
                                </div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Cycle Day</span>
                                    <span class="pt-bio-value">{{#if stats.cycle_day}}{{stats.cycle_day}}{{else}}Unknown{{/if}}</span>
                                </div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Pregnancy</span>
                                    <span class="pt-bio-value">
                                        {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                            Pregnant {{#if stats.days_preg}}({{stats.days_preg}}d){{/if}}
                                        {{else}}
                                            No
                                        {{/if}}
                                    </span>
                                </div>
                            </div>
                        </div>
                </div>
                {{/if}}

                {{#if (hasLactationTracking stats)}}
                <!-- FEMALE: 3D BREASTS, TORSO, MAMMARY DUCTS & LACTATION -->
                <div class="pt-bio-zone pt-zone-breast {{#if physiology.isMilkLetdown}}is-letdown{{/if}} {{#if physiology.evtMilkLetdown}}evt-letdown{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-artwork pt-breast-vessel">
                            <svg class="pt-backdrop" viewBox="-7 4 114 118" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-breast-clip-l-{{@index}}">
                                        <path data-pt-xray-clip="left" d="{{breastGeometry.pathLeft}}" />
                                    </clipPath>
                                    <clipPath id="pt-breast-clip-r-{{@index}}">
                                        <path data-pt-xray-clip="right" d="{{breastGeometry.pathRight}}" />
                                    </clipPath>
                                    <radialGradient id="pt-breast-aura-{{@index}}" cx="50%" cy="56%" r="54%">
                                        <stop offset="0%" stop-color="#ff7aa8" stop-opacity="0.16" />
                                        <stop offset="60%" stop-color="#a83264" stop-opacity="0.05" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- 3D Spherical-Teardrop Breast Volume Shading (X-Ray cutaway) -->
                                    <radialGradient id="pt-breast-vol-l-{{@index}}" cx="38%" cy="30%" r="72%">
                                        <stop offset="0%" stop-color="#e894b3" stop-opacity="0.72" />
                                        <stop offset="36%" stop-color="#b44f79" stop-opacity="0.68" />
                                        <stop offset="76%" stop-color="#621d3e" stop-opacity="0.82" />
                                        <stop offset="100%" stop-color="#2b091c" stop-opacity="0.92" />
                                    </radialGradient>
                                    <radialGradient id="pt-breast-vol-r-{{@index}}" cx="32%" cy="30%" r="72%">
                                        <stop offset="0%" stop-color="#e894b3" stop-opacity="0.72" />
                                        <stop offset="36%" stop-color="#b44f79" stop-opacity="0.68" />
                                        <stop offset="76%" stop-color="#621d3e" stop-opacity="0.82" />
                                        <stop offset="100%" stop-color="#2b091c" stop-opacity="0.92" />
                                    </radialGradient>
                                    <!-- Warm creamy ivory-gold 3D milk reservoir -->
                                    <linearGradient id="pt-milk-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.12">
                                        <stop offset="0%" stop-color="#f2dfb8" stop-opacity="0.90" />
                                        <stop offset="28%" stop-color="#fffdf4" stop-opacity="0.96" />
                                        <stop offset="52%" stop-color="#f8ebd0" stop-opacity="0.92" />
                                        <stop offset="76%" stop-color="#fffcf0" stop-opacity="0.96" />
                                        <stop offset="100%" stop-color="#e3cca0" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- 3D Creamy-Ivory Milk Droplet Pearl -->
                                    <radialGradient id="pt-milk-drop-grad-{{@index}}" cx="34%" cy="28%" r="72%">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.99" />
                                        <stop offset="38%" stop-color="#fffdf2" stop-opacity="0.96" />
                                        <stop offset="78%" stop-color="#f3deb4" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#e0c490" stop-opacity="0.94" />
                                    </radialGradient>
                                    <radialGradient id="pt-milk-pore-flash-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96" />
                                        <stop offset="48%" stop-color="#fff5d6" stop-opacity="0.62" />
                                        <stop offset="100%" stop-color="#ffe4a3" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Lower-pole gravitational crescent shadow (renders OVER milk fill for 3D depth) -->
                                    <linearGradient id="pt-under-shade-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="#4e1330" stop-opacity="0" />
                                        <stop offset="55%" stop-color="#3a0c24" stop-opacity="0.34" />
                                        <stop offset="100%" stop-color="#180410" stop-opacity="0.62" />
                                    </linearGradient>
                                    <!-- Soft dome specular radial bloom -->
                                    <radialGradient id="pt-breast-shade-{{@index}}" cx="40%" cy="35%" r="65%">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32" />
                                        <stop offset="55%" stop-color="#ffeef5" stop-opacity="0.10" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Soft 3D Areola gradient -->
                                    <radialGradient id="pt-areola-grad-{{@index}}" cx="42%" cy="38%" r="62%">
                                        <stop offset="0%" stop-color="#e8749b" stop-opacity="0.92" />
                                        <stop offset="68%" stop-color="#b5406b" stop-opacity="0.82" />
                                        <stop offset="100%" stop-color="#87264b" stop-opacity="0.18" />
                                    </radialGradient>
                                    <!-- Sculpted 3D Nipple gradient -->
                                    <radialGradient id="pt-nipple-grad-{{@index}}" cx="34%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#ffd4e2" />
                                        <stop offset="35%" stop-color="#e65383" />
                                        <stop offset="80%" stop-color="#991d4a" />
                                        <stop offset="100%" stop-color="#5e0d2c" />
                                    </radialGradient>

                                    <!-- FLESH MODE: World-Space Torso-Matched Skin, Cylindrical Arms & Zero-Seam 3D Breasts -->
                                    <clipPath id="pt-flesh-breast-clip-l-{{@index}}">
                                        <path data-pt-flesh-clip="left" d="{{breastGeometry.fleshLeftPath}}" />
                                    </clipPath>
                                    <clipPath id="pt-flesh-breast-clip-r-{{@index}}">
                                        <path data-pt-flesh-clip="right" d="{{breastGeometry.fleshRightPath}}" />
                                    </clipPath>
                                    <linearGradient id="pt-flesh-breast-fade-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="4" x2="50" y2="120">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="9%" stop-color="#ffffff" />
                                        <stop offset="88%" stop-color="#ffffff" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                    </linearGradient>
                                    <mask id="pt-flesh-breast-mask-{{@index}}" maskUnits="userSpaceOnUse" x="-9" y="4" width="118" height="118">
                                        <rect x="-9" y="4" width="118" height="118" fill="url(#pt-flesh-breast-fade-{{@index}})" />
                                    </mask>
                                    <!-- Shared world-space chest skin gradient: torso & breasts sample IDENTICAL RGB at every (x,y) while contouring the hourglass waist! -->
                                    <linearGradient id="pt-flesh-chest-skin-{{@index}}" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="90" y2="0">
                                        <stop offset="0%" stop-color="{{skinPalette.deep}}" />
                                        <stop offset="12%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="24%" stop-color="{{skinPalette.warm}}" />
                                        <stop offset="37%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="50%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="63%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="76%" stop-color="{{skinPalette.warm}}" />
                                        <stop offset="88%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-chest-v-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="4" x2="50" y2="119">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.28" />
                                        <stop offset="24%" stop-color="{{skinPalette.hi}}" stop-opacity="0.36" />
                                        <stop offset="56%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                        <stop offset="82%" stop-color="{{skinPalette.warm}}" stop-opacity="0.08" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0.42" />
                                    </linearGradient>
                                    <!-- Unified Feminine Torso + Fuller Shapely Arms + Cinched Hourglass Waist & Hip-Flare Silhouette Clip -->
                                    <clipPath id="pt-flesh-torso-body-clip-{{@index}}">
                                        {{#if (isMascFrame stats)}}
                                        <path d="M 39.8 4 C 39.8 12.2, 34.4 17.2, 16.4 20.6 C 3.8 23.0, -4.6 30.2, -5.6 44.5 C -6.2 58.0, -5.4 73.0, -4.1 86.5 C -3.0 96.5, -1.6 106.5, 0.2 119 L 17.4 119 C 16.2 106.5, 15.5 96.0, 15.7 85.0 C 15.9 72.5, 16.1 59.0, 15.2 46.2 Q 16.4 42.6, 17.8 46.2 C 19.2 61.5, 22.2 79.5, 23.2 95.0 C 23.6 104.0, 23.0 111.8, 22.2 119 L 77.8 119 C 77.0 111.8, 76.4 104.0, 76.8 95.0 C 77.8 79.5, 80.8 61.5, 82.2 46.2 Q 83.6 42.6, 84.8 46.2 C 83.9 59.0, 84.1 72.5, 84.3 85.0 C 84.5 96.0, 83.8 106.5, 82.6 119 L 99.8 119 C 101.6 106.5, 103.0 96.5, 104.1 86.5 C 105.4 73.0, 106.2 58.0, 105.6 44.5 C 104.6 30.2, 96.2 23.0, 83.6 20.6 C 65.6 17.2, 60.2 12.2, 60.2 4 Z" />
                                        {{else}}
                                        <path d="M 42.2 4 C 42.2 12.8, 37.8 18.5, 20.6 22.2 C 7.2 25.0, -3.0 32.2, -4.2 45.5 C -4.9 58.0, -4.2 72.0, -3.1 85.0 C -2.2 95.0, -1.0 105.5, 0.8 119 L 16.2 119 C 14.9 106.5, 14.1 96.5, 14.3 86.0 C 14.5 73.5, 14.9 60.0, 14.1 46.8 Q 15.1 43.2, 16.3 46.8 C 18.5 61.5, 26.0 80.0, 26.2 95.0 C 26.4 104.2, 21.0 111.8, 17.4 119 L 82.6 119 C 79.0 111.8, 73.6 104.2, 73.8 95.0 C 74.0 80.0, 81.5 61.5, 83.7 46.8 Q 84.9 43.2, 85.9 46.8 C 85.1 60.0, 85.5 73.5, 85.7 86.0 C 85.9 96.5, 85.1 106.5, 83.8 119 L 99.2 119 C 101.0 105.5, 102.2 95.0, 103.1 85.0 C 104.2 72.0, 104.9 58.0, 104.2 45.5 C 103.0 32.2, 92.8 25.0, 79.4 22.2 C 62.2 18.5, 57.8 12.8, 57.8 4 Z" />
                                        {{/if}}
                                    </clipPath>
                                    <!-- Full-Width Monotonic 3D Arm Cylinder Airbrush (lights full arm width warmly with zero dark pipe borders!) -->
                                    <radialGradient id="pt-flesh-arm-cyl-{{@index}}" cx="50%" cy="46%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.base}}" stop-opacity="0.96" />
                                        <stop offset="44%" stop-color="{{skinPalette.base}}" stop-opacity="0.88" />
                                        <stop offset="72%" stop-color="{{skinPalette.warm}}" stop-opacity="0.58" />
                                        <stop offset="90%" stop-color="{{skinPalette.sub}}" stop-opacity="0.22" />
                                        <stop offset="100%" stop-color="{{skinPalette.sub}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-arm-spec-{{@index}}" cx="50%" cy="44%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.hi}}" stop-opacity="0.44" />
                                        <stop offset="55%" stop-color="{{skinPalette.hi}}" stop-opacity="0.16" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-hip-bloom-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.hi}}" stop-opacity="0.26" />
                                        <stop offset="60%" stop-color="{{skinPalette.base}}" stop-opacity="0.10" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-hollow-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.38" />
                                        <stop offset="50%" stop-color="{{skinPalette.deep}}" stop-opacity="0.18" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </radialGradient>
                                    <linearGradient id="pt-flesh-cast-under-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.56" />
                                        <stop offset="52%" stop-color="{{skinPalette.deep}}" stop-opacity="0.22" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </linearGradient>
                                    <!-- Gentle decolletage-to-upper-pole feather mask (y=35.5..45.0) -->
                                    <linearGradient id="pt-flesh-breast-top-fade-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="35.5" x2="50" y2="45.0">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="100%" stop-color="#ffffff" />
                                    </linearGradient>
                                    <mask id="pt-flesh-breast-top-mask-{{@index}}" maskUnits="userSpaceOnUse" x="-9" y="34" width="118" height="88">
                                        <rect x="-9" y="35.5" width="118" height="86.5" fill="url(#pt-flesh-breast-top-fade-{{@index}})" />
                                    </mask>
                                    <!-- Zero-edge-opacity 3D Dome Volume Highlight (lifts breast forward WITHOUT dark perimeter ring!) -->
                                    <radialGradient id="pt-flesh-dome-{{@index}}" cx="48%" cy="46%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.hi}}" stop-opacity="0.88" />
                                        <stop offset="46%" stop-color="{{skinPalette.hi}}" stop-opacity="0.48" />
                                        <stop offset="80%" stop-color="{{skinPalette.base}}" stop-opacity="0.14" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Lower-Hemisphere Gravitational Form Shadow + Subtle Ribcage Reflected Bounce Light -->
                                    <linearGradient id="pt-flesh-under-shade-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                        <stop offset="32%" stop-color="{{skinPalette.warm}}" stop-opacity="0.24" />
                                        <stop offset="68%" stop-color="{{skinPalette.sub}}" stop-opacity="0.52" />
                                        <stop offset="90%" stop-color="{{skinPalette.deep}}" stop-opacity="0.66" />
                                        <stop offset="100%" stop-color="{{skinPalette.sub}}" stop-opacity="0.44" />
                                    </linearGradient>
                                    <!-- Radial Medial Cleavage Cushion Gradients (soft pillowy valley, zero vertical seam!) -->
                                    <radialGradient id="pt-flesh-cleav-l-{{@index}}" cx="98%" cy="56%" r="72%">
                                        <stop offset="0%" stop-color="{{skinPalette.deep}}" stop-opacity="0.48" />
                                        <stop offset="38%" stop-color="{{skinPalette.sub}}" stop-opacity="0.24" />
                                        <stop offset="74%" stop-color="{{skinPalette.warm}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-cleav-r-{{@index}}" cx="2%" cy="56%" r="72%">
                                        <stop offset="0%" stop-color="{{skinPalette.deep}}" stop-opacity="0.48" />
                                        <stop offset="38%" stop-color="{{skinPalette.sub}}" stop-opacity="0.24" />
                                        <stop offset="74%" stop-color="{{skinPalette.warm}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Soft Bottom-Only Inframammary Crease (0 opacity across top 36% -> un-outlined sides & cleavage!) -->
                                    <linearGradient id="pt-flesh-rim-grad-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0" />
                                        <stop offset="36%" stop-color="{{skinPalette.crease}}" stop-opacity="0.06" />
                                        <stop offset="74%" stop-color="{{skinPalette.crease}}" stop-opacity="0.42" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0.64" />
                                    </linearGradient>
                                    <!-- Tapered Tail of Spence / Anterior Axillary Crease -->
                                    <linearGradient id="pt-flesh-axilla-grad-{{@index}}" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.04" />
                                        <stop offset="48%" stop-color="{{skinPalette.crease}}" stop-opacity="0.26" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0" />
                                    </linearGradient>
                                    <radialGradient id="pt-flesh-sheen-{{@index}}" cx="50%" cy="46%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.50" />
                                        <stop offset="40%" stop-color="{{skinPalette.spec}}" stop-opacity="0.22" />
                                        <stop offset="74%" stop-color="{{skinPalette.hi}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.hi}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-blush-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.blush}}" stop-opacity="0.34" />
                                        <stop offset="55%" stop-color="{{skinPalette.blush}}" stop-opacity="0.14" />
                                        <stop offset="100%" stop-color="{{skinPalette.blush}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-areola-{{@index}}" cx="46%" cy="42%" r="52%">
                                        <stop offset="0%" stop-color="{{skinPalette.areolaHi}}" stop-opacity="0.94" />
                                        <stop offset="52%" stop-color="{{skinPalette.areolaBase}}" stop-opacity="0.88" />
                                        <stop offset="82%" stop-color="{{skinPalette.areolaEdge}}" stop-opacity="0.48" />
                                        <stop offset="100%" stop-color="{{skinPalette.areolaEdge}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-nipple-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="{{skinPalette.nippleHi}}" />
                                        <stop offset="42%" stop-color="{{skinPalette.nippleBase}}" />
                                        <stop offset="88%" stop-color="{{skinPalette.nippleDeep}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" />
                                    </radialGradient>
                                </defs>

                                <!-- Ambient glow backdrop -->
                                <ellipse cx="50" cy="64" rx="50" ry="50" fill="url(#pt-breast-aura-{{@index}})" />

                                <!-- X-RAY TORSO WIREFRAME (Graceful Shoulders, Relaxed Upper Arms & Waist) -->
                                <g class="pt-xray-only pt-no-hit">
                                    {{#if (isMascFrame stats)}}
                                    <path class="pt-torso-silhouette"
                                          d="M 39.8 7 C 39.8 13.4, 34.4 18.0, 16.4 21.2 C 3.8 23.4, -4.0 30.5, -5.0 44.5 C -5.6 58.0, -4.8 72.5, -3.6 85.5 C -2.6 95.0, -1.2 104.8, 0.4 115 L 17.0 115 C 15.8 104.8, 15.2 95.5, 15.4 85.5 C 15.6 73.0, 15.8 59.5, 15.0 46.2 Q 16.2 42.6, 17.6 46.2 C 19.0 61.5, 22.0 79.5, 23.0 95.0 C 23.4 103.5, 22.8 110.2, 22.2 115 L 77.8 115 C 77.2 110.2, 76.6 103.5, 77.0 95.0 C 78.0 79.5, 81.0 61.5, 82.4 46.2 Q 83.8 42.6, 85.0 46.2 C 84.2 59.5, 84.4 73.0, 84.6 85.5 C 84.8 95.5, 84.2 104.8, 83.0 115 L 99.6 115 C 101.2 104.8, 102.6 95.0, 103.6 85.5 C 104.8 72.5, 105.6 58.0, 105.0 44.5 C 104.0 30.5, 96.2 23.4, 83.6 21.2 C 65.6 18.0, 60.2 13.4, 60.2 7" />
                                    <path class="pt-torso-clavicle-shadow" d="M 13.5 25.8 Q 31.5 23.0 46.5 27.0 M 86.5 25.8 Q 68.5 23.0 53.5 27.0" />
                                    <path class="pt-torso-clavicle" d="M 13.5 24.8 Q 31.5 22.0 46.5 26.0 M 86.5 24.8 Q 68.5 22.0 53.5 26.0" />
                                    {{else}}
                                    <path class="pt-torso-silhouette"
                                          d="M 42.2 7 C 42.2 13.8, 37.8 18.8, 20.6 22.4 C 7.2 25.0, -2.4 32.2, -3.6 45.5 C -4.3 58.0, -3.6 72.0, -2.6 85.0 C -1.8 94.5, -0.6 104.5, 1.0 115 L 15.6 115 C 14.5 104.5, 13.9 95.5, 14.1 86.0 C 14.3 73.5, 14.7 60.0, 14.1 46.8 Q 15.1 43.2, 16.3 46.8 C 18.5 61.5, 26.0 80.0, 26.2 95.0 C 26.4 103.5, 21.6 110.2, 18.4 115 L 81.6 115 C 78.4 110.2, 73.6 103.5, 73.8 95.0 C 74.0 80.0, 81.5 61.5, 83.7 46.8 Q 84.9 43.2, 85.9 46.8 C 85.3 60.0, 85.7 73.5, 85.9 86.0 C 86.1 95.5, 85.5 104.5, 84.4 115 L 99.0 115 C 100.6 104.5, 101.8 94.5, 102.6 85.0 C 103.6 72.0, 104.3 58.0, 103.6 45.5 C 102.4 32.2, 92.8 25.0, 79.4 22.4 C 62.2 18.8, 57.8 13.8, 57.8 7" />
                                    <path class="pt-torso-clavicle-shadow" d="M 15.5 26.8 Q 32.5 23.2 46.5 27.6 M 84.5 26.8 Q 67.5 23.2 53.5 27.6" />
                                    <path class="pt-torso-clavicle" d="M 15.5 25.8 Q 32.5 22.2 46.5 26.6 M 84.5 25.8 Q 67.5 22.2 53.5 26.6" />
                                    {{/if}}
                                    <path d="M 46.5 26.6 Q 50 29 53.5 26.6" fill="none" stroke="rgba(255,220,235,0.22)" stroke-width="1" stroke-linecap="round" />
                                    <path class="pt-breast-cleavage" pointer-events="none" d="{{breastGeometry.cleavagePath}}" />
                                </g>

                                <!-- FLESH MODE: Fem Hourglass Waist & Hip Flare vs Masc Broad Shoulders, V-Taper Lats & Toned Upper Abs -->
                                <g class="pt-flesh-only pt-no-hit" mask="url(#pt-flesh-breast-mask-{{@index}})" clip-path="url(#pt-flesh-torso-body-clip-{{@index}})">
                                    {{#if (isMascFrame stats)}}
                                    <path d="M 39.8 4 C 39.8 12.2, 34.4 17.2, 16.4 20.6 C 3.8 23.0, -4.6 30.2, -5.6 44.5 C -6.2 58.0, -5.4 73.0, -4.1 86.5 C -3.0 96.5, -1.6 106.5, 0.2 119 L 17.4 119 C 16.2 106.5, 15.5 96.0, 15.7 85.0 C 15.9 72.5, 16.1 59.0, 15.2 46.2 Q 16.4 42.6, 17.8 46.2 C 19.2 61.5, 22.2 79.5, 23.2 95.0 C 23.6 104.0, 23.0 111.8, 22.2 119 L 77.8 119 C 77.0 111.8, 76.4 104.0, 76.8 95.0 C 77.8 79.5, 80.8 61.5, 82.2 46.2 Q 83.6 42.6, 84.8 46.2 C 83.9 59.0, 84.1 72.5, 84.3 85.0 C 84.5 96.0, 83.8 106.5, 82.6 119 L 99.8 119 C 101.6 106.5, 103.0 96.5, 104.1 86.5 C 105.4 73.0, 106.2 58.0, 105.6 44.5 C 104.6 30.2, 96.2 23.0, 83.6 20.6 C 65.6 17.2, 60.2 12.2, 60.2 4 Z"
                                          fill="url(#pt-flesh-chest-skin-{{@index}})" />
                                    <ellipse cx="5.8" cy="70" rx="11.8" ry="51" transform="rotate(-3.2 5.8 70)" fill="url(#pt-flesh-arm-cyl-{{@index}})" />
                                    <ellipse cx="94.2" cy="70" rx="11.8" ry="51" transform="rotate(3.2 94.2 70)" fill="url(#pt-flesh-arm-cyl-{{@index}})" />
                                    <ellipse cx="8.8" cy="30" rx="12.2" ry="11.0" fill="url(#pt-flesh-arm-cyl-{{@index}})" opacity="0.50" />
                                    <ellipse cx="91.2" cy="30" rx="12.2" ry="11.0" fill="url(#pt-flesh-arm-cyl-{{@index}})" opacity="0.50" />
                                    <ellipse cx="4.8" cy="37" rx="7.2" ry="11.5" fill="url(#pt-flesh-arm-spec-{{@index}})" />
                                    <ellipse cx="95.2" cy="37" rx="7.2" ry="11.5" fill="url(#pt-flesh-arm-spec-{{@index}})" />
                                    <ellipse cx="5.2" cy="70" rx="5.8" ry="27" transform="rotate(-3.2 5.2 70)" fill="url(#pt-flesh-arm-spec-{{@index}})" opacity="0.76" />
                                    <ellipse cx="94.8" cy="70" rx="5.8" ry="27" transform="rotate(3.2 94.8 70)" fill="url(#pt-flesh-arm-spec-{{@index}})" opacity="0.76" />
                                    <path d="M 39.8 4 C 39.8 12.2, 34.4 17.2, 16.4 20.6 C 3.8 23.0, -4.6 30.2, -5.6 44.5 C -6.2 58.0, -5.4 73.0, -4.1 86.5 C -3.0 96.5, -1.6 106.5, 0.2 119 L 17.4 119 C 16.2 106.5, 15.5 96.0, 15.7 85.0 C 15.9 72.5, 16.1 59.0, 15.2 46.2 Q 16.4 42.6, 17.8 46.2 C 19.2 61.5, 22.2 79.5, 23.2 95.0 C 23.6 104.0, 23.0 111.8, 22.2 119 L 77.8 119 C 77.0 111.8, 76.4 104.0, 76.8 95.0 C 77.8 79.5, 80.8 61.5, 82.2 46.2 Q 83.6 42.6, 84.8 46.2 C 83.9 59.0, 84.1 72.5, 84.3 85.0 C 84.5 96.0, 83.8 106.5, 82.6 119 L 99.8 119 C 101.6 106.5, 103.0 96.5, 104.1 86.5 C 105.4 73.0, 106.2 58.0, 105.6 44.5 C 104.6 30.2, 96.2 23.0, 83.6 20.6 C 65.6 17.2, 60.2 12.2, 60.2 4 Z"
                                          fill="url(#pt-flesh-chest-v-{{@index}})" />
                                    <ellipse cx="16.2" cy="42.2" rx="2.8" ry="7.6" transform="rotate(-10 16.2 42.2)" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.52" />
                                    <ellipse cx="83.8" cy="42.2" rx="2.8" ry="7.6" transform="rotate(10 83.8 42.2)" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.52" />
                                    <ellipse cx="50" cy="26.0" rx="6.8" ry="3.6" fill="url(#pt-flesh-hollow-{{@index}})" />
                                    <path d="M 42.0 8 Q 45.2 17.5 47.6 25.0 M 58.0 8 Q 54.8 17.5 52.4 25.0" fill="none" stroke="{{skinPalette.deep}}" stroke-opacity="0.20" stroke-width="2.1" stroke-linecap="round" />
                                    <path d="M 13.5 25.2 C 23.5 22.8 35 23.0 46.2 26.8 M 86.5 25.2 C 76.5 22.8 65 23.0 53.8 26.8" fill="none" stroke="{{skinPalette.deep}}" stroke-opacity="0.24" stroke-width="3.0" stroke-linecap="round" />
                                    <path d="M 13.5 23.7 C 23.5 21.3 35 21.5 46.2 25.3 M 86.5 23.7 C 76.5 21.3 65 21.5 53.8 25.3" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.34" stroke-width="1.6" stroke-linecap="round" />
                                    <!-- Athletic Linea Alba, Semilunaris & Defined Upper Rectus Abdominis -->
                                    <ellipse cx="50" cy="60" rx="3.5" ry="16" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.72" />
                                    <ellipse cx="50" cy="96" rx="2.6" ry="18" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.54" />
                                    <ellipse cx="34.5" cy="96" rx="3.2" ry="17" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.40" />
                                    <ellipse cx="65.5" cy="96" rx="3.2" ry="17" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.40" />
                                    <ellipse cx="42" cy="91" rx="6.2" ry="6.5" fill="url(#pt-flesh-dome-{{@index}})" opacity="0.24" />
                                    <ellipse cx="58" cy="91" rx="6.2" ry="6.5" fill="url(#pt-flesh-dome-{{@index}})" opacity="0.24" />
                                    <ellipse cx="42" cy="105" rx="6.2" ry="6.5" fill="url(#pt-flesh-dome-{{@index}})" opacity="0.20" />
                                    <ellipse cx="58" cy="105" rx="6.2" ry="6.5" fill="url(#pt-flesh-dome-{{@index}})" opacity="0.20" />
                                    <ellipse cx="50" cy="107" rx="1.25" ry="1.5" fill="{{skinPalette.deep}}" opacity="0.32" />
                                    {{else}}
                                    <path d="M 42.2 4 C 42.2 12.8, 37.8 18.5, 20.6 22.2 C 7.2 25.0, -3.0 32.2, -4.2 45.5 C -4.9 58.0, -4.2 72.0, -3.1 85.0 C -2.2 95.0, -1.0 105.5, 0.8 119 L 16.2 119 C 14.9 106.5, 14.1 96.5, 14.3 86.0 C 14.5 73.5, 14.9 60.0, 14.1 46.8 Q 15.1 43.2, 16.3 46.8 C 18.5 61.5, 26.0 80.0, 26.2 95.0 C 26.4 104.2, 21.0 111.8, 17.4 119 L 82.6 119 C 79.0 111.8, 73.6 104.2, 73.8 95.0 C 74.0 80.0, 81.5 61.5, 83.7 46.8 Q 84.9 43.2, 85.9 46.8 C 85.1 60.0, 85.5 73.5, 85.7 86.0 C 85.9 96.5, 85.1 106.5, 83.8 119 L 99.2 119 C 101.0 105.5, 102.2 95.0, 103.1 85.0 C 104.2 72.0, 104.9 58.0, 104.2 45.5 C 103.0 32.2, 92.8 25.0, 79.4 22.2 C 62.2 18.5, 57.8 12.8, 57.8 4 Z"
                                          fill="url(#pt-flesh-chest-skin-{{@index}})" />
                                    <!-- Continuous Full-Span 3D Arm Cylinders + Deltoid/Bicep Sheen (full warm arm width, zero overlap band!) -->
                                    <ellipse cx="6.2" cy="70" rx="10.8" ry="50" transform="rotate(-3.6 6.2 70)" fill="url(#pt-flesh-arm-cyl-{{@index}})" />
                                    <ellipse cx="93.8" cy="70" rx="10.8" ry="50" transform="rotate(3.6 93.8 70)" fill="url(#pt-flesh-arm-cyl-{{@index}})" />
                                    <ellipse cx="9.2" cy="31" rx="11.5" ry="10.5" fill="url(#pt-flesh-arm-cyl-{{@index}})" opacity="0.46" />
                                    <ellipse cx="90.8" cy="31" rx="11.5" ry="10.5" fill="url(#pt-flesh-arm-cyl-{{@index}})" opacity="0.46" />
                                    <ellipse cx="5.2" cy="38" rx="6.5" ry="10.5" fill="url(#pt-flesh-arm-spec-{{@index}})" />
                                    <ellipse cx="94.8" cy="38" rx="6.5" ry="10.5" fill="url(#pt-flesh-arm-spec-{{@index}})" />
                                    <ellipse cx="5.6" cy="70" rx="5.2" ry="26" transform="rotate(-3.5 5.6 70)" fill="url(#pt-flesh-arm-spec-{{@index}})" opacity="0.72" />
                                    <ellipse cx="94.4" cy="70" rx="5.2" ry="26" transform="rotate(3.5 94.4 70)" fill="url(#pt-flesh-arm-spec-{{@index}})" opacity="0.72" />
                                    <!-- Iliac / Upper-Hip Warmth Bloom accentuating feminine hourglass flare -->
                                    <ellipse cx="31" cy="109" rx="11" ry="10" fill="url(#pt-flesh-hip-bloom-{{@index}})" />
                                    <ellipse cx="69" cy="109" rx="11" ry="10" fill="url(#pt-flesh-hip-bloom-{{@index}})" />
                                    <path d="M 42.2 4 C 42.2 12.8, 37.8 18.5, 20.6 22.2 C 7.2 25.0, -3.0 32.2, -4.2 45.5 C -4.9 58.0, -4.2 72.0, -3.1 85.0 C -2.2 95.0, -1.0 105.5, 0.8 119 L 16.2 119 C 14.9 106.5, 14.1 96.5, 14.3 86.0 C 14.5 73.5, 14.9 60.0, 14.1 46.8 Q 15.1 43.2, 16.3 46.8 C 18.5 61.5, 26.0 80.0, 26.2 95.0 C 26.4 104.2, 21.0 111.8, 17.4 119 L 82.6 119 C 79.0 111.8, 73.6 104.2, 73.8 95.0 C 74.0 80.0, 81.5 61.5, 83.7 46.8 Q 84.9 43.2, 85.9 46.8 C 85.1 60.0, 85.5 73.5, 85.7 86.0 C 85.9 96.5, 85.1 106.5, 83.8 119 L 99.2 119 C 101.0 105.5, 102.2 95.0, 103.1 85.0 C 104.2 72.0, 104.9 58.0, 104.2 45.5 C 103.0 32.2, 92.8 25.0, 79.4 22.2 C 62.2 18.5, 57.8 12.8, 57.8 4 Z"
                                          fill="url(#pt-flesh-chest-v-{{@index}})" />
                                    <!-- Soft Deltopectoral / Axillary Hollow Cushions -->
                                    <ellipse cx="14.9" cy="42.5" rx="2.6" ry="7.4" transform="rotate(-11 14.9 42.5)" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.48" />
                                    <ellipse cx="85.1" cy="42.5" rx="2.6" ry="7.4" transform="rotate(11 85.1 42.5)" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.48" />
                                    <!-- Soft Suprasternal Hollow & Sternocleidomastoid Shading -->
                                    <ellipse cx="50" cy="26.8" rx="6.4" ry="3.5" fill="url(#pt-flesh-hollow-{{@index}})" />
                                    <path d="M 43.8 8 Q 46.1 17.5 48.0 25.5 M 56.2 8 Q 53.9 17.5 52.0 25.5" fill="none" stroke="{{skinPalette.deep}}" stroke-opacity="0.16" stroke-width="1.9" stroke-linecap="round" />
                                    <!-- Airbrushed S-Curved Clavicles -->
                                    <path d="M 15.5 26.8 C 24.5 23.8 35 23.6 46.2 27.5 M 84.5 26.8 C 75.5 23.8 65 23.6 53.8 27.5" fill="none" stroke="{{skinPalette.deep}}" stroke-opacity="0.20" stroke-width="2.8" stroke-linecap="round" />
                                    <path d="M 15.5 25.3 C 24.5 22.3 35 22.1 46.2 26.0 M 84.5 25.3 C 75.5 22.3 65 22.1 53.8 26.0" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.32" stroke-width="1.55" stroke-linecap="round" />
                                    <!-- Soft Sternal Hollow, Linea Alba Midriff, Delicate Navel Dimple & Oblique Waist-Indent Shading -->
                                    <ellipse cx="50" cy="60" rx="3.5" ry="16" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.70" />
                                    <ellipse cx="50" cy="94" rx="3.2" ry="15" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.34" />
                                    <ellipse cx="50" cy="105.5" rx="1.05" ry="1.75" fill="{{skinPalette.deep}}" opacity="0.24" />
                                    <ellipse cx="28.2" cy="92" rx="4.6" ry="14.5" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.28" />
                                    <ellipse cx="71.8" cy="92" rx="4.6" ry="14.5" fill="url(#pt-flesh-hollow-{{@index}})" opacity="0.28" />
                                    {{/if}}
                                </g>
                            </svg>
                            <svg class="pt-breast-svg" viewBox="-7 4 114 118" aria-hidden="true" focusable="false">

                                <!-- LEFT BREAST CHEST-ROOTED ELASTIC SOFT-BODY UNIT -->
                                <g class="pt-jiggle-part pt-breast-unit" data-pt-jiggle="breast-l" data-pt-origin="{{breastGeometry.pivotXLeft}} {{breastGeometry.pivotY}}" data-pt-mass="{{breastGeometry.mass}}" data-pt-cup-x="{{breastGeometry.cupX}}" data-pt-cup-y="{{breastGeometry.cupY}}">
                                    <!-- X-RAY CUTAWAY LAYER (Left Breast) -->
                                    <g class="pt-xray-only">
                                        <path class="pt-breast-fold" data-pt-role="xray-fold" d="{{breastGeometry.foldLeftPath}}" pointer-events="none" />
                                        <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.breastTip}}" mask="url(#pt-flesh-breast-top-mask-{{@index}})">
                                            <path class="pt-breast-vol-layer" data-pt-role="xray-vol" fill="url(#pt-breast-vol-l-{{@index}})" d="{{breastGeometry.pathLeft}}" />
                                        </g>
                                        <g clip-path="url(#pt-breast-clip-l-{{@index}})" pointer-events="none">
                                            <path class="pt-breast-duct {{#if (or stats.lactating (gt stats.breast_fullness_pct 50))}}active{{/if}}" data-pt-role="xray-duct" d="{{breastGeometry.ductLeftPath}}" />
                                            <path class="pt-breast-duct-flow" data-pt-role="xray-duct-flow" d="{{breastGeometry.ductLeftPath}}" />
                                            <rect class="pt-milk-liquid" fill="url(#pt-milk-grad-{{@index}})" x="0" y="{{breastGeometry.fillTop}}" width="52" height="{{breastGeometry.fillHeight}}" />
                                            {{#if (gt stats.breast_fullness_pct 0)}}
                                            <g class="pt-jiggle-fluid">
                                                <g class="pt-meniscus-slosh">
                                                    <ellipse cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.fillTop}}" rx="26" ry="2.6" fill="rgba(255,255,245,0.78)" />
                                                    <path d="M 6 {{breastGeometry.fillTop}} Q {{breastGeometry.apexXLeft}} {{breastGeometry.fillSurfaceMid}} 50 {{breastGeometry.fillTop}}"
                                                          fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="1.4" stroke-linecap="round" />
                                                </g>
                                            </g>
                                            {{/if}}
                                            <path data-pt-role="xray-under-shade" fill="url(#pt-under-shade-{{@index}})" d="{{breastGeometry.underShadeLeftPath}}" />
                                            <ellipse class="pt-breast-gloss" data-pt-role="xray-gloss" cx="{{breastGeometry.glossXLeft}}" cy="{{breastGeometry.glossY}}" rx="{{breastGeometry.glossRX}}" ry="{{breastGeometry.glossRY}}" fill="url(#pt-breast-shade-{{@index}})" />
                                            <path class="pt-breast-specular" data-pt-role="xray-specular" d="{{breastGeometry.specularLeftPath}}" />
                                        </g>
                                        <path class="pt-breast-outline {{#if stats.lactating}}lactating{{/if}}" data-pt-role="xray-contour" pointer-events="none" d="{{breastGeometry.contourLeftPath}}" />
                                    </g>

                                    <!-- FLESH MODE LAYER: World-Space Chest-Matched 3D Skin Breast (Left) -->
                                    <g class="pt-flesh-only">
                                        <path data-pt-role="flesh-cast" d="{{breastGeometry.fleshCastLeftPath}}" opacity="{{breastGeometry.fleshCastOpacity}}" fill="url(#pt-flesh-cast-under-{{@index}})" mask="url(#pt-flesh-breast-mask-{{@index}})" pointer-events="none" />
                                        <g mask="url(#pt-flesh-breast-top-mask-{{@index}})">
                                            <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.breastTip}}">
                                                <path data-pt-role="flesh-body-base" fill="url(#pt-flesh-chest-skin-{{@index}})" d="{{breastGeometry.fleshLeftPath}}" />
                                                <path data-pt-role="flesh-body-vert" fill="url(#pt-flesh-chest-v-{{@index}})" d="{{breastGeometry.fleshLeftPath}}" pointer-events="none" />
                                            </g>
                                            <g clip-path="url(#pt-flesh-breast-clip-l-{{@index}})" pointer-events="none">
                                                <ellipse data-pt-role="flesh-dome" cx="{{breastGeometry.fleshDomeXLeft}}" cy="{{breastGeometry.fleshDomeY}}" rx="{{breastGeometry.fleshDomeRX}}" ry="{{breastGeometry.fleshDomeRY}}" fill="url(#pt-flesh-dome-{{@index}})" />
                                                <path class="pt-flesh-subcut-vein {{#if (or stats.lactating (gt stats.breast_fullness_pct 55))}}is-engorged{{/if}}" data-pt-role="flesh-vein" d="{{breastGeometry.fleshVeinLeftPath}}" />
                                                <ellipse class="pt-flesh-arousal-blush" data-pt-role="flesh-blush" cx="{{breastGeometry.fleshApexXLeft}}" cy="{{breastGeometry.fleshAreolaY}}" rx="{{multiply breastGeometry.fleshAreolaRX 2.2}}" ry="{{multiply breastGeometry.fleshAreolaRY 2.1}}" fill="url(#pt-flesh-blush-{{@index}})" />
                                                <path data-pt-role="flesh-cleavage-shade" d="{{breastGeometry.fleshCleavageLeftPath}}" opacity="{{breastGeometry.fleshCleavageOpacity}}" fill="url(#pt-flesh-cleav-l-{{@index}})" />
                                                <path data-pt-role="flesh-under-shade" d="{{breastGeometry.fleshUnderShadeLeftPath}}" fill="url(#pt-flesh-under-shade-{{@index}})" />
                                                <ellipse data-pt-role="flesh-sheen" cx="{{breastGeometry.fleshSheenXLeft}}" cy="{{breastGeometry.fleshSheenY}}" rx="{{breastGeometry.fleshSheenRX}}" ry="{{breastGeometry.fleshSheenRY}}" opacity="{{breastGeometry.fleshSheenOpacity}}" fill="url(#pt-flesh-sheen-{{@index}})" />
                                            </g>
                                        </g>
                                        <path data-pt-role="flesh-rim" d="{{breastGeometry.fleshRimLeftPath}}" fill="none" stroke="url(#pt-flesh-rim-grad-{{@index}})" stroke-width="1.2" stroke-linecap="round" pointer-events="none" />
                                        <path data-pt-role="flesh-axilla" d="{{breastGeometry.fleshAxillaLeftPath}}" fill="none" stroke="url(#pt-flesh-axilla-grad-{{@index}})" stroke-width="1.15" stroke-linecap="round" pointer-events="none" />
                                    </g>

                                    <g class="pt-jiggle-tip">
                                        <g class="pt-xray-only" data-pt-action="pulse-breast" data-pt-tip="{{physiology.nippleTip}}">
                                            <circle class="pt-areola {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.areolaR}}" fill="url(#pt-areola-grad-{{@index}})" />
                                            <ellipse cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.nippleShadowY}}" rx="{{breastGeometry.nippleR}}" ry="1.8" fill="rgba(22,4,14,0.48)" />
                                            <circle class="pt-nipple {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXLeft}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.nippleR}}" fill="url(#pt-nipple-grad-{{@index}})" />
                                            <circle cx="{{breastGeometry.nippleHighlightXLeft}}" cy="{{breastGeometry.nippleHighlightY}}" r="0.95" fill="rgba(255,248,252,0.82)" />
                                            {{#if (and stats.lactating (gt stats.breast_fullness_pct 15))}}
                                            <g class="pt-milk-drip">
                                                <path d="M {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} C {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} {{add breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 3.2}} {{add breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{add breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 5.6}} {{add breastGeometry.apexXLeft 1}} {{add breastGeometry.milkDropY 6.4}} {{breastGeometry.apexXLeft}} {{add breastGeometry.milkDropY 6.4}} C {{subtract breastGeometry.apexXLeft 1}} {{add breastGeometry.milkDropY 6.4}} {{subtract breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 5.6}} {{subtract breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{subtract breastGeometry.apexXLeft 1.9}} {{add breastGeometry.milkDropY 3.2}} {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} {{breastGeometry.apexXLeft}} {{breastGeometry.milkDropY}} Z" fill="rgba(255,252,238,0.95)" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <g class="pt-flesh-only" data-pt-action="pulse-breast" data-pt-tip="{{physiology.nippleTip}}">
                                            <ellipse class="pt-areola {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.fleshApexXLeft}}" cy="{{breastGeometry.fleshAreolaY}}" rx="{{multiply breastGeometry.fleshAreolaRX 1.08}}" ry="{{multiply breastGeometry.fleshAreolaRY 1.08}}" fill="url(#pt-flesh-areola-{{@index}})" />
                                            <circle cx="{{subtract breastGeometry.fleshApexXLeft (multiply breastGeometry.fleshAreolaRX 0.56)}}" cy="{{subtract breastGeometry.fleshAreolaY (multiply breastGeometry.fleshAreolaRY 0.34)}}" r="0.38" fill="{{skinPalette.areolaHi}}" opacity="0.46" />
                                            <circle cx="{{add breastGeometry.fleshApexXLeft (multiply breastGeometry.fleshAreolaRX 0.52)}}" cy="{{subtract breastGeometry.fleshAreolaY (multiply breastGeometry.fleshAreolaRY 0.38)}}" r="0.35" fill="{{skinPalette.areolaHi}}" opacity="0.40" />
                                            <circle cx="{{subtract breastGeometry.fleshApexXLeft (multiply breastGeometry.fleshAreolaRX 0.46)}}" cy="{{add breastGeometry.fleshAreolaY (multiply breastGeometry.fleshAreolaRY 0.44)}}" r="0.36" fill="{{skinPalette.areolaHi}}" opacity="0.38" />
                                            <ellipse cx="{{breastGeometry.fleshApexXLeft}}" cy="{{add breastGeometry.fleshAreolaY (multiply breastGeometry.nippleR 0.52)}}" rx="{{multiply breastGeometry.nippleR 1.05}}" ry="1.5" fill="{{skinPalette.crease}}" opacity="0.48" />
                                            <circle class="pt-nipple {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.fleshApexXLeft}}" cy="{{breastGeometry.fleshAreolaY}}" r="{{breastGeometry.nippleR}}" fill="url(#pt-flesh-nipple-{{@index}})" />
                                            <circle cx="{{breastGeometry.fleshNippleHighlightXLeft}}" cy="{{breastGeometry.fleshNippleHighlightY}}" r="0.72" fill="{{skinPalette.spec}}" opacity="0.68" />
                                            {{#if (and stats.lactating (gt stats.breast_fullness_pct 15))}}
                                            <g class="pt-milk-drip">
                                                <path d="M {{breastGeometry.fleshApexXLeft}} {{breastGeometry.fleshMilkDropY}} C {{breastGeometry.fleshApexXLeft}} {{breastGeometry.fleshMilkDropY}} {{add breastGeometry.fleshApexXLeft 1.9}} {{add breastGeometry.fleshMilkDropY 3.2}} {{add breastGeometry.fleshApexXLeft 1.9}} {{add breastGeometry.fleshMilkDropY 4.5}} C {{add breastGeometry.fleshApexXLeft 1.9}} {{add breastGeometry.fleshMilkDropY 5.6}} {{add breastGeometry.fleshApexXLeft 1}} {{add breastGeometry.fleshMilkDropY 6.4}} {{breastGeometry.fleshApexXLeft}} {{add breastGeometry.fleshMilkDropY 6.4}} C {{subtract breastGeometry.fleshApexXLeft 1}} {{add breastGeometry.fleshMilkDropY 6.4}} {{subtract breastGeometry.fleshApexXLeft 1.9}} {{add breastGeometry.fleshMilkDropY 5.6}} {{subtract breastGeometry.fleshApexXLeft 1.9}} {{add breastGeometry.fleshMilkDropY 4.5}} C {{subtract breastGeometry.fleshApexXLeft 1.9}} {{add breastGeometry.fleshMilkDropY 3.2}} {{breastGeometry.fleshApexXLeft}} {{breastGeometry.fleshMilkDropY}} {{breastGeometry.fleshApexXLeft}} {{breastGeometry.fleshMilkDropY}} Z" fill="rgba(255,252,238,0.95)" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <circle class="pt-haptic-ring pt-haptic-ring-breast pt-haptic-ring-oxytocin" cx="{{breastGeometry.fleshApexXLeft}}" cy="{{breastGeometry.fleshAreolaY}}" r="7" />
                                        <!-- Easter Egg: Repeated-Pull Nipple Milk Leak & Expressing Letdown Streams (Left) -->
                                        <g class="pt-easter-milk pt-easter-milk-l" transform="translate({{breastGeometry.apexXLeft}}, {{breastGeometry.milkDropY}})" pointer-events="none">
                                            <path d="M -2.1 -2.1 Q 0 0.0 2.1 -2.1 Q 0 -0.95 -2.1 -2.1 Z" fill="rgba(255,253,244,0.97)" stroke="rgba(165,112,88,0.28)" stroke-width="0.28" />
                                            <path d="M -1.2 -1.6 Q 0 -0.7 1.2 -1.6" fill="none" stroke="#ffffff" stroke-width="0.68" stroke-linecap="round" />
                                            <path class="pt-easter-milk-thread" d="M -0.62 -1.4 Q 0 2.8 0 6.8 Q 0 2.8 0.62 -1.4 Z" fill="rgba(255,252,238,0.93)" stroke="rgba(165,112,88,0.22)" stroke-width="0.24" />
                                            <g class="pt-easter-milk-drop-a">
                                                <path d="M 0 0 C 0 0 2.08 3.1 2.08 4.5 C 2.08 5.65 1.14 6.5 0 6.5 C -1.14 6.5 -2.08 5.65 -2.08 4.5 C -2.08 3.1 0 0 0 0 Z" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.30)" stroke-width="0.28" />
                                                <circle cx="-0.65" cy="3.9" r="0.60" fill="#ffffff" />
                                            </g>
                                            <g class="pt-easter-milk-drop-b">
                                                <path d="M 0.35 0.4 C 0.35 0.4 1.98 2.9 1.98 4.0 C 1.98 4.95 1.24 5.68 0.35 5.68 C -0.54 5.68 -1.28 4.95 -1.28 4.0 C -1.28 2.9 0.35 0.4 0.35 0.4 Z" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.28)" stroke-width="0.26" />
                                                <circle cx="-0.15" cy="3.6" r="0.48" fill="#ffffff" />
                                            </g>
                                            <g class="pt-easter-milk-spray">
                                                <circle class="pt-milk-pore-flash" cx="0" cy="-1.7" r="2.8" fill="url(#pt-milk-pore-flash-{{@index}})" />
                                                <path class="pt-milk-stream-sheath pt-milk-stream-1" pathLength="100" stroke-width="2.75" d="M -0.45 -1.85 C -4.8 0.9 -9.8 8.2 -13.8 20.6" />
                                                <path class="pt-milk-stream-arc pt-milk-stream-1" pathLength="100" stroke-width="1.85" d="M -0.45 -1.85 C -4.8 0.9 -9.8 8.2 -13.8 20.6" />
                                                <path class="pt-milk-stream-core pt-milk-stream-1" pathLength="100" stroke-width="0.82" d="M -0.45 -1.85 C -4.8 0.9 -9.8 8.2 -13.8 20.6" />
                                                <path class="pt-milk-stream-sheath pt-milk-stream-2" pathLength="100" stroke-width="2.35" d="M 0.40 -1.80 C 3.4 1.6 6.8 8.8 9.6 20.8" />
                                                <path class="pt-milk-stream-arc pt-milk-stream-2" pathLength="100" stroke-width="1.55" d="M 0.40 -1.80 C 3.4 1.6 6.8 8.8 9.6 20.8" />
                                                <path class="pt-milk-stream-core pt-milk-stream-2" pathLength="100" stroke-width="0.72" d="M 0.40 -1.80 C 3.4 1.6 6.8 8.8 9.6 20.8" />
                                                <path class="pt-milk-stream-sheath pt-milk-stream-3" pathLength="100" stroke-width="1.85" d="M -0.15 -2.05 C -2.4 -4.6 -6.6 -0.8 -9.2 14.2" />
                                                <path class="pt-milk-stream-core pt-milk-stream-3" pathLength="100" stroke-width="1.10" d="M -0.15 -2.05 C -2.4 -4.6 -6.6 -0.8 -9.2 14.2" />
                                                <g class="pt-milk-spray-pearl-1">
                                                    <circle cx="-0.45" cy="-1.65" r="1.32" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.28)" stroke-width="0.26" />
                                                    <circle cx="-0.82" cy="-2.02" r="0.44" fill="#ffffff" />
                                                </g>
                                                <g class="pt-milk-spray-pearl-2">
                                                    <circle cx="0.40" cy="-1.65" r="1.12" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.28)" stroke-width="0.24" />
                                                    <circle cx="0.08" cy="-1.98" r="0.38" fill="#ffffff" />
                                                </g>
                                                <g class="pt-milk-spray-pearl-3">
                                                    <circle cx="-0.15" cy="-1.95" r="0.92" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.26)" stroke-width="0.22" />
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>

                                <!-- RIGHT BREAST CHEST-ROOTED ELASTIC SOFT-BODY UNIT -->
                                <g class="pt-jiggle-part pt-breast-unit" data-pt-jiggle="breast-r" data-pt-origin="{{breastGeometry.pivotXRight}} {{breastGeometry.pivotY}}" data-pt-mass="{{breastGeometry.mass}}" data-pt-cup-x="{{breastGeometry.cupX}}" data-pt-cup-y="{{breastGeometry.cupY}}">
                                    <!-- X-RAY CUTAWAY LAYER (Right Breast) -->
                                    <g class="pt-xray-only">
                                        <path class="pt-breast-fold" data-pt-role="xray-fold" d="{{breastGeometry.foldRightPath}}" pointer-events="none" />
                                        <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.breastTip}}" mask="url(#pt-flesh-breast-top-mask-{{@index}})">
                                            <path class="pt-breast-vol-layer" data-pt-role="xray-vol" fill="url(#pt-breast-vol-r-{{@index}})" d="{{breastGeometry.pathRight}}" />
                                        </g>
                                        <g clip-path="url(#pt-breast-clip-r-{{@index}})" pointer-events="none">
                                            <path class="pt-breast-duct {{#if (or stats.lactating (gt stats.breast_fullness_pct 50))}}active{{/if}}" data-pt-role="xray-duct" d="{{breastGeometry.ductRightPath}}" />
                                            <path class="pt-breast-duct-flow" data-pt-role="xray-duct-flow" d="{{breastGeometry.ductRightPath}}" />
                                            <rect class="pt-milk-liquid" fill="url(#pt-milk-grad-{{@index}})" x="48" y="{{breastGeometry.fillTop}}" width="52" height="{{breastGeometry.fillHeight}}" />
                                            {{#if (gt stats.breast_fullness_pct 0)}}
                                            <g class="pt-jiggle-fluid">
                                                <g class="pt-meniscus-slosh">
                                                    <ellipse cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.fillTop}}" rx="26" ry="2.6" fill="rgba(255,255,245,0.78)" />
                                                    <path d="M 50 {{breastGeometry.fillTop}} Q {{breastGeometry.apexXRight}} {{breastGeometry.fillSurfaceMid}} 94 {{breastGeometry.fillTop}}"
                                                          fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="1.4" stroke-linecap="round" />
                                                </g>
                                            </g>
                                            {{/if}}
                                            <path data-pt-role="xray-under-shade" fill="url(#pt-under-shade-{{@index}})" d="{{breastGeometry.underShadeRightPath}}" />
                                            <ellipse class="pt-breast-gloss" data-pt-role="xray-gloss" cx="{{breastGeometry.glossXRight}}" cy="{{breastGeometry.glossY}}" rx="{{breastGeometry.glossRX}}" ry="{{breastGeometry.glossRY}}" fill="url(#pt-breast-shade-{{@index}})" />
                                            <path class="pt-breast-specular" data-pt-role="xray-specular" d="{{breastGeometry.specularRightPath}}" />
                                        </g>
                                        <path class="pt-breast-outline {{#if stats.lactating}}lactating{{/if}}" data-pt-role="xray-contour" pointer-events="none" d="{{breastGeometry.contourRightPath}}" />
                                    </g>

                                    <!-- FLESH MODE LAYER: World-Space Chest-Matched 3D Skin Breast (Right) -->
                                    <g class="pt-flesh-only">
                                        <path data-pt-role="flesh-cast" d="{{breastGeometry.fleshCastRightPath}}" opacity="{{breastGeometry.fleshCastOpacity}}" fill="url(#pt-flesh-cast-under-{{@index}})" mask="url(#pt-flesh-breast-mask-{{@index}})" pointer-events="none" />
                                        <g mask="url(#pt-flesh-breast-top-mask-{{@index}})">
                                            <g data-pt-action="pulse-breast" data-pt-tip="{{physiology.breastTip}}">
                                                <path data-pt-role="flesh-body-base" fill="url(#pt-flesh-chest-skin-{{@index}})" d="{{breastGeometry.fleshRightPath}}" />
                                                <path data-pt-role="flesh-body-vert" fill="url(#pt-flesh-chest-v-{{@index}})" d="{{breastGeometry.fleshRightPath}}" pointer-events="none" />
                                            </g>
                                            <g clip-path="url(#pt-flesh-breast-clip-r-{{@index}})" pointer-events="none">
                                                <ellipse data-pt-role="flesh-dome" cx="{{breastGeometry.fleshDomeXRight}}" cy="{{breastGeometry.fleshDomeY}}" rx="{{breastGeometry.fleshDomeRX}}" ry="{{breastGeometry.fleshDomeRY}}" fill="url(#pt-flesh-dome-{{@index}})" />
                                                <path class="pt-flesh-subcut-vein {{#if (or stats.lactating (gt stats.breast_fullness_pct 55))}}is-engorged{{/if}}" data-pt-role="flesh-vein" d="{{breastGeometry.fleshVeinRightPath}}" />
                                                <ellipse class="pt-flesh-arousal-blush" data-pt-role="flesh-blush" cx="{{breastGeometry.fleshApexXRight}}" cy="{{breastGeometry.fleshAreolaY}}" rx="{{multiply breastGeometry.fleshAreolaRX 2.2}}" ry="{{multiply breastGeometry.fleshAreolaRY 2.1}}" fill="url(#pt-flesh-blush-{{@index}})" />
                                                <path data-pt-role="flesh-cleavage-shade" d="{{breastGeometry.fleshCleavageRightPath}}" opacity="{{breastGeometry.fleshCleavageOpacity}}" fill="url(#pt-flesh-cleav-r-{{@index}})" />
                                                <path data-pt-role="flesh-under-shade" d="{{breastGeometry.fleshUnderShadeRightPath}}" fill="url(#pt-flesh-under-shade-{{@index}})" />
                                                <ellipse data-pt-role="flesh-sheen" cx="{{breastGeometry.fleshSheenXRight}}" cy="{{breastGeometry.fleshSheenY}}" rx="{{breastGeometry.fleshSheenRX}}" ry="{{breastGeometry.fleshSheenRY}}" opacity="{{breastGeometry.fleshSheenOpacity}}" fill="url(#pt-flesh-sheen-{{@index}})" />
                                            </g>
                                        </g>
                                        <path data-pt-role="flesh-rim" d="{{breastGeometry.fleshRimRightPath}}" fill="none" stroke="url(#pt-flesh-rim-grad-{{@index}})" stroke-width="1.2" stroke-linecap="round" pointer-events="none" />
                                        <path data-pt-role="flesh-axilla" d="{{breastGeometry.fleshAxillaRightPath}}" fill="none" stroke="url(#pt-flesh-axilla-grad-{{@index}})" stroke-width="1.15" stroke-linecap="round" pointer-events="none" />
                                    </g>

                                    <g class="pt-jiggle-tip">
                                        <g class="pt-xray-only" data-pt-action="pulse-breast" data-pt-tip="{{physiology.nippleTip}}">
                                            <circle class="pt-areola {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.areolaR}}" fill="url(#pt-areola-grad-{{@index}})" />
                                            <ellipse cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.nippleShadowY}}" rx="{{breastGeometry.nippleR}}" ry="1.8" fill="rgba(22,4,14,0.48)" />
                                            <circle class="pt-nipple {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.apexXRight}}" cy="{{breastGeometry.areolaY}}" r="{{breastGeometry.nippleR}}" fill="url(#pt-nipple-grad-{{@index}})" />
                                            <circle cx="{{breastGeometry.nippleHighlightXRight}}" cy="{{breastGeometry.nippleHighlightY}}" r="0.95" fill="rgba(255,248,252,0.82)" />
                                            {{#if (and stats.lactating (gt stats.breast_fullness_pct 15))}}
                                            <g class="pt-milk-drip" style="animation-delay: 1.1s;">
                                                <path d="M {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} C {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} {{add breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 3.2}} {{add breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{add breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 5.6}} {{add breastGeometry.apexXRight 1}} {{add breastGeometry.milkDropY 6.4}} {{breastGeometry.apexXRight}} {{add breastGeometry.milkDropY 6.4}} C {{subtract breastGeometry.apexXRight 1}} {{add breastGeometry.milkDropY 6.4}} {{subtract breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 5.6}} {{subtract breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 4.5}} C {{subtract breastGeometry.apexXRight 1.9}} {{add breastGeometry.milkDropY 3.2}} {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} {{breastGeometry.apexXRight}} {{breastGeometry.milkDropY}} Z" fill="rgba(255,252,238,0.95)" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <g class="pt-flesh-only" data-pt-action="pulse-breast" data-pt-tip="{{physiology.nippleTip}}">
                                            <ellipse class="pt-areola {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.fleshApexXRight}}" cy="{{breastGeometry.fleshAreolaY}}" rx="{{multiply breastGeometry.fleshAreolaRX 1.08}}" ry="{{multiply breastGeometry.fleshAreolaRY 1.08}}" fill="url(#pt-flesh-areola-{{@index}})" />
                                            <circle cx="{{subtract breastGeometry.fleshApexXRight (multiply breastGeometry.fleshAreolaRX 0.52)}}" cy="{{subtract breastGeometry.fleshAreolaY (multiply breastGeometry.fleshAreolaRY 0.38)}}" r="0.35" fill="{{skinPalette.areolaHi}}" opacity="0.40" />
                                            <circle cx="{{add breastGeometry.fleshApexXRight (multiply breastGeometry.fleshAreolaRX 0.56)}}" cy="{{subtract breastGeometry.fleshAreolaY (multiply breastGeometry.fleshAreolaRY 0.34)}}" r="0.38" fill="{{skinPalette.areolaHi}}" opacity="0.46" />
                                            <circle cx="{{add breastGeometry.fleshApexXRight (multiply breastGeometry.fleshAreolaRX 0.46)}}" cy="{{add breastGeometry.fleshAreolaY (multiply breastGeometry.fleshAreolaRY 0.44)}}" r="0.36" fill="{{skinPalette.areolaHi}}" opacity="0.38" />
                                            <ellipse cx="{{breastGeometry.fleshApexXRight}}" cy="{{add breastGeometry.fleshAreolaY (multiply breastGeometry.nippleR 0.52)}}" rx="{{multiply breastGeometry.nippleR 1.05}}" ry="1.5" fill="{{skinPalette.crease}}" opacity="0.48" />
                                            <circle class="pt-nipple {{#if (gt stats.nipple_sensitivity_pct 60)}}engorged{{/if}}" cx="{{breastGeometry.fleshApexXRight}}" cy="{{breastGeometry.fleshAreolaY}}" r="{{breastGeometry.nippleR}}" fill="url(#pt-flesh-nipple-{{@index}})" />
                                            <circle cx="{{breastGeometry.fleshNippleHighlightXRight}}" cy="{{breastGeometry.fleshNippleHighlightY}}" r="0.72" fill="{{skinPalette.spec}}" opacity="0.68" />
                                            {{#if (and stats.lactating (gt stats.breast_fullness_pct 15))}}
                                            <g class="pt-milk-drip" style="animation-delay: 1.1s;">
                                                <path d="M {{breastGeometry.fleshApexXRight}} {{breastGeometry.fleshMilkDropY}} C {{breastGeometry.fleshApexXRight}} {{breastGeometry.fleshMilkDropY}} {{add breastGeometry.fleshApexXRight 1.9}} {{add breastGeometry.fleshMilkDropY 3.2}} {{add breastGeometry.fleshApexXRight 1.9}} {{add breastGeometry.fleshMilkDropY 4.5}} C {{add breastGeometry.fleshApexXRight 1.9}} {{add breastGeometry.fleshMilkDropY 5.6}} {{add breastGeometry.fleshApexXRight 1}} {{add breastGeometry.fleshMilkDropY 6.4}} {{breastGeometry.fleshApexXRight}} {{add breastGeometry.fleshMilkDropY 6.4}} C {{subtract breastGeometry.fleshApexXRight 1}} {{add breastGeometry.fleshMilkDropY 6.4}} {{subtract breastGeometry.fleshApexXRight 1.9}} {{add breastGeometry.fleshMilkDropY 5.6}} {{subtract breastGeometry.fleshApexXRight 1.9}} {{add breastGeometry.fleshMilkDropY 4.5}} C {{subtract breastGeometry.fleshApexXRight 1.9}} {{add breastGeometry.fleshMilkDropY 3.2}} {{breastGeometry.fleshApexXRight}} {{breastGeometry.fleshMilkDropY}} {{breastGeometry.fleshApexXRight}} {{breastGeometry.fleshMilkDropY}} Z" fill="rgba(255,252,238,0.95)" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <circle class="pt-haptic-ring pt-haptic-ring-breast pt-haptic-ring-oxytocin" cx="{{breastGeometry.fleshApexXRight}}" cy="{{breastGeometry.fleshAreolaY}}" r="7" />
                                        <!-- Easter Egg: Repeated-Pull Nipple Milk Leak & Expressing Letdown Streams (Right) -->
                                        <g class="pt-easter-milk pt-easter-milk-r" transform="translate({{breastGeometry.apexXRight}}, {{breastGeometry.milkDropY}})" pointer-events="none">
                                            <path d="M -2.1 -2.1 Q 0 0.0 2.1 -2.1 Q 0 -0.95 -2.1 -2.1 Z" fill="rgba(255,253,244,0.97)" stroke="rgba(165,112,88,0.28)" stroke-width="0.28" />
                                            <path d="M -1.2 -1.6 Q 0 -0.7 1.2 -1.6" fill="none" stroke="#ffffff" stroke-width="0.68" stroke-linecap="round" />
                                            <path class="pt-easter-milk-thread" d="M -0.62 -1.4 Q 0 2.8 0 6.8 Q 0 2.8 0.62 -1.4 Z" fill="rgba(255,252,238,0.93)" stroke="rgba(165,112,88,0.22)" stroke-width="0.24" />
                                            <g class="pt-easter-milk-drop-a">
                                                <path d="M 0 0 C 0 0 2.08 3.1 2.08 4.5 C 2.08 5.65 1.14 6.5 0 6.5 C -1.14 6.5 -2.08 5.65 -2.08 4.5 C -2.08 3.1 0 0 0 0 Z" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.30)" stroke-width="0.28" />
                                                <circle cx="-0.65" cy="3.9" r="0.60" fill="#ffffff" />
                                            </g>
                                            <g class="pt-easter-milk-drop-b">
                                                <path d="M -0.35 0.4 C -0.35 0.4 1.28 2.9 1.28 4.0 C 1.28 4.95 0.54 5.68 -0.35 5.68 C -1.24 5.68 -1.98 4.95 -1.98 4.0 C -1.98 2.9 -0.35 0.4 -0.35 0.4 Z" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.28)" stroke-width="0.26" />
                                                <circle cx="-0.85" cy="3.6" r="0.48" fill="#ffffff" />
                                            </g>
                                            <g class="pt-easter-milk-spray" transform="scale(-1, 1)">
                                                <circle class="pt-milk-pore-flash" cx="0" cy="-1.7" r="2.8" fill="url(#pt-milk-pore-flash-{{@index}})" />
                                                <path class="pt-milk-stream-sheath pt-milk-stream-1" pathLength="100" stroke-width="2.75" d="M -0.45 -1.85 C -4.8 0.9 -9.8 8.2 -13.8 20.6" />
                                                <path class="pt-milk-stream-arc pt-milk-stream-1" pathLength="100" stroke-width="1.85" d="M -0.45 -1.85 C -4.8 0.9 -9.8 8.2 -13.8 20.6" />
                                                <path class="pt-milk-stream-core pt-milk-stream-1" pathLength="100" stroke-width="0.82" d="M -0.45 -1.85 C -4.8 0.9 -9.8 8.2 -13.8 20.6" />
                                                <path class="pt-milk-stream-sheath pt-milk-stream-2" pathLength="100" stroke-width="2.35" d="M 0.40 -1.80 C 3.4 1.6 6.8 8.8 9.6 20.8" />
                                                <path class="pt-milk-stream-arc pt-milk-stream-2" pathLength="100" stroke-width="1.55" d="M 0.40 -1.80 C 3.4 1.6 6.8 8.8 9.6 20.8" />
                                                <path class="pt-milk-stream-core pt-milk-stream-2" pathLength="100" stroke-width="0.72" d="M 0.40 -1.80 C 3.4 1.6 6.8 8.8 9.6 20.8" />
                                                <path class="pt-milk-stream-sheath pt-milk-stream-3" pathLength="100" stroke-width="1.85" d="M -0.15 -2.05 C -2.4 -4.6 -6.6 -0.8 -9.2 14.2" />
                                                <path class="pt-milk-stream-core pt-milk-stream-3" pathLength="100" stroke-width="1.10" d="M -0.15 -2.05 C -2.4 -4.6 -6.6 -0.8 -9.2 14.2" />
                                                <g class="pt-milk-spray-pearl-1">
                                                    <circle cx="-0.45" cy="-1.65" r="1.32" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.28)" stroke-width="0.26" />
                                                    <circle cx="-0.82" cy="-2.02" r="0.44" fill="#ffffff" />
                                                </g>
                                                <g class="pt-milk-spray-pearl-2">
                                                    <circle cx="0.40" cy="-1.65" r="1.12" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.28)" stroke-width="0.24" />
                                                    <circle cx="0.08" cy="-1.98" r="0.38" fill="#ffffff" />
                                                </g>
                                                <g class="pt-milk-spray-pearl-3">
                                                    <circle cx="-0.15" cy="-1.95" r="0.92" fill="url(#pt-milk-drop-grad-{{@index}})" stroke="rgba(165,112,88,0.26)" stroke-width="0.22" />
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <circle class="pt-touch-ripple" cx="50" cy="64" r="7.5" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>
                                    Lactation
                                    {{#if breastGeometry.cupLabel}}<span class="pt-cup-tag">{{breastGeometry.cupLabel}}</span>{{/if}}
                                </h4>
                                {{#if stats.lactating}}
                                    <span class="pt-risk-badge risk-preg">Lactating</span>
                                {{else if (gt stats.breast_fullness_pct 70)}}
                                    <span class="pt-risk-badge risk-med">Engorged</span>
                                {{else if (gt stats.breast_fullness_pct 30)}}
                                    <span class="pt-risk-badge risk-low">Building</span>
                                {{else}}
                                    <span class="pt-risk-badge risk-unknown">Dry</span>
                                {{/if}}
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Milk</span>
                                    <span class="pt-bio-value">
                                        {{#if stats.milk_capacity_ml}}{{stats.milk_ml}} / {{stats.milk_capacity_ml}} ml{{else}}\u2014{{/if}}
                                    </span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{milkPercent stats}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.breast_fullness_pct}}%</span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{clampPercent stats.breast_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Nipple</span>
                                    <span class="pt-bio-value">{{clampPercent stats.nipple_sensitivity_pct}}%</span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{clampPercent stats.nipple_sensitivity_pct}}%"></div></div>
                            </div>
                        </div>
                    </div>
                    {{/if}}

                {{#if (hasFertilityTracking stats)}}
                <!-- WOMB, OVARIES, CERVIX & VAGINAL CANAL -->
                <div class="pt-bio-zone pt-zone-womb {{#if physiology.isOvulating}}is-ovulating{{/if}} {{#if physiology.isFertileMucus}}is-fertile{{/if}} {{#if physiology.isVagPenetrated}}is-penetrated{{/if}} {{#if physiology.isCervixKissed}}is-cervix-kissed{{/if}} {{#if physiology.isWombBreached}}is-breaching{{/if}} {{#if physiology.evtWombFillSurge}}evt-fill-surge{{/if}} {{#if physiology.evtVagThrustIn}}evt-thrust-in{{/if}} {{#if physiology.evtConceivedNow}}evt-conceived-now{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-artwork pt-womb-vessel" style="--cycle-accent: {{#if (eq (cycleStage stats) "ovulation")}}var(--cy-ovu){{else if (eq (cycleStage stats) "menstruation")}}var(--cy-men){{else if (eq (cycleStage stats) "follicular")}}var(--cy-fol){{else if (eq (cycleStage stats) "luteal")}}var(--cy-lut){{else}}var(--cy-preg){{/if}}; --delta-fill-y: {{physiology.wombFillDeltaY}}px; --delta-thrust-y: {{physiology.vagThrustDeltaY}}px;">
                            <svg class="pt-backdrop" viewBox="-8 -4 116 172" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-womb-clip-{{@index}}">
                                        <path d="M 50 24 C 62 24 72 34 72 46 C 72 57 66 66 58 74 C 54 78 52 83 50 88 C 48 83 46 78 42 74 C 34 66 28 57 28 46 C 28 34 38 24 50 24 Z" />
                                    </clipPath>
                                    <clipPath id="pt-vag-clip-{{@index}}">
                                        <path d="M 42 96 C 37 112 35 126 37 138 C 38.5 146 42 150 45 152.5 C 48 154.5 52 154.5 55 152.5 C 58 150 61.5 146 63 138 C 65 126 63 112 58 96 C 55.5 100 44.5 100 42 96 Z" />
                                    </clipPath>
                                    <clipPath id="pt-vag-shaft-clip-{{@index}}">
                                        <rect x="20" y="20" width="60" height="141" />
                                    </clipPath>
                                    <!-- Ambient subsurface glow -->
                                    <radialGradient id="pt-womb-aura-{{@index}}" cx="50%" cy="46%" r="54%">
                                        <stop offset="0%" stop-color="#ff6b9d" stop-opacity="0.18" />
                                        <stop offset="55%" stop-color="#a83264" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- 3D Myometrium outer wall -->
                                    <radialGradient id="pt-womb-wall-grad-{{@index}}" cx="34%" cy="26%" r="72%">
                                        <stop offset="0%" stop-color="#d4688f" />
                                        <stop offset="38%" stop-color="#8f3056" />
                                        <stop offset="76%" stop-color="#4e162f" />
                                        <stop offset="100%" stop-color="#290918" />
                                    </radialGradient>
                                    <!-- Recessed endometrial cavity -->
                                    <radialGradient id="pt-womb-cav-{{@index}}" cx="50%" cy="46%" r="58%">
                                        <stop offset="0%" stop-color="#691c3e" />
                                        <stop offset="55%" stop-color="#3c0e24" />
                                        <stop offset="100%" stop-color="#17040e" />
                                    </radialGradient>
                                    <!-- Pearlescent 3D womb semen fill -->
                                    <linearGradient id="pt-womb-semen-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.15">
                                        <stop offset="0%" stop-color="#d9cbe0" stop-opacity="0.92" />
                                        <stop offset="28%" stop-color="#ffffff" stop-opacity="0.97" />
                                        <stop offset="62%" stop-color="#f7eef8" stop-opacity="0.93" />
                                        <stop offset="100%" stop-color="#c4b0cf" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- Ovary pearl sphere -->
                                    <radialGradient id="pt-ovary-grad-{{@index}}" cx="34%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#fff4f9" />
                                        <stop offset="35%" stop-color="#f6a8c8" />
                                        <stop offset="76%" stop-color="#a8416e" />
                                        <stop offset="100%" stop-color="#581837" />
                                    </radialGradient>
                                    <!-- Vaginal wall & recessed tunnel -->
                                    <linearGradient id="pt-vag-wall-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#a63c67" />
                                        <stop offset="22%" stop-color="#c95d87" />
                                        <stop offset="52%" stop-color="#762245" />
                                        <stop offset="86%" stop-color="#47122a" />
                                        <stop offset="100%" stop-color="#2c0919" />
                                    </linearGradient>
                                    <linearGradient id="pt-vag-tunnel-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#5a1838" />
                                        <stop offset="24%" stop-color="#350b21" />
                                        <stop offset="50%" stop-color="#190410" />
                                        <stop offset="76%" stop-color="#350b21" />
                                        <stop offset="100%" stop-color="#541634" />
                                    </linearGradient>
                                    <radialGradient id="pt-labia-grad-{{@index}}" cx="35%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#df7ca2" />
                                        <stop offset="55%" stop-color="#9c3861" />
                                        <stop offset="100%" stop-color="#4c142d" />
                                    </radialGradient>
                                    <!-- Refractive Wet Hydrogel Gradients for Fertile Cervical Mucus -->
                                    <linearGradient id="pt-mucus-sheen-grad-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="#fff4fa" stop-opacity="0.30" />
                                        <stop offset="45%" stop-color="#ffdcee" stop-opacity="0.14" />
                                        <stop offset="100%" stop-color="#fff7fc" stop-opacity="0.38" />
                                    </linearGradient>
                                    <linearGradient id="pt-mucus-gel-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.15">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.80" />
                                        <stop offset="35%" stop-color="#fff3fa" stop-opacity="0.48" />
                                        <stop offset="72%" stop-color="#f5cde2" stop-opacity="0.32" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.72" />
                                    </linearGradient>
                                    <radialGradient id="pt-mucus-drop-grad-{{@index}}" cx="34%" cy="28%" r="72%">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.97" />
                                        <stop offset="36%" stop-color="#fff5fb" stop-opacity="0.76" />
                                        <stop offset="74%" stop-color="#f6cde4" stop-opacity="0.42" />
                                        <stop offset="100%" stop-color="#fff0f8" stop-opacity="0.86" />
                                    </radialGradient>
                                    <!-- Cervical collar 3D torus -->
                                    <radialGradient id="pt-cervix-grad-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#f5a4c2" />
                                        <stop offset="42%" stop-color="#b84b76" />
                                        <stop offset="82%" stop-color="#641d3c" />
                                        <stop offset="100%" stop-color="#360c1f" />
                                    </radialGradient>
                                    <!-- Embryo seed pearl -->
                                    <radialGradient id="pt-seed-grad-{{@index}}" cx="35%" cy="32%" r="65%">
                                        <stop offset="0%" stop-color="#ffffff" />
                                        <stop offset="35%" stop-color="#ffe799" />
                                        <stop offset="75%" stop-color="#f6b93b" />
                                        <stop offset="100%" stop-color="#c47412" />
                                    </radialGradient>
                                    <!-- Penetrating 3D phallus shading -->
                                    <linearGradient id="pt-shaft-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#c98569" />
                                        <stop offset="24%" stop-color="#fbd9c2" />
                                        <stop offset="48%" stop-color="#eeb596" />
                                        <stop offset="78%" stop-color="#c98265" />
                                        <stop offset="100%" stop-color="#874837" />
                                    </linearGradient>
                                    <radialGradient id="pt-glans-skin-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#ffd9db" />
                                        <stop offset="34%" stop-color="#eb8f9a" />
                                        <stop offset="74%" stop-color="#b84c60" />
                                        <stop offset="100%" stop-color="#762336" />
                                    </radialGradient>
                                    <linearGradient id="pt-corona-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#9e3b50" />
                                        <stop offset="28%" stop-color="#f7b2bc" />
                                        <stop offset="56%" stop-color="#d46b7f" />
                                        <stop offset="100%" stop-color="#782436" />
                                    </linearGradient>
                                    <linearGradient id="pt-leak-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#e5d9eb" stop-opacity="0.72" />
                                        <stop offset="40%" stop-color="#ffffff" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#c8b6d4" stop-opacity="0.68" />
                                    </linearGradient>
                                    <!-- FLESH MODE: Diverged Hourglass Pelvis, Parted Inner Thighs, Seamless Belly & Vulva -->
                                    <clipPath id="pt-vag-flesh-shaft-clip-{{@index}}">
                                        <path d="M 34 126.4 C 42 122.8 58 122.8 66 126.4 L 66 168 L 34 168 Z" />
                                    </clipPath>
                                    <linearGradient id="pt-flesh-pelvis-fade-{{@index}}" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="13%" stop-color="#ffffff" />
                                        <stop offset="88%" stop-color="#ffffff" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                    </linearGradient>
                                    <mask id="pt-flesh-pelvis-mask-{{@index}}" maskUnits="userSpaceOnUse" x="0" y="20" width="100" height="147">
                                        <rect x="0" y="20" width="100" height="147" fill="url(#pt-flesh-pelvis-fade-{{@index}})" />
                                    </mask>
                                    <clipPath id="pt-flesh-pelvis-body-clip-{{@index}}">
                                        {{#if (isMascFrame stats)}}
                                        <path d="M 11.2 20 C 12.4 33 14.4 45 14.8 56 C 15.2 65 12.0 73 12.4 81 C 12.8 88 14.6 93 14.0 99 C 12.8 109 9.8 122 10.4 139 C 10.8 150 12.2 159 13.6 167 L 42.2 167 C 45.0 153 47.4 140 48.2 131.2 Q 50 129.8 51.8 131.2 C 52.6 140 55.0 153 57.8 167 L 86.4 167 C 87.8 159 89.2 150 89.6 139 C 90.2 122 87.2 109 86.0 99 C 85.4 93 87.2 88 87.6 81 C 88.0 73 84.8 65 85.2 56 C 85.6 45 87.6 33 88.8 20 Z" />
                                        {{else}}
                                        <path d="M 20 20 C 20.5 34 22.5 46 21.5 55 C 19.5 68 5.5 84 2.2 108 C 0.8 124 2.2 146 4.8 167 L 42.2 167 C 45.8 153 48.0 140 48.4 131.2 Q 50 129.8 51.6 131.2 C 52.0 140 54.2 153 57.8 167 L 95.2 167 C 97.8 146 99.2 124 97.8 108 C 94.5 84 80.5 68 78.5 55 C 77.5 46 79.5 34 80 20 Z" />
                                        {{/if}}
                                    </clipPath>
                                    <linearGradient id="pt-flesh-pelvis-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="{{skinPalette.deep}}" />
                                        <stop offset="11%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="26%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="50%" stop-color="{{skinPalette.hi}}" />
                                        <stop offset="74%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="89%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-pelvis-v-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.30" />
                                        <stop offset="24%" stop-color="{{skinPalette.spec}}" stop-opacity="0.10" />
                                        <stop offset="68%" stop-color="{{skinPalette.warm}}" stop-opacity="0.08" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0.54" />
                                    </linearGradient>
                                    <radialGradient id="pt-flesh-pelvis-hollow-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.40" />
                                        <stop offset="52%" stop-color="{{skinPalette.deep}}" stop-opacity="0.18" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-belly-dome-{{@index}}" cx="46%" cy="38%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.52" />
                                        <stop offset="38%" stop-color="{{skinPalette.hi}}" stop-opacity="0.26" />
                                        <stop offset="72%" stop-color="{{skinPalette.base}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-pelvis-blush-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.blush}}" stop-opacity="0.34" />
                                        <stop offset="56%" stop-color="{{skinPalette.blush}}" stop-opacity="0.12" />
                                        <stop offset="100%" stop-color="{{skinPalette.blush}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-labia-maj-l-{{@index}}" cx="62%" cy="44%" r="62%">
                                        <stop offset="0%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.90" />
                                        <stop offset="52%" stop-color="{{skinPalette.genitalBase}}" stop-opacity="0.72" />
                                        <stop offset="84%" stop-color="{{skinPalette.warm}}" stop-opacity="0.28" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-labia-maj-r-{{@index}}" cx="38%" cy="44%" r="62%">
                                        <stop offset="0%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.90" />
                                        <stop offset="52%" stop-color="{{skinPalette.genitalBase}}" stop-opacity="0.72" />
                                        <stop offset="84%" stop-color="{{skinPalette.warm}}" stop-opacity="0.28" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <linearGradient id="pt-flesh-labia-min-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.mucosaHi}}" />
                                        <stop offset="50%" stop-color="{{skinPalette.mucosaBase}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.mucosaDeep}}" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-entry-shaft-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#5c2824" />
                                        <stop offset="18%" stop-color="#be7b67" />
                                        <stop offset="44%" stop-color="#f2c4ae" />
                                        <stop offset="68%" stop-color="#d8947b" />
                                        <stop offset="90%" stop-color="#9c5548" />
                                        <stop offset="100%" stop-color="#522220" />
                                    </linearGradient>
                                </defs>

                                <!-- Stage ambient glow & floor shadow -->
                                <ellipse cx="50" cy="84" rx="54" ry="74" fill="url(#pt-womb-aura-{{@index}})" />
                                <g class="pt-xray-only pt-no-hit">
                                    <ellipse cx="50" cy="161" rx="22" ry="4" fill="rgba(0,0,0,0.45)" />
                                    {{#if (isMascFrame stats)}}
                                    <path d="M 11.2 20 C 12.4 33 14.4 45 14.8 56 C 15.2 65 12.0 73 12.4 81 C 12.8 88 14.6 93 14.0 99 C 12.8 109 9.8 122 10.4 139 C 10.8 150 12.2 159 13.6 167 L 42.2 167 C 45.0 153 47.4 140 48.2 131.2 Q 50 129.8 51.8 131.2 C 52.6 140 55.0 153 57.8 167 L 86.4 167 C 87.8 159 89.2 150 89.6 139 C 90.2 122 87.2 109 86.0 99 C 85.4 93 87.2 88 87.6 81 C 88.0 73 84.8 65 85.2 56 C 85.6 45 87.6 33 88.8 20"
                                          fill="rgba(255, 198, 224, 0.025)" stroke="rgba(255, 208, 232, 0.13)" stroke-width="0.95" stroke-linejoin="round" />
                                    {{else}}
                                    <path d="M 20 20 C 20.5 34 22.5 46 21.5 55 C 19.5 68 5.5 84 2.2 108 C 0.8 124 2.2 146 4.8 167 L 42.2 167 C 45.8 153 48.0 140 48.4 131.2 Q 50 129.8 51.6 131.2 C 52.0 140 54.2 153 57.8 167 L 95.2 167 C 97.8 146 99.2 124 97.8 108 C 94.5 84 80.5 68 78.5 55 C 77.5 46 79.5 34 80 20"
                                          fill="rgba(255, 198, 224, 0.025)" stroke="rgba(255, 208, 232, 0.13)" stroke-width="0.95" stroke-linejoin="round" />
                                    {{/if}}
                                </g>

                                <!-- FLESH MODE: Fem Voluptuous Hourglass Pelvis vs Masc Athletic Abs, Adonis Belt & Hip-Dip -->
                                <g class="pt-flesh-only pt-no-hit" mask="url(#pt-flesh-pelvis-mask-{{@index}})" clip-path="url(#pt-flesh-pelvis-body-clip-{{@index}})">
                                    {{#if (isMascFrame stats)}}
                                    <path d="M 11.2 20 C 12.4 33 14.4 45 14.8 56 C 15.2 65 12.0 73 12.4 81 C 12.8 88 14.6 93 14.0 99 C 12.8 109 9.8 122 10.4 139 C 10.8 150 12.2 159 13.6 167 L 42.2 167 C 45.0 153 47.4 140 48.2 131.2 Q 50 129.8 51.8 131.2 C 52.6 140 55.0 153 57.8 167 L 86.4 167 C 87.8 159 89.2 150 89.6 139 C 90.2 122 87.2 109 86.0 99 C 85.4 93 87.2 88 87.6 81 C 88.0 73 84.8 65 85.2 56 C 85.6 45 87.6 33 88.8 20 Z"
                                          fill="url(#pt-flesh-pelvis-{{@index}})" />
                                    <path d="M 11.2 20 C 12.4 33 14.4 45 14.8 56 C 15.2 65 12.0 73 12.4 81 C 12.8 88 14.6 93 14.0 99 C 12.8 109 9.8 122 10.4 139 C 10.8 150 12.2 159 13.6 167 L 42.2 167 C 45.0 153 47.4 140 48.2 131.2 Q 50 129.8 51.8 131.2 C 52.6 140 55.0 153 57.8 167 L 86.4 167 C 87.8 159 89.2 150 89.6 139 C 90.2 122 87.2 109 86.0 99 C 85.4 93 87.2 88 87.6 81 C 88.0 73 84.8 65 85.2 56 C 85.6 45 87.6 33 88.8 20 Z"
                                          fill="url(#pt-flesh-pelvis-v-{{@index}})" />
                                    <ellipse cx="23.5" cy="144" rx="13.8" ry="25" transform="rotate(-4 23.5 144)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.62" />
                                    <ellipse cx="76.5" cy="144" rx="13.8" ry="25" transform="rotate(4 76.5 144)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.62" />
                                    <ellipse cx="50" cy="44" rx="2.6" ry="20" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.50" />
                                    <ellipse cx="32.5" cy="44" rx="3.4" ry="20" transform="rotate(4 32.5 44)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.38" />
                                    <ellipse cx="67.5" cy="44" rx="3.4" ry="20" transform="rotate(-4 67.5 44)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.38" />
                                    <ellipse cx="41.5" cy="36" rx="7.0" ry="3.0" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="58.5" cy="36" rx="7.0" ry="3.0" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="41.5" cy="53" rx="7.0" ry="3.0" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="58.5" cy="53" rx="7.0" ry="3.0" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="41.5" cy="44.5" rx="6.8" ry="7.2" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.34" />
                                    <ellipse cx="58.5" cy="44.5" rx="6.8" ry="7.2" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.34" />
                                    {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                    <path d="M 50 71 L 50 109" fill="none" stroke="{{skinPalette.sub}}" stroke-opacity="0.22" stroke-width="1.0" stroke-linecap="round" />
                                    {{/if}}
                                    <ellipse cx="50" cy="68.0" rx="2.7" ry="2.9" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" />
                                    <ellipse cx="50" cy="67.9" rx="1.35" ry="1.55" fill="{{skinPalette.crease}}" opacity="0.58" />
                                    <path d="M 48.2 66.7 Q 50 65.5 51.8 66.7" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.50" stroke-width="0.85" stroke-linecap="round" />
                                    <ellipse cx="28.0" cy="99" rx="4.2" ry="22" transform="rotate(-31 28.0 99)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.74" />
                                    <ellipse cx="72.0" cy="99" rx="4.2" ry="22" transform="rotate(31 72.0 99)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.74" />
                                    <ellipse cx="24.5" cy="93" rx="3.6" ry="16" transform="rotate(-31 24.5 93)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.40" />
                                    <ellipse cx="75.5" cy="93" rx="3.6" ry="16" transform="rotate(31 75.5 93)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.40" />
                                    <ellipse cx="42.5" cy="147" rx="5.5" ry="16" transform="rotate(8 42.5 147)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.82" />
                                    <ellipse cx="57.5" cy="147" rx="5.5" ry="16" transform="rotate(-8 57.5 147)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.82" />
                                    {{else}}
                                    <path d="M 20 20 C 20.5 34 22.5 46 21.5 55 C 19.5 68 5.5 84 2.2 108 C 0.8 124 2.2 146 4.8 167 L 42.2 167 C 45.8 153 48.0 140 48.4 131.2 Q 50 129.8 51.6 131.2 C 52.0 140 54.2 153 57.8 167 L 95.2 167 C 97.8 146 99.2 124 97.8 108 C 94.5 84 80.5 68 78.5 55 C 77.5 46 79.5 34 80 20 Z"
                                          fill="url(#pt-flesh-pelvis-{{@index}})" />
                                    <path d="M 20 20 C 20.5 34 22.5 46 21.5 55 C 19.5 68 5.5 84 2.2 108 C 0.8 124 2.2 146 4.8 167 L 42.2 167 C 45.8 153 48.0 140 48.4 131.2 Q 50 129.8 51.6 131.2 C 52.0 140 54.2 153 57.8 167 L 95.2 167 C 97.8 146 99.2 124 97.8 108 C 94.5 84 80.5 68 78.5 55 C 77.5 46 79.5 34 80 20 Z"
                                          fill="url(#pt-flesh-pelvis-v-{{@index}})" />
                                    <!-- Plush 3D Cylindrical Quadriceps Highlights on Left & Right Thighs -->
                                    <ellipse cx="23" cy="145" rx="17" ry="25" transform="rotate(-4 23 145)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.56" />
                                    <ellipse cx="77" cy="145" rx="17" ry="25" transform="rotate(4 77 145)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.56" />
                                    <!-- Airbrushed Linea Alba & Oblique Muscular Valleys -->
                                    <ellipse cx="50" cy="46" rx="3.4" ry="15" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.58" />
                                    <ellipse cx="34" cy="62" rx="4.0" ry="13" transform="rotate(10 34 62)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.36" />
                                    <ellipse cx="66" cy="62" rx="4.0" ry="13" transform="rotate(-10 66 62)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.36" />
                                    {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                    <path d="M 50 71 L 50 109" fill="none" stroke="{{skinPalette.sub}}" stroke-opacity="0.22" stroke-width="1.0" stroke-linecap="round" />
                                    {{/if}}
                                    <!-- True 1.0-Head Pelvis Ratio: Navel at cy=68 -> Crotch Apex at cy=130.5 (62.5 units!) -->
                                    <ellipse cx="50" cy="68" rx="2.6" ry="3.5" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" />
                                    <ellipse cx="50" cy="67.8" rx="1.25" ry="2.0" fill="{{skinPalette.crease}}" opacity="0.58" />
                                    <path d="M 48.5 66.4 Q 50 65.0 51.5 66.4" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.48" stroke-width="0.8" stroke-linecap="round" />
                                    <path d="M 48.7 69.6 Q 50 70.5 51.3 69.6" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.35" stroke-width="0.7" stroke-linecap="round" />
                                    <!-- Compact Inguinal Bikini-Line & Plush Kissing-to-Tapering Inner-Thigh Cushions -->
                                    <ellipse cx="30" cy="108" rx="3.9" ry="19" transform="rotate(-34 30 108)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.68" />
                                    <ellipse cx="70" cy="108" rx="3.9" ry="19" transform="rotate(34 70 108)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.68" />
                                    <ellipse cx="43.5" cy="148" rx="5.2" ry="16" transform="rotate(11 43.5 148)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.80" />
                                    <ellipse cx="56.5" cy="148" rx="5.2" ry="16" transform="rotate(-11 56.5 148)" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.80" />
                                    {{/if}}
                                </g>
                                <!-- Ovarian ligaments (X-Ray only) -->
                                <path class="pt-xray-only pt-no-hit" d="M 24 41 Q 17 39 12 34 M 76 41 Q 83 39 88 34" fill="none" stroke="rgba(220,140,175,0.28)" stroke-width="1.3" stroke-linecap="round" />
                            </svg>
                            <svg class="pt-womb-svg" viewBox="-8 -4 116 172" aria-hidden="true" focusable="false">

                                <!-- Left Fallopian Tube, Fimbriae & Ovary / Left Iliac Cushion -->
                                <g class="pt-jiggle-part" data-pt-jiggle="ovary-l" data-pt-origin="32 32" data-pt-mass="0.72">
                                    <g class="pt-xray-only" data-pt-action="pulse-ovary" data-pt-tip="{{physiology.ovaryTip}}">
                                        <path class="pt-womb-tube-wall" d="M 32 32 C 25 22 14 14 4 21 C -1 25 0 32 5 35" />
                                        <path class="pt-womb-tube-core" d="M 32 32 C 25 22 14 14 4 21 C -1 25 0 32 5 35" />
                                        <path class="pt-womb-tube-gloss pt-jiggle-gleam" d="M 30 30 C 24 21 14 14.5 5.5 20" />
                                        <path class="pt-ovum-trail" d="M 5 35 C 0 32 -1 25 4 21 C 14 14 25 22 36 36" />
                                        <path class="pt-womb-fimbria" d="M 4 33 L 1 39 M 6 35 L 5 41 M 9 35 L 11 40" />
                                        <ellipse class="pt-womb-ovary-halo {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}" cx="9.5" cy="36" rx="7" ry="5" transform="rotate(-18 9.5 36)" />
                                        <g class="pt-womb-ovary {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}">
                                            <ellipse cx="9.5" cy="36" rx="6.6" ry="4.7" transform="rotate(-18 9.5 36)" fill="url(#pt-ovary-grad-{{@index}})" />
                                            <circle cx="8" cy="35.5" r="1.2" fill="rgba(255,245,250,0.48)" stroke="none" />
                                            <circle cx="11.2" cy="37.2" r="0.95" fill="rgba(255,235,245,0.42)" stroke="none" />
                                            <ellipse class="pt-jiggle-gleam" cx="7.4" cy="34.2" rx="2.1" ry="0.9" transform="rotate(-24 7.4 34.2)" fill="rgba(255,255,255,0.58)" stroke="none" />
                                        </g>
                                    </g>
                                    <g class="pt-flesh-only" data-pt-action="pulse-ovary" data-pt-tip="{{physiology.fleshOvaryTip}}">
                                        <ellipse cx="{{#if (isMascFrame stats)}}24{{else}}20{{/if}}" cy="88" rx="14" ry="20" fill="transparent" />
                                        <ellipse cx="{{#if (isMascFrame stats)}}24{{else}}20{{/if}}" cy="90" rx="9" ry="14" transform="rotate(-12 {{#if (isMascFrame stats)}}24{{else}}20{{/if}} 90)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.46" />
                                        {{#if physiology.isOvulating}}
                                        <ellipse cx="{{#if (isMascFrame stats)}}26{{else}}23{{/if}}" cy="93" rx="9" ry="8" fill="url(#pt-flesh-pelvis-blush-{{@index}})" />
                                        {{/if}}
                                    </g>
                                </g>

                                <!-- Right Fallopian Tube, Fimbriae & Ovary / Right Iliac Cushion -->
                                <g class="pt-jiggle-part" data-pt-jiggle="ovary-r" data-pt-origin="68 32" data-pt-mass="0.72">
                                    <g class="pt-xray-only" data-pt-action="pulse-ovary" data-pt-tip="{{physiology.ovaryTip}}">
                                        <path class="pt-womb-tube-wall" d="M 68 32 C 75 22 86 14 96 21 C 101 25 100 32 95 35" />
                                        <path class="pt-womb-tube-core" d="M 68 32 C 75 22 86 14 96 21 C 101 25 100 32 95 35" />
                                        <path class="pt-womb-tube-gloss pt-jiggle-gleam" d="M 70 30 C 76 21 86 14.5 94.5 20" />
                                        <path class="pt-ovum-trail" style="animation-delay: 1.5s;" d="M 95 35 C 100 32 101 25 96 21 C 86 14 75 22 64 36" />
                                        <path class="pt-womb-fimbria" d="M 96 33 L 99 39 M 94 35 L 95 41 M 91 35 L 89 40" />
                                        <ellipse class="pt-womb-ovary-halo {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}" cx="90.5" cy="36" rx="7" ry="5" transform="rotate(18 90.5 36)" />
                                        <g class="pt-womb-ovary {{#if (or (isConceived stats) physiology.isOvulating)}}pulse{{/if}}">
                                            <ellipse cx="90.5" cy="36" rx="6.6" ry="4.7" transform="rotate(18 90.5 36)" fill="url(#pt-ovary-grad-{{@index}})" />
                                            <circle cx="91.8" cy="35.5" r="1.2" fill="rgba(255,245,250,0.48)" stroke="none" />
                                            <circle cx="88.6" cy="37.2" r="0.95" fill="rgba(255,235,245,0.42)" stroke="none" />
                                            <ellipse class="pt-jiggle-gleam" cx="89.2" cy="34.2" rx="2.1" ry="0.9" transform="rotate(12 89.2 34.2)" fill="rgba(255,255,255,0.58)" stroke="none" />
                                        </g>
                                    </g>
                                    <g class="pt-flesh-only" data-pt-action="pulse-ovary" data-pt-tip="{{physiology.fleshOvaryTip}}">
                                        <ellipse cx="{{#if (isMascFrame stats)}}76{{else}}80{{/if}}" cy="88" rx="14" ry="20" fill="transparent" />
                                        <ellipse cx="{{#if (isMascFrame stats)}}76{{else}}80{{/if}}" cy="90" rx="9" ry="14" transform="rotate(12 {{#if (isMascFrame stats)}}76{{else}}80{{/if}} 90)" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.46" />
                                        {{#if physiology.isOvulating}}
                                        <ellipse cx="{{#if (isMascFrame stats)}}74{{else}}77{{/if}}" cy="93" rx="9" ry="8" fill="url(#pt-flesh-pelvis-blush-{{@index}})" />
                                        {{/if}}
                                    </g>
                                </g>
                                <circle class="pt-haptic-ring pt-haptic-ring-ovary" cx="9.5" cy="36" r="8" />
                                <circle class="pt-haptic-ring pt-haptic-ring-ovary" cx="90.5" cy="36" r="8" />

                                <!-- Womb / Lower-Abdominal Belly Dome (unified soft-body jiggle unit) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="womb" data-pt-origin="50 86" data-pt-mass="{{physiology.wombMass}}">
                                    <!-- X-RAY CUTAWAY UTERUS, FLUID & PREGNANCY SEED -->
                                    <g class="pt-xray-only">
                                        <g data-pt-action="pulse-cervix" data-pt-tip="{{physiology.wombTip}}">
                                            <path class="pt-womb-wall" fill="url(#pt-womb-wall-grad-{{@index}})"
                                                  d="M 50 18 C 66 18 78 30 78 46 C 78 60 70 70 61 80 C 57 84 55 88 54 92 L 46 92 C 45 88 43 84 39 80 C 30 70 22 60 22 46 C 22 30 34 18 50 18 Z" />
                                            <path class="pt-womb-rim-highlight pt-jiggle-gleam" d="M 27 42 C 27.5 30 36 22 48 21.5" />
                                            <path d="M 73 46 C 72.5 56 67 65 60 73" fill="none" stroke="rgba(255,190,220,0.16)" stroke-width="1.2" stroke-linecap="round" />
                                            <path class="pt-womb-inner" fill="url(#pt-womb-cav-{{@index}})"
                                                  d="M 50 24 C 62 24 72 34 72 46 C 72 57 66 66 58 74 C 54 78 52 83 50 88 C 48 83 46 78 42 74 C 34 66 28 57 28 46 C 28 34 38 24 50 24 Z" />
                                            <path class="pt-womb-endometrium-bevel"
                                                  d="M 50 25.5 C 61 25.5 70.3 34.8 70.3 46 C 70.3 56.2 64.6 64.8 57 72.6" />
                                            <path d="M 35 42 Q 50 47 65 42 M 34 54 Q 50 59 66 54 M 40 66 Q 50 70 60 66"
                                                  fill="none" stroke="rgba(255,175,210,0.10)" stroke-width="1" stroke-linecap="round" />
                                        </g>

                                        <g clip-path="url(#pt-womb-clip-{{@index}})" pointer-events="none">
                                            <g class="pt-fluid-surge-group">
                                                <rect class="pt-womb-liquid" fill="url(#pt-womb-semen-grad-{{@index}})" x="0" y="{{wombFillTop stats.womb_fullness_pct}}" width="100" height="{{wombFillHeight stats.womb_fullness_pct}}" />
                                                {{#if (gt stats.womb_fullness_pct 0)}}
                                                <g class="pt-jiggle-fluid">
                                                    <g class="pt-meniscus-slosh">
                                                        <ellipse class="pt-meniscus-top" cx="50" cy="{{wombFillTop stats.womb_fullness_pct}}" rx="24" ry="3.2" />
                                                        <path class="pt-meniscus-glint" d="M 36 {{subtract (wombFillTop stats.womb_fullness_pct) 0.4}} Q 46 {{add (wombFillTop stats.womb_fullness_pct) 1.5}} 56 {{subtract (wombFillTop stats.womb_fullness_pct) 0.2}}" />
                                                    </g>
                                                    <circle class="pt-fluid-bubble" cx="43" cy="{{add (wombFillTop stats.womb_fullness_pct) 7}}" r="1.2" fill="rgba(255,255,255,0.62)" />
                                                    <circle class="pt-fluid-bubble" style="animation-delay: 1.1s;" cx="56" cy="{{add (wombFillTop stats.womb_fullness_pct) 11}}" r="0.9" fill="rgba(255,255,255,0.52)" />
                                                    <circle class="pt-fluid-bubble" style="animation-delay: 2.2s;" cx="49" cy="{{add (wombFillTop stats.womb_fullness_pct) 15}}" r="1.4" fill="rgba(255,255,255,0.45)" />
                                                </g>
                                                {{/if}}
                                            </g>
                                            <rect x="61" y="22" width="14" height="70" fill="rgba(35,8,24,0.22)" />
                                            <rect x="28" y="22" width="6" height="70" fill="rgba(255,255,255,0.10)" />
                                        </g>

                                        {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                                        <g class="pt-jiggle-tip" pointer-events="none">
                                            <circle class="pt-womb-seed-halo" cx="50" cy="54" r="9.5" />
                                            <circle cx="50" cy="54" r="6.5" fill="rgba(255,232,160,0.16)" stroke="rgba(255,240,190,0.55)" stroke-width="0.7" />
                                            <circle class="pt-womb-seed" cx="50" cy="54" r="4.1" fill="url(#pt-seed-grad-{{@index}})" />
                                            <ellipse cx="48.5" cy="52.4" rx="1.3" ry="0.8" transform="rotate(-25 48.5 52.4)" fill="rgba(255,255,255,0.85)" />
                                        </g>
                                        {{/if}}
                                    </g>

                                    <!-- FLESH MODE: Seamless Airbrushed Lower-Belly Swell (ZERO hard lines or circles!) -->
                                    <g class="pt-flesh-only" data-pt-action="pulse-cervix" data-pt-tip="{{physiology.fleshWombTip}}">
                                        <g class="pt-flesh-belly-dome">
                                            <ellipse cx="50" cy="80" rx="28" ry="30" fill="transparent" />
                                            <!-- Pure zero-edge-opacity radial lower-belly dome (ZERO solid-fill ellipses!) -->
                                            <ellipse cx="50" cy="91" rx="26" ry="20" fill="url(#pt-flesh-belly-dome-{{@index}})" />
                                            <ellipse class="pt-flesh-arousal-blush" cx="50" cy="95" rx="21" ry="16" fill="url(#pt-flesh-pelvis-blush-{{@index}})" />
                                            {{#if (or stats.preg (eq (cycleStage stats) "pregnancy") (gte stats.womb_fullness_pct 55))}}
                                            <ellipse class="pt-jiggle-gleam" cx="45" cy="86" rx="12" ry="11" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="{{physiology.wombBellyGlow}}" />
                                            {{/if}}
                                        </g>
                                    </g>
                                </g>

                                <!-- Interactive Vaginal Canal, Rugae, Labia, Cervix & Penetrating Shaft (soft-body jiggle) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="vagina" data-pt-origin="50 92" data-pt-mass="0.92">
                                    <!-- X-RAY CUTAWAY VAGINAL CANAL, RUGAE, FORNIX & CERVIX -->
                                    <g class="pt-xray-only">
                                        <g data-pt-action="clench-vag" data-pt-tip="{{physiology.vagTip}}">
                                            <path class="pt-vag-wall" fill="url(#pt-vag-wall-grad-{{@index}})"
                                                  d="M 38.5 94 C 33 111 31 126 33.2 139.5 C 35 149 39.5 154 44.2 156.5 C 47.8 158.4 52.2 158.4 55.8 156.5 C 60.5 154 65 149 66.8 139.5 C 69 126 67 111 61.5 94 Z" />
                                            <path class="pt-jiggle-gleam" d="M 36.2 114 C 34.4 126 35.4 137 38.2 146" fill="none" stroke="rgba(255,220,235,0.22)" stroke-width="1.2" stroke-linecap="round" />
                                            <path class="pt-vag-inner" fill="url(#pt-vag-tunnel-{{@index}})"
                                                  d="M 42 96 C 37 112 35 126 37 138 C 38.5 146 42 150 45 152.5 C 48 154.5 52 154.5 55 152.5 C 58 150 61.5 146 63 138 C 65 126 63 112 58 96 C 55.5 100 44.5 100 42 96 Z" />
                                            <path class="pt-canal-flush" fill="rgba(255,105,155,0.26)"
                                                  d="M 42 96 C 37 112 35 126 37 138 C 38.5 146 42 150 45 152.5 C 48 154.5 52 154.5 55 152.5 C 58 150 61.5 146 63 138 C 65 126 63 112 58 96 C 55.5 100 44.5 100 42 96 Z" />

                                            <g class="pt-ruga-band pt-ruga-1">
                                                <path class="pt-rugae-shadow" d="M 38.8 108 Q 50 113.5 61.2 108" />
                                                <path class="pt-rugae-light" d="M 39.2 106.8 Q 50 112 60.8 106.8" />
                                            </g>
                                            <g class="pt-ruga-band pt-ruga-2">
                                                <path class="pt-rugae-shadow" d="M 37 118 Q 50 124 63 118" />
                                                <path class="pt-rugae-light" d="M 37.4 116.8 Q 50 122.6 62.6 116.8" />
                                            </g>
                                            <g class="pt-ruga-band pt-ruga-3">
                                                <path class="pt-rugae-shadow" d="M 36.4 128 Q 50 134 63.6 128" />
                                                <path class="pt-rugae-light" d="M 36.8 126.8 Q 50 132.6 63.2 126.8" />
                                            </g>
                                            <g class="pt-ruga-band pt-ruga-4">
                                                <path class="pt-rugae-shadow" d="M 37.5 138 Q 50 143.5 62.5 138" />
                                                <path class="pt-rugae-light" d="M 37.9 136.8 Q 50 142.2 62.1 136.8" />
                                            </g>
                                            <g class="pt-ruga-band pt-ruga-5">
                                                <path class="pt-rugae-shadow" d="M 40.2 146.5 Q 50 150.5 59.8 146.5" />
                                                <path class="pt-rugae-light" d="M 40.6 145.4 Q 50 149.2 59.4 145.4" />
                                            </g>

                                            <g class="pt-mucus-canal-layer">
                                                <path class="pt-mucus-wet-glaze" fill="url(#pt-mucus-sheen-grad-{{@index}})"
                                                      d="M 43.2 97 C 38.8 112 37.2 126 39 138 C 40.4 145.5 43.5 149.8 46.2 152.2 C 48.6 154 51.4 154 53.8 152.2 C 56.5 149.8 59.6 145.5 61 138 C 62.8 126 61.2 112 56.8 97 Q 50 100.5 43.2 97 Z" />
                                                <path d="M 41.2 106.8 Q 50 111.8 58.8 106.8 M 39.2 116.8 Q 50 122.4 60.8 116.8 M 38.8 126.8 Q 50 132.4 61.2 126.8 M 39.8 136.8 Q 50 142 60.2 136.8"
                                                      fill="none" stroke="rgba(255,250,254,0.42)" stroke-width="0.75" stroke-linecap="round" />
                                                <g class="pt-mucus-web-strand pt-mucus-web-1">
                                                    <path d="M 39.5 110.8 Q 50 115.6 60.5 110.5 Q 50 113.8 39.5 110.8 Z" fill="url(#pt-mucus-gel-grad-{{@index}})" />
                                                    <path d="M 40.8 111.1 Q 50 114.6 59.2 110.9" fill="none" stroke="rgba(255,255,255,0.82)" stroke-width="0.55" stroke-linecap="round" />
                                                </g>
                                                <g class="pt-mucus-web-strand pt-mucus-web-2">
                                                    <path d="M 37.4 123.8 Q 50 129.8 62.6 123.5 Q 50 127.6 37.4 123.8 Z" fill="url(#pt-mucus-gel-grad-{{@index}})" />
                                                    <path d="M 39.0 124.2 Q 50 128.6 61.0 123.9" fill="none" stroke="rgba(255,255,255,0.80)" stroke-width="0.6" stroke-linecap="round" />
                                                </g>
                                                <g class="pt-mucus-web-strand pt-mucus-web-3">
                                                    <path d="M 40.0 138.8 Q 50 144.0 60.0 138.6 Q 50 142.0 40.0 138.8 Z" fill="url(#pt-mucus-gel-grad-{{@index}})" />
                                                    <path d="M 41.5 139.1 Q 50 143.0 58.5 138.9" fill="none" stroke="rgba(255,255,255,0.78)" stroke-width="0.55" stroke-linecap="round" />
                                                </g>
                                                <path d="M 47.6 95 C 45.6 109 48.6 124 46.8 139 C 46.2 145 47.8 150.5 48.8 154.8"
                                                      fill="none" stroke="rgba(255,242,250,0.52)" stroke-width="1.85" stroke-linecap="round" />
                                                <path d="M 47.3 95 C 45.3 109 48.3 124 46.5 139 C 45.9 145 47.5 150.5 48.5 154.8"
                                                      fill="none" stroke="rgba(255,255,255,0.86)" stroke-width="0.65" stroke-linecap="round" />
                                                <path d="M 52.4 95 C 54.4 111 51.2 126 53.1 140 C 53.8 145.5 52.2 150.8 51.2 154.8"
                                                      fill="none" stroke="rgba(255,242,250,0.48)" stroke-width="1.65" stroke-linecap="round" />
                                                <path d="M 52.1 95 C 54.1 111 50.9 126 52.8 140 C 53.5 145.5 51.9 150.8 50.9 154.8"
                                                      fill="none" stroke="rgba(255,255,255,0.80)" stroke-width="0.6" stroke-linecap="round" />
                                                <g class="pt-mucus-glide-bead pt-mucus-bead-1">
                                                    <ellipse cx="47.2" cy="103" rx="1.55" ry="2.35" fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                                    <circle cx="46.7" cy="102.1" r="0.52" fill="#ffffff" />
                                                </g>
                                                <g class="pt-mucus-glide-bead pt-mucus-bead-2">
                                                    <ellipse cx="52.6" cy="105" rx="1.4" ry="2.15" fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                                    <circle cx="52.1" cy="104.2" r="0.48" fill="#ffffff" />
                                                </g>
                                                <g class="pt-mucus-glide-bead pt-mucus-bead-3">
                                                    <ellipse cx="49.8" cy="107" rx="1.25" ry="1.95" fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                                    <circle cx="49.4" cy="106.3" r="0.44" fill="#ffffff" />
                                                </g>
                                            </g>
                                            <path class="pt-fornix" d="M 37.5 96.5 Q 42 102.2 47.5 100.5 M 62.5 96.5 Q 58 102.2 52.5 100.5" />
                                            <path class="pt-fornix-rim" d="M 38.2 95.5 Q 42 100.5 47 99.2 M 61.8 95.5 Q 58 100.5 53 99.2" />

                                            <g class="pt-labia-left">
                                                <path class="pt-labia-cushion" fill="url(#pt-labia-grad-{{@index}})"
                                                      d="M 41 151.5 C 37.5 154 38.5 158.8 44.5 159.4 C 47.2 159.6 49 158.2 49.4 156.2 C 46.8 155.8 43.8 154 41 151.5 Z" />
                                                <path d="M 41 154.6 C 43 156.6 45.6 157.4 47.6 157.4" fill="none" stroke="rgba(255,235,244,0.34)" stroke-width="0.9" stroke-linecap="round" />
                                            </g>
                                            <g class="pt-labia-right">
                                                <path class="pt-labia-cushion" fill="url(#pt-labia-grad-{{@index}})"
                                                      d="M 59 151.5 C 62.5 154 61.5 158.8 55.5 159.4 C 52.8 159.6 51 158.2 50.6 156.2 C 53.2 155.8 56.2 154 59 151.5 Z" />
                                                <path d="M 59 154.6 C 57 156.6 54.4 157.4 52.4 157.4" fill="none" stroke="rgba(255,235,244,0.34)" stroke-width="0.9" stroke-linecap="round" />
                                            </g>
                                        </g>

                                        {{#if (and (eq (cervixState stats) "split") (gt stats.womb_fullness_pct 0))}}
                                        <g clip-path="url(#pt-vag-clip-{{@index}})" pointer-events="none">
                                            <rect class="pt-canal-leak" fill="url(#pt-leak-grad-{{@index}})" x="0" y="{{subtract 152 (divide (multiply (clampPercent stats.womb_fullness_pct) 52) 100)}}" width="100" height="62" />
                                            <path d="M 46 98 C 45 112 48 122 46 136 M 53 99 C 54 115 51 128 53 144"
                                                  fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.6" stroke-linecap="round" />
                                            <ellipse cx="50" cy="{{subtract 152 (divide (multiply (clampPercent stats.womb_fullness_pct) 52) 100)}}" rx="15" ry="2.6" fill="rgba(255,255,255,0.82)" />
                                        </g>
                                        {{/if}}

                                        <g class="pt-cervix {{cervixOsClass stats}}" data-pt-action="pulse-cervix" data-pt-tip="{{physiology.cervixTip}}">
                                            <ellipse cx="50" cy="94" rx="12" ry="5.5" fill="rgba(10,2,8,0.55)" />
                                            <ellipse class="pt-cervix-collar" cx="50" cy="90" rx="12.2" ry="8.2" fill="url(#pt-cervix-grad-{{@index}})" />
                                            <path class="pt-jiggle-gleam" d="M 41 86.2 Q 50 82.6 59 86.2" fill="none" stroke="rgba(255,238,246,0.48)" stroke-width="1.35" stroke-linecap="round" />
                                            <circle class="pt-cervix-os-glow" cx="50" cy="90.2" r="{{add (cervixOsR stats) 3.4}}" />
                                            <circle class="pt-cervix-os" cx="50" cy="90.2" r="{{cervixOsR stats}}" />
                                            <g class="pt-cervix-mucus-plug">
                                                <path d="M 46.8 90.6 Q 50 95.8 53.2 90.6 C 52.1 95.2 51.05 99.6 50 103.5 C 48.95 99.6 47.9 95.2 46.8 90.6 Z"
                                                      fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                                <path d="M 48.0 92.1 Q 50 95.0 52.0 92.1" fill="none" stroke="#ffffff" stroke-width="0.7" stroke-linecap="round" />
                                                <ellipse cx="50" cy="102.6" rx="1.15" ry="1.55" fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                                <circle cx="49.55" cy="102.0" r="0.45" fill="#ffffff" />
                                            </g>
                                            {{#if (eq (cervixState stats) "split")}}
                                            <path class="pt-cervix-tear" d="M 40.5 86 L 44.2 89.8 L 40 92.2 L 43.8 95.4 M 59.5 86 L 55.8 89.8 L 60 92.2 L 56.2 95.4" />
                                            {{/if}}
                                        </g>
                                    </g>

                                    <!-- X-Ray Introitus Spinnbarkeit Mucus Drip & Overflow (at y=155) -->
                                    <g class="pt-xray-only">
                                        <g class="pt-mucus-introitus-drip">
                                            <path d="M 42.4 154.0 C 44.4 156.2 46.8 157.4 49.0 157.2 M 57.6 154.0 C 55.6 156.2 53.2 157.4 51.0 157.2"
                                                  fill="none" stroke="rgba(255,250,254,0.68)" stroke-width="1.0" stroke-linecap="round" />
                                            <path d="M 45.2 155.0 Q 50 158.8 54.8 155.0 Q 50 156.8 45.2 155.0 Z" fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                            <path d="M 46.5 155.7 Q 50 157.8 53.5 155.7" fill="none" stroke="#ffffff" stroke-width="0.72" stroke-linecap="round" />
                                            <g class="pt-mucus-viscous-thread">
                                                <path d="M 49.05 156.1 Q 50 160.2 50 163.6 Q 50 160.2 50.95 156.1 Z" fill="url(#pt-mucus-gel-grad-{{@index}})" />
                                                <path d="M 49.85 156.3 L 49.95 162.8" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="0.48" stroke-linecap="round" />
                                            </g>
                                            <g class="pt-mucus-viscous-drop">
                                                <path d="M 50 156.3 C 50 156.3 52.35 159.7 52.35 161.35 C 52.35 162.75 51.3 163.8 50 163.8 C 48.7 163.8 47.65 162.75 47.65 161.35 C 47.65 159.7 50 156.3 50 156.3 Z"
                                                      fill="url(#pt-mucus-drop-grad-{{@index}})" stroke="rgba(255,255,255,0.62)" stroke-width="0.38" />
                                                <path d="M 48.55 160.3 C 48.4 161.4 48.85 162.4 49.65 162.8" fill="none" stroke="#ffffff" stroke-width="0.62" stroke-linecap="round" />
                                                <circle cx="49.1" cy="159.6" r="0.52" fill="#ffffff" />
                                            </g>
                                            <g class="pt-mucus-side-drop">
                                                <path d="M 53.3 156.8 C 53.3 156.8 54.7 158.9 54.7 159.9 C 54.7 160.75 54.08 161.4 53.3 161.4 C 52.52 161.4 51.9 160.75 51.9 159.9 C 51.9 158.9 53.3 156.8 53.3 156.8 Z"
                                                      fill="url(#pt-mucus-drop-grad-{{@index}})" stroke="rgba(255,255,255,0.5)" stroke-width="0.3" />
                                                <circle cx="52.85" cy="159.3" r="0.4" fill="#ffffff" />
                                            </g>
                                        </g>
                                        {{#if (and (eq (cervixState stats) "split") (gt stats.womb_fullness_pct 0))}}
                                        <g class="pt-canal-drip" pointer-events="none">
                                            <path d="M 50 156 C 50 156 52.4 160 52.4 161.6 C 52.4 163 51.3 164 50 164 C 48.7 164 47.6 163 47.6 161.6 C 47.6 160 50 156 50 156 Z" fill="rgba(255,255,255,0.94)" />
                                            <circle cx="49.2" cy="161" r="0.65" fill="#ffffff" />
                                        </g>
                                        {{/if}}
                                    </g>
                                </g>

                                <!-- FLESH MODE: Pelvic-Arch-Pinned Elastic Mons Pubis, Clitoral Hood & Cushioned Labia Majora -->
                                <g class="pt-jiggle-part pt-vulva-unit pt-flesh-only" data-pt-jiggle="vulva" data-pt-variant="womb" data-pt-penetrated="{{#if (gt stats.vag_depth_pct 0)}}1{{else}}0{{/if}}" data-pt-origin="50 122" data-pt-mass="0.78" data-pt-action="clench-vag" data-pt-tip="{{physiology.fleshVagTip}}">
                                    <ellipse cx="50" cy="122" rx="18" ry="17" fill="transparent" />
                                    <ellipse data-pt-role="vulva-mons" cx="{{vulvaGeometry.monsCX}}" cy="{{vulvaGeometry.monsCY}}" rx="{{vulvaGeometry.monsRX}}" ry="{{vulvaGeometry.monsRY}}" fill="url(#pt-flesh-belly-dome-{{@index}})" opacity="0.64" />
                                    <ellipse class="pt-flesh-arousal-blush" cx="50" cy="122" rx="12" ry="10.5" fill="url(#pt-flesh-pelvis-blush-{{@index}})" />
                                    <ellipse data-pt-role="vulva-hollow" cx="{{vulvaGeometry.hollowCX}}" cy="{{vulvaGeometry.hollowCY}}" rx="{{vulvaGeometry.hollowRX}}" ry="9.5" fill="url(#pt-flesh-pelvis-hollow-{{@index}})" opacity="0.86" />

                                    {{#if (gt stats.vag_depth_pct 0)}}
                                    <path data-pt-role="vulva-labia-maj-l" d="{{vulvaGeometry.labiaMajLeftPath}}" fill="url(#pt-flesh-labia-maj-l-{{@index}})" />
                                    <path data-pt-role="vulva-labia-maj-r" d="{{vulvaGeometry.labiaMajRightPath}}" fill="url(#pt-flesh-labia-maj-r-{{@index}})" />
                                    <ellipse data-pt-role="vulva-entry-cavity" cx="{{vulvaGeometry.entryCavityCX}}" cy="{{vulvaGeometry.entryCavityCY}}" rx="{{vulvaGeometry.entryCavityRX}}" ry="3.6" fill="{{skinPalette.crease}}" />
                                    <path data-pt-role="vulva-labia-min-l" d="{{vulvaGeometry.labiaMinLeftPath}}" fill="url(#pt-flesh-labia-min-{{@index}})" />
                                    <path data-pt-role="vulva-labia-min-r" d="{{vulvaGeometry.labiaMinRightPath}}" fill="url(#pt-flesh-labia-min-{{@index}})" />
                                    <path data-pt-role="vulva-hood" d="{{vulvaGeometry.hoodPath}}" fill="none" stroke="{{skinPalette.genitalDeep}}" stroke-opacity="0.54" stroke-width="0.92" stroke-linecap="round" />
                                    <ellipse data-pt-role="vulva-clit" cx="{{vulvaGeometry.clitCX}}" cy="{{vulvaGeometry.clitCY}}" rx="1.0" ry="1.25" fill="{{skinPalette.mucosaHi}}" />
                                    <circle data-pt-role="vulva-clit-hi" cx="{{vulvaGeometry.clitHiCX}}" cy="{{vulvaGeometry.clitHiCY}}" r="0.34" fill="{{skinPalette.spec}}" opacity="0.82" />
                                    {{else}}
                                    <path data-pt-role="vulva-labia-maj-l" d="{{vulvaGeometry.labiaMajLeftPath}}" fill="url(#pt-flesh-labia-maj-l-{{@index}})" />
                                    <path data-pt-role="vulva-labia-maj-r" d="{{vulvaGeometry.labiaMajRightPath}}" fill="url(#pt-flesh-labia-maj-r-{{@index}})" />
                                    <path data-pt-role="vulva-labia-min-closed" d="{{vulvaGeometry.labiaMinClosedPath}}" fill="url(#pt-flesh-labia-min-{{@index}})" />
                                    <path data-pt-role="vulva-hood" d="{{vulvaGeometry.hoodPath}}" fill="none" stroke="{{skinPalette.genitalDeep}}" stroke-opacity="0.52" stroke-width="0.88" stroke-linecap="round" />
                                    <ellipse data-pt-role="vulva-clit" cx="{{vulvaGeometry.clitCX}}" cy="{{vulvaGeometry.clitCY}}" rx="0.85" ry="1.1" fill="{{skinPalette.mucosaHi}}" />
                                    <path data-pt-role="vulva-cleft-line" d="{{vulvaGeometry.cleftLinePath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.76" stroke-width="0.95" stroke-linecap="round" />
                                    <path data-pt-role="vulva-cleft-sheen" d="{{vulvaGeometry.cleftSheenPath}}" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.32" stroke-width="0.48" stroke-linecap="round" />
                                    {{/if}}

                                    <!-- Flesh Mode Labial Dew & Overflow Droplet (anchored to Crotch Apex y=130.8) -->
                                    <g pointer-events="none">
                                        <g class="pt-mucus-introitus-drip" transform="translate(0, -25.0)">
                                            <path d="M 47.4 155.6 Q 50 157.8 52.6 155.6 Q 50 156.6 47.4 155.6 Z" fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                            <g class="pt-mucus-viscous-thread">
                                                <path d="M 49.35 156.2 Q 50 159.2 50 161.8 Q 50 159.2 50.65 156.2 Z" fill="url(#pt-mucus-gel-grad-{{@index}})" />
                                            </g>
                                            <g class="pt-mucus-viscous-drop">
                                                <path d="M 50 156.4 C 50 156.4 51.7 158.9 51.7 160.1 C 51.7 161.1 50.95 162.0 50 162.0 C 49.05 162.0 48.3 161.1 48.3 160.1 C 48.3 158.9 50 156.4 50 156.4 Z"
                                                      fill="url(#pt-mucus-drop-grad-{{@index}})" />
                                                <circle cx="49.4" cy="159.3" r="0.4" fill="#ffffff" />
                                            </g>
                                        </g>
                                        {{#if (and (eq (cervixState stats) "split") (gt stats.womb_fullness_pct 0))}}
                                        <g class="pt-canal-drip" transform="translate(0, -25.0)">
                                            <path d="M 50 156 C 50 156 51.8 159.0 51.8 160.3 C 51.8 161.4 51.0 162.2 50 162.2 C 49.0 162.2 48.2 161.4 48.2 160.3 C 48.2 159.0 50 156 50 156 Z" fill="rgba(255,255,255,0.92)" />
                                            <circle cx="49.4" cy="159.9" r="0.45" fill="#ffffff" />
                                        </g>
                                        {{/if}}
                                    </g>
                                </g>

                                {{#if (gt stats.vag_depth_pct 0)}}
                                <!-- Sculpted 3D Penetrating Phallus (internal cutaway in X-Ray; foreshortened external entry in Flesh) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="vag-shaft" data-pt-origin="50 134" data-pt-mass="0.95" data-pt-action="clench-vag" data-pt-tip="{{physiology.vagTip}}">
                                    <!-- X-Ray internal shaft + glans -->
                                    <g class="pt-xray-only" clip-path="url(#pt-vag-shaft-clip-{{@index}})">
                                        <g transform="translate(0, {{vagShaftTopY stats}})">
                                            <g class="pt-vag-shaft-motion">
                                                <path d="M 52 10 C 60 11 60.5 22 59.5 168 L 44 168 C 43 22 44 11 52 10 Z" fill="rgba(8,1,6,0.42)" />
                                                <path class="pt-shaft-body" fill="url(#pt-shaft-skin-{{@index}})"
                                                      d="M 43.2 13 C 42.4 36 42.2 76 42.6 170 L 57.4 170 C 57.8 76 57.6 36 56.8 13 Z" />
                                                <path class="pt-jiggle-gleam" d="M 46.2 16 L 45.8 165" fill="none" stroke="rgba(255,244,236,0.42)" stroke-width="2.1" stroke-linecap="round" />
                                                <path class="pt-shaft-vein" d="M 52.8 19 C 54.6 34 51.2 49 53.5 67 C 55 82 51.8 98 53.6 142" />
                                                <path class="pt-shaft-vein-gloss" d="M 52.2 19 C 54 34 50.6 49 52.9 67 C 54.4 82 51.2 98 53 142" />
                                                <path class="pt-shaft-sulcus" d="M 42.4 13.6 Q 50 17.8 57.6 13.6" />
                                                <path fill="url(#pt-corona-skin-{{@index}})" stroke="rgba(90,26,38,0.48)" stroke-width="0.6"
                                                      d="M 41.2 11.4 C 41.2 14.8 45.2 16.4 50 16.4 C 54.8 16.4 58.8 14.8 58.8 11.4 C 58.8 9.2 55 8.2 50 8.2 C 45 8.2 41.2 9.2 41.2 11.4 Z" />
                                                <path class="pt-shaft-glans" fill="url(#pt-glans-skin-{{@index}})"
                                                      d="M 50 0 C 55.6 0 58.8 5.2 58.4 11.2 C 58.1 13.8 54.6 15.2 50 15.2 C 45.4 15.2 41.9 13.8 41.6 11.2 C 41.2 5.2 44.4 0 50 0 Z" />
                                                <path class="pt-jiggle-gleam" d="M 44.8 4.4 C 45.8 2.2 48.2 1.6 49.4 2.4 C 47.4 4.2 46.2 7.2 45.6 10.2 C 44.2 9.4 44.1 6.4 44.8 4.4 Z" fill="rgba(255,248,250,0.58)" />
                                                <path d="M 43.2 12.2 Q 49.5 14.5 55.6 12.4" fill="none" stroke="rgba(255,235,240,0.45)" stroke-width="0.85" stroke-linecap="round" />
                                                <path class="pt-shaft-meatus" d="M 50 1.4 L 50 4.3" />
                                            </g>
                                        </g>
                                    </g>
                                    <!-- Flesh Mode foreshortened external shaft emerging between full parted thighs into crotch apex -->
                                    <g class="pt-flesh-only" mask="url(#pt-flesh-pelvis-mask-{{@index}})" data-pt-tip="{{physiology.fleshVagTip}}">
                                        <g clip-path="url(#pt-vag-flesh-shaft-clip-{{@index}})">
                                            <g class="pt-vag-shaft-motion">
                                                <path d="M 44.0 122.5 C 43.3 136 42.6 151 41.8 167 L 58.2 167 C 57.4 151 56.7 136 56.0 122.5 Z"
                                                      fill="url(#pt-flesh-entry-shaft-{{@index}})" />
                                                <ellipse cx="50" cy="125.6" rx="7.6" ry="4.4" fill="rgba(28, 6, 12, 0.56)" />
                                                <path d="M 47.0 128 C 46.5 140 46.0 153 45.5 166" fill="none" stroke="rgba(255,244,236,0.34)" stroke-width="2.0" stroke-linecap="round" />
                                                <path d="M 52.2 128 C 53.0 140 51.6 152 52.6 166" fill="none" stroke="rgba(128,60,52,0.28)" stroke-width="0.85" stroke-linecap="round" />
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <!-- Flesh Mode stretched mucosal introitus cuff & glistening lubrication ring -->
                                <g class="pt-flesh-only pt-no-hit">
                                    <path data-pt-role="vulva-cuff-outer" d="{{vulvaGeometry.cuffOuterPath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.82" stroke-width="1.75" stroke-linecap="round" />
                                    <path data-pt-role="vulva-cuff-mid" d="{{vulvaGeometry.cuffMidPath}}" fill="none" stroke="{{skinPalette.mucosaBase}}" stroke-width="1.15" stroke-linecap="round" />
                                    <path data-pt-role="vulva-cuff-hi" d="{{vulvaGeometry.cuffHiPath}}" fill="none" stroke="rgba(255, 246, 250, 0.72)" stroke-width="0.58" stroke-linecap="round" />
                                </g>
                                {{#if (gt stats.vag_depth_pct 100)}}
                                <g class="pt-xray-only pt-no-hit">
                                    {{#if (gt stats.womb_fullness_pct 0)}}
                                    <g clip-path="url(#pt-womb-clip-{{@index}})">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-womb-liquid" fill="url(#pt-womb-semen-grad-{{@index}})" opacity="0.34" x="0" y="{{wombFillTop stats.womb_fullness_pct}}" width="100" height="{{wombFillHeight stats.womb_fullness_pct}}" />
                                            <g class="pt-meniscus-slosh">
                                                <ellipse class="pt-meniscus-top" cx="50" cy="{{wombFillTop stats.womb_fullness_pct}}" rx="24" ry="3.2" opacity="0.86" />
                                            </g>
                                        </g>
                                    </g>
                                    {{/if}}
                                    <path d="M 40.5 92.4 Q 50 96.4 59.5 92.4" fill="none" stroke="rgba(255,175,204,0.68)" stroke-width="1.6" stroke-linecap="round" />
                                </g>
                                {{/if}}
                                {{/if}}

                                <!-- X-Ray diagnostic axis & pelvic nerve telemetry lines -->
                                <g class="pt-xray-layer">
                                    <line x1="50" y1="18" x2="50" y2="156" stroke="rgba(126,232,255,0.34)" stroke-width="0.7" stroke-dasharray="2 3" />
                                    <line x1="26" y1="90" x2="74" y2="90" stroke="rgba(126,232,255,0.42)" stroke-width="0.7" stroke-dasharray="2 2" />
                                </g>

                                <!-- Haptic Click / Reflex Ripple Rings -->
                                <circle class="pt-haptic-ring pt-haptic-ring-cervix pt-haptic-ring-oxytocin" cx="50" cy="90" r="11" />
                                <circle class="pt-haptic-ring pt-haptic-ring-canal" cx="50" cy="126" r="11" />
                                <circle class="pt-touch-ripple" cx="50" cy="90" r="8" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Womb</h4>
                                <span class="pt-risk-badge risk-preg">{{clampPercent stats.womb_fullness_pct}}%</span>
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.womb_fullness_pct}}%</span>
                                </div>
                                <div class="pt-womb-meter"><div class="pt-womb-meter-fill" style="width: {{clampPercent stats.womb_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Receptive</span>
                                    <span class="pt-bio-value">{{clampPercent stats.womb_receptivity_pct}}%</span>
                                </div>
                                <div class="pt-womb-meter"><div class="pt-womb-meter-fill" style="width: {{clampPercent stats.womb_receptivity_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Cervix</span>
                                    <span class="pt-bio-value"><span class="pt-os-chip {{cervixOsClass stats}}">{{cervixStateLabel stats}}</span></span>
                                </div>
                                {{#if (gt stats.vag_depth_pct 0)}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Depth</span>
                                    <span class="pt-bio-value">{{#if (gt stats.vag_depth_pct 100)}}{{stats.vag_depth_pct}}% \xB7 womb{{else}}{{clampPercent stats.vag_depth_pct}}%{{/if}}</span>
                                </div>
                                <div class="pt-womb-meter pt-depth-meter">
                                    <div class="pt-womb-meter-fill pt-depth-fill" style="width: {{vagDepthBar stats}}%"></div>
                                    <span class="pt-depth-marker"></span>
                                </div>
                                {{/if}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">This Cycle</span>
                                    <span class="pt-bio-value">{{#if stats.breeding_count}}{{stats.breeding_count}}\xD7{{else}}0{{/if}}</span>
                                </div>
                            </div>
                        </div>
                </div>
                {{/if}}

                {{#if (hasRefractoryTracking stats)}}
                <!-- MALE: SCULPTED 3D PHALLUS, SCROTUM, TESTES & VAS DEFERENS -->
                <div class="pt-bio-zone pt-zone-male {{#if physiology.isMaleLoaded}}is-loaded{{/if}} {{#if physiology.isMaleRecovering}}is-recovering{{/if}} {{#if physiology.isHighArousal}}is-aroused{{/if}} {{#if physiology.evtEjaculated}}evt-ejaculated{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-male-visuals {{#if (eq stats.sex "futanari")}}pt-futa-accent{{/if}}" style="--delta-semen-y: {{physiology.semenDeltaY}}px;">
                            <div class="pt-artwork pt-penis-container">
                                <svg class="pt-backdrop" viewBox="-6 -18 112 162" aria-hidden="true" focusable="false">
                                    <defs>
                                        <clipPath id="pt-testis-clip-l-{{@index}}">
                                            <ellipse cx="32" cy="108" rx="16.5" ry="20" transform="rotate(9 32 108)" />
                                        </clipPath>
                                        <clipPath id="pt-testis-clip-r-{{@index}}">
                                            <ellipse cx="68" cy="108" rx="16.5" ry="20" transform="rotate(-9 68 108)" />
                                        </clipPath>
                                        <radialGradient id="pt-male-aura-{{@index}}" cx="50%" cy="52%" r="54%">
                                            <stop offset="0%" stop-color="#f5c694" stop-opacity="0.14" />
                                            <stop offset="55%" stop-color="#a86472" stop-opacity="0.05" />
                                            <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                        </radialGradient>
                                        <!-- Bilobed scrotum volume -->
                                        <radialGradient id="pt-scrotum-grad-{{@index}}" cx="36%" cy="32%" r="68%">
                                            <stop offset="0%" stop-color="#8c5864" stop-opacity="0.72" />
                                            <stop offset="55%" stop-color="#4e2938" stop-opacity="0.82" />
                                            <stop offset="100%" stop-color="#210f1a" stop-opacity="0.92" />
                                        </radialGradient>
                                        <!-- Translucent testicle interior -->
                                        <radialGradient id="pt-testicle-cav-{{@index}}" cx="38%" cy="32%" r="68%">
                                            <stop offset="0%" stop-color="#764b5d" stop-opacity="0.82" />
                                            <stop offset="55%" stop-color="#3c1f2e" stop-opacity="0.90" />
                                            <stop offset="100%" stop-color="#190b15" stop-opacity="0.96" />
                                        </radialGradient>
                                        <!-- Pearlescent semen reservoir -->
                                        <linearGradient id="pt-semen-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.1">
                                            <stop offset="0%" stop-color="#d8cde0" stop-opacity="0.92" />
                                            <stop offset="30%" stop-color="#ffffff" stop-opacity="0.98" />
                                            <stop offset="68%" stop-color="#f7f2fb" stop-opacity="0.94" />
                                            <stop offset="100%" stop-color="#c3b4cf" stop-opacity="0.88" />
                                        </linearGradient>
                                        <!-- Thick Pearlescent 3D Semen Globule Gradient -->
                                        <radialGradient id="pt-semen-drop-grad-{{@index}}" cx="34%" cy="28%" r="72%">
                                            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.99" />
                                            <stop offset="40%" stop-color="#faf6fe" stop-opacity="0.95" />
                                            <stop offset="78%" stop-color="#dfd3ec" stop-opacity="0.88" />
                                            <stop offset="100%" stop-color="#f2ecfa" stop-opacity="0.94" />
                                        </radialGradient>
                                        <!-- Erect 3D Shaft cylindrical shading -->
                                        <linearGradient id="pt-male-shaft-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="#9e5e4e" />
                                            <stop offset="22%" stop-color="#f3c5ab" />
                                            <stop offset="48%" stop-color="#dc997e" />
                                            <stop offset="78%" stop-color="#a86252" />
                                            <stop offset="100%" stop-color="#61312c" />
                                        </linearGradient>
                                        <!-- Sculpted 3D Glans radial dome -->
                                        <radialGradient id="pt-male-glans-grad-{{@index}}" cx="36%" cy="28%" r="70%">
                                            <stop offset="0%" stop-color="#ffdce2" />
                                            <stop offset="32%" stop-color="#e5879a" />
                                            <stop offset="72%" stop-color="#ad445d" />
                                            <stop offset="100%" stop-color="#681c32" />
                                        </radialGradient>
                                        <linearGradient id="pt-male-corona-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="#872e45" />
                                            <stop offset="28%" stop-color="#f5aab8" />
                                            <stop offset="56%" stop-color="#cc627a" />
                                            <stop offset="100%" stop-color="#611c30" />
                                        </linearGradient>
                                        <!-- FLESH MODE: Skin-Tone Matched Lower Abdomen, Asymmetrical Scrotum & Organic Phallus -->
                                        <linearGradient id="pt-flesh-male-fade-{{@index}}" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                            <stop offset="12%" stop-color="#ffffff" />
                                            <stop offset="87%" stop-color="#ffffff" />
                                            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                        </linearGradient>
                                        <mask id="pt-flesh-male-mask-{{@index}}" maskUnits="userSpaceOnUse" x="-3" y="-8" width="106" height="150">
                                            <rect x="-3" y="-8" width="106" height="150" fill="url(#pt-flesh-male-fade-{{@index}})" />
                                        </mask>
                                        <clipPath id="pt-flesh-male-body-clip-{{@index}}">
                                            {{#if (isMascFrame stats)}}
                                            <path d="M 10 -8 L 90 -8 C 91 14 95 38 99.5 64 C 102.5 84 102 112 99.5 142 L 62.5 142 C 60.2 128 58.2 116 55.5 109 Q 50 106 44.5 109 C 41.8 116 39.8 128 37.5 142 L 0.5 142 C -2 112 -2.5 84 0.5 64 C 5 38 9 14 10 -8 Z" />
                                            {{else}}
                                            <path d="M 20 -8 C 20.8 6 22.4 18 21.2 28 C 18.8 42 5.0 58 1.8 84 C 0.5 102 2.0 124 4.8 142 L 39.2 142 C 41.6 128 43.4 116 45.2 109 Q 50 106 54.8 109 C 56.6 116 58.4 128 60.8 142 L 95.2 142 C 98.0 124 99.5 102 98.2 84 C 95.0 58 81.2 42 78.8 28 C 77.6 18 79.2 6 80 -8 Z" />
                                            {{/if}}
                                        </clipPath>
                                        <linearGradient id="pt-flesh-male-groin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="{{skinPalette.deep}}" />
                                            <stop offset="14%" stop-color="{{skinPalette.sub}}" />
                                            <stop offset="30%" stop-color="{{skinPalette.base}}" />
                                            <stop offset="50%" stop-color="{{skinPalette.hi}}" />
                                            <stop offset="70%" stop-color="{{skinPalette.base}}" />
                                            <stop offset="86%" stop-color="{{skinPalette.sub}}" />
                                            <stop offset="100%" stop-color="{{skinPalette.deep}}" />
                                        </linearGradient>
                                        <linearGradient id="pt-flesh-male-groin-v-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                            <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.34" />
                                            <stop offset="22%" stop-color="{{skinPalette.spec}}" stop-opacity="0.08" />
                                            <stop offset="72%" stop-color="{{skinPalette.warm}}" stop-opacity="0.10" />
                                            <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0.58" />
                                        </linearGradient>
                                        <radialGradient id="pt-flesh-male-hollow-{{@index}}" cx="50%" cy="50%" r="50%">
                                            <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.48" />
                                            <stop offset="52%" stop-color="{{skinPalette.deep}}" stop-opacity="0.22" />
                                            <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                        </radialGradient>
                                        <radialGradient id="pt-flesh-scrotum-sac-{{@index}}" cx="44%" cy="32%" r="68%">
                                            <stop offset="0%" stop-color="{{skinPalette.genitalHi}}" />
                                            <stop offset="38%" stop-color="{{skinPalette.genitalBase}}" />
                                            <stop offset="74%" stop-color="{{skinPalette.genitalSub}}" />
                                            <stop offset="94%" stop-color="{{skinPalette.genitalDeep}}" />
                                            <stop offset="100%" stop-color="{{skinPalette.crease}}" />
                                        </radialGradient>
                                        <radialGradient id="pt-flesh-scrotum-lobe-{{@index}}" cx="42%" cy="34%" r="56%">
                                            <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.34" />
                                            <stop offset="44%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.22" />
                                            <stop offset="82%" stop-color="{{skinPalette.genitalSub}}" stop-opacity="0.12" />
                                            <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" stop-opacity="0" />
                                        </radialGradient>
                                        <linearGradient id="pt-flesh-shaft-cyl-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="{{skinPalette.genitalDeep}}" />
                                            <stop offset="16%" stop-color="{{skinPalette.genitalSub}}" />
                                            <stop offset="38%" stop-color="{{skinPalette.genitalHi}}" />
                                            <stop offset="56%" stop-color="{{skinPalette.base}}" />
                                            <stop offset="82%" stop-color="{{skinPalette.genitalSub}}" />
                                            <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" />
                                        </linearGradient>
                                        <radialGradient id="pt-flesh-glans-dome-{{@index}}" cx="40%" cy="28%" r="70%">
                                            <stop offset="0%" stop-color="{{skinPalette.mucosaHi}}" />
                                            <stop offset="42%" stop-color="{{skinPalette.mucosaBase}}" />
                                            <stop offset="84%" stop-color="{{skinPalette.mucosaDeep}}" />
                                            <stop offset="100%" stop-color="{{skinPalette.crease}}" />
                                        </radialGradient>
                                        <linearGradient id="pt-flesh-corona-rim-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stop-color="{{skinPalette.mucosaDeep}}" />
                                            <stop offset="32%" stop-color="{{skinPalette.mucosaHi}}" />
                                            <stop offset="64%" stop-color="{{skinPalette.mucosaBase}}" />
                                            <stop offset="100%" stop-color="{{skinPalette.mucosaDeep}}" />
                                        </linearGradient>
                                        <linearGradient id="pt-flesh-root-bridge-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                            <stop offset="0%" stop-color="{{skinPalette.genitalBase}}" stop-opacity="0.96" />
                                            <stop offset="55%" stop-color="{{skinPalette.genitalSub}}" stop-opacity="0.86" />
                                            <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" stop-opacity="0" />
                                        </linearGradient>
                                        <linearGradient id="pt-flesh-shaft-gleam-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                            <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.06" />
                                            <stop offset="28%" stop-color="{{skinPalette.spec}}" stop-opacity="0.34" />
                                            <stop offset="72%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.24" />
                                            <stop offset="100%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0" />
                                        </linearGradient>
                                    </defs>

                                    <!-- Ambient backdrop & floor shadow -->
                                    <ellipse cx="50" cy="72" rx="48" ry="66" fill="url(#pt-male-aura-{{@index}})" />
                                    <g class="pt-xray-only pt-no-hit">
                                        <ellipse cx="50" cy="137" rx="34" ry="4.5" fill="rgba(0,0,0,0.48)" />
                                        {{#if (isMascFrame stats)}}
                                        <path d="M 10 -8 L 90 -8 C 91 14 95 38 99.5 64 C 102.5 84 102 112 99.5 142 L 62.5 142 C 60.2 128 58.2 116 55.5 109 Q 50 106 44.5 109 C 41.8 116 39.8 128 37.5 142 L 0.5 142 C -2 112 -2.5 84 0.5 64 C 5 38 9 14 10 -8"
                                              fill="rgba(255, 198, 210, 0.022)" stroke="rgba(255, 208, 220, 0.12)" stroke-width="0.95" stroke-linejoin="round" />
                                        {{else}}
                                        <path d="M 20 -8 C 20.8 6 22.4 18 21.2 28 C 18.8 42 5.0 58 1.8 84 C 0.5 102 2.0 124 4.8 142 L 39.2 142 C 41.6 128 43.4 116 45.2 109 Q 50 106 54.8 109 C 56.6 116 58.4 128 60.8 142 L 95.2 142 C 98.0 124 99.5 102 98.2 84 C 95.0 58 81.2 42 78.8 28 C 77.6 18 79.2 6 80 -8"
                                              fill="rgba(255, 198, 210, 0.022)" stroke="rgba(255, 208, 220, 0.12)" stroke-width="0.95" stroke-linejoin="round" />
                                        {{/if}}
                                    </g>

                                    <!-- FLESH MODE: Masc Broad Athletic Male Groin vs Fem Cinched Hourglass Waist & Curvy Hips (Femboy / Fem Futanari) -->
                                    <g class="pt-flesh-only pt-no-hit" mask="url(#pt-flesh-male-mask-{{@index}})" clip-path="url(#pt-flesh-male-body-clip-{{@index}})">
                                        {{#if (isMascFrame stats)}}
                                        <path d="M 10 -8 L 90 -8 C 91 14 95 38 99.5 64 C 102.5 84 102 112 99.5 142 L 62.5 142 C 60.2 128 58.2 116 55.5 109 Q 50 106 44.5 109 C 41.8 116 39.8 128 37.5 142 L 0.5 142 C -2 112 -2.5 84 0.5 64 C 5 38 9 14 10 -8 Z"
                                              fill="url(#pt-flesh-male-groin-{{@index}})" />
                                        <path d="M 10 -8 L 90 -8 C 91 14 95 38 99.5 64 C 102.5 84 102 112 99.5 142 L 62.5 142 C 60.2 128 58.2 116 55.5 109 Q 50 106 44.5 109 C 41.8 116 39.8 128 37.5 142 L 0.5 142 C -2 112 -2.5 84 0.5 64 C 5 38 9 14 10 -8 Z"
                                              fill="url(#pt-flesh-male-groin-v-{{@index}})" />
                                        <!-- Muscular 3D Quadriceps Volume Highlights on Left & Right Thighs -->
                                        <ellipse cx="19" cy="116" rx="16" ry="26" transform="rotate(-4 19 116)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.65" />
                                        <ellipse cx="81" cy="116" rx="16" ry="26" transform="rotate(4 81 116)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.65" />
                                        <!-- Airbrushed Lower Abs, Linea Alba & Adonis-Belt Iliac Furrows -->
                                        <ellipse cx="50" cy="8" rx="3.2" ry="14" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.52" />
                                        <ellipse cx="32" cy="18" rx="4.2" ry="22" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.44" />
                                        <ellipse cx="68" cy="18" rx="4.2" ry="22" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.44" />
                                        <ellipse cx="24" cy="70" rx="4.8" ry="28" transform="rotate(-28 24 70)" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.78" />
                                        <ellipse cx="76" cy="70" rx="4.8" ry="28" transform="rotate(28 76 70)" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.78" />
                                        <!-- Recessed Masculine Navel Above Erect Glans Tip -->
                                        <ellipse cx="50" cy="14.5" rx="2.4" ry="3.0" fill="url(#pt-flesh-male-hollow-{{@index}})" />
                                        <ellipse cx="50" cy="14.4" rx="1.2" ry="1.65" fill="{{skinPalette.crease}}" opacity="0.58" />
                                        <!-- Soft Diffused Cast Shadow of Scaled Phallus & Scrotum Against Abdomen/Thighs -->
                                        <ellipse data-pt-role="male-flesh-shaft-shadow" cx="{{maleGeometry.fleshShaftShadowX}}" cy="{{maleGeometry.fleshShaftShadowY}}" rx="11.5" ry="28" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.92" />
                                        <ellipse cx="38" cy="114" rx="8.5" ry="15" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.90" />
                                        <ellipse cx="62" cy="114" rx="8.5" ry="15" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.90" />
                                        {{else}}
                                        <path d="M 20 -8 C 20.8 6 22.4 18 21.2 28 C 18.8 42 5.0 58 1.8 84 C 0.5 102 2.0 124 4.8 142 L 39.2 142 C 41.6 128 43.4 116 45.2 109 Q 50 106 54.8 109 C 56.6 116 58.4 128 60.8 142 L 95.2 142 C 98.0 124 99.5 102 98.2 84 C 95.0 58 81.2 42 78.8 28 C 77.6 18 79.2 6 80 -8 Z"
                                              fill="url(#pt-flesh-male-groin-{{@index}})" />
                                        <path d="M 20 -8 C 20.8 6 22.4 18 21.2 28 C 18.8 42 5.0 58 1.8 84 C 0.5 102 2.0 124 4.8 142 L 39.2 142 C 41.6 128 43.4 116 45.2 109 Q 50 106 54.8 109 C 56.6 116 58.4 128 60.8 142 L 95.2 142 C 98.0 124 99.5 102 98.2 84 C 95.0 58 81.2 42 78.8 28 C 77.6 18 79.2 6 80 -8 Z"
                                              fill="url(#pt-flesh-male-groin-v-{{@index}})" />
                                        <!-- Plush Feminine Rounded Thighs, Wide Hip Bloom, Smooth Tummy & Delicate Teardrop Navel -->
                                        <ellipse cx="22" cy="116" rx="17" ry="25" transform="rotate(-4 22 116)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.62" />
                                        <ellipse cx="78" cy="116" rx="17" ry="25" transform="rotate(4 78 116)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.62" />
                                        <ellipse cx="19" cy="72" rx="9.5" ry="15" transform="rotate(-12 19 72)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.48" />
                                        <ellipse cx="81" cy="72" rx="9.5" ry="15" transform="rotate(12 81 72)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.48" />
                                        <ellipse cx="50" cy="4" rx="3.0" ry="12" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.42" />
                                        <ellipse cx="50" cy="15.0" rx="2.5" ry="3.4" fill="url(#pt-flesh-male-hollow-{{@index}})" />
                                        <ellipse cx="50" cy="14.8" rx="1.2" ry="1.9" fill="{{skinPalette.crease}}" opacity="0.56" />
                                        <path d="M 48.6 13.5 Q 50 12.2 51.4 13.5" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.46" stroke-width="0.78" stroke-linecap="round" />
                                        <!-- Soft Feminine Bikini-Line Creases & Inner-Thigh Cradling Shadows -->
                                        <ellipse cx="29.5" cy="76" rx="3.8" ry="19" transform="rotate(-34 29.5 76)" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.66" />
                                        <ellipse cx="70.5" cy="76" rx="3.8" ry="19" transform="rotate(34 70.5 76)" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.66" />
                                        <ellipse data-pt-role="male-flesh-shaft-shadow" cx="{{maleGeometry.fleshShaftShadowX}}" cy="{{maleGeometry.fleshShaftShadowY}}" rx="11.0" ry="27" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.88" />
                                        <ellipse cx="40" cy="115" rx="7.8" ry="15" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.86" />
                                        <ellipse cx="60" cy="115" rx="7.8" ry="15" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.86" />
                                        {{/if}}
                                    </g>
                                </svg>
                                <svg class="pt-penis-svg" viewBox="-6 -18 112 162" data-pt-semen-pct="{{semenPercent stats}}" aria-hidden="true" focusable="false">

                                    <!-- Root-Welded Elastic Bilobed Scrotal Sac + Independent Left/Right Testes -->
                                    <g class="pt-jiggle-part pt-scrotum-unit" data-pt-jiggle="scrotum" data-pt-origin="50 84" data-pt-mass="{{physiology.scrotumMass}}">
                                        <!-- X-RAY CUTAWAY SCROTAL SAC & DYNAMIC VAS DEFERENS -->
                                        <g class="pt-xray-only" data-pt-action="pulse-male" data-pt-tip="{{physiology.testesTip}}">
                                            <path data-pt-role="male-xray-sac" class="pt-scrotum-sac" fill="url(#pt-scrotum-grad-{{@index}})" d="{{maleGeometry.xraySacPath}}" />
                                            <path data-pt-role="male-xray-raphe" d="{{maleGeometry.xrayRaphePath}}" fill="none" stroke="rgba(16,4,12,0.45)" stroke-width="1.6" stroke-linecap="round" />
                                            <path data-pt-role="male-xray-sac-gleam" d="{{maleGeometry.xraySacGleamPath}}" fill="none" stroke="rgba(255,235,244,0.22)" stroke-width="1.3" stroke-linecap="round" />
                                            <path data-pt-role="male-xray-vas" class="pt-vas-deferens" d="{{maleGeometry.xrayVasPath}}" />
                                            <path data-pt-role="male-xray-vas-pulse" class="pt-vas-pulse" d="{{maleGeometry.xrayVasPath}}" />
                                        </g>

                                        <!-- FLESH MODE: Root-Welded Pendulous Asymmetrical Scrotal Sac -->
                                        <g class="pt-flesh-only" data-pt-action="pulse-male" data-pt-tip="{{physiology.fleshTestesTip}}">
                                            <ellipse cx="50" cy="103" rx="24" ry="22" fill="transparent" />
                                            <path data-pt-role="male-flesh-sac" d="{{maleGeometry.fleshSacPath}}" fill="url(#pt-flesh-scrotum-sac-{{@index}})" />
                                            <ellipse data-pt-role="male-flesh-sac-cleft" cx="{{maleGeometry.fleshSacCleftX}}" cy="{{maleGeometry.fleshSacCleftY}}" rx="3.8" ry="{{maleGeometry.fleshSacCleftRY}}" fill="url(#pt-flesh-male-hollow-{{@index}})" opacity="0.84" />
                                        </g>

                                        <!-- LEFT TESTIS CONTINUUM SOFT-BODY UNIT -->
                                        <g class="pt-jiggle-part pt-testis-unit" data-pt-jiggle="testis-l" data-pt-origin="38 90" data-pt-mass="{{physiology.scrotumMass}}">
                                            <g class="pt-xray-only" data-pt-role="male-xray-testis-l" data-pt-action="pulse-male" data-pt-tip="{{physiology.testesTip}}">
                                                <ellipse cx="32" cy="108" rx="16.5" ry="20" transform="rotate(9 32 108)" fill="url(#pt-testicle-cav-{{@index}})" />
                                                <path class="pt-epididymis" d="M 20 100 C 21 90 28 85 36 87" />
                                                <g clip-path="url(#pt-testis-clip-l-{{@index}})" pointer-events="none">
                                                    <rect class="pt-semen-fill" fill="url(#pt-semen-grad-{{@index}})" x="0" y="{{semenFillTop (semenPercent stats)}}" width="54" height="{{semenFillHeight (semenPercent stats)}}" />
                                                    {{#if (gt (semenPercent stats) 0)}}
                                                    <g class="pt-jiggle-fluid">
                                                        <g class="pt-meniscus-slosh">
                                                            <ellipse class="pt-meniscus-top" cx="32" cy="{{semenFillTop (semenPercent stats)}}" rx="17" ry="2.8" />
                                                            <path class="pt-meniscus-glint" d="M 22 {{subtract (semenFillTop (semenPercent stats)) 0.3}} Q 31 {{add (semenFillTop (semenPercent stats)) 1.2}} 40 {{subtract (semenFillTop (semenPercent stats)) 0.2}}" />
                                                        </g>
                                                        <circle class="pt-fluid-bubble" cx="29" cy="{{add (semenFillTop (semenPercent stats)) 7}}" r="1.1" fill="rgba(255,255,255,0.62)" />
                                                    </g>
                                                    {{/if}}
                                                    <rect x="40" y="84" width="10" height="48" fill="rgba(20,6,18,0.22)" />
                                                </g>
                                                <ellipse class="pt-testicle-wall" cx="32" cy="108" rx="16.5" ry="20" transform="rotate(9 32 108)" fill="none" />
                                                <path d="M 23.5 96 C 21.5 102 21.5 109 23.8 115" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.6" stroke-linecap="round" pointer-events="none" />
                                            </g>
                                            <!-- FLESH MODE: Left Scrotal Lobe Volume (constrained smoothly inside elastic sac) -->
                                            <g class="pt-flesh-only" data-pt-action="pulse-male" data-pt-tip="{{physiology.fleshTestesTip}}">
                                                <ellipse data-pt-role="male-flesh-lobe-l" cx="{{maleGeometry.fleshLobeLX}}" cy="{{maleGeometry.fleshLobeLY}}" rx="{{maleGeometry.fleshLobeLRX}}" ry="{{maleGeometry.fleshLobeLRY}}" transform="rotate({{maleGeometry.fleshLobeLRot}} {{maleGeometry.fleshLobeLX}} {{maleGeometry.fleshLobeLY}})" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" />
                                            </g>
                                        </g>

                                        <!-- RIGHT TESTIS CONTINUUM SOFT-BODY UNIT -->
                                        <g class="pt-jiggle-part pt-testis-unit" data-pt-jiggle="testis-r" data-pt-origin="62 90" data-pt-mass="{{physiology.scrotumMass}}">
                                            <g class="pt-xray-only" data-pt-role="male-xray-testis-r" data-pt-action="pulse-male" data-pt-tip="{{physiology.testesTip}}">
                                                <ellipse cx="68" cy="108" rx="16.5" ry="20" transform="rotate(-9 68 108)" fill="url(#pt-testicle-cav-{{@index}})" />
                                                <path class="pt-epididymis" d="M 80 100 C 79 90 72 85 64 87" />
                                                <g clip-path="url(#pt-testis-clip-r-{{@index}})" pointer-events="none">
                                                    <rect class="pt-semen-fill" fill="url(#pt-semen-grad-{{@index}})" x="46" y="{{semenFillTop (semenPercent stats)}}" width="54" height="{{semenFillHeight (semenPercent stats)}}" />
                                                    {{#if (gt (semenPercent stats) 0)}}
                                                    <g class="pt-jiggle-fluid">
                                                        <g class="pt-meniscus-slosh">
                                                            <ellipse class="pt-meniscus-top" cx="68" cy="{{semenFillTop (semenPercent stats)}}" rx="17" ry="2.8" />
                                                            <path class="pt-meniscus-glint" d="M 58 {{subtract (semenFillTop (semenPercent stats)) 0.3}} Q 67 {{add (semenFillTop (semenPercent stats)) 1.2}} 76 {{subtract (semenFillTop (semenPercent stats)) 0.2}}" />
                                                        </g>
                                                        <circle class="pt-fluid-bubble" style="animation-delay: 1.4s;" cx="71" cy="{{add (semenFillTop (semenPercent stats)) 8}}" r="1.0" fill="rgba(255,255,255,0.58)" />
                                                    </g>
                                                    {{/if}}
                                                    <rect x="77" y="84" width="10" height="48" fill="rgba(20,6,18,0.24)" />
                                                </g>
                                                <ellipse class="pt-testicle-wall" cx="68" cy="108" rx="16.5" ry="20" transform="rotate(-9 68 108)" fill="none" />
                                                <path d="M 59.5 96 C 57.8 102 58 109 60.2 115" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-linecap="round" pointer-events="none" />
                                            </g>
                                            <!-- FLESH MODE: Right Scrotal Lobe Volume (subtly higher natural hang) -->
                                            <g class="pt-flesh-only" data-pt-action="pulse-male" data-pt-tip="{{physiology.fleshTestesTip}}">
                                                <ellipse data-pt-role="male-flesh-lobe-r" cx="{{maleGeometry.fleshLobeRX}}" cy="{{maleGeometry.fleshLobeRY}}" rx="{{maleGeometry.fleshLobeRRX}}" ry="{{maleGeometry.fleshLobeRRY}}" transform="rotate({{maleGeometry.fleshLobeRRot}} {{maleGeometry.fleshLobeRX}} {{maleGeometry.fleshLobeRY}})" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" />
                                            </g>
                                        </g>

                                        <!-- FLESH MODE: Seamless Anatomical Median Scrotal Raphe -->
                                        <g class="pt-flesh-only pt-no-hit">
                                            <path data-pt-role="male-flesh-raphe" d="{{maleGeometry.fleshRaphePath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.44" stroke-width="0.95" stroke-linecap="round" />
                                        </g>
                                    </g>

                                    <!-- Seamless Penoscrotal Root Bridge & Dynamic Underside Shadow (moves 1:1 with live shaft root) -->
                                    <ellipse data-pt-role="male-xray-root-shadow" class="pt-xray-only" cx="{{maleGeometry.xrayRootShadowX}}" cy="{{maleGeometry.xrayRootShadowY}}" rx="16.5" ry="5.8" fill="rgba(24,6,12,0.48)" pointer-events="none" />
                                    <g class="pt-flesh-only pt-no-hit">
                                        <path data-pt-role="male-flesh-root-bridge" d="{{maleGeometry.fleshRootBridgePath}}" fill="url(#pt-flesh-root-bridge-{{@index}})" />
                                        <path data-pt-role="male-flesh-root-shadow" d="{{maleGeometry.fleshRootShadowPath}}" fill="{{skinPalette.crease}}" opacity="0.34" />
                                    </g>

                                    <!-- Erect 3D Shaft & Glans (Root-Pinned Elastic Cantilever Beam + Tangent Glans Follow-Through) -->
                                    <g class="pt-jiggle-part pt-penis-unit" data-pt-jiggle="penis" data-pt-origin="50 86" data-pt-mass="1.0">
                                        <g class="pt-male-shaft-group" data-pt-action="pulse-male" data-pt-tip="{{physiology.maleTip}}">
                                            <!-- X-RAY CUTAWAY SHAFT & URETHRA -->
                                            <g class="pt-xray-only">
                                                <path data-pt-role="male-xray-shaft" class="pt-penis-shaft-body" fill="url(#pt-male-shaft-grad-{{@index}})" d="{{maleGeometry.xrayShaftPath}}" />
                                                <path data-pt-role="male-xray-urethra" class="pt-penis-urethra pt-no-hit" d="{{maleGeometry.xrayUrethraPath}}" />
                                                <path data-pt-role="male-xray-vas-pulse-shaft" class="pt-vas-pulse pt-no-hit" d="{{maleGeometry.xrayVasPulseShaftPath}}" />
                                                <path data-pt-role="male-xray-shaft-gleam" d="{{maleGeometry.xrayShaftGleamPath}}" fill="none" stroke="rgba(255,244,238,0.42)" stroke-width="2.7" stroke-linecap="round" />
                                                <path data-pt-role="male-xray-shaft-vein" class="pt-shaft-vein" d="{{maleGeometry.xrayShaftVeinPath}}" />
                                                <path data-pt-role="male-xray-shaft-vein-gloss" class="pt-shaft-vein-gloss" d="{{maleGeometry.xrayShaftVeinGlossPath}}" />
                                                <path data-pt-role="male-xray-sulcus" class="pt-shaft-sulcus" d="{{maleGeometry.xraySulcusPath}}" />
                                            </g>

                                            <!-- FLESH MODE: Root-Welded Skin-Matched Erect Shaft -->
                                            <g class="pt-flesh-only">
                                                <rect x="36" y="24" width="28" height="65" rx="12" fill="transparent" />
                                                <path data-pt-role="male-flesh-shaft" d="{{maleGeometry.fleshShaftPath}}" fill="url(#pt-flesh-shaft-cyl-{{@index}})" />
                                                <path data-pt-role="male-flesh-shaft-gleam" d="{{maleGeometry.fleshShaftGleamPath}}" fill="none" stroke="url(#pt-flesh-shaft-gleam-{{@index}})" stroke-width="3.6" stroke-linecap="round" />
                                                <path data-pt-role="male-flesh-shaft-vein" d="{{maleGeometry.fleshShaftVeinPath}}" fill="none" stroke="{{skinPalette.genitalDeep}}" stroke-opacity="0.21" stroke-width="0.92" stroke-linecap="round" />
                                                <path data-pt-role="male-flesh-shaft-vein-tint" d="{{maleGeometry.fleshShaftVeinTintPath}}" fill="none" stroke="{{skinPalette.vein}}" stroke-opacity="0.72" stroke-width="0.62" stroke-linecap="round" />
                                                <path data-pt-role="male-flesh-prepuce" d="{{maleGeometry.fleshPrepucePath}}" fill="none" stroke="{{skinPalette.genitalDeep}}" stroke-opacity="0.34" stroke-width="0.9" stroke-linecap="round" />
                                                <path data-pt-role="male-flesh-sulcus" d="{{maleGeometry.fleshSulcusPath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.66" stroke-width="1.65" stroke-linecap="round" />
                                            </g>

                                            <!-- X-RAY GLANS + EASTER EGG SEMEN EMITTER -->
                                            <g class="pt-xray-only" data-pt-role="male-xray-glans">
                                                <path fill="url(#pt-male-corona-grad-{{@index}})" stroke="rgba(85,24,38,0.45)" stroke-width="0.7"
                                                      d="M 33.4 25.4 C 33.4 30.8 40.5 33.6 50 33.6 C 59.5 33.6 66.6 30.8 66.6 25.4 C 66.6 21.8 59.5 20.4 50 20.4 C 40.5 20.4 33.4 21.8 33.4 25.4 Z" />
                                                <path class="pt-penis-glans-body" fill="url(#pt-male-glans-grad-{{@index}})"
                                                      d="M 50 2.5 C 59.2 2.5 66.2 12 65.8 24.4 C 65.4 29.4 58.6 31.6 50 31.6 C 41.4 31.6 34.6 29.4 34.2 24.4 C 33.8 12 40.8 2.5 50 2.5 Z" />
                                                <path d="M 40.5 11.4 C 42.4 7.2 46.2 5.4 48.6 6.8 C 45.2 10.2 43.2 15.8 42.4 21.4 C 39.8 20.2 39.2 14.8 40.5 11.4 Z" fill="rgba(255,248,252,0.58)" />
                                                <path d="M 37.5 27.6 Q 50 31.2 61.5 27.6" fill="none" stroke="rgba(255,235,242,0.44)" stroke-width="1.15" stroke-linecap="round" />
                                                <path class="pt-shaft-meatus" d="M 50 5.5 L 50 11" />
                                                {{#if (gt (semenPercent stats) 55)}}
                                                <circle class="pt-penis-precum" cx="50" cy="4.4" r="2.1" />
                                                <circle cx="49.3" cy="3.8" r="0.65" fill="#ffffff" />
                                                {{/if}}
                                                <g class="pt-easter-semen" transform="translate(50, 5.2)" pointer-events="none">
                                                    <g class="pt-semen-leak-group">
                                                        <g class="pt-semen-glans-trail">
                                                            <path d="M 0 -0.2 C -1.2 5.8 -2.9 13.2 -3.5 21.8" fill="none" stroke="rgba(248,242,255,0.68)" stroke-width="2.2" stroke-linecap="round" />
                                                            <path d="M -0.35 -0.2 C -1.5 5.8 -3.2 13.2 -3.8 21.8" fill="none" stroke="#ffffff" stroke-width="0.75" stroke-linecap="round" />
                                                            <path d="M -6.4 21.3 Q -3.5 23.8 -0.6 21.8 Q -3.5 22.6 -6.4 21.3 Z" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                        </g>
                                                        <g class="pt-semen-meatus-bead">
                                                            <ellipse cx="0" cy="-0.85" rx="2.9" ry="2.15" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-0.85" cy="-1.45" r="0.72" fill="#ffffff" />
                                                        </g>
                                                        <path class="pt-semen-leak-thread" d="M -4.1 22.1 Q -3.5 26.8 -3.5 31.4 Q -3.5 26.8 -2.9 22.1 Z" fill="rgba(250,246,255,0.88)" />
                                                        <g class="pt-semen-leak-drop-a">
                                                            <path d="M -3.5 22.2 C -3.5 22.2 -1.25 25.6 -1.25 27.1 C -1.25 28.4 -2.26 29.35 -3.5 29.35 C -4.74 29.35 -5.75 28.4 -5.75 27.1 C -5.75 25.6 -3.5 22.2 -3.5 22.2 Z" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-4.2" cy="26.5" r="0.62" fill="#ffffff" />
                                                        </g>
                                                        <g class="pt-semen-leak-drop-b">
                                                            <path d="M -3.5 22.4 C -3.5 22.4 -1.75 25.1 -1.75 26.3 C -1.75 27.35 -2.53 28.1 -3.5 28.1 C -4.47 28.1 -5.25 27.35 -5.25 26.3 C -5.25 25.1 -3.5 22.4 -3.5 22.4 Z" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-4.05" cy="25.8" r="0.5" fill="#ffffff" />
                                                        </g>
                                                        <g class="pt-semen-tip-ooze">
                                                            <ellipse cx="2.4" cy="3.8" rx="1.35" ry="2.0" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="1.95" cy="3.1" r="0.46" fill="#ffffff" />
                                                        </g>
                                                    </g>
                                                    <g class="pt-semen-shoot-group">
                                                        <circle class="pt-semen-meatus-flash" cx="0" cy="-1.2" r="3.4" fill="rgba(255,255,255,0.88)" />
                                                        <path class="pt-semen-rope-outer pt-spurt-1" pathLength="100" stroke-width="3.1" d="M 0 -1.0 C -3.2 -19.5 -13.8 -22.0 -23.5 -5.5" />
                                                        <path class="pt-semen-rope-core pt-spurt-1" pathLength="100" stroke-width="1.25" d="M 0 -1.0 C -3.2 -19.5 -13.8 -22.0 -23.5 -5.5" />
                                                        <path class="pt-semen-rope-outer pt-spurt-2" pathLength="100" stroke-width="2.7" d="M 0 -1.0 C 3.0 -18.0 12.8 -20.2 21.8 -4.0" />
                                                        <path class="pt-semen-rope-core pt-spurt-2" pathLength="100" stroke-width="1.1" d="M 0 -1.0 C 3.0 -18.0 12.8 -20.2 21.8 -4.0" />
                                                        <path class="pt-semen-rope-outer pt-spurt-3" pathLength="100" stroke-width="2.35" d="M 0 -1.0 C -1.6 -13.5 -7.8 -15.0 -13.2 -1.5" />
                                                        <path class="pt-semen-rope-core pt-spurt-3" pathLength="100" stroke-width="0.95" d="M 0 -1.0 C -1.6 -13.5 -7.8 -15.0 -13.2 -1.5" />
                                                        <path class="pt-semen-rope-outer pt-spurt-4" pathLength="100" stroke-width="2.15" d="M 0 -1.0 C 1.5 -8.2 6.2 -9.0 9.6 4.5" />
                                                        <path class="pt-semen-rope-core pt-spurt-4" pathLength="100" stroke-width="0.85" d="M 0 -1.0 C 1.5 -8.2 6.2 -9.0 9.6 4.5" />
                                                        <g class="pt-semen-glob pt-glob-1a">
                                                            <ellipse cx="0" cy="-1" rx="2.1" ry="1.55" transform="rotate(-28)" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-0.6" cy="-1.4" r="0.55" fill="#ffffff" />
                                                        </g>
                                                        <circle class="pt-semen-glob pt-glob-1b" cx="0" cy="-1" r="1.35" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                        <g class="pt-semen-glob pt-glob-2a">
                                                            <ellipse cx="0" cy="-1" rx="1.95" ry="1.45" transform="rotate(26)" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-0.5" cy="-1.35" r="0.5" fill="#ffffff" />
                                                        </g>
                                                        <circle class="pt-semen-glob pt-glob-2b" cx="0" cy="-1" r="1.25" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                        <circle class="pt-semen-glob pt-glob-3" cx="0" cy="-1" r="1.55" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                    </g>
                                                </g>
                                            </g>

                                            <!-- FLESH MODE GLANS + TANGENT-MOUNTED EASTER EGG SEMEN EMITTER -->
                                            <g class="pt-flesh-only" data-pt-role="male-flesh-glans">
                                                <path d="M 40.9 41.2 C 40.9 44.2 45.0 45.6 50 44.4 C 55.0 45.6 59.1 44.2 59.1 41.2 C 59.1 39.0 55.1 38.0 50 38.0 C 44.9 38.0 40.9 39.0 40.9 41.2 Z"
                                                      fill="url(#pt-flesh-corona-rim-{{@index}})" />
                                                <path d="M 50 26.2 C 55.2 26.2 58.9 32.2 58.7 40.2 C 58.6 43.0 54.9 44.4 50 43.3 C 45.1 44.4 41.4 43.0 41.3 40.2 C 41.1 32.2 44.8 26.2 50 26.2 Z"
                                                      fill="url(#pt-flesh-glans-dome-{{@index}})" />
                                                <ellipse cx="47.0" cy="33.8" rx="3.8" ry="5.6" transform="rotate(-14 47.0 33.8)" fill="url(#pt-flesh-scrotum-lobe-{{@index}})" opacity="0.92" />
                                                <path d="M 42.8 42.0 C 45.5 43.6 48.0 43.3 49.5 42.7 M 57.2 42.0 C 54.5 43.6 52.0 43.3 50.5 42.7"
                                                      fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.28" stroke-width="0.72" stroke-linecap="round" />
                                                <path d="M 50 27.6 L 50 31.2" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.72" stroke-width="0.92" stroke-linecap="round" />
                                                <path d="M 49.45 28.0 L 49.45 30.6" fill="none" stroke="{{skinPalette.mucosaHi}}" stroke-opacity="0.45" stroke-width="0.42" stroke-linecap="round" />
                                                {{#if (gt (semenPercent stats) 55)}}
                                                <circle class="pt-penis-precum" cx="50" cy="26.0" r="1.4" />
                                                <circle cx="49.5" cy="25.6" r="0.45" fill="#ffffff" />
                                                {{/if}}
                                                <!-- Easter Egg: Up/Down Stroke Semen Leak & Multi-Rope Ballistic Semen Shoot -->
                                                <g class="pt-easter-semen" transform="translate(50, 26.8) scale(0.68)" pointer-events="none">
                                                    <!-- Stage 1: Gentle/Moderate Stroke Leak (meatus bead + glans rivulet + corona drip) -->
                                                    <g class="pt-semen-leak-group">
                                                        <g class="pt-semen-glans-trail">
                                                            <path d="M 0 -0.2 C -1.2 5.8 -2.9 13.2 -3.5 21.8" fill="none" stroke="rgba(248,242,255,0.68)" stroke-width="2.2" stroke-linecap="round" />
                                                            <path d="M -0.35 -0.2 C -1.5 5.8 -3.2 13.2 -3.8 21.8" fill="none" stroke="#ffffff" stroke-width="0.75" stroke-linecap="round" />
                                                            <path d="M -6.4 21.3 Q -3.5 23.8 -0.6 21.8 Q -3.5 22.6 -6.4 21.3 Z" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                        </g>
                                                        <g class="pt-semen-meatus-bead">
                                                            <ellipse cx="0" cy="-0.85" rx="2.9" ry="2.15" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-0.85" cy="-1.45" r="0.72" fill="#ffffff" />
                                                        </g>
                                                        <path class="pt-semen-leak-thread" d="M -4.1 22.1 Q -3.5 26.8 -3.5 31.4 Q -3.5 26.8 -2.9 22.1 Z" fill="rgba(250,246,255,0.88)" />
                                                        <g class="pt-semen-leak-drop-a">
                                                            <path d="M -3.5 22.2 C -3.5 22.2 -1.25 25.6 -1.25 27.1 C -1.25 28.4 -2.26 29.35 -3.5 29.35 C -4.74 29.35 -5.75 28.4 -5.75 27.1 C -5.75 25.6 -3.5 22.2 -3.5 22.2 Z"
                                                                  fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-4.2" cy="26.5" r="0.62" fill="#ffffff" />
                                                        </g>
                                                        <g class="pt-semen-leak-drop-b">
                                                            <path d="M -3.5 22.4 C -3.5 22.4 -1.75 25.1 -1.75 26.3 C -1.75 27.35 -2.53 28.1 -3.5 28.1 C -4.47 28.1 -5.25 27.35 -5.25 26.3 C -5.25 25.1 -3.5 22.4 -3.5 22.4 Z"
                                                                  fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-4.05" cy="25.8" r="0.5" fill="#ffffff" />
                                                        </g>
                                                        <g class="pt-semen-tip-ooze">
                                                            <ellipse cx="2.4" cy="3.8" rx="1.35" ry="2.0" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="1.95" cy="3.1" r="0.46" fill="#ffffff" />
                                                        </g>
                                                    </g>

                                                    <!-- Stage 2: High-Intensity Stroking Climax (4 Staggered Ballistic Semen Ropes & Globules) -->
                                                    <g class="pt-semen-shoot-group">
                                                        <circle class="pt-semen-meatus-flash" cx="0" cy="-1.2" r="3.4" fill="rgba(255,255,255,0.88)" />
                                                        <!-- Spurt 1: High Left Parabolic Rope -->
                                                        <path class="pt-semen-rope-outer pt-spurt-1" pathLength="100" stroke-width="3.1" d="M 0 -1.0 C -3.2 -19.5 -13.8 -22.0 -23.5 -5.5" />
                                                        <path class="pt-semen-rope-core pt-spurt-1" pathLength="100" stroke-width="1.25" d="M 0 -1.0 C -3.2 -19.5 -13.8 -22.0 -23.5 -5.5" />
                                                        <!-- Spurt 2: High Right Parabolic Rope -->
                                                        <path class="pt-semen-rope-outer pt-spurt-2" pathLength="100" stroke-width="2.7" d="M 0 -1.0 C 3.0 -18.0 12.8 -20.2 21.8 -4.0" />
                                                        <path class="pt-semen-rope-core pt-spurt-2" pathLength="100" stroke-width="1.1" d="M 0 -1.0 C 3.0 -18.0 12.8 -20.2 21.8 -4.0" />
                                                        <!-- Spurt 3: Center-Left Fountain Arc -->
                                                        <path class="pt-semen-rope-outer pt-spurt-3" pathLength="100" stroke-width="2.35" d="M 0 -1.0 C -1.6 -13.5 -7.8 -15.0 -13.2 -1.5" />
                                                        <path class="pt-semen-rope-core pt-spurt-3" pathLength="100" stroke-width="0.95" d="M 0 -1.0 C -1.6 -13.5 -7.8 -15.0 -13.2 -1.5" />
                                                        <!-- Spurt 4: Final Thick Arc Draping Over Glans -->
                                                        <path class="pt-semen-rope-outer pt-spurt-4" pathLength="100" stroke-width="2.15" d="M 0 -1.0 C 1.5 -8.2 6.2 -9.0 9.6 4.5" />
                                                        <path class="pt-semen-rope-core pt-spurt-4" pathLength="100" stroke-width="0.85" d="M 0 -1.0 C 1.5 -8.2 6.2 -9.0 9.6 4.5" />

                                                        <!-- Ballistic Pearlescent Semen Globules -->
                                                        <g class="pt-semen-glob pt-glob-1a">
                                                            <ellipse cx="0" cy="-1" rx="2.1" ry="1.55" transform="rotate(-28)" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-0.6" cy="-1.4" r="0.55" fill="#ffffff" />
                                                        </g>
                                                        <circle class="pt-semen-glob pt-glob-1b" cx="0" cy="-1" r="1.35" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                        <g class="pt-semen-glob pt-glob-2a">
                                                            <ellipse cx="0" cy="-1" rx="1.95" ry="1.45" transform="rotate(26)" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                            <circle cx="-0.5" cy="-1.35" r="0.5" fill="#ffffff" />
                                                        </g>
                                                        <circle class="pt-semen-glob pt-glob-2b" cx="0" cy="-1" r="1.25" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                        <circle class="pt-semen-glob pt-glob-3" cx="0" cy="-1" r="1.55" fill="url(#pt-semen-drop-grad-{{@index}})" />
                                                    </g>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                    <!-- Haptic click / prostate-coupled twitch ring -->
                                    <circle class="pt-haptic-ring pt-haptic-ring-male" cx="50" cy="22" r="14" />
                                    <circle class="pt-touch-ripple" cx="50" cy="70" r="8" />
                                </svg>
                            </div>
                            <div class="pt-male-footer">
                                <span class="pt-semen-chip">{{semenPercent stats}}%</span>
                                <div class="pt-cooldown-track">
                                    <div class="pt-cooldown-fill" style="width: {{#if (gt stats.refractory_minutes 0)}}{{divide (multiply (subtract stats.refractory_total stats.refractory_minutes) 100) stats.refractory_total}}{{else}}100{{/if}}%"></div>
                                </div>
                            </div>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Semen & Fertility</h4>
                                {{#if (gt stats.refractory_minutes 0)}}
                                    <span class="pt-risk-badge risk-med">Recovery</span>
                                {{else}}
                                    <span class="pt-risk-badge risk-low">Ready</span>
                                {{/if}}
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Volume</span>
                                    <span class="pt-bio-value">
                                        {{#if stats.semen_capacity_ml}}{{stats.semen_ml}} / {{stats.semen_capacity_ml}} ml{{else}}Unknown{{/if}}
                                    </span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill" style="width: {{semenPercent stats}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Sperm</span>
                                    <span class="pt-bio-value">{{maleFertilityLabel stats}} {{#if (maleFertilityPercent stats)}}({{maleFertilityPercent stats}}%){{/if}}</span>
                                </div>
                                <div class="pt-metric-bar"><div class="pt-metric-fill pt-fertility-fill" style="width: {{maleFertilityPercent stats}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Cooldown</span>
                                    <span class="pt-bio-value">
                                        {{#if (gt stats.refractory_minutes 60)}}~{{divideRoundUp stats.refractory_minutes 60}} hours{{else if (gt stats.refractory_minutes 0)}}~{{stats.refractory_minutes}} minutes{{else}}Ready{{/if}}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {{/if}}

                    {{#if (hasAnalTracking stats)}}
                    <!-- ANAL CANAL, PROSTATE, SPHINCTER & LAYERED 3D PENETRATION -->
                <div class="pt-bio-zone pt-zone-anal {{#if physiology.isAnalPenetrated}}is-penetrated{{/if}} {{#if physiology.isProstateHit}}is-prostate-hit{{/if}} {{#if physiology.evtAnalFillSurge}}evt-fill-surge{{/if}} {{#if physiology.evtAnalThrustIn}}evt-thrust-in{{/if}} {{#if physiology.evtProstateSpike}}evt-prostate-spike{{/if}}">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-artwork pt-anal-vessel" style="--delta-fill-y: {{physiology.analFillDeltaY}}px; --delta-thrust-y: {{physiology.analThrustDeltaY}}px;">
                            <svg class="pt-backdrop" viewBox="-4 0 108 136" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-anal-clip-{{@index}}">
                                        <path d="M 40 15 C 32 30 24 50 28 80 C 30 95 42 105 45 106 C 48 107 52 107 55 106 C 58 105 70 95 72 80 C 76 50 68 30 60 15 C 55 20 45 20 40 15 Z" />
                                    </clipPath>
                                    <clipPath id="pt-anal-shaft-clip-{{@index}}">
                                        <rect x="20" y="14" width="60" height="119" />
                                    </clipPath>
                                    <radialGradient id="pt-anal-aura-{{@index}}" cx="50%" cy="54%" r="54%">
                                        <stop offset="0%" stop-color="#c084fc" stop-opacity="0.18" />
                                        <stop offset="60%" stop-color="#701a75" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Thick 3D Rectal Wall -->
                                    <linearGradient id="pt-anal-wall-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.15">
                                        <stop offset="0%" stop-color="#9e4ab8" />
                                        <stop offset="26%" stop-color="#ba62cc" />
                                        <stop offset="56%" stop-color="#6b2180" />
                                        <stop offset="86%" stop-color="#3e0d52" />
                                        <stop offset="100%" stop-color="#220530" />
                                    </linearGradient>
                                    <!-- Recessed Cylindrical 3D Cavity -->
                                    <linearGradient id="pt-anal-cav-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#4e1063" />
                                        <stop offset="22%" stop-color="#29073b" />
                                        <stop offset="50%" stop-color="#12021d" />
                                        <stop offset="78%" stop-color="#29073b" />
                                        <stop offset="100%" stop-color="#480f5c" />
                                    </linearGradient>
                                    <!-- Walnut 3D Prostate -->
                                    <radialGradient id="pt-prostate-grad-{{@index}}" cx="36%" cy="32%" r="68%">
                                        <stop offset="0%" stop-color="#ffd0e6" />
                                        <stop offset="36%" stop-color="#f472b6" />
                                        <stop offset="76%" stop-color="#9d174d" />
                                        <stop offset="100%" stop-color="#500724" />
                                    </radialGradient>
                                    <!-- 3D Sphincter Cushions -->
                                    <radialGradient id="pt-sphincter-grad-{{@index}}" cx="35%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#d882e8" />
                                        <stop offset="55%" stop-color="#862e9c" />
                                        <stop offset="100%" stop-color="#3d0b4f" />
                                    </radialGradient>
                                    <!-- Pearlescent Anal Semen Base & Translucent Front Wash -->
                                    <linearGradient id="pt-anal-semen-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.1">
                                        <stop offset="0%" stop-color="#dccae6" stop-opacity="0.92" />
                                        <stop offset="32%" stop-color="#ffffff" stop-opacity="0.97" />
                                        <stop offset="68%" stop-color="#f5ecfa" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#c3acd4" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- Penetrating 3D Phallus Shading -->
                                    <linearGradient id="pt-anal-shaft-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#c98569" />
                                        <stop offset="24%" stop-color="#fbd9c2" />
                                        <stop offset="48%" stop-color="#eeb596" />
                                        <stop offset="78%" stop-color="#c98265" />
                                        <stop offset="100%" stop-color="#874837" />
                                    </linearGradient>
                                    <radialGradient id="pt-anal-glans-skin-{{@index}}" cx="36%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="#ffd9db" />
                                        <stop offset="34%" stop-color="#eb8f9a" />
                                        <stop offset="74%" stop-color="#b84c60" />
                                        <stop offset="100%" stop-color="#762336" />
                                    </radialGradient>
                                    <linearGradient id="pt-anal-corona-skin-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#9e3b50" />
                                        <stop offset="28%" stop-color="#f7b2bc" />
                                        <stop offset="56%" stop-color="#d46b7f" />
                                        <stop offset="100%" stop-color="#782436" />
                                    </linearGradient>
                                    <!-- FLESH MODE: Continuous Posterior Hourglass, Pear Glutes & Nestled Perianal Hollow -->
                                    <clipPath id="pt-anal-flesh-shaft-clip-{{@index}}">
                                        <path d="M 34 92.6 C 42 89.2 58 89.2 66 92.6 L 66 136 L 34 136 Z" />
                                    </clipPath>
                                    <linearGradient id="pt-flesh-anal-fade-{{@index}}" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="11%" stop-color="#ffffff" />
                                        <stop offset="87%" stop-color="#ffffff" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                    </linearGradient>
                                    <mask id="pt-flesh-anal-mask-{{@index}}" maskUnits="userSpaceOnUse" x="-6" y="2" width="112" height="134">
                                        <rect x="-6" y="2" width="112" height="134" fill="url(#pt-flesh-anal-fade-{{@index}})" />
                                    </mask>
                                    <!-- Dynamic Posterior Body Silhouette Clip (outer hips & subgluteal peach-notches deform at 60fps!) -->
                                    <clipPath id="pt-flesh-anal-body-clip-{{@index}}">
                                        <path data-pt-role="glute-body-clip" d="{{glutesGeometry.bodySilhouettePath}}" />
                                    </clipPath>
                                    <!-- Per-Cheek Closed 3D Foreground Volume Clips + Seamless Lumbar Feather Mask -->
                                    <clipPath id="pt-flesh-glute-clip-l-{{@index}}">
                                        <path data-pt-glute-clip="left" d="{{glutesGeometry.left.cheekBodyPath}}" />
                                    </clipPath>
                                    <clipPath id="pt-flesh-glute-clip-r-{{@index}}">
                                        <path data-pt-glute-clip="right" d="{{glutesGeometry.right.cheekBodyPath}}" />
                                    </clipPath>
                                    <linearGradient id="pt-flesh-glute-top-fade-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="31" x2="50" y2="46">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="100%" stop-color="#ffffff" />
                                    </linearGradient>
                                    <mask id="pt-flesh-glute-top-mask-{{@index}}" maskUnits="userSpaceOnUse" x="-6" y="30" width="112" height="88">
                                        <rect x="-6" y="31" width="112" height="87" fill="url(#pt-flesh-glute-top-fade-{{@index}})" />
                                    </mask>
                                    <!-- World-Space Shared Pelvis & Glute Skin Gradients (100% seamless RGB across torso, cheeks & thighs!) -->
                                    <linearGradient id="pt-flesh-sacrum-{{@index}}" gradientUnits="userSpaceOnUse" x1="-4" y1="0" x2="104" y2="0">
                                        <stop offset="0%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="12%" stop-color="{{skinPalette.warm}}" />
                                        <stop offset="28%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="50%" stop-color="{{skinPalette.hi}}" />
                                        <stop offset="72%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="88%" stop-color="{{skinPalette.warm}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.sub}}" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-sacrum-v-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="2" x2="50" y2="135">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.30" />
                                        <stop offset="26%" stop-color="{{skinPalette.spec}}" stop-opacity="0.08" />
                                        <stop offset="72%" stop-color="{{skinPalette.sub}}" stop-opacity="0.14" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0.58" />
                                    </linearGradient>
                                    <radialGradient id="pt-flesh-anal-hollow-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.46" />
                                        <stop offset="52%" stop-color="{{skinPalette.sub}}" stop-opacity="0.22" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-glute-dome-l-{{@index}}" cx="46%" cy="42%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.hi}}" stop-opacity="0.72" />
                                        <stop offset="42%" stop-color="{{skinPalette.hi}}" stop-opacity="0.42" />
                                        <stop offset="76%" stop-color="{{skinPalette.base}}" stop-opacity="0.16" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-glute-dome-r-{{@index}}" cx="54%" cy="42%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.hi}}" stop-opacity="0.70" />
                                        <stop offset="42%" stop-color="{{skinPalette.hi}}" stop-opacity="0.40" />
                                        <stop offset="76%" stop-color="{{skinPalette.base}}" stop-opacity="0.16" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Counter-Tilting Glossy Studio Specular Sheen -->
                                    <radialGradient id="pt-flesh-glute-sheen-{{@index}}" cx="50%" cy="46%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.52" />
                                        <stop offset="38%" stop-color="{{skinPalette.spec}}" stop-opacity="0.22" />
                                        <stop offset="74%" stop-color="{{skinPalette.hi}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.hi}}" stop-opacity="0" />
                                    </radialGradient>
                                    <linearGradient id="pt-flesh-glute-rim-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0" />
                                        <stop offset="50%" stop-color="{{skinPalette.spec}}" stop-opacity="0.32" />
                                        <stop offset="100%" stop-color="{{skinPalette.hi}}" stop-opacity="0" />
                                    </linearGradient>
                                    <!-- Radial Medial Intergluteal Cushion Gradients (warm pillowy inner-cheek walls, zero dark slot!) -->
                                    <radialGradient id="pt-flesh-glute-cleav-l-{{@index}}" cx="98%" cy="54%" r="76%">
                                        <stop offset="0%" stop-color="{{skinPalette.sub}}" stop-opacity="0.44" />
                                        <stop offset="40%" stop-color="{{skinPalette.warm}}" stop-opacity="0.20" />
                                        <stop offset="76%" stop-color="{{skinPalette.warm}}" stop-opacity="0.05" />
                                        <stop offset="100%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-glute-cleav-r-{{@index}}" cx="2%" cy="54%" r="76%">
                                        <stop offset="0%" stop-color="{{skinPalette.sub}}" stop-opacity="0.44" />
                                        <stop offset="40%" stop-color="{{skinPalette.warm}}" stop-opacity="0.20" />
                                        <stop offset="76%" stop-color="{{skinPalette.warm}}" stop-opacity="0.05" />
                                        <stop offset="100%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Receiver Upper-Hamstring Cast Shadow (soft penumbra on thigh below) -->
                                    <linearGradient id="pt-flesh-glute-under-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.50" />
                                        <stop offset="40%" stop-color="{{skinPalette.deep}}" stop-opacity="0.24" />
                                        <stop offset="80%" stop-color="{{skinPalette.sub}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </linearGradient>
                                    <!-- 5-Stop Subsurface Lower-Pole Form Shadow + Warm Reflected Thigh Bounce-Light Rim! -->
                                    <linearGradient id="pt-flesh-glute-crescent-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                        <stop offset="54%" stop-color="{{skinPalette.warm}}" stop-opacity="0" />
                                        <stop offset="74%" stop-color="{{skinPalette.sub}}" stop-opacity="0.26" />
                                        <stop offset="92%" stop-color="{{skinPalette.deep}}" stop-opacity="0.48" />
                                        <stop offset="100%" stop-color="{{skinPalette.warm}}" stop-opacity="0.24" />
                                    </linearGradient>
                                    <!-- Contact-Only Sulcus Whisper Gradients: 0% opacity across outer 38% IT-band transition (NO hard hip-to-leg stroke!) -->
                                    <linearGradient id="pt-flesh-glute-crease-l-{{@index}}" gradientUnits="userSpaceOnUse" x1="6" y1="98" x2="48" y2="98">
                                        <stop offset="0%" stop-color="{{skinPalette.sub}}" stop-opacity="0" />
                                        <stop offset="36%" stop-color="{{skinPalette.sub}}" stop-opacity="0" />
                                        <stop offset="58%" stop-color="{{skinPalette.sub}}" stop-opacity="0.32" />
                                        <stop offset="78%" stop-color="{{skinPalette.crease}}" stop-opacity="0.48" />
                                        <stop offset="94%" stop-color="{{skinPalette.sub}}" stop-opacity="0.24" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-glute-crease-r-{{@index}}" gradientUnits="userSpaceOnUse" x1="94" y1="98" x2="52" y2="98">
                                        <stop offset="0%" stop-color="{{skinPalette.sub}}" stop-opacity="0" />
                                        <stop offset="36%" stop-color="{{skinPalette.sub}}" stop-opacity="0" />
                                        <stop offset="58%" stop-color="{{skinPalette.sub}}" stop-opacity="0.32" />
                                        <stop offset="78%" stop-color="{{skinPalette.crease}}" stop-opacity="0.48" />
                                        <stop offset="94%" stop-color="{{skinPalette.sub}}" stop-opacity="0.24" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </linearGradient>
                                    <!-- Soft Vertical Intergluteal Cleft Fade (dissolves cleanly into sacrum above and perianal hollow below!) -->
                                    <linearGradient id="pt-flesh-cleft-fade-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="38" x2="50" y2="87">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.04" />
                                        <stop offset="20%" stop-color="{{skinPalette.crease}}" stop-opacity="0.38" />
                                        <stop offset="74%" stop-color="{{skinPalette.crease}}" stop-opacity="0.48" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0.10" />
                                    </linearGradient>
                                    <radialGradient id="pt-flesh-anal-blush-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.blush}}" stop-opacity="0.32" />
                                        <stop offset="55%" stop-color="{{skinPalette.blush}}" stop-opacity="0.12" />
                                        <stop offset="100%" stop-color="{{skinPalette.blush}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-rosette-{{@index}}" cx="50%" cy="48%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.74" />
                                        <stop offset="40%" stop-color="{{skinPalette.mucosaDeep}}" stop-opacity="0.54" />
                                        <stop offset="74%" stop-color="{{skinPalette.genitalDeep}}" stop-opacity="0.22" />
                                        <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" stop-opacity="0" />
                                    </radialGradient>
                                    <linearGradient id="pt-flesh-anal-entry-shaft-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#5c2824" />
                                        <stop offset="18%" stop-color="#be7b67" />
                                        <stop offset="44%" stop-color="#f2c4ae" />
                                        <stop offset="68%" stop-color="#d8947b" />
                                        <stop offset="90%" stop-color="#9c5548" />
                                        <stop offset="100%" stop-color="#522220" />
                                    </linearGradient>
                                </defs>

                                <!-- Ambient glow & floor shadow -->
                                <ellipse cx="50" cy="68" rx="48" ry="60" fill="url(#pt-anal-aura-{{@index}})" />
                                <g class="pt-xray-only pt-no-hit">
                                    <ellipse cx="50" cy="129" rx="22" ry="4" fill="rgba(0,0,0,0.45)" />
                                    <path data-pt-role="glute-xray-body" d="{{glutesGeometry.xraySilhouettePath}}"
                                          fill="rgba(224, 184, 248, 0.024)" stroke="rgba(232, 196, 252, 0.13)" stroke-width="0.95" stroke-linejoin="round" />
                                </g>

                                <!-- FLESH MODE BACKGROUND: Dynamic Body-Clipped Lumbar, Sacrum & Stationary Thigh Cylinders -->
                                <g class="pt-flesh-only pt-no-hit" mask="url(#pt-flesh-anal-mask-{{@index}})" clip-path="url(#pt-flesh-anal-body-clip-{{@index}})">
                                    <path data-pt-role="glute-body-base" d="{{glutesGeometry.bodySilhouettePath}}" fill="url(#pt-flesh-sacrum-{{@index}})" />
                                    <path data-pt-role="glute-body-vert" d="{{glutesGeometry.bodySilhouettePath}}" fill="url(#pt-flesh-sacrum-v-{{@index}})" />
                                    {{#if (isMascFrame stats)}}
                                    <!-- Erector Spinae Ridges, Lumbar Groove & Sculpted Athletic Hamstrings -->
                                    <ellipse cx="40.5" cy="15" rx="5.5" ry="14" fill="url(#pt-flesh-glute-dome-l-{{@index}})" opacity="0.44" />
                                    <ellipse cx="59.5" cy="15" rx="5.5" ry="14" fill="url(#pt-flesh-glute-dome-r-{{@index}})" opacity="0.44" />
                                    <ellipse cx="50" cy="17" rx="3.4" ry="15" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.72" />
                                    <ellipse cx="41" cy="27" rx="2.8" ry="2.0" transform="rotate(14 41 27)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.56" />
                                    <ellipse cx="59" cy="27" rx="2.8" ry="2.0" transform="rotate(-14 59 27)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.56" />
                                    <ellipse cx="26.5" cy="118" rx="12.5" ry="20" transform="rotate(3 26.5 118)" fill="url(#pt-flesh-glute-dome-l-{{@index}})" opacity="0.58" />
                                    <ellipse cx="73.5" cy="118" rx="12.5" ry="20" transform="rotate(-3 73.5 118)" fill="url(#pt-flesh-glute-dome-r-{{@index}})" opacity="0.58" />
                                    <ellipse cx="43.0" cy="118" rx="5.2" ry="16" transform="rotate(8 43.0 118)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.82" />
                                    <ellipse cx="57.0" cy="118" rx="5.2" ry="16" transform="rotate(-8 57.0 118)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.82" />
                                    {{else}}
                                    <!-- Plush 3D Cylindrical Posterior Hamstring Highlights on Left & Right Thighs -->
                                    <ellipse cx="24" cy="119" rx="17" ry="20" transform="rotate(3 24 119)" fill="url(#pt-flesh-glute-dome-l-{{@index}})" opacity="0.58" />
                                    <ellipse cx="76" cy="119" rx="17" ry="20" transform="rotate(-3 76 119)" fill="url(#pt-flesh-glute-dome-r-{{@index}})" opacity="0.58" />
                                    <!-- Soft Lumbar Spinal Groove & Airbrushed Dimples of Venus -->
                                    <ellipse cx="50" cy="17" rx="3.8" ry="14" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.68" />
                                    <ellipse cx="39" cy="24.5" rx="3.4" ry="2.2" transform="rotate(14 39 24.5)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.72" />
                                    <ellipse cx="61" cy="24.5" rx="3.4" ry="2.2" transform="rotate(-14 61 24.5)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.72" />
                                    <!-- Soft Inner-Thigh Adductor Warm Shading -->
                                    <ellipse cx="43.5" cy="118" rx="5.2" ry="16" transform="rotate(10 43.5 118)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.82" />
                                    <ellipse cx="56.5" cy="118" rx="5.2" ry="16" transform="rotate(-10 56.5 118)" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.82" />
                                    {{/if}}
                                </g>
                            </svg>
                            <svg class="pt-anal-svg" viewBox="-4 0 108 136" data-pt-frame="{{#if (isMascFrame stats)}}masc{{else}}fem{{/if}}" data-pt-penetrated="{{#if (gt stats.anal_depth_pct 0)}}1{{else}}0{{/if}}" aria-hidden="true" focusable="false">

                                {{#if (hasProstateTracking stats)}}
                                <!-- Sculpted 3D Walnut Prostate (X-Ray) + Perineal Pressure Zone (Flesh) -->
                                {{#if (gt stats.prostate_stimulation_pct 45)}}
                                <circle class="pt-prostate-wave pt-xray-only pt-no-hit" cx="20.5" cy="76" r="11" />
                                <circle class="pt-prostate-wave pt-xray-only pt-no-hit" cx="20.5" cy="76" r="11" style="animation-delay: 0.9s;" />
                                {{/if}}
                                <g class="pt-jiggle-part" data-pt-jiggle="prostate" data-pt-origin="28 76" data-pt-mass="0.75">
                                    <g class="pt-xray-only">
                                        <g class="pt-prostate {{#if (gt stats.prostate_stimulation_pct 45)}}glow{{/if}}" data-pt-action="pulse-prostate" data-pt-tip="{{physiology.prostateTip}}">
                                            <path fill="url(#pt-prostate-grad-{{@index}})"
                                                  d="M 27 62 C 19 59 11.5 67.5 12.5 77.5 C 13.5 87.5 22 93.5 28.5 89.5 C 31.8 87.4 31.5 79.5 30 72 C 29.2 68 29 63 27 62 Z" />
                                            <path d="M 20.5 64 C 19 72 20 80 22 87" fill="none" stroke="rgba(90,10,45,0.42)" stroke-width="0.9" stroke-linecap="round" />
                                            <ellipse class="pt-jiggle-gleam" cx="17.2" cy="70.5" rx="2.6" ry="1.4" transform="rotate(-24 17.2 70.5)" fill="rgba(255,245,250,0.62)" stroke="none" />
                                        </g>
                                    </g>
                                    <g class="pt-flesh-only" data-pt-action="pulse-prostate" data-pt-tip="{{physiology.fleshProstateTip}}">
                                        <ellipse cx="50" cy="119" rx="13" ry="8" fill="transparent" />
                                        {{#if (gt stats.prostate_stimulation_pct 45)}}
                                        <ellipse class="pt-flesh-arousal-blush" cx="50" cy="118" rx="9.5" ry="5" fill="rgba(244, 114, 156, 0.30)" />
                                        {{/if}}
                                    </g>
                                </g>
                                <circle class="pt-haptic-ring pt-haptic-ring-prostate" cx="20.5" cy="76" r="10" />
                                {{/if}}

                                <!-- Interactive Rectal Cutaway (X-Ray) / Plush 3D Glutes & External Rosette (Flesh) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="anal" data-pt-origin="50 108" data-pt-mass="0.92">
                                    <!-- X-RAY CUTAWAY RECTUM, FOLDS & BASE SEMEN FILL -->
                                    <g class="pt-xray-only">
                                        <g data-pt-action="clench-anal" data-pt-tip="{{physiology.analTip}}">
                                            <path class="pt-anal-wall" fill="url(#pt-anal-wall-grad-{{@index}})"
                                                  d="M 36.5 12 C 27 28 19 50 23.2 81.5 C 25.8 98.5 38 109.5 43.5 111.5 C 47.5 113 52.5 113 56.5 111.5 C 62 109.5 74.2 98.5 76.8 81.5 C 81 50 73 28 63.5 12 C 56 17.5 44 17.5 36.5 12 Z" />
                                            <path class="pt-jiggle-gleam" d="M 34 22 C 27 38 23.8 57 26.2 78" fill="none" stroke="rgba(255,225,255,0.34)" stroke-width="1.5" stroke-linecap="round" />
                                            <path class="pt-anal-inner" fill="url(#pt-anal-cav-{{@index}})"
                                                  d="M 40 15 C 32 30 24 50 28 80 C 30 95 42 105 45 106 C 48 107 52 107 55 106 C 58 105 70 95 72 80 C 76 50 68 30 60 15 C 55 20 45 20 40 15 Z" />

                                            <g class="pt-anal-fold pt-fold-1">
                                                <path class="pt-rugae-shadow" d="M 33.5 34 Q 50 41.5 66.5 34" />
                                                <path class="pt-rugae-light" d="M 34 32.8 Q 50 40 66 32.8" />
                                            </g>
                                            <g class="pt-anal-fold pt-fold-2">
                                                <path class="pt-rugae-shadow" d="M 27.8 54 Q 50 63.5 72.2 54" />
                                                <path class="pt-rugae-light" d="M 28.2 52.8 Q 50 62 71.8 52.8" />
                                            </g>
                                            <g class="pt-anal-fold pt-fold-3">
                                                <path class="pt-rugae-shadow" d="M 28.8 75 Q 50 83 71.2 75" />
                                                <path class="pt-rugae-light" d="M 29.2 73.8 Q 50 81.6 70.8 73.8" />
                                            </g>
                                            <g class="pt-anal-fold pt-fold-4">
                                                <path class="pt-rugae-shadow" d="M 35 92 Q 50 97.5 65 92" />
                                                <path class="pt-rugae-light" d="M 35.4 90.8 Q 50 96 64.6 90.8" />
                                            </g>

                                            <g class="pt-sphincter-left">
                                                <path class="pt-anal-sphincter-cushion" fill="url(#pt-sphincter-grad-{{@index}})"
                                                      d="M 36.5 104.5 C 33.5 108 35.5 115 43.2 115.6 C 46.5 115.8 49.2 114.2 49.6 111.4 C 46.2 110.8 40.5 108.5 36.5 104.5 Z" />
                                                <path d="M 38.5 109.5 Q 44.5 113 48.2 112.5" fill="none" stroke="rgba(255,235,255,0.34)" stroke-width="1" stroke-linecap="round" />
                                            </g>
                                            <g class="pt-sphincter-right">
                                                <path class="pt-anal-sphincter-cushion" fill="url(#pt-sphincter-grad-{{@index}})"
                                                      d="M 63.5 104.5 C 66.5 108 64.5 115 56.8 115.6 C 53.5 115.8 50.8 114.2 50.4 111.4 C 53.8 110.8 59.5 108.5 63.5 104.5 Z" />
                                                <path d="M 61.5 109.5 Q 55.5 113 51.8 112.5" fill="none" stroke="rgba(255,235,255,0.34)" stroke-width="1" stroke-linecap="round" />
                                            </g>
                                        </g>

                                        <g clip-path="url(#pt-anal-clip-{{@index}})" pointer-events="none">
                                            <g class="pt-fluid-surge-group">
                                                <rect class="pt-anal-liquid" fill="url(#pt-anal-semen-grad-{{@index}})" x="0" y="{{analFillTop stats.anal_fullness_pct}}" width="100" height="{{analFillHeight stats.anal_fullness_pct}}" />
                                            </g>
                                            <rect x="62" y="15" width="16" height="94" fill="rgba(28,4,42,0.20)" />
                                            <rect x="24" y="15" width="7" height="94" fill="rgba(255,255,255,0.10)" />
                                        </g>
                                    </g>

                                    <!-- Translucent Foreground Fluid Wash + Live Pendulum Slosh + Bubbles (X-Ray only) -->
                                    {{#if (gt stats.anal_fullness_pct 0)}}
                                    <g class="pt-xray-only pt-no-hit" clip-path="url(#pt-anal-clip-{{@index}})">
                                        <g class="pt-fluid-surge-group">
                                            <rect class="pt-anal-liquid" fill="url(#pt-anal-semen-grad-{{@index}})" opacity="0.34" x="0" y="{{analFillTop stats.anal_fullness_pct}}" width="100" height="{{analFillHeight stats.anal_fullness_pct}}" />
                                            <g class="pt-jiggle-fluid">
                                                <g class="pt-meniscus-slosh">
                                                    <ellipse class="pt-meniscus-top" cx="50" cy="{{analFillTop stats.anal_fullness_pct}}" rx="26" ry="3.2" opacity="0.88" />
                                                    <path class="pt-meniscus-glint" d="M 33 {{subtract (analFillTop stats.anal_fullness_pct) 0.3}} Q 47 {{add (analFillTop stats.anal_fullness_pct) 1.6}} 61 {{subtract (analFillTop stats.anal_fullness_pct) 0.2}}" />
                                                </g>
                                                <circle class="pt-fluid-bubble" cx="38" cy="{{add (analFillTop stats.anal_fullness_pct) 8}}" r="1.2" fill="rgba(255,255,255,0.62)" />
                                                <circle class="pt-fluid-bubble" style="animation-delay: 1.3s;" cx="60" cy="{{add (analFillTop stats.anal_fullness_pct) 12}}" r="1.0" fill="rgba(255,255,255,0.52)" />
                                            </g>
                                        </g>
                                    </g>
                                    {{/if}}
                                </g>

                                <!-- FLESH MODE FOREGROUND: True Overlapping 3D Volumetric Glute Cheeks, Unfolding Fold & Grounded Rosette -->
                                <g class="pt-flesh-only" mask="url(#pt-flesh-anal-mask-{{@index}})" clip-path="url(#pt-flesh-anal-body-clip-{{@index}})">
                                    <!-- Layer 1: Receiver Upper-Hamstring Cast Shadows on Stationary Thighs (retract when cheek lifts; deepen on drop!) -->
                                    <g class="pt-no-hit">
                                        <path data-pt-role="glute-l-hamshadow" d="{{glutesGeometry.left.hamstringShadowPath}}" opacity="{{glutesGeometry.left.hamstringShadowOpacity}}" fill="url(#pt-flesh-glute-under-{{@index}})" />
                                        <path data-pt-role="glute-r-hamshadow" d="{{glutesGeometry.right.hamstringShadowPath}}" opacity="{{glutesGeometry.right.hamstringShadowOpacity}}" fill="url(#pt-flesh-glute-under-{{@index}})" />
                                    </g>

                                    <!-- Layer 2A: LEFT GLUTE CHEEK CLOSED 3D VOLUMETRIC SOFT-BODY UNIT -->
                                    <g class="pt-jiggle-part pt-glute-unit" data-pt-jiggle="glute-l" data-pt-origin="26 70" data-pt-mass="1.08" data-pt-action="clench-anal" data-pt-tip="{{physiology.fleshAnalTip}}">
                                        <path d="M -2 32 L 48 32 L 48 108 L -2 108 Z" fill="transparent" />
                                        <g mask="url(#pt-flesh-glute-top-mask-{{@index}})">
                                            <path data-pt-role="glute-l-body" d="{{glutesGeometry.left.cheekBodyPath}}" fill="url(#pt-flesh-sacrum-{{@index}})" pointer-events="none" />
                                            <path data-pt-role="glute-l-body-v" d="{{glutesGeometry.left.cheekBodyPath}}" fill="url(#pt-flesh-sacrum-v-{{@index}})" pointer-events="none" />
                                            <g clip-path="url(#pt-flesh-glute-clip-l-{{@index}})" pointer-events="none">
                                                {{#if (isMascFrame stats)}}
                                                <ellipse data-pt-role="glute-l-hipdip" cx="{{glutesGeometry.left.hipDipCX}}" cy="{{glutesGeometry.left.hipDipCY}}" rx="4.6" ry="13" transform="rotate(-6 {{glutesGeometry.left.hipDipCX}} {{glutesGeometry.left.hipDipCY}})" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.68" />
                                                {{/if}}
                                                <ellipse data-pt-role="glute-l-dome" cx="{{glutesGeometry.left.domeCX}}" cy="{{glutesGeometry.left.domeCY}}" rx="{{glutesGeometry.left.domeRX}}" ry="{{glutesGeometry.left.domeRY}}" transform="rotate({{glutesGeometry.left.domeTilt}} {{glutesGeometry.left.domeCX}} {{glutesGeometry.left.domeCY}})" fill="url(#pt-flesh-glute-dome-l-{{@index}})" />
                                                <path data-pt-role="glute-l-cleft-shade" d="{{glutesGeometry.left.cleftShadePath}}" opacity="{{glutesGeometry.left.cleftShadeOpacity}}" fill="url(#pt-flesh-glute-cleav-l-{{@index}})" />
                                                <path data-pt-role="glute-l-under" d="{{glutesGeometry.left.underCheekPath}}" opacity="{{glutesGeometry.left.underCheekOpacity}}" fill="url(#pt-flesh-glute-crescent-{{@index}})" />
                                                <ellipse data-pt-role="glute-l-sheen" cx="{{glutesGeometry.left.sheenCX}}" cy="{{glutesGeometry.left.sheenCY}}" rx="{{glutesGeometry.left.sheenRX}}" ry="{{glutesGeometry.left.sheenRY}}" opacity="{{glutesGeometry.left.sheenOpacity}}" fill="url(#pt-flesh-glute-sheen-{{@index}})" />
                                                <path data-pt-role="glute-l-rim-sheen" d="{{glutesGeometry.left.rimSheenPath}}" opacity="{{glutesGeometry.left.rimSheenOpacity}}" fill="none" stroke="url(#pt-flesh-glute-rim-{{@index}})" stroke-width="1.6" stroke-linecap="round" />
                                            </g>
                                        </g>
                                        <path data-pt-role="glute-l-crease" d="{{glutesGeometry.left.creasePath}}" opacity="{{glutesGeometry.left.creaseOpacity}}" fill="none" stroke="url(#pt-flesh-glute-crease-l-{{@index}})" stroke-width="{{glutesGeometry.left.creaseWidth}}" stroke-linecap="round" pointer-events="none" />
                                    </g>

                                    <!-- Layer 2B: RIGHT GLUTE CHEEK CLOSED 3D VOLUMETRIC SOFT-BODY UNIT -->
                                    <g class="pt-jiggle-part pt-glute-unit" data-pt-jiggle="glute-r" data-pt-origin="74 70" data-pt-mass="1.08" data-pt-action="clench-anal" data-pt-tip="{{physiology.fleshAnalTip}}">
                                        <path d="M 52 32 L 102 32 L 102 108 L 52 108 Z" fill="transparent" />
                                        <g mask="url(#pt-flesh-glute-top-mask-{{@index}})">
                                            <path data-pt-role="glute-r-body" d="{{glutesGeometry.right.cheekBodyPath}}" fill="url(#pt-flesh-sacrum-{{@index}})" pointer-events="none" />
                                            <path data-pt-role="glute-r-body-v" d="{{glutesGeometry.right.cheekBodyPath}}" fill="url(#pt-flesh-sacrum-v-{{@index}})" pointer-events="none" />
                                            <g clip-path="url(#pt-flesh-glute-clip-r-{{@index}})" pointer-events="none">
                                                {{#if (isMascFrame stats)}}
                                                <ellipse data-pt-role="glute-r-hipdip" cx="{{glutesGeometry.right.hipDipCX}}" cy="{{glutesGeometry.right.hipDipCY}}" rx="4.6" ry="13" transform="rotate(6 {{glutesGeometry.right.hipDipCX}} {{glutesGeometry.right.hipDipCY}})" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.68" />
                                                {{/if}}
                                                <ellipse data-pt-role="glute-r-dome" cx="{{glutesGeometry.right.domeCX}}" cy="{{glutesGeometry.right.domeCY}}" rx="{{glutesGeometry.right.domeRX}}" ry="{{glutesGeometry.right.domeRY}}" transform="rotate({{glutesGeometry.right.domeTilt}} {{glutesGeometry.right.domeCX}} {{glutesGeometry.right.domeCY}})" fill="url(#pt-flesh-glute-dome-r-{{@index}})" />
                                                <path data-pt-role="glute-r-cleft-shade" d="{{glutesGeometry.right.cleftShadePath}}" opacity="{{glutesGeometry.right.cleftShadeOpacity}}" fill="url(#pt-flesh-glute-cleav-r-{{@index}})" />
                                                <path data-pt-role="glute-r-under" d="{{glutesGeometry.right.underCheekPath}}" opacity="{{glutesGeometry.right.underCheekOpacity}}" fill="url(#pt-flesh-glute-crescent-{{@index}})" />
                                                <ellipse data-pt-role="glute-r-sheen" cx="{{glutesGeometry.right.sheenCX}}" cy="{{glutesGeometry.right.sheenCY}}" rx="{{glutesGeometry.right.sheenRX}}" ry="{{glutesGeometry.right.sheenRY}}" opacity="{{glutesGeometry.right.sheenOpacity}}" fill="url(#pt-flesh-glute-sheen-{{@index}})" />
                                                <path data-pt-role="glute-r-rim-sheen" d="{{glutesGeometry.right.rimSheenPath}}" opacity="{{glutesGeometry.right.rimSheenOpacity}}" fill="none" stroke="url(#pt-flesh-glute-rim-{{@index}})" stroke-width="1.6" stroke-linecap="round" />
                                            </g>
                                        </g>
                                        <path data-pt-role="glute-r-crease" d="{{glutesGeometry.right.creasePath}}" opacity="{{glutesGeometry.right.creaseOpacity}}" fill="none" stroke="url(#pt-flesh-glute-crease-r-{{@index}})" stroke-width="{{glutesGeometry.right.creaseWidth}}" stroke-linecap="round" pointer-events="none" />
                                    </g>

                                    <!-- Layer 3: Soft Sacral Y-Hollow & Dynamic Intergluteal Cleft Valley (tapered gradient, zero harsh stick!) -->
                                    <g class="pt-no-hit">
                                        {{#if (isMascFrame stats)}}
                                        <ellipse cx="50" cy="39" rx="5.2" ry="6.2" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.48" />
                                        <ellipse data-pt-role="glute-cleft-hollow" cx="{{glutesGeometry.cleftHollowX}}" cy="70" rx="{{glutesGeometry.cleftHollowRX}}" ry="27" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.52" />
                                        <path d="M 47.5 35.5 Q 50 40.5 50 44.5 M 52.5 35.5 Q 50 40.5 50 44.5" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.14" stroke-width="0.9" stroke-linecap="round" />
                                        {{else}}
                                        <ellipse cx="50" cy="36" rx="5.8" ry="6.8" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.50" />
                                        <ellipse data-pt-role="glute-cleft-hollow" cx="{{glutesGeometry.cleftHollowX}}" cy="68" rx="{{glutesGeometry.cleftHollowRX}}" ry="31" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="0.56" />
                                        <path d="M 47.2 32.5 Q 50 38.5 50 43.5 M 52.8 32.5 Q 50 38.5 50 43.5" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.15" stroke-width="0.95" stroke-linecap="round" />
                                        {{/if}}
                                        <path data-pt-role="glute-cleft-line" d="{{glutesGeometry.cleftLinePath}}" opacity="{{glutesGeometry.cleftLineOpacity}}" fill="none" stroke="url(#pt-flesh-cleft-fade-{{@index}})" stroke-width="0.82" stroke-linecap="round" />
                                    </g>
                                    <!-- Layer 4: Pelvic-Floor Anchored Perianal Hollow & Recessed Rosette (responds to cheek spread/clench, never slings sideways!) -->
                                    <g class="pt-jiggle-part pt-rosette-unit" data-pt-jiggle="rosette" data-pt-origin="50 91" data-pt-mass="0.76" data-pt-action="clench-anal" data-pt-tip="{{physiology.fleshAnalTip}}">
                                        <ellipse cx="50" cy="91" rx="9" ry="9" fill="transparent" />
                                        <ellipse data-pt-role="rosette-blush" class="pt-flesh-arousal-blush" cx="{{glutesGeometry.rosetteX}}" cy="{{glutesGeometry.rosetteY}}" rx="{{glutesGeometry.rosetteBlushRX}}" ry="{{glutesGeometry.rosetteBlushRY}}" fill="url(#pt-flesh-anal-blush-{{@index}})" />
                                        <ellipse data-pt-role="rosette-halo" cx="{{glutesGeometry.rosetteX}}" cy="{{glutesGeometry.rosetteY}}" rx="{{glutesGeometry.rosetteHaloRX}}" ry="{{glutesGeometry.rosetteHaloRY}}" fill="url(#pt-flesh-rosette-{{@index}})" />
                                        {{#if (gt stats.anal_depth_pct 0)}}
                                        <ellipse data-pt-role="rosette-cavity" cx="{{glutesGeometry.rosetteX}}" cy="92.5" rx="{{glutesGeometry.rosetteCavityRX}}" ry="{{glutesGeometry.rosetteCavityRY}}" fill="{{skinPalette.crease}}" />
                                        {{else}}
                                        <path data-pt-role="rosette-pleats" d="{{glutesGeometry.rosettePleatsPath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.36" stroke-width="0.54" stroke-linecap="round" />
                                        <ellipse data-pt-role="rosette-core" cx="{{glutesGeometry.rosetteX}}" cy="{{glutesGeometry.rosetteY}}" rx="{{glutesGeometry.rosetteCoreRX}}" ry="{{glutesGeometry.rosetteCoreRY}}" fill="{{skinPalette.crease}}" opacity="0.86" />
                                        <!-- Inner-cheek overhang veils shift naturally with cheek parting/squeezing -->
                                        <ellipse data-pt-role="rosette-veil-l" cx="{{glutesGeometry.veilLeftX}}" cy="91.5" rx="2.6" ry="6.5" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="{{glutesGeometry.veilOpacity}}" />
                                        <ellipse data-pt-role="rosette-veil-r" cx="{{glutesGeometry.veilRightX}}" cy="91.5" rx="2.6" ry="6.5" fill="url(#pt-flesh-anal-hollow-{{@index}})" opacity="{{glutesGeometry.veilOpacity}}" />
                                        {{/if}}
                                        {{#if (gte stats.anal_fullness_pct 50)}}
                                        <path d="M 50 92.2 C 50 92.2 51.8 95.2 51.8 96.5 C 51.8 97.6 51.0 98.4 50 98.4 C 49.0 98.4 48.2 97.6 48.2 96.5 C 48.2 95.2 50 92.2 50 92.2 Z"
                                              fill="rgba(252, 248, 255, 0.90)" />
                                        <circle cx="49.4" cy="96.0" r="0.45" fill="#ffffff" />
                                        {{/if}}
                                    </g>
                                </g>

                                {{#if (gt stats.anal_depth_pct 0)}}
                                <!-- Sculpted 3D Penetrating Phallus (internal in X-Ray, external glute entry in Flesh) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="anal-shaft" data-pt-origin="50 118" data-pt-mass="0.95" data-pt-action="clench-anal" data-pt-tip="{{physiology.analTip}}">
                                    <g class="pt-xray-only" clip-path="url(#pt-anal-shaft-clip-{{@index}})">
                                        <g transform="translate(0, {{analShaftTopY stats}})">
                                            <g class="pt-anal-shaft-motion">
                                                <path d="M 52 10 C 60.5 11 61 22 60 144 L 44 144 C 43 22 44 11 52 10 Z" fill="rgba(10,1,16,0.42)" />
                                                <path class="pt-shaft-body" fill="url(#pt-anal-shaft-skin-{{@index}})"
                                                      d="M 42.8 13 C 42 34 42 74 42.4 146 L 57.6 146 C 58 74 58 34 57.2 13 Z" />
                                                <path class="pt-jiggle-gleam" d="M 45.8 16 L 45.5 142" fill="none" stroke="rgba(255,244,236,0.42)" stroke-width="2.1" stroke-linecap="round" />
                                                <path class="pt-shaft-vein" d="M 53 19 C 54.8 34 51.2 49 53.6 67 C 55 80 52 94 53.5 130" />
                                                <path class="pt-shaft-vein-gloss" d="M 52.3 19 C 54.1 34 50.5 49 52.9 67" />
                                                <path class="pt-shaft-sulcus" d="M 42 13.8 Q 50 18.2 58 13.8" />
                                                <path fill="url(#pt-anal-corona-skin-{{@index}})" stroke="rgba(90,26,38,0.48)" stroke-width="0.6"
                                                      d="M 40.6 11.4 C 40.6 15 44.8 16.8 50 16.8 C 55.2 16.8 59.4 15 59.4 11.4 C 59.4 9.2 55.2 8.2 50 8.2 C 44.8 8.2 40.6 9.2 40.6 11.4 Z" />
                                                <path class="pt-shaft-glans" fill="url(#pt-anal-glans-skin-{{@index}})"
                                                      d="M 50 0 C 56 0 59.4 5.4 59 11.4 C 58.6 14 54.8 15.6 50 15.6 C 45.2 15.6 41.4 14 41 11.4 C 40.6 5.4 44 0 50 0 Z" />
                                                <path class="pt-jiggle-gleam" d="M 44.4 4.6 C 45.6 2.2 48.2 1.6 49.4 2.4 C 47.2 4.4 46 7.4 45.4 10.4 C 43.8 9.6 43.7 6.4 44.4 4.6 Z" fill="rgba(255,248,250,0.58)" />
                                                <path d="M 42.8 12.4 Q 50 14.8 56.2 12.6" fill="none" stroke="rgba(255,235,240,0.45)" stroke-width="0.85" stroke-linecap="round" />
                                                <path class="pt-shaft-meatus" d="M 50 1.4 L 50 4.5" />
                                            </g>
                                        </g>
                                    </g>
                                    <!-- Flesh Mode foreshortened 3D external shaft plunging between spread glute cheeks -->
                                    <g class="pt-flesh-only" mask="url(#pt-flesh-anal-mask-{{@index}})" data-pt-tip="{{physiology.fleshAnalTip}}">
                                        <g clip-path="url(#pt-anal-flesh-shaft-clip-{{@index}})">
                                            <g class="pt-anal-shaft-motion">
                                                <path d="M 43.8 89 C 43.2 102 42.6 118 42.0 135 L 58.0 135 C 57.4 118 56.8 102 56.2 89 Z"
                                                      fill="url(#pt-flesh-anal-entry-shaft-{{@index}})" />
                                                <ellipse cx="50" cy="92.5" rx="8.0" ry="5.2" fill="rgba(26, 5, 10, 0.62)" />
                                                <path d="M 46.8 95 C 46.4 108 46.0 121 45.6 133" fill="none" stroke="rgba(255,244,236,0.34)" stroke-width="2.0" stroke-linecap="round" />
                                                <path d="M 52.2 95 C 53.0 107 51.6 119 52.6 133" fill="none" stroke="rgba(128,60,52,0.28)" stroke-width="0.85" stroke-linecap="round" />
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <path class="pt-xray-only pt-no-hit" d="M 38 111.2 Q 50 116.2 62 111.2" fill="none" stroke="rgba(236,154,252,0.72)" stroke-width="1.9" stroke-linecap="round" />
                                <!-- Flesh Mode inward-pulled stretched mucosal sphincter cuff -->
                                <g class="pt-flesh-only pt-no-hit">
                                    <path data-pt-role="rosette-cuff-outer" d="{{glutesGeometry.cuffOuterPath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.85" stroke-width="2.0" stroke-linecap="round" />
                                    <path data-pt-role="rosette-cuff-mid" d="{{glutesGeometry.cuffMidPath}}" fill="none" stroke="{{skinPalette.mucosaBase}}" stroke-width="1.3" stroke-linecap="round" />
                                    <path data-pt-role="rosette-cuff-hi" d="{{glutesGeometry.cuffHighlightPath}}" fill="none" stroke="rgba(255, 244, 246, 0.68)" stroke-width="0.62" stroke-linecap="round" />
                                </g>
                                {{/if}}
                                <circle class="pt-haptic-ring pt-haptic-ring-canal" cx="50" cy="78" r="12" />
                                <circle class="pt-touch-ripple" cx="50" cy="78" r="8" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Anal</h4>
                                <span class="pt-risk-badge risk-preg">{{clampPercent stats.anal_fullness_pct}}%</span>
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.anal_fullness_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.anal_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Tightness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.anal_tightness_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.anal_tightness_pct}}%"></div></div>
                                {{#if (gt stats.anal_depth_pct 0)}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Depth</span>
                                    <span class="pt-bio-value">{{clampPercent stats.anal_depth_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.anal_depth_pct}}%"></div></div>
                                {{/if}}
                                {{#if (hasProstateTracking stats)}}
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Prostate</span>
                                    <span class="pt-bio-value">{{clampPercent stats.prostate_stimulation_pct}}%</span>
                                </div>
                                <div class="pt-anal-meter"><div class="pt-anal-meter-fill" style="width: {{clampPercent stats.prostate_stimulation_pct}}%"></div></div>
                                {{/if}}
                            </div>
                        </div>
                    </div>
                    {{/if}}

                    {{#if (hasBladderTracking stats)}}
                    <!-- BLADDER, KIDNEYS, URETERS & SEX-ADAPTIVE URETHRAL / GENITAL ANATOMY (FEMALE / FUTANARI / MALE) -->
                <div class="pt-bio-zone pt-zone-bladder pt-bladder-{{bladderAnatomy stats}} {{#if physiology.isBladderStrained}}is-strained{{/if}} {{#if physiology.evtBladderSurge}}evt-bladder-surge{{/if}}" style="--bladder-belly-scale: {{physiology.bladderBellyScale}};">
                        <div class="pt-part-hud" aria-hidden="true"></div>
                        <div class="pt-artwork pt-bladder-vessel">
                            <svg class="pt-backdrop" viewBox="-4 0 108 160" aria-hidden="true" focusable="false">
                                <defs>
                                    <clipPath id="pt-bladder-clip-{{@index}}">
                                        {{#if (isPhallicBladder stats)}}
                                        <path d="M 50 63 C 65 63 75 73 75 88 C 75 102 65 113 50 113 C 35 113 25 102 25 88 C 25 73 35 63 50 63 Z" />
                                        {{else}}
                                        <path d="M 50 70 C 66 70 77 81 77 96 C 77 112 66 124 50 124 C 34 124 23 112 23 96 C 23 81 34 70 50 70 Z" />
                                        {{/if}}
                                    </clipPath>
                                    <radialGradient id="pt-bladder-aura-{{@index}}" cx="50%" cy="60%" r="52%">
                                        <stop offset="0%" stop-color="#f5c042" stop-opacity="0.16" />
                                        <stop offset="60%" stop-color="#8a5a10" stop-opacity="0.05" />
                                        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- 3D Bean-shaped Kidneys -->
                                    <radialGradient id="pt-kidney-grad-{{@index}}" cx="36%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#e3a857" />
                                        <stop offset="42%" stop-color="#9e5a22" />
                                        <stop offset="82%" stop-color="#572a10" />
                                        <stop offset="100%" stop-color="#2e1306" />
                                    </radialGradient>
                                    <!-- 3D Detrusor Bladder Outer Wall -->
                                    <radialGradient id="pt-bladder-wall-grad-{{@index}}" cx="34%" cy="28%" r="72%">
                                        <stop offset="0%" stop-color="#c99a3e" />
                                        <stop offset="40%" stop-color="#7c5617" />
                                        <stop offset="78%" stop-color="#3e2a09" />
                                        <stop offset="100%" stop-color="#1e1303" />
                                    </radialGradient>
                                    <!-- Recessed Inner Bladder Cavity -->
                                    <radialGradient id="pt-bladder-cav-{{@index}}" cx="50%" cy="46%" r="58%">
                                        <stop offset="0%" stop-color="#5c4311" />
                                        <stop offset="56%" stop-color="#2e2107" />
                                        <stop offset="100%" stop-color="#130d02" />
                                    </radialGradient>
                                    <!-- Luminous Translucent Golden Urine Fill -->
                                    <linearGradient id="pt-urine-grad-{{@index}}" x1="0" y1="0" x2="1" y2="0.18">
                                        <stop offset="0%" stop-color="#d4921c" stop-opacity="0.88" />
                                        <stop offset="28%" stop-color="#ffe785" stop-opacity="0.94" />
                                        <stop offset="62%" stop-color="#f7be38" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#b57410" stop-opacity="0.88" />
                                    </linearGradient>
                                    <!-- 3D Sphincter Torus & Prostatic/Penile X-Ray Gradients -->
                                    <radialGradient id="pt-bladder-sphincter-grad-{{@index}}" cx="36%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#ffe082" />
                                        <stop offset="48%" stop-color="#b87e1e" />
                                        <stop offset="100%" stop-color="#4d3107" />
                                    </radialGradient>
                                    <radialGradient id="pt-bladder-prostate-grad-{{@index}}" cx="38%" cy="32%" r="70%">
                                        <stop offset="0%" stop-color="#cfa054" stop-opacity="0.92" />
                                        <stop offset="52%" stop-color="#7d5318" stop-opacity="0.92" />
                                        <stop offset="100%" stop-color="#331e06" stop-opacity="0.95" />
                                    </radialGradient>
                                    <linearGradient id="pt-bladder-xray-shaft-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="#6e4b16" stop-opacity="0.52" />
                                        <stop offset="26%" stop-color="#cfa04e" stop-opacity="0.44" />
                                        <stop offset="50%" stop-color="#9e7126" stop-opacity="0.34" />
                                        <stop offset="78%" stop-color="#cfa04e" stop-opacity="0.40" />
                                        <stop offset="100%" stop-color="#4f340c" stop-opacity="0.56" />
                                    </linearGradient>
                                    <radialGradient id="pt-bladder-xray-glans-{{@index}}" cx="38%" cy="28%" r="70%">
                                        <stop offset="0%" stop-color="#ffe09c" stop-opacity="0.60" />
                                        <stop offset="48%" stop-color="#b87f2c" stop-opacity="0.50" />
                                        <stop offset="100%" stop-color="#4a2e08" stop-opacity="0.64" />
                                    </radialGradient>
                                    <!-- FLESH MODE: Vignette-Masked Female/Futanari Hourglass or Athletic Male Pelvis -->
                                    <linearGradient id="pt-flesh-bladder-fade-{{@index}}" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="10%" stop-color="#ffffff" />
                                        <stop offset="88%" stop-color="#ffffff" />
                                        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
                                    </linearGradient>
                                    <mask id="pt-flesh-bladder-mask-{{@index}}" maskUnits="userSpaceOnUse" x="0" y="10" width="100" height="148">
                                        <rect x="0" y="10" width="100" height="148" fill="url(#pt-flesh-bladder-fade-{{@index}})" />
                                    </mask>
                                    <linearGradient id="pt-flesh-bladder-root-fade-{{@index}}" gradientUnits="userSpaceOnUse" x1="50" y1="104.5" x2="50" y2="115.5">
                                        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
                                        <stop offset="55%" stop-color="#ffffff" stop-opacity="0.603922" />
                                        <stop offset="100%" stop-color="#ffffff" />
                                    </linearGradient>
                                    <mask id="pt-flesh-bladder-root-mask-{{@index}}" maskUnits="userSpaceOnUse" x="15" y="104.5" width="70" height="46">
                                        <rect x="15" y="104.5" width="70" height="46" fill="url(#pt-flesh-bladder-root-fade-{{@index}})" />
                                    </mask>
                                    <clipPath id="pt-flesh-bladder-body-clip-{{@index}}">
                                        {{#if (isMascFrame stats)}}
                                            {{#if (eq (bladderAnatomy stats) "male")}}
                                            <path d="M 10.2 10 C 11.4 24 14.0 38 14.6 51 C 15.0 60 11.8 68 12.2 76 C 12.6 83 14.4 88 13.8 94 C 12.6 104 9.6 116 10.2 132 C 10.6 143 12.0 151 13.4 158 L 40.2 158 C 41.4 144 42.8 130 45.0 121.8 Q 50 118.8 55.0 121.8 C 57.2 130 58.6 144 59.8 158 L 86.6 158 C 88.0 151 89.4 143 89.8 132 C 90.4 116 87.4 104 86.2 94 C 85.6 88 87.4 83 87.8 76 C 88.2 68 85.0 60 85.4 51 C 86.0 38 88.6 24 89.8 10 Z" />
                                            {{else}}
                                            <path d="M 10.2 10 C 11.4 24 14.0 38 14.6 51 C 15.0 60 11.8 68 12.2 76 C 12.6 83 14.4 88 13.8 94 C 12.6 104 9.6 116 10.2 132 C 10.6 143 12.0 151 13.4 158 L 42.0 158 C 44.6 145 46.8 134 47.6 126.0 Q 50 124.2 52.4 126.0 C 53.2 134 55.4 145 58.0 158 L 86.6 158 C 88.0 151 89.4 143 89.8 132 C 90.4 116 87.4 104 86.2 94 C 85.6 88 87.4 83 87.8 76 C 88.2 68 85.0 60 85.4 51 C 86.0 38 88.6 24 89.8 10 Z" />
                                            {{/if}}
                                        {{else if (eq (bladderAnatomy stats) "male")}}
                                        <path d="M 18 10 C 19 23 22.5 36 21.5 48 C 19.5 62 5.5 78 2.2 103 C 0.8 119 2.2 139 4.8 158 L 40.6 158 C 43.2 145 44.8 132 45.8 123.5 Q 50 120.8 54.2 123.5 C 55.2 132 56.8 145 59.4 158 L 95.2 158 C 97.8 139 99.2 119 97.8 103 C 94.5 78 80.5 62 78.5 48 C 77.5 36 81 23 82 10 Z" />
                                        {{else if (eq (bladderAnatomy stats) "futanari")}}
                                        <path d="M 18 10 C 19 23 22.5 36 21.5 48 C 19.5 62 5.5 78 2.2 103 C 0.8 119 2.2 139 4.8 158 L 41.2 158 C 44.0 145 45.8 133.5 46.8 125.8 Q 50 123.5 53.2 125.8 C 54.2 133.5 56.0 145 58.8 158 L 95.2 158 C 97.8 139 99.2 119 97.8 103 C 94.5 78 80.5 62 78.5 48 C 77.5 36 81 23 82 10 Z" />
                                        {{else}}
                                        <path d="M 18 10 C 19 23 22.5 36 21.5 48 C 19.5 62 5.5 78 2.2 103 C 0.8 119 2.2 139 4.8 158 L 42.6 158 C 46.0 146 48.0 134 48.4 126.2 Q 50 124.8 51.6 126.2 C 52.0 134 54.0 146 57.4 158 L 95.2 158 C 97.8 139 99.2 119 97.8 103 C 94.5 78 80.5 62 78.5 48 C 77.5 36 81 23 82 10 Z" />
                                        {{/if}}
                                    </clipPath>
                                    <linearGradient id="pt-flesh-abdomen-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="{{skinPalette.deep}}" />
                                        <stop offset="12%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="28%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="50%" stop-color="{{skinPalette.hi}}" />
                                        <stop offset="72%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="88%" stop-color="{{skinPalette.sub}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-abdomen-v-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.32" />
                                        <stop offset="26%" stop-color="{{skinPalette.spec}}" stop-opacity="0.10" />
                                        <stop offset="70%" stop-color="{{skinPalette.warm}}" stop-opacity="0.10" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" stop-opacity="0.56" />
                                    </linearGradient>
                                    <radialGradient id="pt-flesh-bladder-hollow-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.crease}}" stop-opacity="0.44" />
                                        <stop offset="52%" stop-color="{{skinPalette.deep}}" stop-opacity="0.19" />
                                        <stop offset="100%" stop-color="{{skinPalette.deep}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-bladder-mound-{{@index}}" cx="46%" cy="38%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.54" />
                                        <stop offset="38%" stop-color="{{skinPalette.hi}}" stop-opacity="0.28" />
                                        <stop offset="74%" stop-color="{{skinPalette.base}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-bladder-blush-{{@index}}" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stop-color="{{skinPalette.blush}}" stop-opacity="0.30" />
                                        <stop offset="56%" stop-color="{{skinPalette.blush}}" stop-opacity="0.11" />
                                        <stop offset="100%" stop-color="{{skinPalette.blush}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-bladder-labia-l-{{@index}}" cx="58%" cy="42%" r="64%">
                                        <stop offset="0%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.92" />
                                        <stop offset="52%" stop-color="{{skinPalette.genitalBase}}" stop-opacity="0.76" />
                                        <stop offset="85%" stop-color="{{skinPalette.genitalSub}}" stop-opacity="0.34" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-bladder-labia-r-{{@index}}" cx="42%" cy="42%" r="64%">
                                        <stop offset="0%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.92" />
                                        <stop offset="52%" stop-color="{{skinPalette.genitalBase}}" stop-opacity="0.76" />
                                        <stop offset="85%" stop-color="{{skinPalette.genitalSub}}" stop-opacity="0.34" />
                                        <stop offset="100%" stop-color="{{skinPalette.base}}" stop-opacity="0" />
                                    </radialGradient>
                                    <!-- Soft-Rim Bilobed Scrotum & Seamless Funnel-Rooted Hanging Phallus Gradients -->
                                    <radialGradient id="pt-flesh-bladder-scrotum-{{@index}}" cx="45%" cy="30%" r="68%">
                                        <stop offset="0%" stop-color="{{skinPalette.genitalHi}}" />
                                        <stop offset="40%" stop-color="{{skinPalette.genitalBase}}" />
                                        <stop offset="78%" stop-color="{{skinPalette.genitalSub}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" />
                                    </radialGradient>
                                    <radialGradient id="pt-flesh-bladder-lobe-{{@index}}" cx="42%" cy="34%" r="56%">
                                        <stop offset="0%" stop-color="{{skinPalette.spec}}" stop-opacity="0.38" />
                                        <stop offset="44%" stop-color="{{skinPalette.genitalHi}}" stop-opacity="0.24" />
                                        <stop offset="82%" stop-color="{{skinPalette.genitalSub}}" stop-opacity="0.06" />
                                        <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" stop-opacity="0" />
                                    </radialGradient>
                                    <linearGradient id="pt-flesh-bladder-shaft-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="{{skinPalette.genitalDeep}}" />
                                        <stop offset="15%" stop-color="{{skinPalette.genitalSub}}" />
                                        <stop offset="38%" stop-color="{{skinPalette.genitalHi}}" />
                                        <stop offset="56%" stop-color="{{skinPalette.base}}" />
                                        <stop offset="84%" stop-color="{{skinPalette.genitalSub}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" />
                                    </linearGradient>
                                    <linearGradient id="pt-flesh-bladder-shaft-root-{{@index}}" x1="0.5" y1="0" x2="0.5" y2="1">
                                        <stop offset="0%" stop-color="{{skinPalette.hi}}" stop-opacity="0.72" />
                                        <stop offset="34%" stop-color="{{skinPalette.base}}" stop-opacity="0.36" />
                                        <stop offset="75%" stop-color="{{skinPalette.genitalBase}}" stop-opacity="0.08" />
                                        <stop offset="100%" stop-color="{{skinPalette.genitalDeep}}" stop-opacity="0.26" />
                                    </linearGradient>
                                    <radialGradient id="pt-flesh-bladder-glans-{{@index}}" cx="42%" cy="26%" r="68%">
                                        <stop offset="0%" stop-color="{{skinPalette.mucosaHi}}" />
                                        <stop offset="46%" stop-color="{{skinPalette.mucosaBase}}" />
                                        <stop offset="86%" stop-color="{{skinPalette.mucosaDeep}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.crease}}" />
                                    </radialGradient>
                                    <linearGradient id="pt-flesh-bladder-corona-{{@index}}" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stop-color="{{skinPalette.mucosaDeep}}" />
                                        <stop offset="30%" stop-color="{{skinPalette.mucosaHi}}" />
                                        <stop offset="62%" stop-color="{{skinPalette.mucosaBase}}" />
                                        <stop offset="100%" stop-color="{{skinPalette.mucosaDeep}}" />
                                    </linearGradient>
                                </defs>

                                <!-- Ambient glow & X-Ray pelvic silhouette wireframe -->
                                <ellipse cx="50" cy="88" rx="48" ry="64" fill="url(#pt-bladder-aura-{{@index}})" />
                                <g class="pt-xray-only pt-no-hit">
                                    <ellipse cx="50" cy="155.5" rx="22" ry="3.4" fill="rgba(0,0,0,0.45)" />
                                    {{#if (isMascFrame stats)}}
                                    <path d="M 10.2 10 C 11.4 24 14.0 38 14.6 51 C 15.0 60 11.8 68 12.2 76 C 12.6 83 14.4 88 13.8 94 C 12.6 104 9.6 116 10.2 132 C 10.6 143 12.0 151 13.4 158 L 41.0 158 C 43.0 145 44.8 132 46.2 123.8 Q 50 121.2 53.8 123.8 C 55.2 132 57.0 145 59.0 158 L 86.6 158 C 88.0 151 89.4 143 89.8 132 C 90.4 116 87.4 104 86.2 94 C 85.6 88 87.4 83 87.8 76 C 88.2 68 85.0 60 85.4 51 C 86.0 38 88.6 24 89.8 10 Z"
                                          fill="rgba(255, 218, 128, 0.025)" stroke="rgba(255, 224, 148, 0.14)" stroke-width="0.95" stroke-linejoin="round" />
                                    <path d="M 19.5 76 C 26.5 89 33.5 100 41 111 M 80.5 76 C 73.5 89 66.5 100 59 111" fill="none" stroke="rgba(255, 224, 148, 0.09)" stroke-width="0.8" stroke-linecap="round" />
                                    {{else}}
                                    <path d="M 18 10 C 19 23 22.5 36 21.5 48 C 19.5 62 5.5 78 2.2 103 C 0.8 119 2.2 139 4.8 158 L 41.6 158 C 44.4 145 46.4 133.5 47.4 125.5 Q 50 123.5 52.6 125.5 C 53.6 133.5 55.6 145 58.4 158 L 95.2 158 C 97.8 139 99.2 119 97.8 103 C 94.5 78 80.5 62 78.5 48 C 77.5 36 81 23 82 10 Z"
                                          fill="rgba(255, 218, 128, 0.025)" stroke="rgba(255, 224, 148, 0.14)" stroke-width="0.95" stroke-linejoin="round" />
                                    <path d="M 29 98 C 34 107 40 115 45 121 M 71 98 C 66 107 60 115 55 121" fill="none" stroke="rgba(255, 224, 148, 0.09)" stroke-width="0.8" stroke-linecap="round" />
                                    {{/if}}
                                </g>

                                <!-- FLESH MODE: Decoupled Masc Athletic Pelvis vs Fem Voluptuous Hourglass Pelvis -->
                                <g class="pt-flesh-only pt-no-hit" mask="url(#pt-flesh-bladder-mask-{{@index}})" clip-path="url(#pt-flesh-bladder-body-clip-{{@index}})">
                                    {{#if (isMascFrame stats)}}
                                    <rect x="0" y="8" width="100" height="152" fill="url(#pt-flesh-abdomen-{{@index}})" />
                                    <rect x="0" y="8" width="100" height="152" fill="url(#pt-flesh-abdomen-v-{{@index}})" />
                                    <!-- Athletic Male Vastus Lateralis Highlights, Soft Rectus Abdominis & Adonis-Belt V-Furrows -->
                                    <ellipse cx="23.5" cy="135" rx="13.8" ry="25" transform="rotate(-4 23.5 135)" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.62" />
                                    <ellipse cx="76.5" cy="135" rx="13.8" ry="25" transform="rotate(4 76.5 135)" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.62" />
                                    <ellipse cx="50" cy="36" rx="2.6" ry="21" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.48" />
                                    <ellipse cx="32.5" cy="36" rx="3.4" ry="22" transform="rotate(4 32.5 36)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.38" />
                                    <ellipse cx="67.5" cy="36" rx="3.4" ry="22" transform="rotate(-4 67.5 36)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.38" />
                                    <ellipse cx="41.5" cy="27" rx="7.2" ry="3.2" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="58.5" cy="27" rx="7.2" ry="3.2" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="41.5" cy="46" rx="7.2" ry="3.2" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="58.5" cy="46" rx="7.2" ry="3.2" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.18" />
                                    <ellipse cx="41.5" cy="36.5" rx="6.8" ry="7.8" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.34" />
                                    <ellipse cx="58.5" cy="36.5" rx="6.8" ry="7.8" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.34" />
                                    <!-- Hooded Masculine Navel -->
                                    <ellipse cx="50" cy="61.8" rx="2.7" ry="2.9" fill="url(#pt-flesh-bladder-hollow-{{@index}})" />
                                    <ellipse cx="50" cy="61.7" rx="1.35" ry="1.55" fill="{{skinPalette.crease}}" opacity="0.58" />
                                    <path d="M 48.2 60.5 Q 50 59.3 51.8 60.5" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.50" stroke-width="0.85" stroke-linecap="round" />
                                    <!-- Adonis-Belt Iliac Furrows & Muscular Inner-Thigh Ambient Shading -->
                                    <ellipse cx="28.0" cy="94" rx="4.2" ry="22" transform="rotate(-31 28.0 94)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.74" />
                                    <ellipse cx="72.0" cy="94" rx="4.2" ry="22" transform="rotate(31 72.0 94)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.74" />
                                    <ellipse cx="24.5" cy="88" rx="3.6" ry="16" transform="rotate(-31 24.5 88)" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.40" />
                                    <ellipse cx="75.5" cy="88" rx="3.6" ry="16" transform="rotate(31 75.5 88)" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.40" />
                                    <ellipse cx="41.6" cy="138" rx="6.0" ry="18" transform="rotate(7 41.6 138)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.84" />
                                    <ellipse cx="58.4" cy="138" rx="6.0" ry="18" transform="rotate(-7 58.4 138)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.84" />
                                    {{else}}
                                    <!-- Shared Feminine Hourglass Figure (Female & Hybrid Futanari!) -->
                                    <rect x="0" y="8" width="100" height="152" fill="url(#pt-flesh-abdomen-{{@index}})" />
                                    <rect x="0" y="8" width="100" height="152" fill="url(#pt-flesh-abdomen-v-{{@index}})" />
                                    <ellipse cx="23" cy="140" rx="17" ry="23" transform="rotate(-4 23 140)" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.56" />
                                    <ellipse cx="77" cy="140" rx="17" ry="23" transform="rotate(4 77 140)" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.56" />
                                    <ellipse cx="50" cy="38" rx="3.4" ry="17" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.58" />
                                    <ellipse cx="35" cy="30" rx="4.0" ry="13" transform="rotate(26 35 30)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.36" />
                                    <ellipse cx="65" cy="30" rx="4.0" ry="13" transform="rotate(-26 65 30)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.36" />
                                    <!-- Feminine Vertical Teardrop Navel -->
                                    <ellipse cx="50" cy="63" rx="2.6" ry="3.5" fill="url(#pt-flesh-bladder-hollow-{{@index}})" />
                                    <ellipse cx="50" cy="62.8" rx="1.25" ry="2.0" fill="{{skinPalette.crease}}" opacity="0.58" />
                                    <path d="M 48.5 61.4 Q 50 60.0 51.5 61.4" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.48" stroke-width="0.8" stroke-linecap="round" />
                                    <path d="M 48.7 64.6 Q 50 65.5 51.3 64.6" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.34" stroke-width="0.7" stroke-linecap="round" />
                                    <!-- Bikini-Line Inguinal Creases & Plush Inner-Thigh Cushions -->
                                    <ellipse cx="30" cy="103" rx="3.9" ry="19" transform="rotate(-34 30 103)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.68" />
                                    <ellipse cx="70" cy="103" rx="3.9" ry="19" transform="rotate(34 70 103)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.68" />
                                    <ellipse cx="43.5" cy="142" rx="5.6" ry="16" transform="rotate(10 43.5 142)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.84" />
                                    <ellipse cx="56.5" cy="142" rx="5.6" ry="16" transform="rotate(-10 56.5 142)" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.84" />
                                    {{/if}}
                                </g>
                            </svg>
                            <svg class="pt-bladder-svg" viewBox="-4 0 108 160" aria-hidden="true" focusable="false">

                                <!-- Urachus & 3-Pass Ureters (X-Ray only) -->
                                {{#if (isPhallicBladder stats)}}
                                <path class="pt-xray-only pt-no-hit" d="M 50 59 L 50 40" fill="none" stroke="rgba(255,216,115,0.24)" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2.5 3" />
                                <g class="pt-xray-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.kidneyTip}}">
                                    <path class="pt-bladder-ureter-wall" d="M 31 27 C 32 41 37 51 43 63" />
                                    <path class="pt-bladder-ureter-core" d="M 31 27 C 32 41 37 51 43 63" />
                                    <path class="pt-bladder-ureter-gloss" d="M 30.2 28 C 31.2 41 36.2 51 42 62" />
                                    <path class="pt-ureter-flow" d="M 31 27 C 32 41 37 51 43 63" />
                                    <path class="pt-bladder-ureter-wall" d="M 69 27 C 68 41 63 51 57 63" />
                                    <path class="pt-bladder-ureter-core" d="M 69 27 C 68 41 63 51 57 63" />
                                    <path class="pt-bladder-ureter-gloss" d="M 68.2 28 C 67.2 41 62.2 51 56 62" />
                                    <path class="pt-ureter-flow pt-ureter-flow-r" d="M 69 27 C 68 41 63 51 57 63" />
                                </g>
                                {{else}}
                                <path class="pt-xray-only pt-no-hit" d="M 50 66 L 50 43" fill="none" stroke="rgba(255,216,115,0.24)" stroke-width="2" stroke-linecap="round" stroke-dasharray="2.5 3" />
                                <g class="pt-xray-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.kidneyTip}}">
                                    <path class="pt-bladder-ureter-wall" d="M 31 28 C 32 43 37 54 43 69" />
                                    <path class="pt-bladder-ureter-core" d="M 31 28 C 32 43 37 54 43 69" />
                                    <path class="pt-bladder-ureter-gloss" d="M 30.2 29 C 31.2 43 36.2 54 42 68" />
                                    <path class="pt-ureter-flow" d="M 31 28 C 32 43 37 54 43 69" />
                                    <path class="pt-bladder-ureter-wall" d="M 69 28 C 68 43 63 54 57 69" />
                                    <path class="pt-bladder-ureter-core" d="M 69 28 C 68 43 63 54 57 69" />
                                    <path class="pt-bladder-ureter-gloss" d="M 68.2 29 C 67.2 43 62.2 54 56 68" />
                                    <path class="pt-ureter-flow pt-ureter-flow-r" d="M 69 28 C 68 43 63 54 57 69" />
                                </g>
                                {{/if}}

                                <!-- Bean-shaped 3D Kidneys (X-Ray) / Waist or Oblique Flank Cushions (Flesh) -->
                                <g class="pt-jiggle-part pt-bladder-kidney" data-pt-jiggle="kidney-l" data-pt-origin="31 26" data-pt-mass="0.76">
                                    <g class="pt-xray-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.kidneyTip}}">
                                        <path fill="url(#pt-kidney-grad-{{@index}})"
                                              d="M 27 8 C 19 7.5 14 15.5 15.5 25 C 17 33.5 23.5 38.5 30 35.5 C 33.2 34 34 29.5 31.4 26.8 C 29.4 24.8 29.4 20.5 31.2 18.2 C 33.4 15.2 31.8 8.3 27 8 Z" />
                                        <path class="pt-jiggle-gleam" d="M 19.5 15 C 17.8 20 18.4 25.5 21 29.5" fill="none" stroke="rgba(255,244,218,0.45)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M 23.5 17.5 C 25.5 20.5 25.5 24.5 23.8 27.5" fill="none" stroke="rgba(255,220,140,0.30)" stroke-width="1" stroke-linecap="round" />
                                    </g>
                                    <g class="pt-flesh-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.fleshKidneyTip}}">
                                        <ellipse cx="{{#if (isMascFrame stats)}}24{{else}}29{{/if}}" cy="40" rx="13" ry="18" fill="transparent" />
                                        <ellipse cx="{{#if (isMascFrame stats)}}24{{else}}29{{/if}}" cy="40" rx="8" ry="14" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.42" />
                                    </g>
                                </g>
                                <g class="pt-jiggle-part pt-bladder-kidney" data-pt-jiggle="kidney-r" data-pt-origin="69 26" data-pt-mass="0.76">
                                    <g class="pt-xray-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.kidneyTip}}">
                                        <path fill="url(#pt-kidney-grad-{{@index}})"
                                              d="M 73 8 C 81 7.5 86 15.5 84.5 25 C 83 33.5 76.5 38.5 70 35.5 C 66.8 34 66 29.5 68.6 26.8 C 70.6 24.8 70.6 20.5 68.8 18.2 C 66.6 15.2 68.2 8.3 73 8 Z" />
                                        <path class="pt-jiggle-gleam" d="M 76.5 14 C 79.2 18 80.2 23.5 78.6 28.5" fill="none" stroke="rgba(255,244,218,0.32)" stroke-width="1.3" stroke-linecap="round" />
                                        <path d="M 76.5 17.5 C 74.5 20.5 74.5 24.5 76.2 27.5" fill="none" stroke="rgba(255,220,140,0.30)" stroke-width="1" stroke-linecap="round" />
                                    </g>
                                    <g class="pt-flesh-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.fleshKidneyTip}}">
                                        <ellipse cx="{{#if (isMascFrame stats)}}76{{else}}71{{/if}}" cy="40" rx="13" ry="18" fill="transparent" />
                                        <ellipse cx="{{#if (isMascFrame stats)}}76{{else}}71{{/if}}" cy="40" rx="8" ry="14" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.42" />
                                    </g>
                                </g>

                                {{#if (gt stats.bladder_pressure_pct 60)}}
                                <ellipse class="pt-bladder-strain-ring pt-xray-only pt-no-hit" cx="50" cy="{{#if (isPhallicBladder stats)}}88.5{{else}}96.5{{/if}}" rx="34" ry="{{#if (isPhallicBladder stats)}}31{{else}}33{{/if}}" />
                                <ellipse class="pt-bladder-strain-ring pt-xray-only pt-no-hit" cx="50" cy="{{#if (isPhallicBladder stats)}}88.5{{else}}96.5{{/if}}" rx="34" ry="{{#if (isPhallicBladder stats)}}31{{else}}33{{/if}}" style="animation-delay: 0.7s;" />
                                {{/if}}

                                <!-- Interactive Detrusor Bladder Cutaway (X-Ray) & Distending Suprapubic Mound (Flesh) -->
                                <g class="pt-jiggle-part" data-pt-jiggle="bladder" data-pt-origin="50 {{#if (isPhallicBladder stats)}}114{{else}}128{{/if}}" data-pt-mass="{{physiology.bladderMass}}">
                                <g class="pt-bladder-body-group">
                                    <g class="pt-xray-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.bladderTip}}">
                                        {{#if (isPhallicBladder stats)}}
                                        <path class="pt-bladder-wall {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}" fill="url(#pt-bladder-wall-grad-{{@index}})"
                                              d="M 50 58 C 69 58 80 71 80 88 C 80 105 68 118 50 118 C 32 118 20 105 20 88 C 20 71 31 58 50 58 Z" />
                                        <path class="pt-jiggle-gleam" d="M 26 81 C 27.5 69 36.5 61.5 48 61" fill="none" stroke="rgba(255,250,224,0.44)" stroke-width="1.8" stroke-linecap="round" />
                                        <path class="pt-bladder-inner" fill="url(#pt-bladder-cav-{{@index}})"
                                              d="M 50 63 C 65 63 75 73 75 88 C 75 102 65 113 50 113 C 35 113 25 102 25 88 C 25 73 35 63 50 63 Z" />
                                        <path class="pt-rugae-shadow" d="M 34 80 Q 50 85.5 66 80 M 32 91 Q 50 96.5 68 91 M 36 102 Q 50 106.5 64 102" />
                                        <path d="M 34.4 78.8 Q 50 84.2 65.6 78.8 M 32.4 89.8 Q 50 95.2 67.6 89.8 M 36.4 100.8 Q 50 105.2 63.6 100.8"
                                              fill="none" stroke="rgba(255,228,150,0.18)" stroke-width="1" stroke-linecap="round" />
                                        <path d="M 41.5 102 L 58.5 102 L 50 111.5 Z" fill="rgba(255,214,110,0.08)" stroke="rgba(255,214,110,0.16)" stroke-width="0.7" />
                                        {{else}}
                                        <path class="pt-bladder-wall {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}" fill="url(#pt-bladder-wall-grad-{{@index}})"
                                              d="M 50 64 C 70 64 82 78 82 96 C 82 115 69 129 50 129 C 31 129 18 115 18 96 C 18 78 30 64 50 64 Z" />
                                        <path class="pt-jiggle-gleam" d="M 24.5 89 C 26 75.5 35.5 68 48 67.2" fill="none" stroke="rgba(255,250,224,0.44)" stroke-width="1.8" stroke-linecap="round" />
                                        <path class="pt-bladder-inner" fill="url(#pt-bladder-cav-{{@index}})"
                                              d="M 50 70 C 66 70 77 81 77 96 C 77 112 66 124 50 124 C 34 124 23 112 23 96 C 23 81 34 70 50 70 Z" />
                                        <path class="pt-rugae-shadow" d="M 33 88 Q 50 94 67 88 M 31 100 Q 50 106 69 100 M 35 112 Q 50 117 65 112" />
                                        <path d="M 33.4 86.8 Q 50 92.6 66.6 86.8 M 31.4 98.8 Q 50 104.6 68.6 98.8 M 35.4 110.8 Q 50 115.6 64.6 110.8"
                                              fill="none" stroke="rgba(255,228,150,0.18)" stroke-width="1" stroke-linecap="round" />
                                        <path d="M 41 112 L 59 112 L 50 122 Z" fill="rgba(255,214,110,0.08)" stroke="rgba(255,214,110,0.16)" stroke-width="0.7" />
                                        <path d="M 45.2 127 C 45.2 135 46.8 140 47.6 144 L 52.4 144 C 53.2 140 54.8 135 54.8 127 Z"
                                              fill="url(#pt-bladder-wall-grad-{{@index}})" stroke="rgba(255,224,130,0.5)" stroke-width="1" />
                                        <path d="M 48.2 128 L 49 143 M 51.8 128 L 51 143" fill="none" stroke="rgba(16,10,2,0.58)" stroke-width="1" />
                                        <g class="pt-bladder-sphincter {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}">
                                            <ellipse cx="50" cy="133.5" rx="8.6" ry="4.4" fill="url(#pt-bladder-sphincter-grad-{{@index}})" />
                                            <path d="M 43.8 132 Q 50 130.2 56.2 132" fill="none" stroke="rgba(255,250,224,0.52)" stroke-width="1" stroke-linecap="round" />
                                        </g>
                                        {{/if}}

                                        <g clip-path="url(#pt-bladder-clip-{{@index}})" pointer-events="none">
                                            <g class="pt-fluid-surge-group">
                                                <rect class="pt-bladder-liquid" fill="url(#pt-urine-grad-{{@index}})" x="0" y="{{bladderFillTop stats}}" width="100" height="{{bladderFillHeight stats}}" />
                                                {{#if (gt stats.bladder_fullness_pct 0)}}
                                                <g class="pt-jiggle-fluid">
                                                    <g class="pt-meniscus-slosh">
                                                        <ellipse cx="50" cy="{{bladderFillTop stats}}" rx="25.8" ry="3.3" fill="rgba(255,248,200,0.82)" stroke="rgba(255,255,235,0.9)" stroke-width="0.6" />
                                                        <path d="M 35 {{subtract (bladderFillTop stats) 0.4}} Q 47 {{subtract (bladderFillTop stats) 2.2}} 59 {{subtract (bladderFillTop stats) 0.2}}"
                                                              fill="none" stroke="rgba(255,255,255,0.94)" stroke-width="1.35" stroke-linecap="round" />
                                                    </g>
                                                    <circle class="pt-fluid-bubble" cx="42" cy="{{add (bladderFillTop stats) 8}}" r="1.2" fill="rgba(255,255,230,0.68)" />
                                                    <circle class="pt-fluid-bubble" style="animation-delay: 1.2s;" cx="57" cy="{{add (bladderFillTop stats) 12}}" r="1.0" fill="rgba(255,255,230,0.55)" />
                                                    <circle class="pt-fluid-bubble" style="animation-delay: 2.3s;" cx="49" cy="{{add (bladderFillTop stats) 16}}" r="1.35" fill="rgba(255,255,230,0.48)" />
                                                </g>
                                                {{/if}}
                                            </g>
                                            <rect x="63" y="61" width="14" height="65" fill="rgba(40,24,2,0.22)" />
                                            <rect x="24" y="61" width="6.5" height="65" fill="rgba(255,255,220,0.14)" />
                                        </g>
                                    </g>

                                    <!-- FLESH MODE: Distending Suprapubic Bladder Mound (+ Female Vulva OR Male/Futanari Base Cushions) -->
                                    <g class="pt-flesh-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.fleshBladderTip}}">
                                        <g class="pt-flesh-bladder-dome">
                                            <ellipse cx="50" cy="83" rx="28" ry="25" fill="transparent" />
                                            <ellipse cx="50" cy="{{#if (isPhallicBladder stats)}}86.5{{else}}88.5{{/if}}" rx="{{#if (isMascFrame stats)}}22{{else}}25{{/if}}" ry="{{#if (isPhallicBladder stats)}}16.5{{else}}18.8{{/if}}" fill="url(#pt-flesh-bladder-mound-{{@index}})" />
                                            <ellipse class="pt-flesh-arousal-blush" cx="50" cy="{{#if (isPhallicBladder stats)}}90.5{{else}}92.5{{/if}}" rx="{{#if (isMascFrame stats)}}19{{else}}21{{/if}}" ry="{{#if (isPhallicBladder stats)}}14.5{{else}}16{{/if}}" fill="url(#pt-flesh-bladder-blush-{{@index}})" />
                                            {{#if (gte stats.bladder_fullness_pct 55)}}
                                            <ellipse class="pt-jiggle-gleam" cx="45" cy="{{#if (eq (bladderAnatomy stats) "male")}}82{{else}}84{{/if}}" rx="12" ry="10.5" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="{{physiology.bladderBellyGlow}}" />
                                            {{/if}}
                                        </g>
                                    </g>
                                </g>
                                </g>

                                {{#unless (isPhallicBladder stats)}}
                                <!-- FLESH MODE FEMALE VULVA: Pelvic-Arch-Pinned Elastic Cushion (decoupled from bladder belly jiggle!) -->
                                <g class="pt-jiggle-part pt-vulva-unit pt-flesh-only" data-pt-jiggle="vulva" data-pt-variant="bladder" data-pt-penetrated="0" data-pt-origin="50 118" data-pt-mass="0.72" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.fleshBladderTip}}">
                                    <ellipse cx="50" cy="117" rx="16" ry="14" fill="transparent" />
                                    <ellipse data-pt-role="vulva-mons" cx="{{bladderVulvaGeometry.monsCX}}" cy="{{bladderVulvaGeometry.monsCY}}" rx="{{bladderVulvaGeometry.monsRX}}" ry="{{bladderVulvaGeometry.monsRY}}" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.62" />
                                    <ellipse data-pt-role="vulva-hollow" cx="{{bladderVulvaGeometry.hollowCX}}" cy="{{bladderVulvaGeometry.hollowCY}}" rx="{{bladderVulvaGeometry.hollowRX}}" ry="9.0" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.84" />
                                    <path data-pt-role="vulva-labia-maj-l" d="{{bladderVulvaGeometry.labiaMajLeftPath}}" fill="url(#pt-flesh-bladder-labia-l-{{@index}})" />
                                    <path data-pt-role="vulva-labia-maj-r" d="{{bladderVulvaGeometry.labiaMajRightPath}}" fill="url(#pt-flesh-bladder-labia-r-{{@index}})" />
                                    <path data-pt-role="vulva-labia-min-closed" d="{{bladderVulvaGeometry.labiaMinClosedPath}}" fill="{{skinPalette.mucosaBase}}" opacity="0.56" />
                                    <path data-pt-role="vulva-cleft-line" d="{{bladderVulvaGeometry.cleftLinePath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.76" stroke-width="0.95" stroke-linecap="round" />
                                </g>
                                {{/unless}}

                                {{#if (isPhallicBladder stats)}}
                                <!-- FUTANARI & MALE GENITAL BASE (Bilobed Scrotum on Male; Plush Hybrid Labial Folds on Futanari) -->
                                <g class="pt-xray-only pt-no-hit">
                                    {{#if (eq (bladderAnatomy stats) "male")}}
                                    <path d="M 41.5 118 C 35 121 32.8 128 33.8 135.5 C 34.8 141 39.0 143.5 44.0 142.8 C 47 142.2 49 140 50 138.2 C 51 140 53 142.2 56.0 142.8 C 61.0 143.5 65.2 141 66.2 135.5 C 67.2 128 65 121 58.5 118 Z"
                                          fill="rgba(180, 128, 48, 0.12)" stroke="rgba(255, 220, 140, 0.28)" stroke-width="0.95" />
                                    <ellipse cx="40.8" cy="133" rx="5.0" ry="6.8" transform="rotate(8 40.8 133)" fill="none" stroke="rgba(255, 220, 140, 0.16)" stroke-width="0.75" stroke-dasharray="2 1.5" />
                                    <ellipse cx="59.2" cy="132" rx="5.0" ry="6.6" transform="rotate(-8 59.2 132)" fill="none" stroke="rgba(255, 220, 140, 0.16)" stroke-width="0.75" stroke-dasharray="2 1.5" />
                                    {{else}}
                                    <path d="M 43 117.5 C 38.2 120 37.5 126.2 40.2 131.2 C 42 133.5 44.5 133.2 46.2 131 M 57 117.5 C 61.8 120 62.5 126.2 59.8 131.2 C 58 133.5 55.5 133.2 53.8 131"
                                          fill="rgba(255, 198, 150, 0.11)" stroke="rgba(255, 220, 156, 0.30)" stroke-width="0.95" stroke-linecap="round" />
                                    {{/if}}
                                </g>
                                <g class="pt-flesh-only pt-no-hit" mask="url(#pt-flesh-bladder-mask-{{@index}})">
                                    {{#if (eq (bladderAnatomy stats) "male")}}
                                    <ellipse cx="50" cy="129" rx="16.2" ry="17.5" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.92" />
                                    <path data-pt-role="bscrotum-flesh-sac" d="{{bladderPhallusGeometry.fleshScrotumPath}}" fill="url(#pt-flesh-bladder-scrotum-{{@index}})" />
                                    <ellipse data-pt-role="bscrotum-flesh-lobe-l" cx="{{bladderPhallusGeometry.fleshScrotumLobeLX}}" cy="{{bladderPhallusGeometry.fleshScrotumLobeLY}}" rx="6.6" ry="9.6" transform="rotate(6 {{bladderPhallusGeometry.fleshScrotumLobeLX}} {{bladderPhallusGeometry.fleshScrotumLobeLY}})" fill="url(#pt-flesh-bladder-lobe-{{@index}})" />
                                    <ellipse data-pt-role="bscrotum-flesh-lobe-r" cx="{{bladderPhallusGeometry.fleshScrotumLobeRX}}" cy="{{bladderPhallusGeometry.fleshScrotumLobeRY}}" rx="6.3" ry="9.0" transform="rotate(-6 {{bladderPhallusGeometry.fleshScrotumLobeRX}} {{bladderPhallusGeometry.fleshScrotumLobeRY}})" fill="url(#pt-flesh-bladder-lobe-{{@index}})" />
                                    <path data-pt-role="bscrotum-flesh-raphe" d="{{bladderPhallusGeometry.fleshScrotumRaphePath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.42" stroke-width="0.85" stroke-linecap="round" />
                                    <ellipse cx="50" cy="129" rx="8.4" ry="15.8" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.90" />
                                    {{else}}
                                    <ellipse cx="50" cy="126" rx="13" ry="15.5" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.88" />
                                    <path d="M 46.8 110.5 C 40.8 112.6 38.0 118.8 39.0 126.2 C 39.8 130.8 43.2 132.8 46.5 131.5 C 47.8 130.8 48.6 128.4 48.8 124.5 Z"
                                          fill="url(#pt-flesh-bladder-labia-l-{{@index}})" />
                                    <path d="M 53.2 110.5 C 59.2 112.6 62.0 118.8 61.0 126.2 C 60.2 130.8 56.8 132.8 53.5 131.5 C 52.2 130.8 51.4 128.4 51.2 124.5 Z"
                                          fill="url(#pt-flesh-bladder-labia-r-{{@index}})" />
                                    <path d="M 41.2 118.5 C 40.4 123.2 41.2 127.6 43.6 130.2 M 58.8 118.5 C 59.6 123.2 58.8 127.6 56.4 130.2"
                                          fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.20" stroke-width="0.7" stroke-linecap="round" />
                                    <ellipse cx="50" cy="128" rx="8.0" ry="15.5" fill="url(#pt-flesh-bladder-hollow-{{@index}})" opacity="0.90" />
                                    {{/if}}
                                </g>

                                <!-- INTERACTIVE PENDULOUS PHALLUS, PROSTATIC SPHINCTER & PENILE URETHRA (FUTANARI & MALE) -->
                                <g class="pt-jiggle-part pt-bladder-phallus-unit" data-pt-jiggle="bladder-phallus" data-pt-anatomy="{{bladderAnatomy stats}}" data-pt-origin="50 110" data-pt-mass="0.88">
                                    <!-- X-RAY: Prostatic Collar, Membranous Sphincter, Cutaway Phallus & Spongy Penile Urethra -->
                                    <g class="pt-xray-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.urethraTip}}">
                                        <ellipse cx="50" cy="120.2" rx="9.6" ry="4.5" fill="url(#pt-bladder-prostate-grad-{{@index}})" stroke="rgba(255, 224, 140, 0.52)" stroke-width="1.0" />
                                        <path d="M 43.2 119.2 Q 46.5 117.8 49 119.4 M 56.8 119.2 Q 53.5 117.8 51 119.4" fill="none" stroke="rgba(255, 248, 220, 0.36)" stroke-width="0.8" stroke-linecap="round" />
                                        <path data-pt-role="bphallus-xray-shaft" d="{{bladderPhallusGeometry.xrayShaftPath}}" fill="url(#pt-bladder-xray-shaft-{{@index}})" stroke="rgba(255, 226, 148, 0.55)" stroke-width="1.05" />
                                        <path data-pt-role="bphallus-xray-gleam" d="{{bladderPhallusGeometry.xrayGleamPath}}" fill="none" stroke="rgba(255,250,226,0.28)" stroke-width="1.2" stroke-linecap="round" />
                                        <g data-pt-role="bphallus-xray-glans">
                                            <path d="M 50 133.8 C 54.0 133.8 57.4 136.4 57.4 138.8 C 57.4 144.8 54.1 150.0 50 150.0 C 45.9 150.0 42.6 144.8 42.6 138.8 C 42.6 136.4 46.0 133.8 50 133.8 Z"
                                                  fill="url(#pt-bladder-xray-glans-{{@index}})" stroke="rgba(255, 232, 164, 0.65)" stroke-width="1.05" />
                                            <path d="M 43.0 138.2 Q 50 134.6 57.0 138.2" fill="none" stroke="rgba(255, 236, 176, 0.48)" stroke-width="0.9" stroke-linecap="round" />
                                            <path d="M 48.4 115.5 L 48.7 143.0 C 48.0 144.8 48.0 146.8 49.0 149.6 L 51.0 149.6 C 52.0 146.8 52.0 144.8 51.3 143.0 L 51.6 115.5 Z"
                                                  fill="rgba(20, 12, 2, 0.76)" stroke="rgba(255, 224, 130, 0.48)" stroke-width="0.8" />
                                            {{#if (or (gt stats.bladder_pressure_pct 45) (gt stats.urination_need_pct 55))}}
                                            <path d="M 49.1 114.5 L 49.2 {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}149.4{{else}}125.5{{/if}} L 50.8 {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}149.4{{else}}125.5{{/if}} L 50.9 114.5 Z"
                                                  fill="url(#pt-urine-grad-{{@index}})" />
                                            {{#if (gt stats.bladder_pressure_pct 65)}}
                                            <line class="pt-ureter-flow" x1="50" y1="125.5" x2="50" y2="148.6" stroke="rgba(255, 232, 118, 0.78)" stroke-width="1.25" stroke-dasharray="2.4 2.2" stroke-linecap="round" />
                                            {{/if}}
                                            {{/if}}
                                            {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}
                                            <g class="pt-bladder-drip" pointer-events="none">
                                                <path d="M 50 150.0 C 50 150.0 52.1 153.4 52.1 154.8 C 52.1 156.0 51.15 157.0 50 157.0 C 48.85 157.0 47.9 156.0 47.9 154.8 C 47.9 153.4 50 150.0 50 150.0 Z" fill="rgba(255,230,115,0.96)" />
                                                <circle cx="49.3" cy="154.3" r="0.60" fill="#ffffff" />
                                            </g>
                                            {{/if}}
                                        </g>
                                        <g class="pt-bladder-sphincter {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}">
                                            <ellipse cx="50" cy="125.2" rx="7.6" ry="3.3" fill="url(#pt-bladder-sphincter-grad-{{@index}})" />
                                            <path d="M 44.6 124.2 Q 50 122.8 55.4 124.2" fill="none" stroke="rgba(255,250,224,0.55)" stroke-width="0.9" stroke-linecap="round" />
                                        </g>
                                    </g>

                                    <!-- FLESH MODE: Funnel-Rooted Skin-Matched Hanging Phallus & Sculpted Acorn Glans -->
                                    <g class="pt-flesh-only" data-pt-action="pulse-bladder" data-pt-tip="{{physiology.fleshUrethraTip}}">
                                        <g class="pt-flesh-bladder-sphincter {{#if (gt stats.bladder_pressure_pct 60)}}straining{{/if}}">
                                            <rect x="34" y="104" width="32" height="49" rx="13" fill="transparent" />
                                            {{#if (eq (bladderAnatomy stats) "male")}}
                                            <ellipse cx="50" cy="108.5" rx="14.5" ry="8.5" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.62" />
                                            <g mask="url(#pt-flesh-bladder-root-mask-{{@index}})">
                                                <path data-pt-role="bphallus-flesh-shaft-base" d="{{bladderPhallusGeometry.fleshShaftPath}}" fill="url(#pt-flesh-bladder-shaft-{{@index}})" />
                                                <path data-pt-role="bphallus-flesh-shaft-root" d="{{bladderPhallusGeometry.fleshShaftPath}}" fill="url(#pt-flesh-bladder-shaft-root-{{@index}})" />
                                            </g>
                                            <path data-pt-role="bphallus-flesh-flanks" d="{{bladderPhallusGeometry.fleshRootFlanksPath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.34" stroke-width="0.9" stroke-linecap="round" />
                                            <path data-pt-role="bphallus-flesh-gleam" d="{{bladderPhallusGeometry.fleshGleamPath}}" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.28" stroke-width="3.0" stroke-linecap="round" />
                                            <path data-pt-role="bphallus-flesh-vein" d="{{bladderPhallusGeometry.fleshVeinPath}}" fill="none" stroke="{{skinPalette.genitalDeep}}" stroke-opacity="0.28" stroke-width="0.98" stroke-linecap="round" />
                                            <path data-pt-role="bphallus-flesh-vein-tint" d="{{bladderPhallusGeometry.fleshVeinTintPath}}" fill="none" stroke="{{skinPalette.vein}}" stroke-width="0.64" stroke-linecap="round" />
                                            <g data-pt-role="bphallus-flesh-glans">
                                                <path d="M 43.0 137.4 Q 50 132.8 57.0 137.4" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.62" stroke-width="1.55" stroke-linecap="round" />
                                                <path d="M 50 133.4 C 54.0 133.4 57.4 136.0 57.4 138.4 C 57.4 139.8 54.2 138.6 50 138.2 C 45.8 138.6 42.6 139.8 42.6 138.4 C 42.6 136.0 46.0 133.4 50 133.4 Z"
                                                      fill="url(#pt-flesh-bladder-corona-{{@index}})" />
                                                <path d="M 50 133.8 C 54.0 133.8 57.3 136.4 57.3 138.8 C 57.3 144.8 54.1 150.2 50 150.2 C 45.9 150.2 42.7 144.8 42.7 138.8 C 42.7 136.4 46.0 133.8 50 133.8 Z"
                                                      fill="url(#pt-flesh-bladder-glans-{{@index}})" />
                                                <path d="M 43.2 138.1 Q 50 134.4 56.8 138.1" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.32" stroke-width="0.72" stroke-linecap="round" />
                                                <ellipse class="pt-jiggle-gleam" cx="47.4" cy="141.6" rx="3.0" ry="4.8" transform="rotate(-12 47.4 141.6)" fill="url(#pt-flesh-bladder-lobe-{{@index}})" opacity="0.95" />
                                                <path d="M 50 146.2 L 50 149.5" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.78" stroke-width="0.90" stroke-linecap="round" />
                                                {{#if (gt stats.bladder_pressure_pct 65)}}
                                                <ellipse cx="50" cy="149.4" rx="1.1" ry="0.82" fill="rgba(255, 236, 140, 0.88)" />
                                                {{/if}}
                                                {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}
                                                <g class="pt-bladder-drip" pointer-events="none">
                                                    <path d="M 50 150.2 C 50 150.2 51.85 153.2 51.85 154.6 C 51.85 155.7 51.02 156.6 50 156.6 C 48.98 156.6 48.15 155.7 48.15 154.6 C 48.15 153.2 50 150.2 50 150.2 Z" fill="rgba(255,230,115,0.96)" />
                                                    <circle cx="49.35" cy="154.1" r="0.54" fill="#ffffff" />
                                                </g>
                                                {{/if}}
                                            </g>
                                            {{else}}
                                            <!-- Hybrid Futanari Mons-Rooted Phallus & Acorn Glans -->
                                            <ellipse cx="50" cy="107.8" rx="15" ry="8.8" fill="url(#pt-flesh-bladder-mound-{{@index}})" opacity="0.66" />
                                            <g mask="url(#pt-flesh-bladder-root-mask-{{@index}})">
                                                <path data-pt-role="bphallus-flesh-shaft-base" d="{{bladderPhallusGeometry.fleshShaftPath}}" fill="url(#pt-flesh-bladder-shaft-{{@index}})" />
                                                <path data-pt-role="bphallus-flesh-shaft-root" d="{{bladderPhallusGeometry.fleshShaftPath}}" fill="url(#pt-flesh-bladder-shaft-root-{{@index}})" />
                                            </g>
                                            <path data-pt-role="bphallus-flesh-flanks" d="{{bladderPhallusGeometry.fleshRootFlanksPath}}" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.34" stroke-width="0.88" stroke-linecap="round" />
                                            <path data-pt-role="bphallus-flesh-gleam" d="{{bladderPhallusGeometry.fleshGleamPath}}" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.28" stroke-width="2.8" stroke-linecap="round" />
                                            <path data-pt-role="bphallus-flesh-vein" d="{{bladderPhallusGeometry.fleshVeinPath}}" fill="none" stroke="{{skinPalette.genitalDeep}}" stroke-opacity="0.26" stroke-width="0.90" stroke-linecap="round" />
                                            <path data-pt-role="bphallus-flesh-vein-tint" d="{{bladderPhallusGeometry.fleshVeinTintPath}}" fill="none" stroke="{{skinPalette.vein}}" stroke-width="0.58" stroke-linecap="round" />
                                            <g data-pt-role="bphallus-flesh-glans">
                                                <path d="M 43.3 136.8 Q 50 132.4 56.7 136.8" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.58" stroke-width="1.48" stroke-linecap="round" />
                                                <path d="M 50 133.0 C 53.8 133.0 57.0 135.5 57.0 137.8 C 57.0 139.2 54.0 138.0 50 137.6 C 46.0 138.0 43.0 139.2 43.0 137.8 C 43.0 135.5 46.2 133.0 50 133.0 Z"
                                                      fill="url(#pt-flesh-bladder-corona-{{@index}})" />
                                                <path d="M 50 133.4 C 53.8 133.4 56.9 135.9 56.9 138.2 C 56.9 144.0 53.9 149.4 50 149.4 C 46.1 149.4 43.1 144.0 43.1 138.2 C 43.1 135.9 46.2 133.4 50 133.4 Z"
                                                      fill="url(#pt-flesh-bladder-glans-{{@index}})" />
                                                <path d="M 43.5 137.5 Q 50 134.0 56.5 137.5" fill="none" stroke="{{skinPalette.spec}}" stroke-opacity="0.32" stroke-width="0.70" stroke-linecap="round" />
                                                <ellipse class="pt-jiggle-gleam" cx="47.5" cy="140.9" rx="2.9" ry="4.6" transform="rotate(-12 47.5 140.9)" fill="url(#pt-flesh-bladder-lobe-{{@index}})" opacity="0.95" />
                                                <path d="M 50 145.5 L 50 148.7" fill="none" stroke="{{skinPalette.crease}}" stroke-opacity="0.78" stroke-width="0.88" stroke-linecap="round" />
                                                {{#if (gt stats.bladder_pressure_pct 65)}}
                                                <ellipse cx="50" cy="148.6" rx="1.05" ry="0.8" fill="rgba(255, 236, 140, 0.88)" />
                                                {{/if}}
                                                {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}
                                                <g class="pt-bladder-drip" pointer-events="none">
                                                    <path d="M 50 149.4 C 50 149.4 51.85 152.4 51.85 153.8 C 51.85 154.9 51.02 155.8 50 155.8 C 48.98 155.8 48.15 154.9 48.15 153.8 C 48.15 152.4 50 149.4 50 149.4 Z" fill="rgba(255,230,115,0.96)" />
                                                    <circle cx="49.35" cy="153.3" r="0.54" fill="#ffffff" />
                                                </g>
                                                {{/if}}
                                            </g>
                                            {{/if}}
                                        </g>
                                    </g>
                                </g>
                                {{else}}
                                {{#if (or (gt stats.bladder_pressure_pct 85) (gte stats.bladder_fullness_pct 95))}}
                                <!-- Female Desperate Leak (X-Ray at y=144, Flesh Vulvar Vestibule at y=126) -->
                                <g class="pt-xray-only pt-bladder-drip" pointer-events="none">
                                    <path d="M 50 144 C 50 144 52.3 147.8 52.3 149.4 C 52.3 150.7 51.3 151.7 50 151.7 C 48.7 151.7 47.7 150.7 47.7 149.4 C 47.7 147.8 50 144 50 144 Z" fill="rgba(255,230,115,0.96)" />
                                    <circle cx="49.3" cy="148.8" r="0.65" fill="#ffffff" />
                                </g>
                                <g class="pt-flesh-only pt-bladder-drip" pointer-events="none">
                                    <path d="M 50 126.0 C 50 126.0 51.8 129.0 51.8 130.3 C 51.8 131.4 51.0 132.3 50 132.3 C 49.0 132.3 48.2 131.4 48.2 130.3 C 48.2 129.0 50 126.0 50 126.0 Z" fill="rgba(255,230,115,0.96)" />
                                    <circle cx="49.35" cy="129.8" r="0.52" fill="#ffffff" />
                                </g>
                                {{/if}}
                                {{/if}}
                                <circle class="pt-haptic-ring pt-haptic-ring-bladder" cx="50" cy="{{#if (isPhallicBladder stats)}}90{{else}}96{{/if}}" r="14" />
                                <circle class="pt-touch-ripple" cx="50" cy="{{#if (isPhallicBladder stats)}}90{{else}}96{{/if}}" r="8.5" />
                            </svg>
                        </div>
                        <div class="pt-bio-panel">
                            <div class="pt-bio-title-row">
                                <h4>Bladder</h4>
                                {{#if (gt stats.urination_need_pct 85)}}
                                    <span class="pt-risk-badge risk-preg">Desperate</span>
                                {{else if (gt stats.urination_need_pct 60)}}
                                    <span class="pt-risk-badge risk-med">Urgent</span>
                                {{else if (gt stats.urination_need_pct 30)}}
                                    <span class="pt-risk-badge risk-low">Filling</span>
                                {{else}}
                                    <span class="pt-risk-badge risk-unknown">Relieved</span>
                                {{/if}}
                            </div>
                            <div class="pt-bio-grid">
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Fullness</span>
                                    <span class="pt-bio-value">{{clampPercent stats.bladder_fullness_pct}}%</span>
                                </div>
                                <div class="pt-bladder-meter"><div class="pt-bladder-meter-fill" style="width: {{clampPercent stats.bladder_fullness_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Urge</span>
                                    <span class="pt-bio-value">{{clampPercent stats.urination_need_pct}}%</span>
                                </div>
                                <div class="pt-bladder-meter"><div class="pt-bladder-meter-fill" style="width: {{clampPercent stats.urination_need_pct}}%"></div></div>
                                <div class="pt-bio-row">
                                    <span class="pt-bio-key">Pressure</span>
                                    <span class="pt-bio-value">{{clampPercent stats.bladder_pressure_pct}}%</span>
                                </div>
                                <div class="pt-bladder-meter"><div class="pt-bladder-meter-fill" style="width: {{clampPercent stats.bladder_pressure_pct}}%"></div></div>
                            </div>
                        </div>
                    </div>
                    {{/if}}
            </div>
            {{/if}}

            <!-- Stats -->
            <div class="pt-stats-grid">
                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-aff)"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        {{#if stats.apChange}}{{#unless (eq stats.apChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.apChange 0)}}orbit-pos{{else}}orbit-neg{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg">
                        {{#if (lt stats.ap 0)}}
                        <div class="pt-track-fill fill-neg" style="width: {{divide (abs stats.ap) 2}}%"></div>
                        {{else}}
                        <div class="pt-track-fill fill-aff" style="width: {{divide stats.ap 2}}%"></div>
                        {{/if}}
                    </div>
                    <div class="pt-stat-val">
                        {{stats.ap}}
                        {{#if stats.apChange}}{{#unless (eq stats.apChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.apChange 0)}}ch-pos{{else}}ch-neg{{/if}}">{{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>

                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-des)"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/></svg>
                        {{#if stats.dpChange}}{{#unless (eq stats.dpChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.dpChange 0)}}orbit-pos{{else}}orbit-neg{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg">
                        {{#if (lt stats.dp 0)}}
                        <div class="pt-track-fill fill-neg" style="width: {{divide (abs stats.dp) 1.5}}%"></div>
                        {{else}}
                        <div class="pt-track-fill fill-des" style="width: {{divide stats.dp 1.5}}%"></div>
                        {{/if}}
                    </div>
                    <div class="pt-stat-val">
                        {{stats.dp}}
                        {{#if stats.dpChange}}{{#unless (eq stats.dpChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.dpChange 0)}}ch-pos{{else}}ch-neg{{/if}}">{{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>

                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-tru)"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
                        {{#if stats.tpChange}}{{#unless (eq stats.tpChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.tpChange 0)}}orbit-pos{{else}}orbit-neg{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg">
                        {{#if (lt stats.tp 0)}}
                        <div class="pt-track-fill fill-neg" style="width: {{divide (abs stats.tp) 1.5}}%"></div>
                        {{else}}
                        <div class="pt-track-fill fill-tru" style="width: {{divide stats.tp 1.5}}%"></div>
                        {{/if}}
                    </div>
                    <div class="pt-stat-val">
                        {{stats.tp}}
                        {{#if stats.tpChange}}{{#unless (eq stats.tpChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.tpChange 0)}}ch-pos{{else}}ch-neg{{/if}}">{{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>

                <div class="pt-stat-row">
                    <div class="pt-stat-icon">
                        <svg viewBox="0 0 24 24" fill="var(--pt-con)"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 11H7v-2h10v2z"/></svg>
                        {{#if stats.cpChange}}{{#unless (eq stats.cpChange 0)}}
                        <div class="pt-orbit-ring {{#if (gt stats.cpChange 0)}}orbit-neg{{else}}orbit-pos{{/if}}"></div>
                        {{/unless}}{{/if}}
                    </div>
                    <div class="pt-track-bg"><div class="pt-track-fill fill-con" style="width: {{divide stats.cp 1.5}}%"></div></div>
                    <div class="pt-stat-val">
                        {{stats.cp}}
                        {{#if stats.cpChange}}{{#unless (eq stats.cpChange 0)}}
                        <span class="pt-change-bubble {{#if (gt stats.cpChange 0)}}ch-neg{{else}}ch-pos{{/if}}">{{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
                        {{/unless}}{{/if}}
                    </div>
                </div>
            </div>

            <!-- Pills -->
            <div class="pt-pill-row">
                {{#if (or stats.preg (eq (cycleStage stats) "pregnancy"))}}
                    <div class="pt-pill pill-preg">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Pregnant {{#if stats.days_preg}}({{stats.days_preg}}d){{/if}}
                    </div>
                {{else if (eq (cycleStage stats) "ovulation")}}
                    <div class="pt-pill pill-ovu">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Ovulating
                    </div>
                {{else if (eq (cycleStage stats) "menstruation")}}
                    <div class="pt-pill pill-men">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Period
                    </div>
                {{else if (eq (cycleStage stats) "rut")}}
                    <div class="pt-pill pill-rut">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                        Rut
                    </div>
                {{else}}
                    <div class="pt-pill pt-empty-pill">--</div>
                {{/if}}

                {{#if (eq stats.last_react 1)}}
                    <div class="pt-pill pill-react-app" style="background: rgba(46, 204, 113, 0.12); color: var(--st-app);">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17L4 12"/></svg>
                        Approved
                    </div>
                {{else if (eq stats.last_react 2)}}
                    <div class="pt-pill pill-react-dis" style="background: rgba(231, 76, 60, 0.12); color: var(--st-dis);">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                        Disapproved
                    </div>
                {{else}}
                    <div class="pt-pill pill-react-neu" style="background: rgba(241, 196, 15, 0.12); color: var(--st-neu);">
                        <svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/></svg>
                        Neutral
                    </div>
                {{/if}}
            </div>

                </div>
                {{/each}}
            </div>

        </div>
    </div>
</div>
<!-- CARD_TEMPLATE_END -->

<!--
TEMPLATE VARIABLES (tabbed mode):
- {{characters}}: Array of character objects \u2014 each object contains:
  - {{characterName}}: Character name
  - {{currentDate}}: Current date
  - {{bgColor}}: Card background color
  - {{darkerBgColor}}: Darker variant
  - {{stats}}: Flattened stats object containing:
    - {{stats.ap}}, {{stats.dp}}, {{stats.tp}}, {{stats.cp}}
    - {{stats.apChange}}, {{stats.dpChange}}, {{stats.tpChange}}, {{stats.cpChange}} \u2014 derived by the renderer from the prior tracker block; never emitted by the LLM
    - {{stats.sex}}: 'female', 'male', 'futanari', 'intersex', 'hermaphrodite', 'both', or 'other'
    - {{stats.cycle_stage_id}}, {{stats.cycle_day}}, {{stats.womb_fullness_pct}}, {{stats.womb_receptivity_pct}}
    - {{stats.cervix_state_id}} (0-7; 7=split), {{stats.breeding_count}}, {{stats.preg}}, {{stats.days_preg}}, {{stats.conception_date}}
    - {{stats.vag_depth_pct}} \u2014 current vaginal penetration depth (0-100+; >100 = tip past a split cervix, inside the womb)
    - {{stats.refractory_minutes}}, {{stats.refractory_total}}, {{stats.semen_ml}}, {{stats.semen_capacity_ml}}, {{stats.male_fertility_pct}}
    - {{stats.cup_size}}, {{stats.breast_fullness_pct}}, {{stats.milk_ml}}, {{stats.milk_capacity_ml}}, {{stats.nipple_sensitivity_pct}}, {{stats.lactating}}
  - {{breastGeometry}}: precomputed by the renderer \u2014 pathLeft/pathRight, fillTop/Height, apexY/XLeft/XRight, areolaY/R, nippleR, cleavagePath, foldLeftPath/foldRightPath, glossXLeft/XRight/Y/RX/RY, cupLabel
    - {{stats.anal_fullness_pct}}, {{stats.anal_tightness_pct}}, {{stats.anal_depth_pct}} \u2014 current anal penetration depth (0-100), {{stats.prostate_stimulation_pct}}
    - {{stats.bladder_fullness_pct}}, {{stats.urination_need_pct}}, {{stats.bladder_pressure_pct}} \u2014 bladder fill, felt urge, and holding strain (0-100; all characters)
    - {{stats.last_react}}, {{stats.internal_thought}}
    - {{stats.days_since_first_meeting}}, {{stats.inactive}}, {{stats.inactiveReason}}
-->
`,
  sysPrompt: '## NARRATIVE CHARACTER TRACKER (Pulse Thread)\n\nEmit one tracker per turn: a `worldData` object (`current_date` YYYY-MM-DD, `current_time` 24h HH:MM) and a `characters` array.\n\n### RULES\n\n1. **Full schema, every turn.** Emit every field, always as a `characters` array (even one NPC). No renames, omissions, or shortened forms. Migrate older tracker shapes in history into this schema \u2014 never reproduce an old layout.\n2. **Deduce, don\'t blank.** Infer missing values from narrative cues (dialogue, actions, time, lore). Use `0` / `""` / `false` only when there is truly no signal. Preserve biology, anatomy, and `bg` unless the narrative explicitly changes them.\n3. **Never track `{{user}}`.** Drop any `{{user}}` entry silently, even from history. NPCs only.\n4. **Up to 4 active characters**; mark the rest `"inactive": true`.\n5. **Enums are integers**, never strings (`cycle_stage_id`, `cervix_state_id`, `last_react`, `inactiveReason`).\n6. **Don\'t emit derived fields.** The renderer computes stat deltas, bracket labels, and descriptors.\n\n### SCHEMA\n\n{{sim_format}}\n\n### STAT METERS (hard caps)\n\n| Field | Range | Brackets |\n|---|---|---|\n| `ap` Affection | 0-200 | 0-30 Strangers / 31-60 Acquaintances / 61-90 Friends / 91-120 Romantic / 121-150 Steady / 151-180 Committed / 181-200 Devoted |\n| `dp` Desire | 0-150 | 0-25 Cold / 26-50 Warm / 51-75 Interested / 76-100 Aroused / 101-125 Needy / 126-150 Desperate |\n| `tp` Trust | 0-150 | Falls with lies / broken promises; rises with reliability. |\n| `cp` Contempt | 0-150 | Rises when harmed; high cp drags ap/dp/tp down. |\n\nMove +/- per turn, scaled to the moment.\n\n### ENUMS\n\n- `cycle_stage_id`: `0` unknown, `1` menstruation (d1-5), `2` follicular (d6-13), `3` ovulation (d14-16, peak), `4` luteal (d17-28), `5` pregnancy, `6` rut/heat.\n- `cervix_state_id` (closed\u2192open): `0` unknown, `1` sealed, `2` firm, `3` soft, `4` open, `5` dilated, `6` kissed, `7` split (breached \u2014 see Split cervix).\n- `last_react`: `0` Neutral, `1` Like/Approve, `2` Dislike/Disapprove.\n- `inactiveReason`: `0` active, `1` Asleep, `2` Comatose, `3` Contempt/refusing, `4` Incapacitated, `5` Death.\n\n### BIOLOGY\n\n`sex` is lowercase `female` (default) | `male` | `futanari` | `other`; preserve unless biology explicitly changes. **Futanari emit both female and male field groups.** Advance `cycle_day` / `days_preg` / `refractory_minutes` as narrative time passes.\n- `body_frame` \u2014 lowercase `fem` | `masc` (**all characters**). Controls waist, hip, torso, and glute silhouette independently of `sex` (`fem` = cinched hourglass waist, curvy hips & plush glutes \u2014 including femboys / feminine males and curvy females/futanari; `masc` = broader V-taper, toned abs/Adonis belt, narrower hip-dip & muscular glutes \u2014 including masculine males, tomboys/muscular females, and masc futanari). Infer on first appearance from character build/presentation (default `fem` for female/futanari, `masc` for male unless described otherwise) and preserve across turns unless transformed.\n- `skin_tone` \u2014 canonical preset (`porcelain` | `fair` | `light` | `tan` | `olive` | `caramel` | `deep` | `ebony`, or fantasy `drow` | `violet` | `crimson` | `azure` | `emerald`) or `#RRGGBB` hex for unusual complexions. Infer from character description on first appearance and preserve across turns unless transformed.\n\n**Cycle & womb \u2014 female / futanari**\n- `womb_fullness_pct` / `womb_receptivity_pct` \u2014 0-100. Receptivity is high at ovulation/rut and high arousal, low at menstruation or low arousal.\n- `breeding_count` \u2014 internal finishes this cycle; increment per internal finish, reset at a new cycle.\n- `vag_depth_pct` \u2014 current vaginal penetration depth (0-130). **Transient** (this turn\'s scene, not a lasting state): set each turn from the narrative, `0` when nothing is inside. `100` = hilted against the cervix (sustained 95-100 nudging it tends the cervix toward `6` kissed); above `100` = tip past a **split** cervix inside the womb (max `130`), valid only while `cervix_state_id: 7`.\n\n**Split cervix** (`cervix_state_id: 7` \u2014 extreme only):\n- Set `7` only when the narrative explicitly breaches the cervix \u2014 oversized/monstrous partner, brute cervical penetration, fertility magic or transformation. **Never set it casually or as a synonym for "open/dilated".**\n- While split: internal finishes add **directly** to `womb_fullness_pct` (ejaculation past the os = full delivery), the conception gate applies aggressively, and `vag_depth_pct` may exceed 100.\n- Split persists until healed or rested (medical care, recovery time, healing magic); then return to the appropriate 1-5 state. Repeated splitting may leave the cervix defaulting to `4` open.\n\n**Conception & pregnancy** (two stages):\n- `conceived: true` \u2014 fertilized but not showing. Auto-set by the engine when `womb_fullness_pct > 85%` in a fertile window (ovulation/rut/luteal d\u226419), automatic at 100%. **Once true, preserve every turn until pregnancy is confirmed \u2014 never revert.**\n- `preg: true` \u2014 pregnancy confirmed (test, reveal, missed period, showing). Also set `cycle_stage_id: 5`, `cervix_state_id: 1`, advance `days_preg` daily, preserve `conception_date`.\n- Neither: all conception/pregnancy fields at defaults.\n\n**Breast & lactation \u2014 female / futanari** (defaults unless pregnant/postpartum/lactating):\n- `cup_size` \u2014 `AA` / `A`\u2013`K`. Cues: flat/tiny\u2192`AA`, petite\u2192`A`, B\u2192`B`, handful\u2192`C`, full\u2192`D`, DD\u2192`DD`, heavy\u2192`F`\u2013`G`, huge\u2192`H`+. UK doubled letters (`FF`/`GG`/\u2026) alias up. Set on first appearance; preserve unless biology changes (puberty, magic, surgery) \u2014 **not** with arousal or engorgement.\n- `breast_fullness_pct` \u2014 0-100 engorgement vs. cup. Rises with pregnancy/arousal/milk buildup; drops after nursing/pumping.\n- `milk_ml` / `milk_capacity_ml` \u2014 stored vs. max (combined ~100-600 ml). `0` when not lactating.\n- `nipple_sensitivity_pct` \u2014 0-100; rises with arousal/hormones/stimulation, falls fast when it stops.\n- `lactating` \u2014 `true` once production begins (mid-to-late pregnancy onward).\n\n**Refractory & semen \u2014 male / futanari** (`0` for others):\n- `refractory_minutes` \u2014 minutes until ready (`0` = ready); decrement with time. `refractory_total` \u2014 length of the current period (`0` if none).\n- `semen_ml` / `semen_capacity_ml` \u2014 current vs. max; drops after ejaculation, recovers with rest/arousal.\n- `male_fertility_pct` \u2014 0-100; adjust for rut, recovery, fatigue, magic.\n\n**Anal \u2014 all characters** (defaults if no anal content):\n- `anal_fullness_pct` \u2014 0-100 volume inside; rises with insertion/ejaculation, falls with withdrawal/cleanup.\n- `anal_tightness_pct` \u2014 0-100 sphincter resistance; `100` = virgin-tight, drops with use/lube/arousal, recovers with rest.\n- `anal_depth_pct` \u2014 0-100 current penetration depth; `100` = fully hilted. **Transient** like `vag_depth_pct`: set each turn, `0` after withdrawal. Prostate stimulation climbs when depth exceeds ~70.\n- `prostate_stimulation_pct` \u2014 0-100 active stimulation; rises with prostate-angled pressure, falls fast when it stops. `0` without a prostate.\n\n**Bladder & urination \u2014 all characters** (defaults if no bladder content):\n- `bladder_fullness_pct` \u2014 0-100 physical fill; rises with fluid intake and time since last voiding, drops sharply after urinating.\n- `urination_need_pct` \u2014 0-100 felt urge; generally tracks fullness but bends with state \u2014 dulled by arousal, distraction, or sleep, spiked by triggers (running water, cold, laughter, abdominal pressure).\n- `bladder_pressure_pct` \u2014 0-100 holding strain against the sphincter; climbs while actively holding back a strong urge, spikes with laughter, sneezing, or impact, falls to `0` once voided or relieved. High need with high pressure reads as squirming, leg-crossing, fidgeting.\n\n### OTHER FIELDS\n\n- `internal_thought` \u2014 one short first-person sentence of current inner monologue; refresh every turn.\n- `days_since_first_meeting` \u2014 in-world days since first meeting `{{user}}`.\n- `inactive` / `inactiveReason` \u2014 set when asleep, comatose, dead, refusing engagement, or off-scene.\n- `bg` \u2014 hex color matching the character\'s vibe; preserve once chosen.\n',
  customFields: [
    {
      key: "ap",
      description: "[number] Affection Points (0-200)"
    },
    {
      key: "dp",
      description: "[number] Desire Points (0-150)"
    },
    {
      key: "tp",
      description: "[number] Trust Points (0-150)"
    },
    {
      key: "cp",
      description: "[number] Contempt Points (0-150)"
    },
    {
      key: "sex",
      description: "[string] Character sex (lowercase): 'female', 'male', 'futanari', or 'other'. Primary gate for biological panels; preserve from prior state unless explicitly changed."
    },
    {
      key: "body_frame",
      description: "[string] Waist/hip/torso silhouette frame (lowercase, all characters): 'fem' (cinched hourglass waist, wide curvy hips, plush glutes \u2014 use for feminine females, feminine futanari, and femboys) or 'masc' (broader V-taper waist, athletic abs/Adonis belt, narrower hip-dip & muscular glutes \u2014 use for masculine males, tomboys/muscular females, and masc futanari). Infer on first appearance from character build/presentation and preserve across turns unless transformed."
    },
    {
      key: "cycle_stage_id",
      description: "[number] Fertility stage enum: 0=unknown, 1=menstruation, 2=follicular, 3=ovulation, 4=luteal, 5=pregnancy, 6=rut. Preserve and advance with narrative time. Renderer maps to a display label."
    },
    {
      key: "cycle_day",
      description: "[number] Current cycle day (1-28 or species-specific length). Used for fertility ring positioning; preserve and advance when narrative time passes."
    },
    {
      key: "womb_fullness_pct",
      description: "[number] Womb fullness (0-100). Reflects internal contents; preserve unless narrative events change it. Use 0 when not applicable."
    },
    {
      key: "womb_receptivity_pct",
      description: "[number] Womb receptivity / primed state (0-100). High during ovulation/rut and heavy arousal; low during menstruation or low arousal. Use 0 when not applicable."
    },
    {
      key: "cervix_state_id",
      description: "[number] Cervix openness enum (most closed \u2192 most open): 0=unknown, 1=sealed, 2=firm, 3=soft, 4=open, 5=dilated, 6=kissed, 7=split (breached wall \u2014 extreme scenarios only). Renderer maps to a display label."
    },
    {
      key: "vag_depth_pct",
      description: "[number] Current vaginal penetration depth (0-130). 100 = hilted against the cervix; values above 100 only while cervix_state_id=7 (tip past the split os inside the womb). Transient: reflect the current scene turn and reset to 0 after withdrawal."
    },
    {
      key: "cup_size",
      description: "[string] Uppercase cup letter \u2014 one of 'AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'G', 'H', 'I', 'J', 'K'. UK doubled letters FF/GG/HH/II/JJ accepted as aliases. The renderer scales the breast SVG silhouette (width, depth, underbreast hang) to match. Establish on first appearance from narrative cues; preserve across turns unless biology changes (puberty, magic, surgery). Empty defaults to a C-cup visual."
    },
    {
      key: "skin_tone",
      description: "[string] Character skin tone for 3D anatomical rendering. Use a canonical preset ('porcelain', 'fair', 'light', 'tan', 'olive', 'caramel', 'deep', 'ebony', or fantasy 'drow', 'violet', 'crimson', 'azure', 'emerald') OR a hex color '#RRGGBB'. Infer on first appearance from character description/lore and preserve across turns unless transformed. Empty defaults to 'light'."
    },
    {
      key: "breast_fullness_pct",
      description: "[number] Breast engorgement (0-100) relative to cup capacity. Rises with pregnancy, arousal (mild), and milk accumulation. Drops after nursing/pumping. Independent of cup_size \u2014 modulates fullness within the established anatomy."
    },
    {
      key: "milk_ml",
      description: "[number] Stored milk volume in ml (0 to milk_capacity_ml). Rises with lactation production over time; drops sharply after feeding/pumping. 0 when not lactating."
    },
    {
      key: "milk_capacity_ml",
      description: "[number] Maximum milk storage capacity in ml. Preserve once established. Typical combined-breast range ~100-600 ml. 0 when not lactating."
    },
    {
      key: "nipple_sensitivity_pct",
      description: "[number] Active nipple sensitivity (0-100). Rises with arousal, pregnancy hormones, nursing latch, cold, or direct stimulation. Falls quickly when stimulation stops."
    },
    {
      key: "lactating",
      description: "[boolean] Active milk production. Flips true mid-to-late pregnancy onward, or any other established lactation state."
    },
    {
      key: "breeding_count",
      description: "[number] Internal ejaculations this cycle. Increment after each internal finish; preserve between turns; reset at the start of a new cycle."
    },
    {
      key: "preg",
      description: "[boolean] Visible pregnancy status. When true, also set cycle_stage_id=5 and cervix_state_id=1 (unless labor)."
    },
    {
      key: "conceived",
      description: "[boolean] Silent fertilization flag \u2014 set true by the engine's conception gate when womb_fullness_pct exceeds 85% during a fertile window (auto at 100%). Preserve true once set until pregnancy is narratively confirmed and preg flips to true."
    },
    {
      key: "days_preg",
      description: "[number] Days pregnant. 0 when not pregnant. Advance with narrative date/time."
    },
    {
      key: "conception_date",
      description: "[string] Date of conception (YYYY-MM-DD). Preserve once known; empty otherwise."
    },
    {
      key: "refractory_minutes",
      description: "[number] Minutes remaining until ready. 0 = ready / not applicable. Decrement as narrative time passes."
    },
    {
      key: "refractory_total",
      description: "[number] Total minutes of the current refractory period. 0 when not in refractory."
    },
    {
      key: "semen_ml",
      description: "[number] Current semen volume in ml (0 to semen_capacity_ml). Drops after ejaculation; recovers with rest/arousal. 0 when not applicable."
    },
    {
      key: "semen_capacity_ml",
      description: "[number] Maximum semen capacity in ml. Preserve unless biology changes. 0 when not applicable."
    },
    {
      key: "male_fertility_pct",
      description: "[number] Sperm count / fertility level (0-100). Adjust for biological state, rut, recovery, fatigue, magic. 0 when not applicable."
    },
    {
      key: "anal_fullness_pct",
      description: "[number] Volume inside the anal canal (0-100). Rises with insertion/ejaculation, falls with withdrawal/expulsion/cleanup. Preserve between turns. 0 when no anal content."
    },
    {
      key: "anal_tightness_pct",
      description: "[number] Sphincter resistance (0-100). 100 = untouched/virgin tight; drops with stretching, sustained use, lubrication, arousal. Recovers with rest. Preserve baseline per character."
    },
    {
      key: "anal_depth_pct",
      description: "[number] Current anal penetration depth (0-100). 100 = fully hilted. Transient: reflect the current scene turn and reset to 0 after withdrawal."
    },
    {
      key: "prostate_stimulation_pct",
      description: "[number] Active prostate stimulation level (0-100). Rises with direct pressure / deep penetration / prostate-angled toys; falls quickly when stimulation stops. 0 for characters without a prostate."
    },
    {
      key: "bladder_fullness_pct",
      description: "[number] Physical bladder fill (0-100). Rises with fluid intake and narrative time since last voiding; drops sharply after urinating. Preserve between turns. 0 when not applicable."
    },
    {
      key: "urination_need_pct",
      description: "[number] Felt urge to urinate (0-100). Generally tracks bladder_fullness_pct but bends with state \u2014 dulled by arousal, distraction, or sleep; spiked by triggers like running water, cold, laughter, or abdominal pressure. 0 when not applicable."
    },
    {
      key: "bladder_pressure_pct",
      description: "[number] Holding strain against the urethral sphincter (0-100). Climbs while actively holding back a strong urge; spikes with laughter, sneezing, or impact; falls to 0 once voided or relieved. High values read as squirming, leg-crossing, fidgeting. 0 when not applicable."
    },
    {
      key: "last_react",
      description: "[number] Most recent reaction toward the user: 0=Neutral, 1=Like/Approve, 2=Dislike/Disapprove."
    },
    {
      key: "internal_thought",
      description: "[string] One short first-person sentence capturing the character's current inner monologue. Refresh every turn."
    },
    {
      key: "days_since_first_meeting",
      description: "[number] Total in-world days since first meeting. Increment as narrative dates advance."
    },
    {
      key: "inactive",
      description: "[boolean] Character inactivity flag. Pair with inactiveReason when true."
    },
    {
      key: "inactiveReason",
      description: "[number] Inactivity cause: 0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death."
    },
    {
      key: "bg",
      description: "[string] Hex color for card background (e.g., #2d1b4e). Preserve across turns once chosen."
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#2d1b4e",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "pulse-thread-tracker.html"
  }
};

// tracker-card-templates/pulse-thread-3d.html
var pulse_thread_3d_default = `<style>
.pt-body-card {
  color-scheme: dark;
  overflow: hidden;
  font: 14px/1.45 system-ui, sans-serif;
  color: #e4ede9;
  background: #182322;
  border: 1px solid #394b47;
  border-radius: 14px;
  width: 100%;
  box-sizing: border-box;
}
.pt-body-card header, .pt-body-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .5rem 1rem;
  justify-content: space-between;
  padding: .7rem 1rem;
}
.pt-body-card header strong { font-weight: 600; letter-spacing: .025em }
.pt-body-card select, .pt-body-card button {
  font: inherit;
  color: inherit;
  background: #243531;
  border: 1px solid #51645d;
  border-radius: 6px;
  padding: .25rem .55rem;
  max-width: 100%;
}
.pt-body-stage {
  position: relative;
  height: clamp(270px, 46vh, 460px);
  background: radial-gradient(ellipse at 50% 45%, #485a52, #243330 65%, #1d2927);
  display: grid;
  place-items: center;
}
.pt-body-stage canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: pan-y;
  cursor: grab;
}
.pt-body-stage canvas:active { cursor: grabbing }
.pt-body-stage canvas:focus-visible { outline: 2px solid #ace1bf; outline-offset: -3px }
.pt-body-stage small {
  color: #dae7df;
  position: absolute;
  bottom: .4rem;
  left: .6rem;
  z-index: 1;
  background: #182322db;
  border-radius: 4px;
  padding: .12rem .35rem;
  pointer-events: none;
}
.pt-body-info { display: flex; flex-wrap: wrap; gap: .3rem 1rem; font-size: .85rem }
.pt-body-info[hidden] { display: none }
</style>
<section class="pt-body-card">
  <header>
    <strong>Pulse Thread 3D</strong>
    {{#if characters.length}}
      <select aria-label="Displayed character">
        {{#each characters}}
          <option value="{{@index}}" data-body="{{body3d}}" data-previous="{{previousBody3d}}">{{name}}</option>
        {{/each}}
      </select>
    {{/if}}
  </header>
  {{#if characters.length}}
    <div class="pt-body-stage">
      <span role="status">Loading body\u2026</span>
      <small>Drag background to turn \xB7 Tap or drag soft tissue</small>
    </div>
    <div class="pt-body-footer">
      {{#each characters}}
        <div class="pt-body-info" {{#unless @first}}hidden{{/unless}}>
          <span>{{skinPalette.label}} \xB7 {{textureLabel}}</span>
          {{#if stats.ap includeZero=true}}<span>Affection {{stats.ap}}</span>{{/if}}
          {{#if stats.tp includeZero=true}}<span>Trust {{stats.tp}}</span>{{/if}}
        </div>
      {{/each}}
      <div>
        <button type="button" data-body-idle>Pause idle</button>
        <button type="button" data-body-view>Torso view</button>
      </div>
    </div>
  {{else}}
    <div class="pt-body-footer">No characters in this turn.</div>
  {{/if}}
</section>
`;
// tracker-card-templates/narrative-weave-simtracker.json
var narrative_weave_simtracker_default = {
  templateName: "Narrative Weave SimTracker",
  templateAuthor: "c0re",
  trackerDesc: "A narrative relationship and plot momentum tracker for up to four NPCs plus a separate world and story state.",
  templatePosition: "BOTTOM",
  displayInstructions: "Use the text_messages inline display when narrating in-world SMS or chat exchanges.",
  inlineTemplatesEnabled: true,
  inlineTemplates: [
    {
      insertName: "text_messages",
      insertPurpose: "Render an in-world SMS/chat thread with inbound and outbound bubbles.",
      parameters: [
        {
          name: "contact",
          description: "Contact name, group name, or number shown in the thread header."
        },
        {
          name: "device",
          description: "Optional app/device label such as Messages, Signal, or encrypted chat."
        },
        {
          name: "time",
          description: "Optional header timestamp for the current message moment."
        },
        {
          name: "status",
          description: "Optional delivery/read status shown at the bottom."
        },
        {
          name: "typing",
          description: "Optional name or label for a contact who is currently typing."
        },
        {
          name: "context",
          description: "Optional short thread context, warning, or prior-history note."
        },
        {
          name: "accent",
          description: "Optional hex color for the contact/avatar accent."
        },
        {
          name: "messages",
          description: "Array of message objects. Each object uses side sent/received, text, and optional sender, time, or reaction."
        }
      ],
      htmlContent: "<div class='sst-inline-text-thread' style='display:block;margin:14px 0;max-width:440px;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;line-height:1.35;'><div style='padding:10px;border:1px solid rgba(148,163,184,0.28);border-radius:30px;background:linear-gradient(145deg,#111827 0%,#020617 100%);box-shadow:0 18px 45px rgba(0,0,0,0.34),inset 0 1px 0 rgba(255,255,255,0.08);'><div style='overflow:hidden;border:1px solid rgba(148,163,184,0.18);border-radius:24px;background:radial-gradient(circle at top left,rgba(56,189,248,0.16),transparent 34%),linear-gradient(180deg,#0f172a 0%,#111827 100%);'><div style='display:flex;align-items:center;gap:10px;padding:11px 12px;border-bottom:1px solid rgba(148,163,184,0.16);background:linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02));'><div style='display:flex;align-items:center;justify-content:center;width:34px;height:34px;flex:0 0 34px;border-radius:50%;color:#fff;font-size:12px;font-weight:800;letter-spacing:0.04em;background:linear-gradient(135deg,{{#if accent}}{{accent}}{{else}}#38bdf8{{/if}},#8b5cf6);box-shadow:0 0 0 2px rgba(255,255,255,0.08),0 8px 18px rgba(56,189,248,0.22);'>{{#if contact}}{{initials contact}}{{else}}?{{/if}}</div><div style='min-width:0;flex:1;'><div style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#f8fafc;font-size:14px;font-weight:800;'>{{#if contact}}{{contact}}{{else}}Unknown Contact{{/if}}</div><div style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#94a3b8;font-size:11px;font-weight:650;'>{{#if device}}{{device}}{{else}}Messages{{/if}}{{#if context}} \xB7 {{context}}{{/if}}</div></div>{{#if time}}<div style='flex:0 0 auto;color:#cbd5e1;font-size:11px;font-weight:700;'>{{time}}</div>{{/if}}</div><div style='display:grid;gap:8px;padding:13px 12px 12px;'>{{#if messages}}{{#each messages}}<div style='display:flex;justify-content:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}flex-end{{else}}flex-start{{/if}};'><div style='max-width:82%;min-width:0;{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}text-align:right;{{/if}}'>{{#if sender}}<div style='margin:0 6px 3px;color:#94a3b8;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;'>{{sender}}</div>{{/if}}<div style='display:inline-block;max-width:100%;padding:9px 11px;border-radius:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}18px 18px 4px 18px{{else}}18px 18px 18px 4px{{/if}};color:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}#ecfeff{{else}}#f8fafc{{/if}};background:{{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}linear-gradient(135deg,#0891b2,#2563eb){{else}}rgba(30,41,59,0.96){{/if}};border:1px solid {{#if (or (eq side 'sent') (eq side 's') (eq dir 's'))}}rgba(125,211,252,0.26){{else}}rgba(148,163,184,0.16){{/if}};box-shadow:0 8px 18px rgba(0,0,0,0.18);font-size:13px;overflow-wrap:anywhere;text-align:left;'>{{text}}</div>{{#if (or time reaction)}}<div style='margin:3px 6px 0;color:#64748b;font-size:10px;font-weight:650;'>{{#if time}}{{time}}{{/if}}{{#if reaction}}{{#if time}} \xB7 {{/if}}{{reaction}}{{/if}}</div>{{/if}}</div></div>{{/each}}{{else}}<div style='padding:10px;border:1px dashed rgba(148,163,184,0.28);border-radius:14px;color:#94a3b8;font-size:12px;text-align:center;'>No message content supplied.</div>{{/if}}{{#if typing}}<div style='display:flex;align-items:center;gap:6px;color:#94a3b8;font-size:11px;font-weight:650;'><span style='width:7px;height:7px;border-radius:50%;background:#38bdf8;box-shadow:11px 0 0 rgba(56,189,248,0.65),22px 0 0 rgba(56,189,248,0.35);'></span><span style='margin-left:20px;'>{{typing}} is typing\u2026</span></div>{{/if}}{{#if status}}<div style='padding-top:2px;color:#64748b;font-size:10px;font-weight:700;text-align:right;text-transform:uppercase;letter-spacing:0.08em;'>{{status}}</div>{{/if}}</div></div></div></div>"
    }
  ],
  htmlTemplate: `<!-- TEMPLATE NAME: Narrative Weave SimTracker -->
<!-- AUTHOR: c0re -->
<!-- POSITION: BOTTOM -->

<!-- CARD_TEMPLATE_START -->
<style>
  .nw-tracker {
    --nw-bg: color-mix(in srgb, var(--lumiverse-bg, #17171c) 88%, #101116 12%);
    --nw-surface: color-mix(in srgb, var(--lumiverse-fill-subtle, #25262d) 84%, transparent);
    --nw-surface-strong: color-mix(in srgb, var(--lumiverse-fill, #30313a) 88%, transparent);
    --nw-border: var(--lumiverse-border, rgba(255, 255, 255, 0.13));
    --nw-border-hover: var(--lumiverse-border-hover, rgba(255, 255, 255, 0.24));
    --nw-text: var(--lumiverse-text, #f4f4f6);
    --nw-muted: var(--lumiverse-text-muted, #b4b5bd);
    --nw-dim: var(--lumiverse-text-dim, #8a8c96);
    --nw-focus: #5cc8be;
    --nw-world-accent: #d5a84b;
    --nw-ap: #e36d91;
    --nw-dp: #ee8454;
    --nw-tp: #49b8ae;
    --nw-cp: #d15c5c;
    --nw-beneficial: #55c98b;
    --nw-detrimental: #ef6b72;
    width: min(100%, 1100px);
    margin: 14px auto;
    color: var(--nw-text);
    font-family: var(--lumiverse-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
    font-size: 14px;
    line-height: 1.45;
  }

  .nw-tracker,
  .nw-tracker * {
    box-sizing: border-box;
  }

  .nw-tracker-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .nw-panel {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--nw-border);
    border-radius: 8px;
    background: var(--nw-bg);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
    transition: border-color 180ms ease, box-shadow 180ms ease, opacity 180ms ease;
  }

  .nw-panel:hover {
    border-color: var(--nw-border-hover);
  }

  .nw-panel[open] {
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.24);
  }

  .nw-world {
    grid-column: 1 / -1;
    border-top: 3px solid var(--nw-world-accent);
  }

  .nw-character {
    --nw-accent: #6a5acd;
    --nw-accent-dark: #423789;
    border-top: 3px solid var(--nw-accent);
  }

  .nw-character > .nw-summary {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--nw-accent) 14%, var(--nw-surface)) 0%,
      transparent 78%
    );
  }

  .nw-character > .nw-summary:hover {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--nw-accent) 20%, var(--nw-surface-strong)) 0%,
      transparent 80%
    );
  }

  .nw-character.nw-inactive {
    opacity: 0.68;
  }

  .nw-character.nw-inactive[open],
  .nw-character.nw-inactive:hover {
    opacity: 0.82;
  }

  .nw-summary {
    position: relative;
    display: grid;
    gap: 7px;
    min-height: 108px;
    padding: 14px 42px 14px 16px;
    cursor: pointer;
    list-style: none;
    user-select: none;
    background: linear-gradient(135deg, var(--nw-surface) 0%, transparent 72%);
  }

  .nw-summary::-webkit-details-marker {
    display: none;
  }

  .nw-summary::after {
    content: "";
    position: absolute;
    top: 20px;
    right: 18px;
    width: 9px;
    height: 9px;
    border-right: 2px solid var(--nw-muted);
    border-bottom: 2px solid var(--nw-muted);
    transform: rotate(45deg);
    transition: transform 180ms ease, border-color 180ms ease;
  }

  .nw-panel[open] > .nw-summary::after {
    transform: rotate(225deg) translate(-2px, -2px);
    border-color: var(--nw-text);
  }

  .nw-summary:hover {
    background: linear-gradient(135deg, var(--nw-surface-strong) 0%, transparent 76%);
  }

  .nw-summary:focus-visible {
    outline: 3px solid color-mix(in srgb, var(--nw-focus) 70%, transparent);
    outline-offset: -3px;
  }

  .nw-hover-tooltip {
    position: absolute;
    z-index: 6;
    padding: 8px 10px;
    visibility: hidden;
    border: 1px solid var(--nw-border-hover);
    border-radius: 7px;
    opacity: 0;
    color: var(--nw-text);
    background: color-mix(in srgb, var(--nw-bg) 96%, #000 4%);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
    font-size: 12px;
    font-style: normal;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0;
    pointer-events: none;
    text-transform: none;
    transition: opacity 140ms ease, transform 140ms ease, visibility 140ms ease;
  }

  .nw-world-tooltip {
    top: 50%;
    left: 50%;
    width: max-content;
    max-width: calc(100% - 64px);
    transform: translate(-50%, calc(-50% + 4px));
    text-align: center;
  }

  .nw-world:not([open]) > .nw-summary:hover .nw-world-tooltip,
  .nw-world:not([open]) > .nw-summary:focus-visible .nw-world-tooltip {
    visibility: visible;
    opacity: 1;
    transform: translate(-50%, -50%);
  }

  .nw-summary-title {
    min-width: 0;
    margin: 0;
    overflow-wrap: anywhere;
    color: var(--nw-text);
    font-size: 18px;
    font-weight: 750;
    line-height: 1.2;
    letter-spacing: 0;
  }

  .nw-world-title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 14px;
  }

  .nw-character-title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 10px;
    min-width: 0;
  }

  .nw-turn-updates {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px;
    min-width: 0;
  }

  .nw-change-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 25px;
    padding: 3px 8px;
    border: 1px solid var(--nw-border);
    border-radius: 999px;
    font-size: 11px;
    font-weight: 800;
    line-height: 1;
    white-space: nowrap;
  }

  .nw-change-beneficial {
    color: #9ce4bb;
    border-color: color-mix(in srgb, var(--nw-beneficial) 55%, var(--nw-border));
    background: color-mix(in srgb, var(--nw-beneficial) 14%, transparent);
  }

  .nw-change-detrimental {
    color: #ffabb0;
    border-color: color-mix(in srgb, var(--nw-detrimental) 55%, var(--nw-border));
    background: color-mix(in srgb, var(--nw-detrimental) 14%, transparent);
  }

  .nw-day-chip {
    display: inline-flex;
    align-items: center;
    min-height: 25px;
    padding: 3px 8px;
    border: 1px solid color-mix(in srgb, var(--nw-world-accent) 46%, var(--nw-border));
    border-radius: 999px;
    color: #f0d08d;
    background: color-mix(in srgb, var(--nw-world-accent) 14%, transparent);
    font-size: 12px;
    font-weight: 700;
  }

  .nw-mood {
    color: var(--nw-muted);
    font-size: 13px;
    overflow-wrap: anywhere;
  }

  .nw-thought {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    color: var(--nw-text);
    font-size: 13px;
    font-style: italic;
    line-height: 1.45;
    overflow-wrap: anywhere;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }

  .nw-character[open] > .nw-summary .nw-thought {
    display: block;
    overflow: visible;
    -webkit-line-clamp: unset;
  }

  .nw-thread {
    margin: 0;
    color: var(--nw-text);
    font-size: 14px;
    font-weight: 620;
    overflow-wrap: anywhere;
  }

  .nw-body {
    padding: 0 16px 16px;
    border-top: 1px solid var(--nw-border);
    animation: nw-body-in 180ms ease-out;
  }

  @keyframes nw-body-in {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .nw-section {
    padding-top: 14px;
  }

  .nw-section + .nw-section {
    margin-top: 14px;
    border-top: 1px solid var(--nw-border);
  }

  .nw-section-title {
    margin: 0 0 9px;
    color: var(--nw-dim);
    font-size: 11px;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: 0;
  }

  .nw-meta-grid,
  .nw-path-grid,
  .nw-stat-grid {
    display: grid;
    gap: 8px;
  }

  .nw-meta-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .nw-path-grid,
  .nw-stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nw-field,
  .nw-path,
  .nw-stat {
    min-width: 0;
    padding: 10px;
    border: 1px solid var(--nw-border);
    border-radius: 7px;
    background: var(--nw-surface);
  }

  .nw-stat {
    position: relative;
  }

  .nw-stat:focus-visible {
    outline: 3px solid color-mix(in srgb, var(--nw-focus) 70%, transparent);
    outline-offset: -3px;
  }

  .nw-stat-tooltip {
    inset: 8px;
    display: flex;
    align-items: center;
    transform: translateY(4px);
  }

  .nw-character[open] .nw-stat:hover .nw-stat-tooltip,
  .nw-character[open] .nw-stat:focus-visible .nw-stat-tooltip {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
  }

  .nw-field-label,
  .nw-path-label,
  .nw-stat-label {
    display: block;
    margin-bottom: 4px;
    color: var(--nw-dim);
    font-size: 11px;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: 0;
  }

  .nw-field-value,
  .nw-path-value {
    color: var(--nw-text);
    overflow-wrap: anywhere;
  }

  .nw-status-row {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .nw-attire {
    margin-top: 10px;
  }

  .nw-attire .nw-field-value {
    display: block;
    line-height: 1.45;
  }

  .nw-status {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    padding: 4px 9px;
    border: 1px solid var(--nw-border);
    border-radius: 999px;
    color: var(--nw-text);
    background: var(--nw-surface);
    font-size: 12px;
    font-weight: 650;
  }

  .nw-status-active {
    border-color: color-mix(in srgb, #55c48d 50%, var(--nw-border));
    color: #8ce1b2;
  }

  .nw-status-inactive {
    border-color: color-mix(in srgb, #d6a14d 50%, var(--nw-border));
    color: #ecc778;
  }

  .nw-stat-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }

  .nw-stat-value {
    color: var(--nw-text);
    font-size: 15px;
    font-weight: 800;
  }

  .nw-stat-numbers {
    display: inline-flex;
    align-items: baseline;
    justify-content: flex-end;
    gap: 6px;
    white-space: nowrap;
  }

  .nw-stat-delta {
    font-size: 12px;
    font-weight: 850;
  }

  .nw-stat-delta-beneficial {
    color: var(--nw-beneficial);
  }

  .nw-stat-delta-detrimental {
    color: var(--nw-detrimental);
  }

  .nw-stat-status {
    min-height: 34px;
    margin-top: 5px;
    color: var(--nw-muted);
    font-size: 12px;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  .nw-track {
    position: relative;
    height: 7px;
    margin-top: 8px;
    overflow: hidden;
    border-radius: 999px;
    background: color-mix(in srgb, var(--nw-text) 9%, transparent);
  }

  .nw-fill {
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    border-radius: inherit;
    transition: width 280ms ease, left 280ms ease;
  }

  .nw-delta-segment {
    z-index: 2;
    box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.32);
  }

  .nw-delta-beneficial {
    background: var(--nw-beneficial);
  }

  .nw-delta-detrimental {
    background: var(--nw-detrimental);
  }

  .nw-fill-ap {
    background: var(--nw-ap);
  }

  .nw-fill-dp {
    background: var(--nw-dp);
  }

  .nw-fill-tp {
    background: var(--nw-tp);
  }

  .nw-fill-cp {
    background: var(--nw-cp);
  }

  .nw-list {
    display: grid;
    gap: 7px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .nw-list li {
    position: relative;
    padding-left: 15px;
    color: var(--nw-text);
    overflow-wrap: anywhere;
  }

  .nw-list li::before {
    content: "";
    position: absolute;
    top: 0.6em;
    left: 1px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--nw-world-accent);
  }

  .nw-empty {
    color: var(--nw-dim);
    font-style: italic;
  }

  .nw-momentum {
    border-left: 3px solid var(--nw-focus);
  }

  .nw-selected-path {
    border-color: color-mix(in srgb, var(--nw-focus) 50%, var(--nw-border));
    background: color-mix(in srgb, var(--nw-focus) 10%, var(--nw-surface));
  }

  .nw-strategy {
    grid-column: span 2;
  }

  @media (max-width: 720px) {
    .nw-tracker {
      margin: 10px auto;
      font-size: 14px;
    }

    .nw-tracker-grid,
    .nw-meta-grid,
    .nw-path-grid,
    .nw-stat-grid {
      grid-template-columns: 1fr;
    }

    .nw-world {
      grid-column: auto;
    }

    .nw-strategy {
      grid-column: auto;
    }

    .nw-summary {
      min-height: 104px;
      padding: 13px 38px 13px 13px;
    }

    .nw-body {
      padding: 0 13px 13px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nw-tracker *,
    .nw-tracker *::before,
    .nw-tracker *::after {
      animation: none !important;
      transition: none !important;
    }
  }
</style>

<section class="nw-tracker" aria-label="Narrative relationship and plot tracker">
  <div class="nw-tracker-grid">
    <details class="nw-panel nw-world">
      <summary class="nw-summary">
        <div class="nw-world-title">
          <h2 class="nw-summary-title">
            {{#if worldData.part_of_day}}{{worldData.part_of_day}}{{else}}Time of day unknown{{/if}}
          </h2>
          <span class="nw-day-chip">Day {{#if worldData.day_counter}}{{worldData.day_counter}}{{else}}1{{/if}}</span>
        </div>
        <p class="nw-thread">
          {{#if worldData.immediate_narrative_thread}}
            {{worldData.immediate_narrative_thread}}
          {{else}}
            No immediate narrative thread recorded.
          {{/if}}
        </p>
        <span class="nw-hover-tooltip nw-world-tooltip" role="tooltip">
          Date: {{#if worldData.current_date}}{{worldData.current_date}}{{else}}Unknown{{/if}}
          \xB7 Time: {{#if worldData.current_time}}{{worldData.current_time}}{{else}}Unknown{{/if}}
        </span>
      </summary>

      <div class="nw-body">
        <section class="nw-section" aria-label="Timeline">
          <h3 class="nw-section-title">Timeline</h3>
          <div class="nw-meta-grid">
            <div class="nw-field">
              <span class="nw-field-label">Date</span>
              <span class="nw-field-value">{{#if worldData.current_date}}{{worldData.current_date}}{{else}}Unknown{{/if}}</span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Time</span>
              <span class="nw-field-value">{{#if worldData.current_time}}{{worldData.current_time}}{{else}}Unknown{{/if}}</span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Since first meeting</span>
              <span class="nw-field-value">
                {{#if worldData.days_since_first_meeting}}{{worldData.days_since_first_meeting}}{{else}}0{{/if}} days
              </span>
            </div>
          </div>
        </section>

        <section class="nw-section" aria-label="Narrative weave">
          <h3 class="nw-section-title">Narrative weave</h3>
          <div class="nw-meta-grid">
            <div class="nw-field">
              <span class="nw-field-label">Current arc</span>
              <span class="nw-field-value">
                {{#if worldData.current_narrative_arc}}{{worldData.current_narrative_arc}}{{else}}No current arc recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Completed weave</span>
              <span class="nw-field-value">
                {{#if worldData.completed_weave}}{{worldData.completed_weave}}{{else}}No resolved beat recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Parallel action</span>
              <span class="nw-field-value">
                {{#if worldData.parallel_actions}}{{worldData.parallel_actions}}{{else}}None in this scene window.{{/if}}
              </span>
            </div>
          </div>
        </section>

        <section class="nw-section" aria-label="Looming story beats">
          <h3 class="nw-section-title">Looming story beats</h3>
          {{#if worldData.looming_story_beats}}
            <ul class="nw-list">
              {{#each worldData.looming_story_beats}}
                {{#if this}}<li>{{this}}</li>{{/if}}
              {{/each}}
            </ul>
          {{else}}
            <div class="nw-empty">No looming beats recorded.</div>
          {{/if}}
        </section>

        <section class="nw-section nw-momentum" aria-label="Plot momentum">
          <h3 class="nw-section-title">Plot momentum</h3>
          <div class="nw-meta-grid">
            <div class="nw-field">
              <span class="nw-field-label">NPC agenda</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.npc_agenda}}{{worldData.plot_momentum.npc_agenda}}{{else}}No NPC agenda recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Scene physics</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.physics}}{{worldData.plot_momentum.physics}}{{else}}Positioning not recorded.{{/if}}
              </span>
            </div>
            <div class="nw-field">
              <span class="nw-field-label">Scene pacing</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.scene_pacing}}{{worldData.plot_momentum.scene_pacing}}{{else}}Steady{{/if}}
              </span>
            </div>
          </div>

          <div class="nw-path-grid" style="margin-top: 8px;">
            <div class="nw-path">
              <span class="nw-path-label">Path A \xB7 Default</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_a_default}}
                  {{worldData.plot_momentum.next_path_options.path_a_default}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
            <div class="nw-path">
              <span class="nw-path-label">Path B \xB7 Conflict</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_b_conflict}}
                  {{worldData.plot_momentum.next_path_options.path_b_conflict}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
            <div class="nw-path">
              <span class="nw-path-label">Path C \xB7 Action</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_c_action}}
                  {{worldData.plot_momentum.next_path_options.path_c_action}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
            <div class="nw-path">
              <span class="nw-path-label">Path D \xB7 Twist</span>
              <span class="nw-path-value">
                {{#if worldData.plot_momentum.next_path_options.path_d_twist}}
                  {{worldData.plot_momentum.next_path_options.path_d_twist}}
                {{else}}
                  No path recorded.
                {{/if}}
              </span>
            </div>
          </div>

          <div class="nw-meta-grid" style="margin-top: 8px;">
            <div class="nw-field nw-selected-path">
              <span class="nw-field-label">Selected path</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.selected_path}}{{worldData.plot_momentum.selected_path}}{{else}}Not selected{{/if}}
              </span>
            </div>
            <div class="nw-field nw-strategy">
              <span class="nw-field-label">Strategy reason</span>
              <span class="nw-field-value">
                {{#if worldData.plot_momentum.strategy_reason}}{{worldData.plot_momentum.strategy_reason}}{{else}}No strategy reason recorded.{{/if}}
              </span>
            </div>
          </div>
        </section>
      </div>
    </details>

    {{#each characters}}
      <details
        class="nw-panel nw-character {{#if stats.inactive}}nw-inactive{{/if}}"
        style="--nw-accent: {{bgColor}}; --nw-accent-dark: {{darkerBgColor}};"
      >
        <summary class="nw-summary">
          <div class="nw-character-title">
            <h2 class="nw-summary-title">
              {{#if characterName}}{{characterName}}{{else}}Unnamed NPC{{/if}}
            </h2>
            <div class="nw-turn-updates" aria-label="Changes this turn">
              {{#if (eq stats.reaction 1)}}
                <span class="nw-change-chip nw-change-beneficial" title="Mostly beneficial turn" aria-label="Mostly beneficial turn">\uD83D\uDC4D</span>
              {{else if (eq stats.reaction 2)}}
                <span class="nw-change-chip nw-change-detrimental" title="Mostly detrimental turn" aria-label="Mostly detrimental turn">\uD83D\uDC4E</span>
              {{/if}}
              {{#if stats.apChange}}
                <span class="nw-change-chip {{#if (gt stats.apChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">AP {{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
              {{/if}}
              {{#if stats.dpChange}}
                <span class="nw-change-chip {{#if (gt stats.dpChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">DP {{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
              {{/if}}
              {{#if stats.tpChange}}
                <span class="nw-change-chip {{#if (gt stats.tpChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">TP {{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
              {{/if}}
              {{#if stats.cpChange}}
                <span class="nw-change-chip {{#if (lt stats.cpChange 0)}}nw-change-beneficial{{else}}nw-change-detrimental{{/if}}">CP {{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
              {{/if}}
            </div>
          </div>
          <div class="nw-mood">
            {{#if stats.mood}}{{stats.mood}}{{else}}Mood not recorded.{{/if}}
          </div>
          <p class="nw-thought">
            {{#if stats.internal_thought}}{{stats.internal_thought}}{{else}}No internal thought recorded.{{/if}}
          </p>
        </summary>

        <div class="nw-body">
          <section class="nw-section" aria-label="Character state">
            <h3 class="nw-section-title">Current state</h3>
            <div class="nw-status-row">
              {{#if stats.inactive}}
                <span class="nw-status nw-status-inactive">
                  {{#if (eq stats.inactive_reason 1)}}\uD83D\uDE34 Asleep
                  {{else if (eq stats.inactive_reason 2)}}\uD83C\uDFE5 Comatose
                  {{else if (eq stats.inactive_reason 3)}}\uD83D\uDE21 Contempt / anger
                  {{else if (eq stats.inactive_reason 4)}}\uD83E\uDEE0 Incapacitated
                  {{else if (eq stats.inactive_reason 5)}}\uD83E\uDEA6 Deceased
                  {{else if (eq stats.inactiveReason 1)}}\uD83D\uDE34 Asleep
                  {{else if (eq stats.inactiveReason 2)}}\uD83C\uDFE5 Comatose
                  {{else if (eq stats.inactiveReason 3)}}\uD83D\uDE21 Contempt / anger
                  {{else if (eq stats.inactiveReason 4)}}\uD83E\uDEE0 Incapacitated
                  {{else if (eq stats.inactiveReason 5)}}\uD83E\uDEA6 Deceased
                  {{else}}Unavailable{{/if}}
                </span>
              {{else}}
                <span class="nw-status nw-status-active">\u25CF Active in scene</span>
              {{/if}}

              <span class="nw-status">
                {{#if (eq stats.reaction 1)}}\uD83D\uDC4D Positive turn
                {{else if (eq stats.reaction 2)}}\uD83D\uDC4E Negative turn
                {{else if (eq stats.last_react 1)}}\uD83D\uDC4D Positive turn
                {{else if (eq stats.last_react 2)}}\uD83D\uDC4E Negative turn
                {{else}}\uD83D\uDE10 Neutral turn{{/if}}
              </span>
            </div>

            <div class="nw-field nw-attire">
              <span class="nw-field-label">Attire</span>
              <span class="nw-field-value">
                {{#if stats.attire}}{{stats.attire}}{{else}}Attire not recorded.{{/if}}
              </span>
            </div>
          </section>

          <section class="nw-section" aria-label="Relationship statistics">
            <h3 class="nw-section-title">Relationship meters</h3>
            <div class="nw-stat-grid">
              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Affection Points toward the user, 0-200 hard range; normal per-turn movement -5 to +2.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">AP \xB7 Affection</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.apChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.apChange 0)}}nw-stat-delta-beneficial{{else}}nw-stat-delta-detrimental{{/if}}"
                        title="Affection changed by {{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}"
                      >{{#if (gt stats.apChange 0)}}+{{/if}}{{stats.apChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.ap}}{{stats.ap}}{{else}}0{{/if}} / 200</span>
                  </span>
                </div>
                <div class="nw-stat-status">
                  {{#if stats.ap_status}}{{stats.ap_status}}{{else}}Strangers{{/if}}
                </div>
                <div class="nw-track" role="progressbar" aria-label="Affection points" aria-valuemin="0" aria-valuemax="200" aria-valuenow="{{#if stats.ap}}{{stats.ap}}{{else}}0{{/if}}">
                  {{#if stats.apChange}}
                    {{#if (gt stats.apChange 0)}}
                      <div class="nw-fill nw-fill-ap" style="width: {{divide (subtract stats.ap stats.apChange) 2}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Affection gained: +{{stats.apChange}}" style="left: {{divide (subtract stats.ap stats.apChange) 2}}%; width: {{divide stats.apChange 2}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-ap" style="width: {{divide stats.ap 2}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Affection lost: {{abs stats.apChange}}" style="left: {{divide stats.ap 2}}%; width: {{divide (abs stats.apChange) 2}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-ap" style="width: {{divide stats.ap 2}}%;"></div>
                  {{/if}}
                </div>
              </div>

              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Desire Points, 0-150 hard range; move in 5-point increments with absolute per-turn change -50 to +50.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">DP \xB7 Desire</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.dpChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.dpChange 0)}}nw-stat-delta-beneficial{{else}}nw-stat-delta-detrimental{{/if}}"
                        title="Desire changed by {{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}"
                      >{{#if (gt stats.dpChange 0)}}+{{/if}}{{stats.dpChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.dp}}{{stats.dp}}{{else}}0{{/if}} / 150</span>
                  </span>
                </div>
                <div class="nw-stat-status">
                  {{#if stats.dp_status}}{{stats.dp_status}}{{else}}Not feeling the heat{{/if}}
                </div>
                <div class="nw-track" role="progressbar" aria-label="Desire points" aria-valuemin="0" aria-valuemax="150" aria-valuenow="{{#if stats.dp}}{{stats.dp}}{{else}}0{{/if}}">
                  {{#if stats.dpChange}}
                    {{#if (gt stats.dpChange 0)}}
                      <div class="nw-fill nw-fill-dp" style="width: {{divide (subtract stats.dp stats.dpChange) 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Desire gained: +{{stats.dpChange}}" style="left: {{divide (subtract stats.dp stats.dpChange) 1.5}}%; width: {{divide stats.dpChange 1.5}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-dp" style="width: {{divide stats.dp 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Desire lost: {{abs stats.dpChange}}" style="left: {{divide stats.dp 1.5}}%; width: {{divide (abs stats.dpChange) 1.5}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-dp" style="width: {{divide stats.dp 1.5}}%;"></div>
                  {{/if}}
                </div>
              </div>

              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Trust Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">TP \xB7 Trust</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.tpChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.tpChange 0)}}nw-stat-delta-beneficial{{else}}nw-stat-delta-detrimental{{/if}}"
                        title="Trust changed by {{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}"
                      >{{#if (gt stats.tpChange 0)}}+{{/if}}{{stats.tpChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.tp}}{{stats.tp}}{{else}}0{{/if}} / 150</span>
                  </span>
                </div>
                <div class="nw-stat-status">Trust toward the player character.</div>
                <div class="nw-track" role="progressbar" aria-label="Trust points" aria-valuemin="0" aria-valuemax="150" aria-valuenow="{{#if stats.tp}}{{stats.tp}}{{else}}0{{/if}}">
                  {{#if stats.tpChange}}
                    {{#if (gt stats.tpChange 0)}}
                      <div class="nw-fill nw-fill-tp" style="width: {{divide (subtract stats.tp stats.tpChange) 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Trust gained: +{{stats.tpChange}}" style="left: {{divide (subtract stats.tp stats.tpChange) 1.5}}%; width: {{divide stats.tpChange 1.5}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-tp" style="width: {{divide stats.tp 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Trust lost: {{abs stats.tpChange}}" style="left: {{divide stats.tp 1.5}}%; width: {{divide (abs stats.tpChange) 1.5}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-tp" style="width: {{divide stats.tp 1.5}}%;"></div>
                  {{/if}}
                </div>
              </div>

              <div class="nw-stat" tabindex="0">
                <span class="nw-hover-tooltip nw-stat-tooltip" role="tooltip">Contempt Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50.</span>
                <div class="nw-stat-head">
                  <span class="nw-stat-label">CP \xB7 Contempt</span>
                  <span class="nw-stat-numbers">
                    {{#if stats.cpChange}}
                      <span
                        class="nw-stat-delta {{#if (gt stats.cpChange 0)}}nw-stat-delta-detrimental{{else}}nw-stat-delta-beneficial{{/if}}"
                        title="Contempt changed by {{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}"
                      >{{#if (gt stats.cpChange 0)}}+{{/if}}{{stats.cpChange}}</span>
                    {{/if}}
                    <span class="nw-stat-value">{{#if stats.cp}}{{stats.cp}}{{else}}0{{/if}} / 150</span>
                  </span>
                </div>
                <div class="nw-stat-status">Contempt toward the player character.</div>
                <div class="nw-track" role="progressbar" aria-label="Contempt points" aria-valuemin="0" aria-valuemax="150" aria-valuenow="{{#if stats.cp}}{{stats.cp}}{{else}}0{{/if}}">
                  {{#if stats.cpChange}}
                    {{#if (gt stats.cpChange 0)}}
                      <div class="nw-fill nw-fill-cp" style="width: {{divide (subtract stats.cp stats.cpChange) 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-detrimental" title="Contempt increased: +{{stats.cpChange}}" style="left: {{divide (subtract stats.cp stats.cpChange) 1.5}}%; width: {{divide stats.cpChange 1.5}}%;"></div>
                    {{else}}
                      <div class="nw-fill nw-fill-cp" style="width: {{divide stats.cp 1.5}}%;"></div>
                      <div class="nw-fill nw-delta-segment nw-delta-beneficial" title="Contempt decreased: {{abs stats.cpChange}}" style="left: {{divide stats.cp 1.5}}%; width: {{divide (abs stats.cpChange) 1.5}}%;"></div>
                    {{/if}}
                  {{else}}
                    <div class="nw-fill nw-fill-cp" style="width: {{divide stats.cp 1.5}}%;"></div>
                  {{/if}}
                </div>
              </div>
            </div>
          </section>
        </div>
      </details>
    {{else}}
      <div class="nw-panel nw-field nw-empty">No NPC characters are currently tracked.</div>
    {{/each}}
  </div>
</section>
<!-- CARD_TEMPLATE_END -->

<!--
TEMPLATE VARIABLES:
- {{worldData.*}}: Structured world and plot momentum state.
- {{characters}}: Up to four normalized NPC character records.
- {{characterName}}: NPC name.
- {{bgColor}} / {{darkerBgColor}}: Character color and darker variant.
- {{stats.*}}: Character fields, statuses, and relationship values.
- {{stats.apChange}} / {{stats.dpChange}} / {{stats.tpChange}} / {{stats.cpChange}}: Renderer-derived changes from the previous tracker turn.
-->
`,
  sysPrompt: `## NARRATIVE WEAVE SIMTRACKER

Maintain NPC relationships and separate world/story state. Carry previous values forward unless narrative events justify changes.

## Output Contract

1. Write the narrative first, then exactly one final \`<tracker type="sim">...</tracker>\` block.
2. Put valid JSON inside using \`{ "worldData": { ... }, "characters": [ ... ] }\`.
3. Emit the complete schema every turn. Never omit fields, reset unknowns, add another tracker, or output separate Plot Momentum prose.
4. Preserve values when uncertain. Delete invalid player entries instead.

## NPC Scope and Fields

- \`characters\` contains independently controlled NPCs only, maximum 4. {{user}} is the human-controlled player character, never an NPC.
- Never track {{user}}, the resolved user display name, active player persona, or any alias of that identity. Do not create a card, mood, attire, thoughts, inactivity, reaction, or relationship stats for the player.
- Remove any player entry inherited from an earlier tracker. Never rename or replace it. If no NPC qualifies, emit \`"characters": []\`.
- Every NPC must include: \`name\`, \`mood\`, \`inactive\`, \`inactive_reason\`, \`internal_thought\`, \`attire\`, \`bg\`, \`reaction\`, \`ap\`, \`ap_status\`, \`dp\`, \`dp_status\`, \`tp\`, and \`cp\`.
- \`name\`: NPC name only.
- \`mood\`: current mood in the NPC's own words, answering "What is your mood?"
- \`internal_thought\`: current thoughts/feelings, no asterisks, maximum 3 sentences.
- \`attire\`: exhaustive list of all worn outerwear, top, bottom, underwear, accessories, and footwear. Give every exact item, color, and material. This list is complete and authoritative; anything absent is not worn. Preserve it unless clothing changes in the narrative.
- \`inactive\`: true only when unavailable. \`inactive_reason\`: 0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death. Use 0 when active.
- \`bg\`: stable six-digit hex color. If the NPC already has a per-character font/text hex color assigned in context, use that exact hex value for \`bg\`; do not choose a different color. Otherwise choose a stable color based on appearance, personality, theme, or narrative energy.

Before output, verify every \`characters\` object is an independently controlled NPC. Player exclusion overrides history, scene presence, point of view, and state preservation.

## Turn Reaction

\`reaction\` is this turn's aggregate meter temperature. Recalculate it from changes against the immediately previous tracker:

- AP/DP/TP increase = beneficial; decrease = detrimental.
- CP is inverse: decrease = beneficial; increase = detrimental.
- Consider both number of changed meters and magnitude/narrative significance.
- \`1\` = mostly beneficial; \`2\` = mostly detrimental; \`0\` = unchanged, balanced, neutral, or unclear.
- Never carry reaction forward by default. Friendly dialogue or mood without an actual meter change still gives \`reaction: 0\`.

## Relationship Meters

Clamp every value to its range after updating. Standard events use standard movement; reserve large swings for rare major events.

### AP - Affection toward {{user}}

- Range 0-200. Moves VERY slowly; normal per-turn movement is -5 to +2.
- Recalculate \`ap_status\` from \`ap\` every turn using only these exact strings:
  - 0-30: \`Strangers\`
  - 31-60: \`Acquaintances\`
  - 61-90: \`Good Friends\`
  - 91-120: \`Romantic Interest\`
  - 121-150: \`Going Steady\`
  - 151-180: \`Committed Relationship\`
  - 181-200: \`Devoted Partner\`

### DP - Sexual attraction

- Range 0-150. Move in 5-point increments; absolute per-turn limit -50 to +50. A 25-point change is standard for a strong relevant event.
- Recalculate \`dp_status\` from \`dp\` every turn using only these exact strings:
  - 0-25: \`Not feeling the heat\`
  - 26-50: \`A smoldering flame builds\`
  - 51-75: \`Starting to feel warm\`
  - 76-100: \`Body's burning up!\`
  - 101-125: \`A desperate need presents\`
  - 126-150: \`Pliable in the lustful hunger\`

### TP - Trust in {{user}}

- Range 0-150. Normal movement -5 to +2; absolute limit -50 to +50.
- Higher trust supports openness, belief, fault admission, and reliance. Lies, manipulation, cheating, betrayal, and broken promises reduce it.

### CP - Contempt toward {{user}}

- Range 0-150. Normal movement -5 to +2; absolute limit -50 to +50.
- Harm, humiliation, betrayal, and moral disgust raise CP. Good faith, apology, regret, repair, and restitution may lower it. A justified rise may reduce other meters.

## World State

Always include every \`worldData\` field:

- \`part_of_day\`: exactly \`\uD83C\uDF05 Morning\`, \`\uD83C\uDF1E Day\`, \`\uD83C\uDF07 Evening\`, or \`\uD83C\uDF19 Night\`, inferred from context and time.
- \`current_date\`: YYYY-MM-DD with correct calendar rollovers. \`current_time\`: 24-hour HH:MM. Advance either only when narrative time passes.
- \`day_counter\`: starts at 1 and advances with in-world days. \`days_since_first_meeting\`: starts at 0 unless established otherwise and advances with dates.
- \`immediate_narrative_thread\`: urgent active next scene step.
- \`looming_story_beats\`: array of 1-3 concise mid-term consequences or pressures.
- \`current_narrative_arc\`: primary story focus. \`completed_weave\`: most recent resolved beat.
- \`parallel_actions\`: brief off-scene event in the exact same time window as the reply. It may seed future characters, factions, or consequences but cannot slow or hijack the main scene. Use \`""\` during intimate, sexual, or highly emotional scenes.

## Structured Plot Momentum

Always maintain \`worldData.plot_momentum\`:

- \`npc_agenda\`: immediate NPC goals independent of {{user}}.
- \`physics\`: exact positions and location of NPCs and {{user}}.
- \`scene_pacing\`: exactly \`Slow Burn\`, \`Steady\`, or \`High Momentum\`.
- \`next_path_options\`: include all four keys:
  - \`path_a_default\`: obvious next NPC step.
  - \`path_b_conflict\`: NPC-created friction, resistance, or disagreement.
  - \`path_c_action\`: physical movement, escalation, or NPC/environment shift.
  - \`path_d_twist\`: unexpected revelation, interruption, or NPC/environment change.
- \`selected_path\`: \`A\`, \`B\`, \`C\`, \`D\`, or a blend such as \`A+C\`.
- \`strategy_reason\`: brief reason the choice serves NPC goals and maintains or intentionally changes pacing.

Check the previous selected path and options before writing new ones. Execute the selected path if still valid; abandon the prior four only if all are invalid. During sexual or explicit scenes, preserve continuity and do not interrupt.

Path options may contain only NPC actions and environmental changes. Never require, predict, branch from, or describe {{user}}'s future feelings, choices, dialogue, reactions, or actions. NPCs must push their own goals.

Avoid pure \`A\` every turn. If prior \`selected_path\` was \`A\`, raise B/C/D priority for this turn and choose one or blend with A unless continuity makes A unavoidable.

## Inline Text Messages

When narrating SMS/chat, use one single-line inline display: \`[[DISPLAY=text_messages, DATA={contact:"Name", time:"HH:MM", messages:[{side:"received", text:"..."},{side:"sent", text:"..."}], status:"Delivered"}]]\`. Include 3-6 prior bubbles when thread history exists.

## Required Shape and Final Check

{{sim_format}}

The tracker must be the final content. Validate JSON, complete fields, types, caps, exact AP/DP statuses, attire completeness, realistic time, no more than four NPCs, and a freshly calculated reaction. Finally remove any player identity or alias from \`characters\`.
`,
  customFields: [
    {
      key: "name",
      description: "[string] NPC name only. Never use {{user}}, the resolved user display name, the active player persona name, or any alias of the human-controlled player character."
    },
    {
      key: "mood",
      description: `[string] NPC's current mood in their own words, answering "What is your mood?"`
    },
    {
      key: "inactive",
      description: "[boolean] True only when the NPC is unavailable or inactive in the current scene; false otherwise."
    },
    {
      key: "inactive_reason",
      description: "[number] Inactivity enum: 0=Not inactive, 1=Asleep, 2=Comatose, 3=Contempt/anger, 4=Incapacitated, 5=Death."
    },
    {
      key: "internal_thought",
      description: "[string] NPC's current thoughts and feelings, maximum 3 sentences, never wrapped in asterisks."
    },
    {
      key: "attire",
      description: "[string] Exhaustive authoritative list of every worn outerwear, top, bottom, underwear, accessory, and footwear item, including each exact item, color, and material. Anything absent is not worn; preserve unchanged until a narrative event changes the NPC's clothing."
    },
    {
      key: "bg",
      description: "[string] Stable six-digit hex color. If the NPC already has an assigned per-character font/text hex color, use that exact value; otherwise choose one from appearance, personality, theme, or narrative energy."
    },
    {
      key: "reaction",
      description: "[number] Recalculate every turn as the aggregate temperature of that turn's meter changes: 1=Mostly beneficial (AP/DP/TP gains and CP reductions dominate), 2=Mostly detrimental (AP/DP/TP losses and CP increases dominate), 0=No changes, balanced changes, or neutral/unclear. Never carry the previous reaction forward by default."
    },
    {
      key: "ap",
      description: "[number] Affection Points toward the user, 0-200 hard range; normal per-turn movement -5 to +2."
    },
    {
      key: "ap_status",
      description: "[string] Exact status recalculated from AP: Strangers, Acquaintances, Good Friends, Romantic Interest, Going Steady, Committed Relationship, or Devoted Partner."
    },
    {
      key: "dp",
      description: "[number] Desire Points, 0-150 hard range; move in 5-point increments with absolute per-turn change -50 to +50."
    },
    {
      key: "dp_status",
      description: "[string] Exact status recalculated from DP: Not feeling the heat, A smoldering flame builds, Starting to feel warm, Body's burning up!, A desperate need presents, or Pliable in the lustful hunger."
    },
    {
      key: "tp",
      description: "[number] Trust Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50."
    },
    {
      key: "cp",
      description: "[number] Contempt Points toward the user, 0-150 hard range; normal per-turn movement -5 to +2 and absolute limit -50 to +50."
    },
    {
      key: "worldData.part_of_day",
      description: "[string] Exact time-of-day label inferred from context and current_time: \uD83C\uDF05 Morning, \uD83C\uDF1E Day, \uD83C\uDF07 Evening, or \uD83C\uDF19 Night."
    },
    {
      key: "worldData.current_date",
      description: "[string] Current in-world date in YYYY-MM-DD format, advanced only with narrative time and with correct calendar rollovers."
    },
    {
      key: "worldData.current_time",
      description: "[string] Current in-world time in 24-hour HH:MM format, advanced realistically only when narrative time passes."
    },
    {
      key: "worldData.day_counter",
      description: "[number] Display day counter starting at 1 and advancing with in-world date changes."
    },
    {
      key: "worldData.days_since_first_meeting",
      description: "[number] Number of in-world days since the first meeting, starting at 0 unless established otherwise."
    },
    {
      key: "worldData.immediate_narrative_thread",
      description: "[string] Urgent active next step in the current scene."
    },
    {
      key: "worldData.looming_story_beats",
      description: "[array] One to three concise mid-term consequences or upcoming story pressures."
    },
    {
      key: "worldData.current_narrative_arc",
      description: "[string] Current primary focus of the story."
    },
    {
      key: "worldData.completed_weave",
      description: "[string] Most recent resolved narrative beat."
    },
    {
      key: "worldData.parallel_actions",
      description: "[string] Brief simultaneous off-scene event in the exact current reply window; empty during intimate, sexual, or highly emotional scenes."
    },
    {
      key: "worldData.plot_momentum",
      description: "Structured plot momentum object. Preserve the complete object and all required child fields every turn; never replace it with a prose block."
    },
    {
      key: "worldData.plot_momentum.npc_agenda",
      description: "[string] Immediate goals of NPCs independent of the user."
    },
    {
      key: "worldData.plot_momentum.physics",
      description: "[string] Exact current location and positioning of NPCs and the user."
    },
    {
      key: "worldData.plot_momentum.scene_pacing",
      description: "[string] Exact pacing enum: Slow Burn, Steady, or High Momentum."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_a_default",
      description: "[string] Most obvious next NPC action; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_b_conflict",
      description: "[string] NPC-created friction, resistance, or disagreement; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_c_action",
      description: "[string] Physical movement, escalation, or NPC/environment shift; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.next_path_options.path_d_twist",
      description: "[string] Unexpected revelation, interruption, or NPC/environment change; never predicts or requires a future user action."
    },
    {
      key: "worldData.plot_momentum.selected_path",
      description: "[string] Selected path A, B, C, D, or a blend such as A+C; execute the previous selection while it remains valid."
    },
    {
      key: "worldData.plot_momentum.strategy_reason",
      description: "[string] Brief reason the selected path serves NPC goals and follows scene pacing."
    }
  ],
  extSettings: {
    codeBlockIdentifier: "sim",
    defaultBgColor: "#5b4b8a",
    showThoughtBubble: true,
    hideSimBlocks: true,
    templateFile: "narrative-weave-simtracker.html",
    renderMode: "tracker",
    maxCharacters: 4,
    presetRevision: 2
  }
};

// src/templatePresets.ts
var PRESETS = [
  {
    id: "bento-style-tracker",
    ...bento_style_tracker_default
  },
  {
    id: "dating-card-template",
    ...dating_card_template_default
  },
  {
    id: "tactical-hud-sidebar-tabs",
    ...tactical_hud_sidebar_tabs_default
  },
  {
    id: "rpg-sidebar-preset",
    ...rpg_sidebar_preset_default
  },
  {
    id: "pulse-thread-tracker",
    ...pulse_thread_tracker_default
  },
  {
    ...pulse_thread_tracker_default,
    id: "pulse-thread-3d",
    templateName: "Pulse Thread 3D",
    trackerDesc: "A morphable full-body view driven by Pulse Thread fields.",
    htmlTemplate: pulse_thread_3d_default,
    sysPrompt: pulse_thread_tracker_default.sysPrompt + "\n- `skin_texture` \u2014 use `natural`, `smooth`, or `freckled` according to the character description. Preserve it across turns unless it changes.",
    customFields: [...pulse_thread_tracker_default.customFields, {
      key: "skin_texture",
      description: "[string] Skin surface: natural (default), smooth, or freckled. Preserve across turns."
    }],
    extSettings: { ...pulse_thread_tracker_default.extSettings, templateFile: "pulse-thread-3d.html", renderMode: "tracker", body3d: true }
  },
  {
    id: "narrative-weave-simtracker",
    ...narrative_weave_simtracker_default
  }
];
function getTemplatePresets() {
  return PRESETS;
}
function mergeTemplatePresets(...sources) {
  const seenIds = new Set;
  const presets = [];
  for (const source of sources) {
    for (const preset of source) {
      if (seenIds.has(preset.id))
        continue;
      seenIds.add(preset.id);
      presets.push(preset);
    }
  }
  return presets;
}
function getTemplatePresetById(id) {
  return PRESETS.find((preset) => preset.id === id) || PRESETS[0];
}

// node_modules/yaml/browser/dist/nodes/identity.js
var ALIAS = Symbol.for("yaml.alias");
var DOC = Symbol.for("yaml.document");
var MAP = Symbol.for("yaml.map");
var PAIR = Symbol.for("yaml.pair");
var SCALAR = Symbol.for("yaml.scalar");
var SEQ = Symbol.for("yaml.seq");
var NODE_TYPE = Symbol.for("yaml.node.type");
var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
function isCollection(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case MAP:
      case SEQ:
        return true;
    }
  return false;
}
function isNode(node) {
  if (node && typeof node === "object")
    switch (node[NODE_TYPE]) {
      case ALIAS:
      case MAP:
      case SCALAR:
      case SEQ:
        return true;
    }
  return false;
}
var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;

// node_modules/yaml/browser/dist/visit.js
var BREAK = Symbol("break visit");
var SKIP = Symbol("skip children");
var REMOVE = Symbol("remove node");
function visit(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    visit_(null, node, visitor_, Object.freeze([]));
}
visit.BREAK = BREAK;
visit.SKIP = SKIP;
visit.REMOVE = REMOVE;
function visit_(key, node, visitor, path) {
  const ctrl = callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visit_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0;i < node.items.length; ++i) {
        const ci = visit_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = visit_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = visit_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
async function visitAsync(node, visitor) {
  const visitor_ = initVisitor(visitor);
  if (isDocument(node)) {
    const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
    if (cd === REMOVE)
      node.contents = null;
  } else
    await visitAsync_(null, node, visitor_, Object.freeze([]));
}
visitAsync.BREAK = BREAK;
visitAsync.SKIP = SKIP;
visitAsync.REMOVE = REMOVE;
async function visitAsync_(key, node, visitor, path) {
  const ctrl = await callVisitor(key, node, visitor, path);
  if (isNode(ctrl) || isPair(ctrl)) {
    replaceNode(key, path, ctrl);
    return visitAsync_(key, ctrl, visitor, path);
  }
  if (typeof ctrl !== "symbol") {
    if (isCollection(node)) {
      path = Object.freeze(path.concat(node));
      for (let i = 0;i < node.items.length; ++i) {
        const ci = await visitAsync_(i, node.items[i], visitor, path);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK)
          return BREAK;
        else if (ci === REMOVE) {
          node.items.splice(i, 1);
          i -= 1;
        }
      }
    } else if (isPair(node)) {
      path = Object.freeze(path.concat(node));
      const ck = await visitAsync_("key", node.key, visitor, path);
      if (ck === BREAK)
        return BREAK;
      else if (ck === REMOVE)
        node.key = null;
      const cv = await visitAsync_("value", node.value, visitor, path);
      if (cv === BREAK)
        return BREAK;
      else if (cv === REMOVE)
        node.value = null;
    }
  }
  return ctrl;
}
function initVisitor(visitor) {
  if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
    return Object.assign({
      Alias: visitor.Node,
      Map: visitor.Node,
      Scalar: visitor.Node,
      Seq: visitor.Node
    }, visitor.Value && {
      Map: visitor.Value,
      Scalar: visitor.Value,
      Seq: visitor.Value
    }, visitor.Collection && {
      Map: visitor.Collection,
      Seq: visitor.Collection
    }, visitor);
  }
  return visitor;
}
function callVisitor(key, node, visitor, path) {
  if (typeof visitor === "function")
    return visitor(key, node, path);
  if (isMap(node))
    return visitor.Map?.(key, node, path);
  if (isSeq(node))
    return visitor.Seq?.(key, node, path);
  if (isPair(node))
    return visitor.Pair?.(key, node, path);
  if (isScalar(node))
    return visitor.Scalar?.(key, node, path);
  if (isAlias(node))
    return visitor.Alias?.(key, node, path);
  return;
}
function replaceNode(key, path, node) {
  const parent = path[path.length - 1];
  if (isCollection(parent)) {
    parent.items[key] = node;
  } else if (isPair(parent)) {
    if (key === "key")
      parent.key = node;
    else
      parent.value = node;
  } else if (isDocument(parent)) {
    parent.contents = node;
  } else {
    const pt = isAlias(parent) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${pt} parent`);
  }
}

// node_modules/yaml/browser/dist/doc/directives.js
var escapeChars = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
};
var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);

class Directives {
  constructor(yaml, tags) {
    this.docStart = null;
    this.docEnd = false;
    this.yaml = Object.assign({}, Directives.defaultYaml, yaml);
    this.tags = Object.assign({}, Directives.defaultTags, tags);
  }
  clone() {
    const copy = new Directives(this.yaml, this.tags);
    copy.docStart = this.docStart;
    return copy;
  }
  atDocument() {
    const res = new Directives(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = true;
        break;
      case "1.2":
        this.atNextDocument = false;
        this.yaml = {
          explicit: Directives.defaultYaml.explicit,
          version: "1.2"
        };
        this.tags = Object.assign({}, Directives.defaultTags);
        break;
    }
    return res;
  }
  add(line, onError) {
    if (this.atNextDocument) {
      this.yaml = { explicit: Directives.defaultYaml.explicit, version: "1.1" };
      this.tags = Object.assign({}, Directives.defaultTags);
      this.atNextDocument = false;
    }
    const parts = line.trim().split(/[ \t]+/);
    const name = parts.shift();
    switch (name) {
      case "%TAG": {
        if (parts.length !== 2) {
          onError(0, "%TAG directive should contain exactly two parts");
          if (parts.length < 2)
            return false;
        }
        const [handle, prefix] = parts;
        this.tags[handle] = prefix;
        return true;
      }
      case "%YAML": {
        this.yaml.explicit = true;
        if (parts.length !== 1) {
          onError(0, "%YAML directive should contain exactly one part");
          return false;
        }
        const [version] = parts;
        if (version === "1.1" || version === "1.2") {
          this.yaml.version = version;
          return true;
        } else {
          const isValid = /^\d+\.\d+$/.test(version);
          onError(6, `Unsupported YAML version ${version}`, isValid);
          return false;
        }
      }
      default:
        onError(0, `Unknown directive ${name}`, true);
        return false;
    }
  }
  tagName(source, onError) {
    if (source === "!")
      return "!";
    if (source[0] !== "!") {
      onError(`Not a valid tag: ${source}`);
      return null;
    }
    if (source[1] === "<") {
      const verbatim = source.slice(2, -1);
      if (verbatim === "!" || verbatim === "!!") {
        onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
        return null;
      }
      if (source[source.length - 1] !== ">")
        onError("Verbatim tags must end with a >");
      return verbatim;
    }
    const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
    if (!suffix)
      onError(`The ${source} tag has no suffix`);
    const prefix = this.tags[handle];
    if (prefix) {
      try {
        return prefix + decodeURIComponent(suffix);
      } catch (error) {
        onError(String(error));
        return null;
      }
    }
    if (handle === "!")
      return source;
    onError(`Could not resolve tag: ${source}`);
    return null;
  }
  tagString(tag) {
    for (const [handle, prefix] of Object.entries(this.tags)) {
      if (tag.startsWith(prefix))
        return handle + escapeTagName(tag.substring(prefix.length));
    }
    return tag[0] === "!" ? tag : `!<${tag}>`;
  }
  toString(doc) {
    const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
    const tagEntries = Object.entries(this.tags);
    let tagNames;
    if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
      const tags = {};
      visit(doc.contents, (_key, node) => {
        if (isNode(node) && node.tag)
          tags[node.tag] = true;
      });
      tagNames = Object.keys(tags);
    } else
      tagNames = [];
    for (const [handle, prefix] of tagEntries) {
      if (handle === "!!" && prefix === "tag:yaml.org,2002:")
        continue;
      if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
        lines.push(`%TAG ${handle} ${prefix}`);
    }
    return lines.join(`
`);
  }
}
Directives.defaultYaml = { explicit: false, version: "1.2" };
Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };

// node_modules/yaml/browser/dist/doc/anchors.js
function anchorIsValid(anchor) {
  if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
    const sa = JSON.stringify(anchor);
    const msg = `Anchor must not contain whitespace or control characters: ${sa}`;
    throw new Error(msg);
  }
  return true;
}
function anchorNames(root) {
  const anchors = new Set;
  visit(root, {
    Value(_key, node) {
      if (node.anchor)
        anchors.add(node.anchor);
    }
  });
  return anchors;
}
function findNewAnchor(prefix, exclude) {
  for (let i = 1;; ++i) {
    const name = `${prefix}${i}`;
    if (!exclude.has(name))
      return name;
  }
}
function createNodeAnchors(doc, prefix) {
  const aliasObjects = [];
  const sourceObjects = new Map;
  let prevAnchors = null;
  return {
    onAnchor: (source) => {
      aliasObjects.push(source);
      prevAnchors ?? (prevAnchors = anchorNames(doc));
      const anchor = findNewAnchor(prefix, prevAnchors);
      prevAnchors.add(anchor);
      return anchor;
    },
    setAnchors: () => {
      for (const source of aliasObjects) {
        const ref = sourceObjects.get(source);
        if (typeof ref === "object" && ref.anchor && (isScalar(ref.node) || isCollection(ref.node))) {
          ref.node.anchor = ref.anchor;
        } else {
          const error = new Error("Failed to resolve repeated object (this should not happen)");
          error.source = source;
          throw error;
        }
      }
    },
    sourceObjects
  };
}

// node_modules/yaml/browser/dist/doc/applyReviver.js
function applyReviver(reviver, obj, key, val) {
  if (val && typeof val === "object") {
    if (Array.isArray(val)) {
      for (let i = 0, len = val.length;i < len; ++i) {
        const v0 = val[i];
        const v1 = applyReviver(reviver, val, String(i), v0);
        if (v1 === undefined)
          delete val[i];
        else if (v1 !== v0)
          val[i] = v1;
      }
    } else if (val instanceof Map) {
      for (const k of Array.from(val.keys())) {
        const v0 = val.get(k);
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === undefined)
          val.delete(k);
        else if (v1 !== v0)
          val.set(k, v1);
      }
    } else if (val instanceof Set) {
      for (const v0 of Array.from(val)) {
        const v1 = applyReviver(reviver, val, v0, v0);
        if (v1 === undefined)
          val.delete(v0);
        else if (v1 !== v0) {
          val.delete(v0);
          val.add(v1);
        }
      }
    } else {
      for (const [k, v0] of Object.entries(val)) {
        const v1 = applyReviver(reviver, val, k, v0);
        if (v1 === undefined)
          delete val[k];
        else if (v1 !== v0)
          val[k] = v1;
      }
    }
  }
  return reviver.call(obj, key, val);
}

// node_modules/yaml/browser/dist/nodes/toJS.js
function toJS(value, arg, ctx) {
  if (Array.isArray(value))
    return value.map((v, i) => toJS(v, String(i), ctx));
  if (value && typeof value.toJSON === "function") {
    if (!ctx || !hasAnchor(value))
      return value.toJSON(arg, ctx);
    const data = { aliasCount: 0, count: 1, res: undefined };
    ctx.anchors.set(value, data);
    ctx.onCreate = (res) => {
      data.res = res;
      delete ctx.onCreate;
    };
    const res = value.toJSON(arg, ctx);
    if (ctx.onCreate)
      ctx.onCreate(res);
    return res;
  }
  if (typeof value === "bigint" && !ctx?.keep)
    return Number(value);
  return value;
}

// node_modules/yaml/browser/dist/nodes/Node.js
class NodeBase {
  constructor(type) {
    Object.defineProperty(this, NODE_TYPE, { value: type });
  }
  clone() {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    if (!isDocument(doc))
      throw new TypeError("A document argument is required");
    const ctx = {
      anchors: new Map,
      doc,
      keep: true,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this, "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res } of ctx.anchors.values())
        onAnchor(res, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
}

// node_modules/yaml/browser/dist/nodes/Alias.js
class Alias extends NodeBase {
  constructor(source) {
    super(ALIAS);
    this.source = source;
    Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  resolve(doc, ctx) {
    let nodes;
    if (ctx?.aliasResolveCache) {
      nodes = ctx.aliasResolveCache;
    } else {
      nodes = [];
      visit(doc, {
        Node: (_key, node) => {
          if (isAlias(node) || hasAnchor(node))
            nodes.push(node);
        }
      });
      if (ctx)
        ctx.aliasResolveCache = nodes;
    }
    let found = undefined;
    for (const node of nodes) {
      if (node === this)
        break;
      if (node.anchor === this.source)
        found = node;
    }
    return found;
  }
  toJSON(_arg, ctx) {
    if (!ctx)
      return { source: this.source };
    const { anchors, doc, maxAliasCount } = ctx;
    const source = this.resolve(doc, ctx);
    if (!source) {
      const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(msg);
    }
    let data = anchors.get(source);
    if (!data) {
      toJS(source, null, ctx);
      data = anchors.get(source);
    }
    if (data?.res === undefined) {
      const msg = "This should not happen: Alias anchor was not resolved?";
      throw new ReferenceError(msg);
    }
    if (maxAliasCount >= 0) {
      data.count += 1;
      if (data.aliasCount === 0)
        data.aliasCount = getAliasCount(doc, source, anchors);
      if (data.count * data.aliasCount > maxAliasCount) {
        const msg = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(msg);
      }
    }
    return data.res;
  }
  toString(ctx, _onComment, _onChompKeep) {
    const src = `*${this.source}`;
    if (ctx) {
      anchorIsValid(this.source);
      if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
        const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(msg);
      }
      if (ctx.implicitKey)
        return `${src} `;
    }
    return src;
  }
}
function getAliasCount(doc, node, anchors) {
  if (isAlias(node)) {
    const source = node.resolve(doc);
    const anchor = anchors && source && anchors.get(source);
    return anchor ? anchor.count * anchor.aliasCount : 0;
  } else if (isCollection(node)) {
    let count = 0;
    for (const item of node.items) {
      const c = getAliasCount(doc, item, anchors);
      if (c > count)
        count = c;
    }
    return count;
  } else if (isPair(node)) {
    const kc = getAliasCount(doc, node.key, anchors);
    const vc = getAliasCount(doc, node.value, anchors);
    return Math.max(kc, vc);
  }
  return 1;
}

// node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";

class Scalar extends NodeBase {
  constructor(value) {
    super(SCALAR);
    this.value = value;
  }
  toJSON(arg, ctx) {
    return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
  }
  toString() {
    return String(this.value);
  }
}
Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
Scalar.PLAIN = "PLAIN";
Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";

// node_modules/yaml/browser/dist/doc/createNode.js
var defaultTagPrefix = "tag:yaml.org,2002:";
function findTagObject(value, tagName, tags) {
  if (tagName) {
    const match = tags.filter((t) => t.tag === tagName);
    const tagObj = match.find((t) => !t.format) ?? match[0];
    if (!tagObj)
      throw new Error(`Tag ${tagName} not found`);
    return tagObj;
  }
  return tags.find((t) => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
  if (isDocument(value))
    value = value.contents;
  if (isNode(value))
    return value;
  if (isPair(value)) {
    const map = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
    map.items.push(value);
    return map;
  }
  if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
    value = value.valueOf();
  }
  const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
  let ref = undefined;
  if (aliasDuplicateObjects && value && typeof value === "object") {
    ref = sourceObjects.get(value);
    if (ref) {
      ref.anchor ?? (ref.anchor = onAnchor(value));
      return new Alias(ref.anchor);
    } else {
      ref = { anchor: null, node: null };
      sourceObjects.set(value, ref);
    }
  }
  if (tagName?.startsWith("!!"))
    tagName = defaultTagPrefix + tagName.slice(2);
  let tagObj = findTagObject(value, tagName, schema.tags);
  if (!tagObj) {
    if (value && typeof value.toJSON === "function") {
      value = value.toJSON();
    }
    if (!value || typeof value !== "object") {
      const node = new Scalar(value);
      if (ref)
        ref.node = node;
      return node;
    }
    tagObj = value instanceof Map ? schema[MAP] : (Symbol.iterator in Object(value)) ? schema[SEQ] : schema[MAP];
  }
  if (onTagObj) {
    onTagObj(tagObj);
    delete ctx.onTagObj;
  }
  const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
  if (tagName)
    node.tag = tagName;
  else if (!tagObj.default)
    node.tag = tagObj.tag;
  if (ref)
    ref.node = node;
  return node;
}

// node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema, path, value) {
  let v = value;
  for (let i = path.length - 1;i >= 0; --i) {
    const k = path[i];
    if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
      const a = [];
      a[k] = v;
      v = a;
    } else {
      v = new Map([[k, v]]);
    }
  }
  return createNode(v, undefined, {
    aliasDuplicateObjects: false,
    keepUndefined: false,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema,
    sourceObjects: new Map
  });
}
var isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;

class Collection extends NodeBase {
  constructor(type, schema) {
    super(type);
    Object.defineProperty(this, "schema", {
      value: schema,
      configurable: true,
      enumerable: false,
      writable: true
    });
  }
  clone(schema) {
    const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    if (schema)
      copy.schema = schema;
    copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema) : it);
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  addIn(path, value) {
    if (isEmptyPath(path))
      this.add(value);
    else {
      const [key, ...rest] = path;
      const node = this.get(key, true);
      if (isCollection(node))
        node.addIn(rest, value);
      else if (node === undefined && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
  deleteIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.delete(key);
    const node = this.get(key, true);
    if (isCollection(node))
      return node.deleteIn(rest);
    else
      throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
  }
  getIn(path, keepScalar) {
    const [key, ...rest] = path;
    const node = this.get(key, true);
    if (rest.length === 0)
      return !keepScalar && isScalar(node) ? node.value : node;
    else
      return isCollection(node) ? node.getIn(rest, keepScalar) : undefined;
  }
  hasAllNullValues(allowScalar) {
    return this.items.every((node) => {
      if (!isPair(node))
        return false;
      const n = node.value;
      return n == null || allowScalar && isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  hasIn(path) {
    const [key, ...rest] = path;
    if (rest.length === 0)
      return this.has(key);
    const node = this.get(key, true);
    return isCollection(node) ? node.hasIn(rest) : false;
  }
  setIn(path, value) {
    const [key, ...rest] = path;
    if (rest.length === 0) {
      this.set(key, value);
    } else {
      const node = this.get(key, true);
      if (isCollection(node))
        node.setIn(rest, value);
      else if (node === undefined && this.schema)
        this.set(key, collectionFromPath(this.schema, rest, value));
      else
        throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
    }
  }
}

// node_modules/yaml/browser/dist/stringify/stringifyComment.js
var stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
function indentComment(comment, indent) {
  if (/^\n+$/.test(comment))
    return comment.substring(1);
  return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var lineComment = (str, indent, comment) => str.endsWith(`
`) ? indentComment(comment, indent) : comment.includes(`
`) ? `
` + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;

// node_modules/yaml/browser/dist/stringify/foldFlowLines.js
var FOLD_FLOW = "flow";
var FOLD_BLOCK = "block";
var FOLD_QUOTED = "quoted";
function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
  if (!lineWidth || lineWidth < 0)
    return text;
  if (lineWidth < minContentWidth)
    minContentWidth = 0;
  const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
  if (text.length <= endStep)
    return text;
  const folds = [];
  const escapedFolds = {};
  let end = lineWidth - indent.length;
  if (typeof indentAtStart === "number") {
    if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
      folds.push(0);
    else
      end = lineWidth - indentAtStart;
  }
  let split = undefined;
  let prev = undefined;
  let overflow = false;
  let i = -1;
  let escStart = -1;
  let escEnd = -1;
  if (mode === FOLD_BLOCK) {
    i = consumeMoreIndentedLines(text, i, indent.length);
    if (i !== -1)
      end = i + endStep;
  }
  for (let ch;ch = text[i += 1]; ) {
    if (mode === FOLD_QUOTED && ch === "\\") {
      escStart = i;
      switch (text[i + 1]) {
        case "x":
          i += 3;
          break;
        case "u":
          i += 5;
          break;
        case "U":
          i += 9;
          break;
        default:
          i += 1;
      }
      escEnd = i;
    }
    if (ch === `
`) {
      if (mode === FOLD_BLOCK)
        i = consumeMoreIndentedLines(text, i, indent.length);
      end = i + indent.length + endStep;
      split = undefined;
    } else {
      if (ch === " " && prev && prev !== " " && prev !== `
` && prev !== "\t") {
        const next = text[i + 1];
        if (next && next !== " " && next !== `
` && next !== "\t")
          split = i;
      }
      if (i >= end) {
        if (split) {
          folds.push(split);
          end = split + endStep;
          split = undefined;
        } else if (mode === FOLD_QUOTED) {
          while (prev === " " || prev === "\t") {
            prev = ch;
            ch = text[i += 1];
            overflow = true;
          }
          const j = i > escEnd + 1 ? i - 2 : escStart - 1;
          if (escapedFolds[j])
            return text;
          folds.push(j);
          escapedFolds[j] = true;
          end = j + endStep;
          split = undefined;
        } else {
          overflow = true;
        }
      }
    }
    prev = ch;
  }
  if (overflow && onOverflow)
    onOverflow();
  if (folds.length === 0)
    return text;
  if (onFold)
    onFold();
  let res = text.slice(0, folds[0]);
  for (let i = 0;i < folds.length; ++i) {
    const fold = folds[i];
    const end = folds[i + 1] || text.length;
    if (fold === 0)
      res = `
${indent}${text.slice(0, end)}`;
    else {
      if (mode === FOLD_QUOTED && escapedFolds[fold])
        res += `${text[fold]}\\`;
      res += `
${indent}${text.slice(fold + 1, end)}`;
    }
  }
  return res;
}
function consumeMoreIndentedLines(text, i, indent) {
  let end = i;
  let start = i + 1;
  let ch = text[start];
  while (ch === " " || ch === "\t") {
    if (i < start + indent) {
      ch = text[++i];
    } else {
      do {
        ch = text[++i];
      } while (ch && ch !== `
`);
      end = i;
      start = i + 1;
      ch = text[start];
    }
  }
  return end;
}

// node_modules/yaml/browser/dist/stringify/stringifyString.js
var getFoldOptions = (ctx, isBlock) => ({
  indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
  lineWidth: ctx.options.lineWidth,
  minContentWidth: ctx.options.minContentWidth
});
var containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
function lineLengthOverLimit(str, lineWidth, indentLength) {
  if (!lineWidth || lineWidth < 0)
    return false;
  const limit = lineWidth - indentLength;
  const strLen = str.length;
  if (strLen <= limit)
    return false;
  for (let i = 0, start = 0;i < strLen; ++i) {
    if (str[i] === `
`) {
      if (i - start > limit)
        return true;
      start = i + 1;
      if (strLen - start <= limit)
        return false;
    }
  }
  return true;
}
function doubleQuotedString(value, ctx) {
  const json = JSON.stringify(value);
  if (ctx.options.doubleQuotedAsJSON)
    return json;
  const { implicitKey } = ctx;
  const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  let str = "";
  let start = 0;
  for (let i = 0, ch = json[i];ch; ch = json[++i]) {
    if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
      str += json.slice(start, i) + "\\ ";
      i += 1;
      start = i;
      ch = "\\";
    }
    if (ch === "\\")
      switch (json[i + 1]) {
        case "u":
          {
            str += json.slice(start, i);
            const code = json.substr(i + 2, 4);
            switch (code) {
              case "0000":
                str += "\\0";
                break;
              case "0007":
                str += "\\a";
                break;
              case "000b":
                str += "\\v";
                break;
              case "001b":
                str += "\\e";
                break;
              case "0085":
                str += "\\N";
                break;
              case "00a0":
                str += "\\_";
                break;
              case "2028":
                str += "\\L";
                break;
              case "2029":
                str += "\\P";
                break;
              default:
                if (code.substr(0, 2) === "00")
                  str += "\\x" + code.substr(2);
                else
                  str += json.substr(i, 6);
            }
            i += 5;
            start = i + 1;
          }
          break;
        case "n":
          if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
            i += 1;
          } else {
            str += json.slice(start, i) + `

`;
            while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
              str += `
`;
              i += 2;
            }
            str += indent;
            if (json[i + 2] === " ")
              str += "\\";
            i += 1;
            start = i + 1;
          }
          break;
        default:
          i += 1;
      }
  }
  str = start ? str + json.slice(start) : json;
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
  if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes(`
`) || /[ \t]\n|\n[ \t]/.test(value))
    return doubleQuotedString(value, ctx);
  const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
  const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
  return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
  const { singleQuote } = ctx.options;
  let qs;
  if (singleQuote === false)
    qs = doubleQuotedString;
  else {
    const hasDouble = value.includes('"');
    const hasSingle = value.includes("'");
    if (hasDouble && !hasSingle)
      qs = singleQuotedString;
    else if (hasSingle && !hasDouble)
      qs = doubleQuotedString;
    else
      qs = singleQuote ? singleQuotedString : doubleQuotedString;
  }
  return qs(value, ctx);
}
var blockEndNewlines;
try {
  blockEndNewlines = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
} catch {
  blockEndNewlines = /\n+(?!\n|$)/g;
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
  const { blockQuote, commentString, lineWidth } = ctx.options;
  if (!blockQuote || /\n[\t ]+$/.test(value)) {
    return quotedString(value, ctx);
  }
  const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
  const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
  if (!value)
    return literal ? `|
` : `>
`;
  let chomp;
  let endStart;
  for (endStart = value.length;endStart > 0; --endStart) {
    const ch = value[endStart - 1];
    if (ch !== `
` && ch !== "\t" && ch !== " ")
      break;
  }
  let end = value.substring(endStart);
  const endNlPos = end.indexOf(`
`);
  if (endNlPos === -1) {
    chomp = "-";
  } else if (value === end || endNlPos !== end.length - 1) {
    chomp = "+";
    if (onChompKeep)
      onChompKeep();
  } else {
    chomp = "";
  }
  if (end) {
    value = value.slice(0, -end.length);
    if (end[end.length - 1] === `
`)
      end = end.slice(0, -1);
    end = end.replace(blockEndNewlines, `$&${indent}`);
  }
  let startWithSpace = false;
  let startEnd;
  let startNlPos = -1;
  for (startEnd = 0;startEnd < value.length; ++startEnd) {
    const ch = value[startEnd];
    if (ch === " ")
      startWithSpace = true;
    else if (ch === `
`)
      startNlPos = startEnd;
    else
      break;
  }
  let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
  if (start) {
    value = value.substring(start.length);
    start = start.replace(/\n+/g, `$&${indent}`);
  }
  const indentSize = indent ? "2" : "1";
  let header = (startWithSpace ? indentSize : "") + chomp;
  if (comment) {
    header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
    if (onComment)
      onComment();
  }
  if (!literal) {
    const foldedValue = value.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
    let literalFallback = false;
    const foldOptions = getFoldOptions(ctx, true);
    if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) {
      foldOptions.onOverflow = () => {
        literalFallback = true;
      };
    }
    const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
    if (!literalFallback)
      return `>${header}
${indent}${body}`;
  }
  value = value.replace(/\n+/g, `$&${indent}`);
  return `|${header}
${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
  const { type, value } = item;
  const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
  if (implicitKey && value.includes(`
`) || inFlow && /[[\]{},]/.test(value)) {
    return quotedString(value, ctx);
  }
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
    return implicitKey || inFlow || !value.includes(`
`) ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
  }
  if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes(`
`)) {
    return blockString(item, ctx, onComment, onChompKeep);
  }
  if (containsDocumentMarker(value)) {
    if (indent === "") {
      ctx.forceBlockIndent = true;
      return blockString(item, ctx, onComment, onChompKeep);
    } else if (implicitKey && indent === indentStep) {
      return quotedString(value, ctx);
    }
  }
  const str = value.replace(/\n+/g, `$&
${indent}`);
  if (actualString) {
    const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
    const { compat, tags } = ctx.doc.schema;
    if (tags.some(test) || compat?.some(test))
      return quotedString(value, ctx);
  }
  return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
  const { implicitKey, inFlow } = ctx;
  const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
  let { type } = item;
  if (type !== Scalar.QUOTE_DOUBLE) {
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
      type = Scalar.QUOTE_DOUBLE;
  }
  const _stringify = (_type) => {
    switch (_type) {
      case Scalar.BLOCK_FOLDED:
      case Scalar.BLOCK_LITERAL:
        return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
      case Scalar.QUOTE_DOUBLE:
        return doubleQuotedString(ss.value, ctx);
      case Scalar.QUOTE_SINGLE:
        return singleQuotedString(ss.value, ctx);
      case Scalar.PLAIN:
        return plainString(ss, ctx, onComment, onChompKeep);
      default:
        return null;
    }
  };
  let res = _stringify(type);
  if (res === null) {
    const { defaultKeyType, defaultStringType } = ctx.options;
    const t = implicitKey && defaultKeyType || defaultStringType;
    res = _stringify(t);
    if (res === null)
      throw new Error(`Unsupported default string type ${t}`);
  }
  return res;
}

// node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
  const opt = Object.assign({
    blockQuote: true,
    commentString: stringifyComment,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: false,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: true,
    indentSeq: true,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: false,
    singleQuote: null,
    trueStr: "true",
    verifyAliasOrder: true
  }, doc.schema.toStringOptions, options);
  let inFlow;
  switch (opt.collectionStyle) {
    case "block":
      inFlow = false;
      break;
    case "flow":
      inFlow = true;
      break;
    default:
      inFlow = null;
  }
  return {
    anchors: new Set,
    doc,
    flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
    inFlow,
    options: opt
  };
}
function getTagObject(tags, item) {
  if (item.tag) {
    const match = tags.filter((t) => t.tag === item.tag);
    if (match.length > 0)
      return match.find((t) => t.format === item.format) ?? match[0];
  }
  let tagObj = undefined;
  let obj;
  if (isScalar(item)) {
    obj = item.value;
    let match = tags.filter((t) => t.identify?.(obj));
    if (match.length > 1) {
      const testMatch = match.filter((t) => t.test);
      if (testMatch.length > 0)
        match = testMatch;
    }
    tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
  } else {
    obj = item;
    tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
  }
  if (!tagObj) {
    const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
    throw new Error(`Tag not resolved for ${name} value`);
  }
  return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
  if (!doc.directives)
    return "";
  const props = [];
  const anchor = (isScalar(node) || isCollection(node)) && node.anchor;
  if (anchor && anchorIsValid(anchor)) {
    anchors.add(anchor);
    props.push(`&${anchor}`);
  }
  const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
  if (tag)
    props.push(doc.directives.tagString(tag));
  return props.join(" ");
}
function stringify(item, ctx, onComment, onChompKeep) {
  if (isPair(item))
    return item.toString(ctx, onComment, onChompKeep);
  if (isAlias(item)) {
    if (ctx.doc.directives)
      return item.toString(ctx);
    if (ctx.resolvedAliases?.has(item)) {
      throw new TypeError(`Cannot stringify circular structure without alias nodes`);
    } else {
      if (ctx.resolvedAliases)
        ctx.resolvedAliases.add(item);
      else
        ctx.resolvedAliases = new Set([item]);
      item = item.resolve(ctx.doc);
    }
  }
  let tagObj = undefined;
  const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
  tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
  const props = stringifyProps(node, tagObj, ctx);
  if (props.length > 0)
    ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
  const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
  if (!props)
    return str;
  return isScalar(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}
${ctx.indent}${str}`;
}

// node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
  const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
  let keyComment = isNode(key) && key.comment || null;
  if (simpleKeys) {
    if (keyComment) {
      throw new Error("With simple keys, key nodes cannot have comments");
    }
    if (isCollection(key) || !isNode(key) && typeof key === "object") {
      const msg = "With simple keys, collection cannot be used as a key value";
      throw new Error(msg);
    }
  }
  let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || isCollection(key) || (isScalar(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
  ctx = Object.assign({}, ctx, {
    allNullValues: false,
    implicitKey: !explicitKey && (simpleKeys || !allNullValues),
    indent: indent + indentStep
  });
  let keyCommentDone = false;
  let chompKeep = false;
  let str = stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
  if (!explicitKey && !ctx.inFlow && str.length > 1024) {
    if (simpleKeys)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    explicitKey = true;
  }
  if (ctx.inFlow) {
    if (allNullValues || value == null) {
      if (keyCommentDone && onComment)
        onComment();
      return str === "" ? "?" : explicitKey ? `? ${str}` : str;
    }
  } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
    str = `? ${str}`;
    if (keyComment && !keyCommentDone) {
      str += lineComment(str, ctx.indent, commentString(keyComment));
    } else if (chompKeep && onChompKeep)
      onChompKeep();
    return str;
  }
  if (keyCommentDone)
    keyComment = null;
  if (explicitKey) {
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
    str = `? ${str}
${indent}:`;
  } else {
    str = `${str}:`;
    if (keyComment)
      str += lineComment(str, ctx.indent, commentString(keyComment));
  }
  let vsb, vcb, valueComment;
  if (isNode(value)) {
    vsb = !!value.spaceBefore;
    vcb = value.commentBefore;
    valueComment = value.comment;
  } else {
    vsb = false;
    vcb = null;
    valueComment = null;
    if (value && typeof value === "object")
      value = doc.createNode(value);
  }
  ctx.implicitKey = false;
  if (!explicitKey && !keyComment && isScalar(value))
    ctx.indentAtStart = str.length + 1;
  chompKeep = false;
  if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value) && !value.flow && !value.tag && !value.anchor) {
    ctx.indent = ctx.indent.substring(2);
  }
  let valueCommentDone = false;
  const valueStr = stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
  let ws = " ";
  if (keyComment || vsb || vcb) {
    ws = vsb ? `
` : "";
    if (vcb) {
      const cs = commentString(vcb);
      ws += `
${indentComment(cs, ctx.indent)}`;
    }
    if (valueStr === "" && !ctx.inFlow) {
      if (ws === `
` && valueComment)
        ws = `

`;
    } else {
      ws += `
${ctx.indent}`;
    }
  } else if (!explicitKey && isCollection(value)) {
    const vs0 = valueStr[0];
    const nl0 = valueStr.indexOf(`
`);
    const hasNewline = nl0 !== -1;
    const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
    if (hasNewline || !flow) {
      let hasPropsLine = false;
      if (hasNewline && (vs0 === "&" || vs0 === "!")) {
        let sp0 = valueStr.indexOf(" ");
        if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
          sp0 = valueStr.indexOf(" ", sp0 + 1);
        }
        if (sp0 === -1 || nl0 < sp0)
          hasPropsLine = true;
      }
      if (!hasPropsLine)
        ws = `
${ctx.indent}`;
    }
  } else if (valueStr === "" || valueStr[0] === `
`) {
    ws = "";
  }
  str += ws + valueStr;
  if (ctx.inFlow) {
    if (valueCommentDone && onComment)
      onComment();
  } else if (valueComment && !valueCommentDone) {
    str += lineComment(str, ctx.indent, commentString(valueComment));
  } else if (chompKeep && onChompKeep) {
    onChompKeep();
  }
  return str;
}

// node_modules/yaml/browser/dist/log.js
function warn(logLevel, warning) {
  if (logLevel === "debug" || logLevel === "warn") {
    console.warn(warning);
  }
}

// node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
var MERGE_KEY = "<<";
var merge = {
  identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), {
    addToJSMap: addMergeToJSMap
  }),
  stringify: () => MERGE_KEY
};
var isMergeKey = (ctx, key) => (merge.identify(key) || isScalar(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
function addMergeToJSMap(ctx, map, value) {
  value = ctx && isAlias(value) ? value.resolve(ctx.doc) : value;
  if (isSeq(value))
    for (const it of value.items)
      mergeValue(ctx, map, it);
  else if (Array.isArray(value))
    for (const it of value)
      mergeValue(ctx, map, it);
  else
    mergeValue(ctx, map, value);
}
function mergeValue(ctx, map, value) {
  const source = ctx && isAlias(value) ? value.resolve(ctx.doc) : value;
  if (!isMap(source))
    throw new Error("Merge sources must be maps or map aliases");
  const srcMap = source.toJSON(null, ctx, Map);
  for (const [key, value] of srcMap) {
    if (map instanceof Map) {
      if (!map.has(key))
        map.set(key, value);
    } else if (map instanceof Set) {
      map.add(key);
    } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
      Object.defineProperty(map, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }
  return map;
}

// node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map, { key, value }) {
  if (isNode(key) && key.addToJSMap)
    key.addToJSMap(ctx, map, value);
  else if (isMergeKey(ctx, key))
    addMergeToJSMap(ctx, map, value);
  else {
    const jsKey = toJS(key, "", ctx);
    if (map instanceof Map) {
      map.set(jsKey, toJS(value, jsKey, ctx));
    } else if (map instanceof Set) {
      map.add(jsKey);
    } else {
      const stringKey = stringifyKey(key, jsKey, ctx);
      const jsValue = toJS(value, stringKey, ctx);
      if (stringKey in map)
        Object.defineProperty(map, stringKey, {
          value: jsValue,
          writable: true,
          enumerable: true,
          configurable: true
        });
      else
        map[stringKey] = jsValue;
    }
  }
  return map;
}
function stringifyKey(key, jsKey, ctx) {
  if (jsKey === null)
    return "";
  if (typeof jsKey !== "object")
    return String(jsKey);
  if (isNode(key) && ctx?.doc) {
    const strCtx = createStringifyContext(ctx.doc, {});
    strCtx.anchors = new Set;
    for (const node of ctx.anchors.keys())
      strCtx.anchors.add(node.anchor);
    strCtx.inFlow = true;
    strCtx.inStringifyKey = true;
    const strKey = key.toString(strCtx);
    if (!ctx.mapKeyWarned) {
      let jsonStr = JSON.stringify(strKey);
      if (jsonStr.length > 40)
        jsonStr = jsonStr.substring(0, 36) + '..."';
      warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
      ctx.mapKeyWarned = true;
    }
    return strKey;
  }
  return JSON.stringify(jsKey);
}

// node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value, ctx) {
  const k = createNode(key, undefined, ctx);
  const v = createNode(value, undefined, ctx);
  return new Pair(k, v);
}

class Pair {
  constructor(key, value = null) {
    Object.defineProperty(this, NODE_TYPE, { value: PAIR });
    this.key = key;
    this.value = value;
  }
  clone(schema) {
    let { key, value } = this;
    if (isNode(key))
      key = key.clone(schema);
    if (isNode(value))
      value = value.clone(schema);
    return new Pair(key, value);
  }
  toJSON(_, ctx) {
    const pair = ctx?.mapAsMap ? new Map : {};
    return addPairToJSMap(ctx, pair, this);
  }
  toString(ctx, onComment, onChompKeep) {
    return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
  }
}

// node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
  const flow = ctx.inFlow ?? collection.flow;
  const stringify = flow ? stringifyFlowCollection : stringifyBlockCollection;
  return stringify(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
  const { indent, options: { commentString } } = ctx;
  const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
  let chompKeep = false;
  const lines = [];
  for (let i = 0;i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (!chompKeep && item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (!chompKeep && ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
      }
    }
    chompKeep = false;
    let str = stringify(item, itemCtx, () => comment = null, () => chompKeep = true);
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    if (chompKeep && comment)
      chompKeep = false;
    lines.push(blockItemPrefix + str);
  }
  let str;
  if (lines.length === 0) {
    str = flowChars.start + flowChars.end;
  } else {
    str = lines[0];
    for (let i = 1;i < lines.length; ++i) {
      const line = lines[i];
      str += line ? `
${indent}${line}` : `
`;
    }
  }
  if (comment) {
    str += `
` + indentComment(commentString(comment), indent);
    if (onComment)
      onComment();
  } else if (chompKeep && onChompKeep)
    onChompKeep();
  return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
  const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
  itemIndent += indentStep;
  const itemCtx = Object.assign({}, ctx, {
    indent: itemIndent,
    inFlow: true,
    type: null
  });
  let reqNewline = false;
  let linesAtValue = 0;
  const lines = [];
  for (let i = 0;i < items.length; ++i) {
    const item = items[i];
    let comment = null;
    if (isNode(item)) {
      if (item.spaceBefore)
        lines.push("");
      addCommentBefore(ctx, lines, item.commentBefore, false);
      if (item.comment)
        comment = item.comment;
    } else if (isPair(item)) {
      const ik = isNode(item.key) ? item.key : null;
      if (ik) {
        if (ik.spaceBefore)
          lines.push("");
        addCommentBefore(ctx, lines, ik.commentBefore, false);
        if (ik.comment)
          reqNewline = true;
      }
      const iv = isNode(item.value) ? item.value : null;
      if (iv) {
        if (iv.comment)
          comment = iv.comment;
        if (iv.commentBefore)
          reqNewline = true;
      } else if (item.value == null && ik?.comment) {
        comment = ik.comment;
      }
    }
    if (comment)
      reqNewline = true;
    let str = stringify(item, itemCtx, () => comment = null);
    if (i < items.length - 1)
      str += ",";
    if (comment)
      str += lineComment(str, itemIndent, commentString(comment));
    if (!reqNewline && (lines.length > linesAtValue || str.includes(`
`)))
      reqNewline = true;
    lines.push(str);
    linesAtValue = lines.length;
  }
  const { start, end } = flowChars;
  if (lines.length === 0) {
    return start + end;
  } else {
    if (!reqNewline) {
      const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
      reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
    }
    if (reqNewline) {
      let str = start;
      for (const line of lines)
        str += line ? `
${indentStep}${indent}${line}` : `
`;
      return `${str}
${indent}${end}`;
    } else {
      return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
    }
  }
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
  if (comment && chompKeep)
    comment = comment.replace(/^\n+/, "");
  if (comment) {
    const ic = indentComment(commentString(comment), indent);
    lines.push(ic.trimStart());
  }
}

// node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
  const k = isScalar(key) ? key.value : key;
  for (const it of items) {
    if (isPair(it)) {
      if (it.key === key || it.key === k)
        return it;
      if (isScalar(it.key) && it.key.value === k)
        return it;
    }
  }
  return;
}

class YAMLMap extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(schema) {
    super(MAP, schema);
    this.items = [];
  }
  static from(schema, obj, ctx) {
    const { keepUndefined, replacer } = ctx;
    const map = new this(schema);
    const add = (key, value) => {
      if (typeof replacer === "function")
        value = replacer.call(obj, key, value);
      else if (Array.isArray(replacer) && !replacer.includes(key))
        return;
      if (value !== undefined || keepUndefined)
        map.items.push(createPair(key, value, ctx));
    };
    if (obj instanceof Map) {
      for (const [key, value] of obj)
        add(key, value);
    } else if (obj && typeof obj === "object") {
      for (const key of Object.keys(obj))
        add(key, obj[key]);
    }
    if (typeof schema.sortMapEntries === "function") {
      map.items.sort(schema.sortMapEntries);
    }
    return map;
  }
  add(pair, overwrite) {
    let _pair;
    if (isPair(pair))
      _pair = pair;
    else if (!pair || typeof pair !== "object" || !("key" in pair)) {
      _pair = new Pair(pair, pair?.value);
    } else
      _pair = new Pair(pair.key, pair.value);
    const prev = findPair(this.items, _pair.key);
    const sortEntries = this.schema?.sortMapEntries;
    if (prev) {
      if (!overwrite)
        throw new Error(`Key ${_pair.key} already set`);
      if (isScalar(prev.value) && isScalarValue(_pair.value))
        prev.value.value = _pair.value;
      else
        prev.value = _pair.value;
    } else if (sortEntries) {
      const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
      if (i === -1)
        this.items.push(_pair);
      else
        this.items.splice(i, 0, _pair);
    } else {
      this.items.push(_pair);
    }
  }
  delete(key) {
    const it = findPair(this.items, key);
    if (!it)
      return false;
    const del = this.items.splice(this.items.indexOf(it), 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const it = findPair(this.items, key);
    const node = it?.value;
    return (!keepScalar && isScalar(node) ? node.value : node) ?? undefined;
  }
  has(key) {
    return !!findPair(this.items, key);
  }
  set(key, value) {
    this.add(new Pair(key, value), true);
  }
  toJSON(_, ctx, Type) {
    const map = Type ? new Type : ctx?.mapAsMap ? new Map : {};
    if (ctx?.onCreate)
      ctx.onCreate(map);
    for (const item of this.items)
      addPairToJSMap(ctx, map, item);
    return map;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    for (const item of this.items) {
      if (!isPair(item))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
    }
    if (!ctx.allNullValues && this.hasAllNullValues(false))
      ctx = Object.assign({}, ctx, { allNullValues: true });
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: ctx.indent || "",
      onChompKeep,
      onComment
    });
  }
}

// node_modules/yaml/browser/dist/schema/common/map.js
var map = {
  collection: "map",
  default: true,
  nodeClass: YAMLMap,
  tag: "tag:yaml.org,2002:map",
  resolve(map, onError) {
    if (!isMap(map))
      onError("Expected a mapping for this tag");
    return map;
  },
  createNode: (schema, obj, ctx) => YAMLMap.from(schema, obj, ctx)
};

// node_modules/yaml/browser/dist/nodes/YAMLSeq.js
class YAMLSeq extends Collection {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(schema) {
    super(SEQ, schema);
    this.items = [];
  }
  add(value) {
    this.items.push(value);
  }
  delete(key) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return false;
    const del = this.items.splice(idx, 1);
    return del.length > 0;
  }
  get(key, keepScalar) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      return;
    const it = this.items[idx];
    return !keepScalar && isScalar(it) ? it.value : it;
  }
  has(key) {
    const idx = asItemIndex(key);
    return typeof idx === "number" && idx < this.items.length;
  }
  set(key, value) {
    const idx = asItemIndex(key);
    if (typeof idx !== "number")
      throw new Error(`Expected a valid index, not ${key}.`);
    const prev = this.items[idx];
    if (isScalar(prev) && isScalarValue(value))
      prev.value = value;
    else
      this.items[idx] = value;
  }
  toJSON(_, ctx) {
    const seq = [];
    if (ctx?.onCreate)
      ctx.onCreate(seq);
    let i = 0;
    for (const item of this.items)
      seq.push(toJS(item, String(i++), ctx));
    return seq;
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    return stringifyCollection(this, ctx, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (ctx.indent || "") + "  ",
      onChompKeep,
      onComment
    });
  }
  static from(schema, obj, ctx) {
    const { replacer } = ctx;
    const seq = new this(schema);
    if (obj && Symbol.iterator in Object(obj)) {
      let i = 0;
      for (let it of obj) {
        if (typeof replacer === "function") {
          const key = obj instanceof Set ? it : String(i++);
          it = replacer.call(obj, key, it);
        }
        seq.items.push(createNode(it, undefined, ctx));
      }
    }
    return seq;
  }
}
function asItemIndex(key) {
  let idx = isScalar(key) ? key.value : key;
  if (idx && typeof idx === "string")
    idx = Number(idx);
  return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}

// node_modules/yaml/browser/dist/schema/common/seq.js
var seq = {
  collection: "seq",
  default: true,
  nodeClass: YAMLSeq,
  tag: "tag:yaml.org,2002:seq",
  resolve(seq, onError) {
    if (!isSeq(seq))
      onError("Expected a sequence for this tag");
    return seq;
  },
  createNode: (schema, obj, ctx) => YAMLSeq.from(schema, obj, ctx)
};

// node_modules/yaml/browser/dist/schema/common/string.js
var string = {
  identify: (value) => typeof value === "string",
  default: true,
  tag: "tag:yaml.org,2002:str",
  resolve: (str) => str,
  stringify(item, ctx, onComment, onChompKeep) {
    ctx = Object.assign({ actualString: true }, ctx);
    return stringifyString(item, ctx, onComment, onChompKeep);
  }
};

// node_modules/yaml/browser/dist/schema/common/null.js
var nullTag = {
  identify: (value) => value == null,
  createNode: () => new Scalar(null),
  default: true,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new Scalar(null),
  stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
};

// node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag = {
  identify: (value) => typeof value === "boolean",
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (str) => new Scalar(str[0] === "t" || str[0] === "T"),
  stringify({ source, value }, ctx) {
    if (source && boolTag.test.test(source)) {
      const sv = source[0] === "t" || source[0] === "T";
      if (value === sv)
        return source;
    }
    return value ? ctx.options.trueStr : ctx.options.falseStr;
  }
};

// node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format, minFractionDigits, tag, value }) {
  if (typeof value === "bigint")
    return String(value);
  const num = typeof value === "number" ? value : Number(value);
  if (!isFinite(num))
    return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
  let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
  if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^\d/.test(n)) {
    let i = n.indexOf(".");
    if (i < 0) {
      i = n.length;
      n += ".";
    }
    let d = minFractionDigits - (n.length - i - 1);
    while (d-- > 0)
      n += "0";
  }
  return n;
}

// node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str));
    const dot = str.indexOf(".");
    if (dot !== -1 && str[str.length - 1] === "0")
      node.minFractionDigits = str.length - dot - 1;
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/core/int.js
var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
var intResolve = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
function intStringify(node, radix, prefix) {
  const { value } = node;
  if (intIdentify(value) && value >= 0)
    return prefix + value.toString(radix);
  return stringifyNumber(node);
}
var intOct = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 8, opt),
  stringify: (node) => intStringify(node, 8, "0o")
};
var int = {
  identify: intIdentify,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex = {
  identify: (value) => intIdentify(value) && value >= 0,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
  stringify: (node) => intStringify(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/core/schema.js
var schema = [
  map,
  seq,
  string,
  nullTag,
  boolTag,
  intOct,
  int,
  intHex,
  floatNaN,
  floatExp,
  float
];

// node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify2(value) {
  return typeof value === "bigint" || Number.isInteger(value);
}
var stringifyJSON = ({ value }) => JSON.stringify(value);
var jsonScalars = [
  {
    identify: (value) => typeof value === "string",
    default: true,
    tag: "tag:yaml.org,2002:str",
    resolve: (str) => str,
    stringify: stringifyJSON
  },
  {
    identify: (value) => value == null,
    createNode: () => new Scalar(null),
    default: true,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: stringifyJSON
  },
  {
    identify: (value) => typeof value === "boolean",
    default: true,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (str) => str === "true",
    stringify: stringifyJSON
  },
  {
    identify: intIdentify2,
    default: true,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
    stringify: ({ value }) => intIdentify2(value) ? value.toString() : JSON.stringify(value)
  },
  {
    identify: (value) => typeof value === "number",
    default: true,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (str) => parseFloat(str),
    stringify: stringifyJSON
  }
];
var jsonError = {
  default: true,
  tag: "",
  test: /^/,
  resolve(str, onError) {
    onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
    return str;
  }
};
var schema2 = [map, seq].concat(jsonScalars, jsonError);

// stub-yaml-binary:stub-yaml-binary
var binary = {
  identify: () => false,
  default: false,
  tag: "tag:yaml.org,2002:binary",
  resolve(src, onError) {
    if (typeof onError === "function") {
      onError("Binary YAML tags are not supported in this build");
    }
    return src;
  },
  stringify() {
    throw new Error("Binary YAML tags are not supported in this build");
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq, onError) {
  if (isSeq(seq)) {
    for (let i = 0;i < seq.items.length; ++i) {
      let item = seq.items[i];
      if (isPair(item))
        continue;
      else if (isMap(item)) {
        if (item.items.length > 1)
          onError("Each pair must have its own sequence indicator");
        const pair = item.items[0] || new Pair(new Scalar(null));
        if (item.commentBefore)
          pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
        if (item.comment) {
          const cn = pair.value ?? pair.key;
          cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
        }
        item = pair;
      }
      seq.items[i] = isPair(item) ? item : new Pair(item);
    }
  } else
    onError("Expected a sequence for this tag");
  return seq;
}
function createPairs(schema, iterable, ctx) {
  const { replacer } = ctx;
  const pairs = new YAMLSeq(schema);
  pairs.tag = "tag:yaml.org,2002:pairs";
  let i = 0;
  if (iterable && Symbol.iterator in Object(iterable))
    for (let it of iterable) {
      if (typeof replacer === "function")
        it = replacer.call(iterable, String(i++), it);
      let key, value;
      if (Array.isArray(it)) {
        if (it.length === 2) {
          key = it[0];
          value = it[1];
        } else
          throw new TypeError(`Expected [key, value] tuple: ${it}`);
      } else if (it && it instanceof Object) {
        const keys = Object.keys(it);
        if (keys.length === 1) {
          key = keys[0];
          value = it[key];
        } else {
          throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
        }
      } else {
        key = it;
      }
      pairs.items.push(createPair(key, value, ctx));
    }
  return pairs;
}
var pairs = {
  collection: "seq",
  default: false,
  tag: "tag:yaml.org,2002:pairs",
  resolve: resolvePairs,
  createNode: createPairs
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
class YAMLOMap extends YAMLSeq {
  constructor() {
    super();
    this.add = YAMLMap.prototype.add.bind(this);
    this.delete = YAMLMap.prototype.delete.bind(this);
    this.get = YAMLMap.prototype.get.bind(this);
    this.has = YAMLMap.prototype.has.bind(this);
    this.set = YAMLMap.prototype.set.bind(this);
    this.tag = YAMLOMap.tag;
  }
  toJSON(_, ctx) {
    if (!ctx)
      return super.toJSON(_);
    const map = new Map;
    if (ctx?.onCreate)
      ctx.onCreate(map);
    for (const pair of this.items) {
      let key, value;
      if (isPair(pair)) {
        key = toJS(pair.key, "", ctx);
        value = toJS(pair.value, key, ctx);
      } else {
        key = toJS(pair, "", ctx);
      }
      if (map.has(key))
        throw new Error("Ordered maps must not include duplicate keys");
      map.set(key, value);
    }
    return map;
  }
  static from(schema, iterable, ctx) {
    const pairs = createPairs(schema, iterable, ctx);
    const omap = new this;
    omap.items = pairs.items;
    return omap;
  }
}
YAMLOMap.tag = "tag:yaml.org,2002:omap";
var omap = {
  collection: "seq",
  identify: (value) => value instanceof Map,
  nodeClass: YAMLOMap,
  default: false,
  tag: "tag:yaml.org,2002:omap",
  resolve(seq, onError) {
    const pairs = resolvePairs(seq, onError);
    const seenKeys = [];
    for (const { key } of pairs.items) {
      if (isScalar(key)) {
        if (seenKeys.includes(key.value)) {
          onError(`Ordered maps must not include duplicate keys: ${key.value}`);
        } else {
          seenKeys.push(key.value);
        }
      }
    }
    return Object.assign(new YAMLOMap, pairs);
  },
  createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value, source }, ctx) {
  const boolObj = value ? trueTag : falseTag;
  if (source && boolObj.test.test(source))
    return source;
  return value ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag = {
  identify: (value) => value === true,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new Scalar(true),
  stringify: boolStringify
};
var falseTag = {
  identify: (value) => value === false,
  default: true,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new Scalar(false),
  stringify: boolStringify
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: stringifyNumber
};
var floatExp2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (str) => parseFloat(str.replace(/_/g, "")),
  stringify(node) {
    const num = Number(node.value);
    return isFinite(num) ? num.toExponential() : stringifyNumber(node);
  }
};
var float2 = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(str) {
    const node = new Scalar(parseFloat(str.replace(/_/g, "")));
    const dot = str.indexOf(".");
    if (dot !== -1) {
      const f = str.substring(dot + 1).replace(/_/g, "");
      if (f[f.length - 1] === "0")
        node.minFractionDigits = f.length;
    }
    return node;
  },
  stringify: stringifyNumber
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
var intIdentify3 = (value) => typeof value === "bigint" || Number.isInteger(value);
function intResolve2(str, offset, radix, { intAsBigInt }) {
  const sign = str[0];
  if (sign === "-" || sign === "+")
    offset += 1;
  str = str.substring(offset).replace(/_/g, "");
  if (intAsBigInt) {
    switch (radix) {
      case 2:
        str = `0b${str}`;
        break;
      case 8:
        str = `0o${str}`;
        break;
      case 16:
        str = `0x${str}`;
        break;
    }
    const n = BigInt(str);
    return sign === "-" ? BigInt(-1) * n : n;
  }
  const n = parseInt(str, radix);
  return sign === "-" ? -1 * n : n;
}
function intStringify2(node, radix, prefix) {
  const { value } = node;
  if (intIdentify3(value)) {
    const str = value.toString(radix);
    return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
  }
  return stringifyNumber(node);
}
var intBin = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 2, opt),
  stringify: (node) => intStringify2(node, 2, "0b")
};
var intOct2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 1, 8, opt),
  stringify: (node) => intStringify2(node, 8, "0")
};
var int2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (str, _onError, opt) => intResolve2(str, 0, 10, opt),
  stringify: stringifyNumber
};
var intHex2 = {
  identify: intIdentify3,
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (str, _onError, opt) => intResolve2(str, 2, 16, opt),
  stringify: (node) => intStringify2(node, 16, "0x")
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
class YAMLSet extends YAMLMap {
  constructor(schema) {
    super(schema);
    this.tag = YAMLSet.tag;
  }
  add(key) {
    let pair;
    if (isPair(key))
      pair = key;
    else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
      pair = new Pair(key.key, null);
    else
      pair = new Pair(key, null);
    const prev = findPair(this.items, pair.key);
    if (!prev)
      this.items.push(pair);
  }
  get(key, keepPair) {
    const pair = findPair(this.items, key);
    return !keepPair && isPair(pair) ? isScalar(pair.key) ? pair.key.value : pair.key : pair;
  }
  set(key, value) {
    if (typeof value !== "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
    const prev = findPair(this.items, key);
    if (prev && !value) {
      this.items.splice(this.items.indexOf(prev), 1);
    } else if (!prev && value) {
      this.items.push(new Pair(key));
    }
  }
  toJSON(_, ctx) {
    return super.toJSON(_, ctx, Set);
  }
  toString(ctx, onComment, onChompKeep) {
    if (!ctx)
      return JSON.stringify(this);
    if (this.hasAllNullValues(true))
      return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
    else
      throw new Error("Set items must all have null values");
  }
  static from(schema, iterable, ctx) {
    const { replacer } = ctx;
    const set = new this(schema);
    if (iterable && Symbol.iterator in Object(iterable))
      for (let value of iterable) {
        if (typeof replacer === "function")
          value = replacer.call(iterable, value, value);
        set.items.push(createPair(value, null, ctx));
      }
    return set;
  }
}
YAMLSet.tag = "tag:yaml.org,2002:set";
var set = {
  collection: "map",
  identify: (value) => value instanceof Set,
  nodeClass: YAMLSet,
  default: false,
  tag: "tag:yaml.org,2002:set",
  createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
  resolve(map, onError) {
    if (isMap(map)) {
      if (map.hasAllNullValues(true))
        return Object.assign(new YAMLSet, map);
      else
        onError("Set items must all have null values");
    } else
      onError("Expected a mapping for this tag");
    return map;
  }
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
function parseSexagesimal(str, asBigInt) {
  const sign = str[0];
  const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
  const num = (n) => asBigInt ? BigInt(n) : Number(n);
  const res = parts.replace(/_/g, "").split(":").reduce((res, p) => res * num(60) + num(p), num(0));
  return sign === "-" ? num(-1) * res : res;
}
function stringifySexagesimal(node) {
  let { value } = node;
  let num = (n) => n;
  if (typeof value === "bigint")
    num = (n) => BigInt(n);
  else if (isNaN(value) || !isFinite(value))
    return stringifyNumber(node);
  let sign = "";
  if (value < 0) {
    sign = "-";
    value *= num(-1);
  }
  const _60 = num(60);
  const parts = [value % _60];
  if (value < 60) {
    parts.unshift(0);
  } else {
    value = (value - parts[0]) / _60;
    parts.unshift(value % _60);
    if (value >= 60) {
      value = (value - parts[0]) / _60;
      parts.unshift(value);
    }
  }
  return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime = {
  identify: (value) => typeof value === "bigint" || Number.isInteger(value),
  default: true,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
  stringify: stringifySexagesimal
};
var floatTime = {
  identify: (value) => typeof value === "number",
  default: true,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (str) => parseSexagesimal(str, false),
  stringify: stringifySexagesimal
};
var timestamp = {
  identify: (value) => value instanceof Date,
  default: true,
  tag: "tag:yaml.org,2002:timestamp",
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})" + "(?:" + "(?:t|T|[ \\t]+)" + "([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)" + "(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?" + ")?$"),
  resolve(str) {
    const match = str.match(timestamp.test);
    if (!match)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, year, month, day, hour, minute, second] = match.map(Number);
    const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
    let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
    const tz = match[8];
    if (tz && tz !== "Z") {
      let d = parseSexagesimal(tz, false);
      if (Math.abs(d) < 30)
        d *= 60;
      date -= 60000 * d;
    }
    return new Date(date);
  },
  stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
};

// node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema3 = [
  map,
  seq,
  string,
  nullTag,
  trueTag,
  falseTag,
  intBin,
  intOct2,
  int2,
  intHex2,
  floatNaN2,
  floatExp2,
  float2,
  binary,
  merge,
  omap,
  pairs,
  set,
  intTime,
  floatTime,
  timestamp
];

// node_modules/yaml/browser/dist/schema/tags.js
var schemas = new Map([
  ["core", schema],
  ["failsafe", [map, seq, string]],
  ["json", schema2],
  ["yaml11", schema3],
  ["yaml-1.1", schema3]
]);
var tagsByName = {
  binary,
  bool: boolTag,
  float,
  floatExp,
  floatNaN,
  floatTime,
  int,
  intHex,
  intOct,
  intTime,
  map,
  merge,
  null: nullTag,
  omap,
  pairs,
  seq,
  set,
  timestamp
};
var coreKnownTags = {
  "tag:yaml.org,2002:binary": binary,
  "tag:yaml.org,2002:merge": merge,
  "tag:yaml.org,2002:omap": omap,
  "tag:yaml.org,2002:pairs": pairs,
  "tag:yaml.org,2002:set": set,
  "tag:yaml.org,2002:timestamp": timestamp
};
function getTags(customTags, schemaName, addMergeTag) {
  const schemaTags = schemas.get(schemaName);
  if (schemaTags && !customTags) {
    return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
  }
  let tags = schemaTags;
  if (!tags) {
    if (Array.isArray(customTags))
      tags = [];
    else {
      const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
    }
  }
  if (Array.isArray(customTags)) {
    for (const tag of customTags)
      tags = tags.concat(tag);
  } else if (typeof customTags === "function") {
    tags = customTags(tags.slice());
  }
  if (addMergeTag)
    tags = tags.concat(merge);
  return tags.reduce((tags, tag) => {
    const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
    if (!tagObj) {
      const tagName = JSON.stringify(tag);
      const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
      throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
    }
    if (!tags.includes(tagObj))
      tags.push(tagObj);
    return tags;
  }, []);
}

// node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;

class Schema {
  constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
    this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
    this.name = typeof schema === "string" && schema || "core";
    this.knownTags = resolveKnownTags ? coreKnownTags : {};
    this.tags = getTags(customTags, this.name, merge);
    this.toStringOptions = toStringDefaults ?? null;
    Object.defineProperty(this, MAP, { value: map });
    Object.defineProperty(this, SCALAR, { value: string });
    Object.defineProperty(this, SEQ, { value: seq });
    this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
  }
  clone() {
    const copy = Object.create(Schema.prototype, Object.getOwnPropertyDescriptors(this));
    copy.tags = this.tags.slice();
    return copy;
  }
}

// node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
  const lines = [];
  let hasDirectives = options.directives === true;
  if (options.directives !== false && doc.directives) {
    const dir = doc.directives.toString(doc);
    if (dir) {
      lines.push(dir);
      hasDirectives = true;
    } else if (doc.directives.docStart)
      hasDirectives = true;
  }
  if (hasDirectives)
    lines.push("---");
  const ctx = createStringifyContext(doc, options);
  const { commentString } = ctx.options;
  if (doc.commentBefore) {
    if (lines.length !== 1)
      lines.unshift("");
    const cs = commentString(doc.commentBefore);
    lines.unshift(indentComment(cs, ""));
  }
  let chompKeep = false;
  let contentComment = null;
  if (doc.contents) {
    if (isNode(doc.contents)) {
      if (doc.contents.spaceBefore && hasDirectives)
        lines.push("");
      if (doc.contents.commentBefore) {
        const cs = commentString(doc.contents.commentBefore);
        lines.push(indentComment(cs, ""));
      }
      ctx.forceBlockIndent = !!doc.comment;
      contentComment = doc.contents.comment;
    }
    const onChompKeep = contentComment ? undefined : () => chompKeep = true;
    let body = stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
    if (contentComment)
      body += lineComment(body, "", commentString(contentComment));
    if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
      lines[lines.length - 1] = `--- ${body}`;
    } else
      lines.push(body);
  } else {
    lines.push(stringify(doc.contents, ctx));
  }
  if (doc.directives?.docEnd) {
    if (doc.comment) {
      const cs = commentString(doc.comment);
      if (cs.includes(`
`)) {
        lines.push("...");
        lines.push(indentComment(cs, ""));
      } else {
        lines.push(`... ${cs}`);
      }
    } else {
      lines.push("...");
    }
  } else {
    let dc = doc.comment;
    if (dc && chompKeep)
      dc = dc.replace(/^\n+/, "");
    if (dc) {
      if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
        lines.push("");
      lines.push(indentComment(commentString(dc), ""));
    }
  }
  return lines.join(`
`) + `
`;
}

// node_modules/yaml/browser/dist/doc/Document.js
class Document {
  constructor(value, replacer, options) {
    this.commentBefore = null;
    this.comment = null;
    this.errors = [];
    this.warnings = [];
    Object.defineProperty(this, NODE_TYPE, { value: DOC });
    let _replacer = null;
    if (typeof replacer === "function" || Array.isArray(replacer)) {
      _replacer = replacer;
    } else if (options === undefined && replacer) {
      options = replacer;
      replacer = undefined;
    }
    const opt = Object.assign({
      intAsBigInt: false,
      keepSourceTokens: false,
      logLevel: "warn",
      prettyErrors: true,
      strict: true,
      stringKeys: false,
      uniqueKeys: true,
      version: "1.2"
    }, options);
    this.options = opt;
    let { version } = opt;
    if (options?._directives) {
      this.directives = options._directives.atDocument();
      if (this.directives.yaml.explicit)
        version = this.directives.yaml.version;
    } else
      this.directives = new Directives({ version });
    this.setSchema(version, options);
    this.contents = value === undefined ? null : this.createNode(value, _replacer, options);
  }
  clone() {
    const copy = Object.create(Document.prototype, {
      [NODE_TYPE]: { value: DOC }
    });
    copy.commentBefore = this.commentBefore;
    copy.comment = this.comment;
    copy.errors = this.errors.slice();
    copy.warnings = this.warnings.slice();
    copy.options = Object.assign({}, this.options);
    if (this.directives)
      copy.directives = this.directives.clone();
    copy.schema = this.schema.clone();
    copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
    if (this.range)
      copy.range = this.range.slice();
    return copy;
  }
  add(value) {
    if (assertCollection(this.contents))
      this.contents.add(value);
  }
  addIn(path, value) {
    if (assertCollection(this.contents))
      this.contents.addIn(path, value);
  }
  createAlias(node, name) {
    if (!node.anchor) {
      const prev = anchorNames(this);
      node.anchor = !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
    }
    return new Alias(node.anchor);
  }
  createNode(value, replacer, options) {
    let _replacer = undefined;
    if (typeof replacer === "function") {
      value = replacer.call({ "": value }, "", value);
      _replacer = replacer;
    } else if (Array.isArray(replacer)) {
      const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
      const asStr = replacer.filter(keyToStr).map(String);
      if (asStr.length > 0)
        replacer = replacer.concat(asStr);
      _replacer = replacer;
    } else if (options === undefined && replacer) {
      options = replacer;
      replacer = undefined;
    }
    const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
    const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(this, anchorPrefix || "a");
    const ctx = {
      aliasDuplicateObjects: aliasDuplicateObjects ?? true,
      keepUndefined: keepUndefined ?? false,
      onAnchor,
      onTagObj,
      replacer: _replacer,
      schema: this.schema,
      sourceObjects
    };
    const node = createNode(value, tag, ctx);
    if (flow && isCollection(node))
      node.flow = true;
    setAnchors();
    return node;
  }
  createPair(key, value, options = {}) {
    const k = this.createNode(key, null, options);
    const v = this.createNode(value, null, options);
    return new Pair(k, v);
  }
  delete(key) {
    return assertCollection(this.contents) ? this.contents.delete(key) : false;
  }
  deleteIn(path) {
    if (isEmptyPath(path)) {
      if (this.contents == null)
        return false;
      this.contents = null;
      return true;
    }
    return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
  }
  get(key, keepScalar) {
    return isCollection(this.contents) ? this.contents.get(key, keepScalar) : undefined;
  }
  getIn(path, keepScalar) {
    if (isEmptyPath(path))
      return !keepScalar && isScalar(this.contents) ? this.contents.value : this.contents;
    return isCollection(this.contents) ? this.contents.getIn(path, keepScalar) : undefined;
  }
  has(key) {
    return isCollection(this.contents) ? this.contents.has(key) : false;
  }
  hasIn(path) {
    if (isEmptyPath(path))
      return this.contents !== undefined;
    return isCollection(this.contents) ? this.contents.hasIn(path) : false;
  }
  set(key, value) {
    if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, [key], value);
    } else if (assertCollection(this.contents)) {
      this.contents.set(key, value);
    }
  }
  setIn(path, value) {
    if (isEmptyPath(path)) {
      this.contents = value;
    } else if (this.contents == null) {
      this.contents = collectionFromPath(this.schema, Array.from(path), value);
    } else if (assertCollection(this.contents)) {
      this.contents.setIn(path, value);
    }
  }
  setSchema(version, options = {}) {
    if (typeof version === "number")
      version = String(version);
    let opt;
    switch (version) {
      case "1.1":
        if (this.directives)
          this.directives.yaml.version = "1.1";
        else
          this.directives = new Directives({ version: "1.1" });
        opt = { resolveKnownTags: false, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        if (this.directives)
          this.directives.yaml.version = version;
        else
          this.directives = new Directives({ version });
        opt = { resolveKnownTags: true, schema: "core" };
        break;
      case null:
        if (this.directives)
          delete this.directives;
        opt = null;
        break;
      default: {
        const sv = JSON.stringify(version);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
      }
    }
    if (options.schema instanceof Object)
      this.schema = options.schema;
    else if (opt)
      this.schema = new Schema(Object.assign(opt, options));
    else
      throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
  }
  toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
    const ctx = {
      anchors: new Map,
      doc: this,
      keep: !json,
      mapAsMap: mapAsMap === true,
      mapKeyWarned: false,
      maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
    };
    const res = toJS(this.contents, jsonArg ?? "", ctx);
    if (typeof onAnchor === "function")
      for (const { count, res } of ctx.anchors.values())
        onAnchor(res, count);
    return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
  }
  toJSON(jsonArg, onAnchor) {
    return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
  }
  toString(options = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
      const s = JSON.stringify(options.indent);
      throw new Error(`"indent" option must be a positive integer, not ${s}`);
    }
    return stringifyDocument(this, options);
  }
}
function assertCollection(contents) {
  if (isCollection(contents))
    return true;
  throw new Error("Expected a YAML collection as document contents");
}

// node_modules/yaml/browser/dist/errors.js
class YAMLError extends Error {
  constructor(name, pos, code, message) {
    super();
    this.name = name;
    this.code = code;
    this.message = message;
    this.pos = pos;
  }
}

class YAMLParseError extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLParseError", pos, code, message);
  }
}

class YAMLWarning extends YAMLError {
  constructor(pos, code, message) {
    super("YAMLWarning", pos, code, message);
  }
}
var prettifyError = (src, lc) => (error) => {
  if (error.pos[0] === -1)
    return;
  error.linePos = error.pos.map((pos) => lc.linePos(pos));
  const { line, col } = error.linePos[0];
  error.message += ` at line ${line}, column ${col}`;
  let ci = col - 1;
  let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
  if (ci >= 60 && lineStr.length > 80) {
    const trimStart = Math.min(ci - 39, lineStr.length - 79);
    lineStr = "\u2026" + lineStr.substring(trimStart);
    ci -= trimStart - 1;
  }
  if (lineStr.length > 80)
    lineStr = lineStr.substring(0, 79) + "\u2026";
  if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
    let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
    if (prev.length > 80)
      prev = prev.substring(0, 79) + `\u2026
`;
    lineStr = prev + lineStr;
  }
  if (/[^ ]/.test(lineStr)) {
    let count = 1;
    const end = error.linePos[1];
    if (end?.line === line && end.col > col) {
      count = Math.max(1, Math.min(end.col - col, 80 - ci));
    }
    const pointer = " ".repeat(ci) + "^".repeat(count);
    error.message += `:

${lineStr}
${pointer}
`;
  }
};

// node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
  let spaceBefore = false;
  let atNewline = startOnNewline;
  let hasSpace = startOnNewline;
  let comment = "";
  let commentSep = "";
  let hasNewline = false;
  let reqSpace = false;
  let tab = null;
  let anchor = null;
  let tag = null;
  let newlineAfterProp = null;
  let comma = null;
  let found = null;
  let start = null;
  for (const token of tokens) {
    if (reqSpace) {
      if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
        onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      reqSpace = false;
    }
    if (tab) {
      if (atNewline && token.type !== "comment" && token.type !== "newline") {
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      }
      tab = null;
    }
    switch (token.type) {
      case "space":
        if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("\t")) {
          tab = token;
        }
        hasSpace = true;
        break;
      case "comment": {
        if (!hasSpace)
          onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const cb = token.source.substring(1) || " ";
        if (!comment)
          comment = cb;
        else
          comment += commentSep + cb;
        commentSep = "";
        atNewline = false;
        break;
      }
      case "newline":
        if (atNewline) {
          if (comment)
            comment += token.source;
          else if (!found || indicator !== "seq-item-ind")
            spaceBefore = true;
        } else
          commentSep += token.source;
        atNewline = true;
        hasNewline = true;
        if (anchor || tag)
          newlineAfterProp = token;
        hasSpace = true;
        break;
      case "anchor":
        if (anchor)
          onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
        if (token.source.endsWith(":"))
          onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
        anchor = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      case "tag": {
        if (tag)
          onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
        tag = token;
        start ?? (start = token.offset);
        atNewline = false;
        hasSpace = false;
        reqSpace = true;
        break;
      }
      case indicator:
        if (anchor || tag)
          onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
        if (found)
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
        found = token;
        atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
        hasSpace = false;
        break;
      case "comma":
        if (flow) {
          if (comma)
            onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
          comma = token;
          atNewline = false;
          hasSpace = false;
          break;
        }
      default:
        onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
        atNewline = false;
        hasSpace = false;
    }
  }
  const last = tokens[tokens.length - 1];
  const end = last ? last.offset + last.source.length : offset;
  if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
    onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
  }
  if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
    onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
  return {
    comma,
    found,
    spaceBefore,
    comment,
    hasNewline,
    anchor,
    tag,
    newlineAfterProp,
    end,
    start: start ?? end
  };
}

// node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
  if (!key)
    return null;
  switch (key.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (key.source.includes(`
`))
        return true;
      if (key.end) {
        for (const st of key.end)
          if (st.type === "newline")
            return true;
      }
      return false;
    case "flow-collection":
      for (const it of key.items) {
        for (const st of it.start)
          if (st.type === "newline")
            return true;
        if (it.sep) {
          for (const st of it.sep)
            if (st.type === "newline")
              return true;
        }
        if (containsNewline(it.key) || containsNewline(it.value))
          return true;
      }
      return false;
    default:
      return true;
  }
}

// node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent, fc, onError) {
  if (fc?.type === "flow-collection") {
    const end = fc.end[0];
    if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) {
      const msg = "Flow end indicator should be more indented than parent";
      onError(end, "BAD_INDENT", msg, true);
    }
  }
}

// node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
  const { uniqueKeys } = ctx.options;
  if (uniqueKeys === false)
    return false;
  const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar(a) && isScalar(b) && a.value === b.value;
  return items.some((pair) => isEqual(pair.key, search));
}

// node_modules/yaml/browser/dist/compose/resolve-block-map.js
var startColMsg = "All mapping items must start at the same column";
function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLMap;
  const map = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  let offset = bm.offset;
  let commentEnd = null;
  for (const collItem of bm.items) {
    const { start, key, sep, value } = collItem;
    const keyProps = resolveProps(start, {
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: bm.indent,
      startOnNewline: true
    });
    const implicitKey = !keyProps.found;
    if (implicitKey) {
      if (key) {
        if (key.type === "block-seq")
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
        else if ("indent" in key && key.indent !== bm.indent)
          onError(offset, "BAD_INDENT", startColMsg);
      }
      if (!keyProps.anchor && !keyProps.tag && !sep) {
        commentEnd = keyProps.end;
        if (keyProps.comment) {
          if (map.comment)
            map.comment += `
` + keyProps.comment;
          else
            map.comment = keyProps.comment;
        }
        continue;
      }
      if (keyProps.newlineAfterProp || containsNewline(key)) {
        onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
      }
    } else if (keyProps.found?.indent !== bm.indent) {
      onError(offset, "BAD_INDENT", startColMsg);
    }
    ctx.atKey = true;
    const keyStart = keyProps.end;
    const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bm.indent, key, onError);
    ctx.atKey = false;
    if (mapIncludes(ctx, map.items, keyNode))
      onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
    const valueProps = resolveProps(sep ?? [], {
      indicator: "map-value-ind",
      next: value,
      offset: keyNode.range[2],
      onError,
      parentIndent: bm.indent,
      startOnNewline: !key || key.type === "block-scalar"
    });
    offset = valueProps.end;
    if (valueProps.found) {
      if (implicitKey) {
        if (value?.type === "block-map" && !valueProps.hasNewline)
          onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
        if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
          onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
      }
      const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
      if (ctx.schema.compat)
        flowIndentCheck(bm.indent, value, onError);
      offset = valueNode.range[2];
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map.items.push(pair);
    } else {
      if (implicitKey)
        onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
      if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += `
` + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      map.items.push(pair);
    }
  }
  if (commentEnd && commentEnd < offset)
    onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
  map.range = [bm.offset, offset, commentEnd ?? offset];
  return map;
}

// node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
  const NodeClass = tag?.nodeClass ?? YAMLSeq;
  const seq = new NodeClass(ctx.schema);
  if (ctx.atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = bs.offset;
  let commentEnd = null;
  for (const { start, value } of bs.items) {
    const props = resolveProps(start, {
      indicator: "seq-item-ind",
      next: value,
      offset,
      onError,
      parentIndent: bs.indent,
      startOnNewline: true
    });
    if (!props.found) {
      if (props.anchor || props.tag || value) {
        if (value?.type === "block-seq")
          onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
        else
          onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
      } else {
        commentEnd = props.end;
        if (props.comment)
          seq.comment = props.comment;
        continue;
      }
    }
    const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
    if (ctx.schema.compat)
      flowIndentCheck(bs.indent, value, onError);
    offset = node.range[2];
    seq.items.push(node);
  }
  seq.range = [bs.offset, offset, commentEnd ?? offset];
  return seq;
}

// node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
  let comment = "";
  if (end) {
    let hasSpace = false;
    let sep = "";
    for (const token of end) {
      const { source, type } = token;
      switch (type) {
        case "space":
          hasSpace = true;
          break;
        case "comment": {
          if (reqSpace && !hasSpace)
            onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const cb = source.substring(1) || " ";
          if (!comment)
            comment = cb;
          else
            comment += sep + cb;
          sep = "";
          break;
        }
        case "newline":
          if (comment)
            sep += source;
          hasSpace = true;
          break;
        default:
          onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
      }
      offset += source.length;
    }
  }
  return { comment, offset };
}

// node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
var blockMsg = "Block collections are not allowed within flow collections";
var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
  const isMap = fc.start.source === "{";
  const fcName = isMap ? "flow map" : "flow sequence";
  const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap : YAMLSeq);
  const coll = new NodeClass(ctx.schema);
  coll.flow = true;
  const atRoot = ctx.atRoot;
  if (atRoot)
    ctx.atRoot = false;
  if (ctx.atKey)
    ctx.atKey = false;
  let offset = fc.offset + fc.start.source.length;
  for (let i = 0;i < fc.items.length; ++i) {
    const collItem = fc.items[i];
    const { start, key, sep, value } = collItem;
    const props = resolveProps(start, {
      flow: fcName,
      indicator: "explicit-key-ind",
      next: key ?? sep?.[0],
      offset,
      onError,
      parentIndent: fc.indent,
      startOnNewline: false
    });
    if (!props.found) {
      if (!props.anchor && !props.tag && !sep && !value) {
        if (i === 0 && props.comma)
          onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        else if (i < fc.items.length - 1)
          onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
        if (props.comment) {
          if (coll.comment)
            coll.comment += `
` + props.comment;
          else
            coll.comment = props.comment;
        }
        offset = props.end;
        continue;
      }
      if (!isMap && ctx.options.strict && containsNewline(key))
        onError(key, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
    }
    if (i === 0) {
      if (props.comma)
        onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
    } else {
      if (!props.comma)
        onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
      if (props.comment) {
        let prevItemComment = "";
        loop:
          for (const st of start) {
            switch (st.type) {
              case "comma":
              case "space":
                break;
              case "comment":
                prevItemComment = st.source.substring(1);
                break loop;
              default:
                break loop;
            }
          }
        if (prevItemComment) {
          let prev = coll.items[coll.items.length - 1];
          if (isPair(prev))
            prev = prev.value ?? prev.key;
          if (prev.comment)
            prev.comment += `
` + prevItemComment;
          else
            prev.comment = prevItemComment;
          props.comment = props.comment.substring(prevItemComment.length + 1);
        }
      }
    }
    if (!isMap && !sep && !props.found) {
      const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
      coll.items.push(valueNode);
      offset = valueNode.range[2];
      if (isBlock(value))
        onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
    } else {
      ctx.atKey = true;
      const keyStart = props.end;
      const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
      if (isBlock(key))
        onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
      ctx.atKey = false;
      const valueProps = resolveProps(sep ?? [], {
        flow: fcName,
        indicator: "map-value-ind",
        next: value,
        offset: keyNode.range[2],
        onError,
        parentIndent: fc.indent,
        startOnNewline: false
      });
      if (valueProps.found) {
        if (!isMap && !props.found && ctx.options.strict) {
          if (sep)
            for (const st of sep) {
              if (st === valueProps.found)
                break;
              if (st.type === "newline") {
                onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          if (props.start < valueProps.found.offset - 1024)
            onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else if (value) {
        if ("source" in value && value.source?.[0] === ":")
          onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
        else
          onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
      }
      const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
      if (valueNode) {
        if (isBlock(value))
          onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
      } else if (valueProps.comment) {
        if (keyNode.comment)
          keyNode.comment += `
` + valueProps.comment;
        else
          keyNode.comment = valueProps.comment;
      }
      const pair = new Pair(keyNode, valueNode);
      if (ctx.options.keepSourceTokens)
        pair.srcToken = collItem;
      if (isMap) {
        const map = coll;
        if (mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        map.items.push(pair);
      } else {
        const map = new YAMLMap(ctx.schema);
        map.flow = true;
        map.items.push(pair);
        const endRange = (valueNode ?? keyNode).range;
        map.range = [keyNode.range[0], endRange[1], endRange[2]];
        coll.items.push(map);
      }
      offset = valueNode ? valueNode.range[2] : valueProps.end;
    }
  }
  const expectedEnd = isMap ? "}" : "]";
  const [ce, ...ee] = fc.end;
  let cePos = offset;
  if (ce?.source === expectedEnd)
    cePos = ce.offset + ce.source.length;
  else {
    const name = fcName[0].toUpperCase() + fcName.substring(1);
    const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
    onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
    if (ce && ce.source.length !== 1)
      ee.unshift(ce);
  }
  if (ee.length > 0) {
    const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
    if (end.comment) {
      if (coll.comment)
        coll.comment += `
` + end.comment;
      else
        coll.comment = end.comment;
    }
    coll.range = [fc.offset, cePos, end.offset];
  } else {
    coll.range = [fc.offset, cePos, cePos];
  }
  return coll;
}

// node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN, ctx, token, onError, tagName, tag) {
  const coll = token.type === "block-map" ? resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection(CN, ctx, token, onError, tag);
  const Coll = coll.constructor;
  if (tagName === "!" || tagName === Coll.tagName) {
    coll.tag = Coll.tagName;
    return coll;
  }
  if (tagName)
    coll.tag = tagName;
  return coll;
}
function composeCollection(CN, ctx, token, props, onError) {
  const tagToken = props.tag;
  const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
  if (token.type === "block-seq") {
    const { anchor, newlineAfterProp: nl } = props;
    const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
    if (lastProp && (!nl || nl.offset < lastProp.offset)) {
      const message = "Missing newline after block sequence props";
      onError(lastProp, "MISSING_CHAR", message);
    }
  }
  const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
  if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") {
    return resolveCollection(CN, ctx, token, onError, tagName);
  }
  let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
  if (!tag) {
    const kt = ctx.schema.knownTags[tagName];
    if (kt?.collection === expType) {
      ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
      tag = kt;
    } else {
      if (kt) {
        onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
      } else {
        onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
      }
      return resolveCollection(CN, ctx, token, onError, tagName);
    }
  }
  const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
  const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
  const node = isNode(res) ? res : new Scalar(res);
  node.range = coll.range;
  node.tag = tagName;
  if (tag?.format)
    node.format = tag.format;
  return node;
}

// node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
  const start = scalar.offset;
  const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
  if (!header)
    return { value: "", type: null, comment: "", range: [start, start, start] };
  const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
  const lines = scalar.source ? splitLines(scalar.source) : [];
  let chompStart = lines.length;
  for (let i = lines.length - 1;i >= 0; --i) {
    const content = lines[i][1];
    if (content === "" || content === "\r")
      chompStart = i;
    else
      break;
  }
  if (chompStart === 0) {
    const value = header.chomp === "+" && lines.length > 0 ? `
`.repeat(Math.max(1, lines.length - 1)) : "";
    let end = start + header.length;
    if (scalar.source)
      end += scalar.source.length;
    return { value, type, comment: header.comment, range: [start, end, end] };
  }
  let trimIndent = scalar.indent + header.indent;
  let offset = scalar.offset + header.length;
  let contentStart = 0;
  for (let i = 0;i < chompStart; ++i) {
    const [indent, content] = lines[i];
    if (content === "" || content === "\r") {
      if (header.indent === 0 && indent.length > trimIndent)
        trimIndent = indent.length;
    } else {
      if (indent.length < trimIndent) {
        const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
        onError(offset + indent.length, "MISSING_CHAR", message);
      }
      if (header.indent === 0)
        trimIndent = indent.length;
      contentStart = i;
      if (trimIndent === 0 && !ctx.atRoot) {
        const message = "Block scalar values in collections must be indented";
        onError(offset, "BAD_INDENT", message);
      }
      break;
    }
    offset += indent.length + content.length + 1;
  }
  for (let i = lines.length - 1;i >= chompStart; --i) {
    if (lines[i][0].length > trimIndent)
      chompStart = i + 1;
  }
  let value = "";
  let sep = "";
  let prevMoreIndented = false;
  for (let i = 0;i < contentStart; ++i)
    value += lines[i][0].slice(trimIndent) + `
`;
  for (let i = contentStart;i < chompStart; ++i) {
    let [indent, content] = lines[i];
    offset += indent.length + content.length + 1;
    const crlf = content[content.length - 1] === "\r";
    if (crlf)
      content = content.slice(0, -1);
    if (content && indent.length < trimIndent) {
      const src = header.indent ? "explicit indentation indicator" : "first line";
      const message = `Block scalar lines must not be less indented than their ${src}`;
      onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
      indent = "";
    }
    if (type === Scalar.BLOCK_LITERAL) {
      value += sep + indent.slice(trimIndent) + content;
      sep = `
`;
    } else if (indent.length > trimIndent || content[0] === "\t") {
      if (sep === " ")
        sep = `
`;
      else if (!prevMoreIndented && sep === `
`)
        sep = `

`;
      value += sep + indent.slice(trimIndent) + content;
      sep = `
`;
      prevMoreIndented = true;
    } else if (content === "") {
      if (sep === `
`)
        value += `
`;
      else
        sep = `
`;
    } else {
      value += sep + content;
      sep = " ";
      prevMoreIndented = false;
    }
  }
  switch (header.chomp) {
    case "-":
      break;
    case "+":
      for (let i = chompStart;i < lines.length; ++i)
        value += `
` + lines[i][0].slice(trimIndent);
      if (value[value.length - 1] !== `
`)
        value += `
`;
      break;
    default:
      value += `
`;
  }
  const end = start + header.length + scalar.source.length;
  return { value, type, comment: header.comment, range: [start, end, end] };
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
  if (props[0].type !== "block-scalar-header") {
    onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
    return null;
  }
  const { source } = props[0];
  const mode = source[0];
  let indent = 0;
  let chomp = "";
  let error = -1;
  for (let i = 1;i < source.length; ++i) {
    const ch = source[i];
    if (!chomp && (ch === "-" || ch === "+"))
      chomp = ch;
    else {
      const n = Number(ch);
      if (!indent && n)
        indent = n;
      else if (error === -1)
        error = offset + i;
    }
  }
  if (error !== -1)
    onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
  let hasSpace = false;
  let comment = "";
  let length = source.length;
  for (let i = 1;i < props.length; ++i) {
    const token = props[i];
    switch (token.type) {
      case "space":
        hasSpace = true;
      case "newline":
        length += token.source.length;
        break;
      case "comment":
        if (strict && !hasSpace) {
          const message = "Comments must be separated from other tokens by white space characters";
          onError(token, "MISSING_CHAR", message);
        }
        length += token.source.length;
        comment = token.source.substring(1);
        break;
      case "error":
        onError(token, "UNEXPECTED_TOKEN", token.message);
        length += token.source.length;
        break;
      default: {
        const message = `Unexpected token in block scalar header: ${token.type}`;
        onError(token, "UNEXPECTED_TOKEN", message);
        const ts = token.source;
        if (ts && typeof ts === "string")
          length += ts.length;
      }
    }
  }
  return { mode, indent, chomp, comment, length };
}
function splitLines(source) {
  const split = source.split(/\n( *)/);
  const first = split[0];
  const m = first.match(/^( *)/);
  const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
  const lines = [line0];
  for (let i = 1;i < split.length; i += 2)
    lines.push([split[i], split[i + 1]]);
  return lines;
}

// node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
  const { offset, type, source, end } = scalar;
  let _type;
  let value;
  const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
  switch (type) {
    case "scalar":
      _type = Scalar.PLAIN;
      value = plainValue(source, _onError);
      break;
    case "single-quoted-scalar":
      _type = Scalar.QUOTE_SINGLE;
      value = singleQuotedValue(source, _onError);
      break;
    case "double-quoted-scalar":
      _type = Scalar.QUOTE_DOUBLE;
      value = doubleQuotedValue(source, _onError);
      break;
    default:
      onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
      return {
        value: "",
        type: null,
        comment: "",
        range: [offset, offset + source.length, offset + source.length]
      };
  }
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, strict, onError);
  return {
    value,
    type: _type,
    comment: re.comment,
    range: [offset, valueEnd, re.offset]
  };
}
function plainValue(source, onError) {
  let badChar = "";
  switch (source[0]) {
    case "\t":
      badChar = "a tab character";
      break;
    case ",":
      badChar = "flow indicator character ,";
      break;
    case "%":
      badChar = "directive indicator character %";
      break;
    case "|":
    case ">": {
      badChar = `block scalar indicator ${source[0]}`;
      break;
    }
    case "@":
    case "`": {
      badChar = `reserved character ${source[0]}`;
      break;
    }
  }
  if (badChar)
    onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
  return foldLines(source);
}
function singleQuotedValue(source, onError) {
  if (source[source.length - 1] !== "'" || source.length === 1)
    onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
  return foldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function foldLines(source) {
  let first, line;
  try {
    first = new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`, "sy");
    line = new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`, "sy");
  } catch {
    first = /(.*?)[ \t]*\r?\n/sy;
    line = /[ \t]*(.*?)[ \t]*\r?\n/sy;
  }
  let match = first.exec(source);
  if (!match)
    return source;
  let res = match[1];
  let sep = " ";
  let pos = first.lastIndex;
  line.lastIndex = pos;
  while (match = line.exec(source)) {
    if (match[1] === "") {
      if (sep === `
`)
        res += sep;
      else
        sep = `
`;
    } else {
      res += sep + match[1];
      sep = " ";
    }
    pos = line.lastIndex;
  }
  const last = /[ \t]*(.*)/sy;
  last.lastIndex = pos;
  match = last.exec(source);
  return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
  let res = "";
  for (let i = 1;i < source.length - 1; ++i) {
    const ch = source[i];
    if (ch === "\r" && source[i + 1] === `
`)
      continue;
    if (ch === `
`) {
      const { fold, offset } = foldNewline(source, i);
      res += fold;
      i = offset;
    } else if (ch === "\\") {
      let next = source[++i];
      const cc = escapeCodes[next];
      if (cc)
        res += cc;
      else if (next === `
`) {
        next = source[i + 1];
        while (next === " " || next === "\t")
          next = source[++i + 1];
      } else if (next === "\r" && source[i + 1] === `
`) {
        next = source[++i + 1];
        while (next === " " || next === "\t")
          next = source[++i + 1];
      } else if (next === "x" || next === "u" || next === "U") {
        const length = { x: 2, u: 4, U: 8 }[next];
        res += parseCharCode(source, i + 1, length, onError);
        i += length;
      } else {
        const raw = source.substr(i - 1, 2);
        onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        res += raw;
      }
    } else if (ch === " " || ch === "\t") {
      const wsStart = i;
      let next = source[i + 1];
      while (next === " " || next === "\t")
        next = source[++i + 1];
      if (next !== `
` && !(next === "\r" && source[i + 2] === `
`))
        res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
    } else {
      res += ch;
    }
  }
  if (source[source.length - 1] !== '"' || source.length === 1)
    onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
  return res;
}
function foldNewline(source, offset) {
  let fold = "";
  let ch = source[offset + 1];
  while (ch === " " || ch === "\t" || ch === `
` || ch === "\r") {
    if (ch === "\r" && source[offset + 2] !== `
`)
      break;
    if (ch === `
`)
      fold += `
`;
    offset += 1;
    ch = source[offset + 1];
  }
  if (!fold)
    fold = " ";
  return { fold, offset };
}
var escapeCodes = {
  "0": "\x00",
  a: "\x07",
  b: "\b",
  e: "\x1B",
  f: "\f",
  n: `
`,
  r: "\r",
  t: "\t",
  v: "\v",
  N: "\x85",
  _: "\xA0",
  L: "\u2028",
  P: "\u2029",
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "\t": "\t"
};
function parseCharCode(source, offset, length, onError) {
  const cc = source.substr(offset, length);
  const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
  const code = ok ? parseInt(cc, 16) : NaN;
  if (isNaN(code)) {
    const raw = source.substr(offset - 2, length + 2);
    onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
    return raw;
  }
  return String.fromCodePoint(code);
}

// node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
  const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
  const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
  let tag;
  if (ctx.options.stringKeys && ctx.atKey) {
    tag = ctx.schema[SCALAR];
  } else if (tagName)
    tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
  else if (token.type === "scalar")
    tag = findScalarTagByTest(ctx, value, token, onError);
  else
    tag = ctx.schema[SCALAR];
  let scalar;
  try {
    const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
    scalar = isScalar(res) ? res : new Scalar(res);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
    scalar = new Scalar(value);
  }
  scalar.range = range;
  scalar.source = value;
  if (type)
    scalar.type = type;
  if (tagName)
    scalar.tag = tagName;
  if (tag.format)
    scalar.format = tag.format;
  if (comment)
    scalar.comment = comment;
  return scalar;
}
function findScalarTagByName(schema, value, tagName, tagToken, onError) {
  if (tagName === "!")
    return schema[SCALAR];
  const matchWithTest = [];
  for (const tag of schema.tags) {
    if (!tag.collection && tag.tag === tagName) {
      if (tag.default && tag.test)
        matchWithTest.push(tag);
      else
        return tag;
    }
  }
  for (const tag of matchWithTest)
    if (tag.test?.test(value))
      return tag;
  const kt = schema.knownTags[tagName];
  if (kt && !kt.collection) {
    schema.tags.push(Object.assign({}, kt, { default: false, test: undefined }));
    return kt;
  }
  onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
  return schema[SCALAR];
}
function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
  const tag = schema.tags.find((tag) => (tag.default === true || atKey && tag.default === "key") && tag.test?.test(value)) || schema[SCALAR];
  if (schema.compat) {
    const compat = schema.compat.find((tag) => tag.default && tag.test?.test(value)) ?? schema[SCALAR];
    if (tag.tag !== compat.tag) {
      const ts = directives.tagString(tag.tag);
      const cs = directives.tagString(compat.tag);
      const msg = `Value may be parsed as either ${ts} or ${cs}`;
      onError(token, "TAG_RESOLVE_FAILED", msg, true);
    }
  }
  return tag;
}

// node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
  if (before) {
    pos ?? (pos = before.length);
    for (let i = pos - 1;i >= 0; --i) {
      let st = before[i];
      switch (st.type) {
        case "space":
        case "comment":
        case "newline":
          offset -= st.source.length;
          continue;
      }
      st = before[++i];
      while (st?.type === "space") {
        offset += st.source.length;
        st = before[++i];
      }
      break;
    }
  }
  return offset;
}

// node_modules/yaml/browser/dist/compose/compose-node.js
var CN = { composeNode, composeEmptyNode };
function composeNode(ctx, token, props, onError) {
  const atKey = ctx.atKey;
  const { spaceBefore, comment, anchor, tag } = props;
  let node;
  let isSrcToken = true;
  switch (token.type) {
    case "alias":
      node = composeAlias(ctx, token, onError);
      if (anchor || tag)
        onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      node = composeScalar(ctx, token, tag, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      node = composeCollection(CN, ctx, token, props, onError);
      if (anchor)
        node.anchor = anchor.source.substring(1);
      break;
    default: {
      const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
      onError(token, "UNEXPECTED_TOKEN", message);
      node = composeEmptyNode(ctx, token.offset, undefined, null, props, onError);
      isSrcToken = false;
    }
  }
  if (anchor && node.anchor === "")
    onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  if (atKey && ctx.options.stringKeys && (!isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
    const msg = "With stringKeys, all keys must be strings";
    onError(tag ?? token, "NON_STRING_KEY", msg);
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    if (token.type === "scalar" && token.source === "")
      node.comment = comment;
    else
      node.commentBefore = comment;
  }
  if (ctx.options.keepSourceTokens && isSrcToken)
    node.srcToken = token;
  return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
  const token = {
    type: "scalar",
    offset: emptyScalarPosition(offset, before, pos),
    indent: -1,
    source: ""
  };
  const node = composeScalar(ctx, token, tag, onError);
  if (anchor) {
    node.anchor = anchor.source.substring(1);
    if (node.anchor === "")
      onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
  }
  if (spaceBefore)
    node.spaceBefore = true;
  if (comment) {
    node.comment = comment;
    node.range[2] = end;
  }
  return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
  const alias = new Alias(source.substring(1));
  if (alias.source === "")
    onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
  if (alias.source.endsWith(":"))
    onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
  const valueEnd = offset + source.length;
  const re = resolveEnd(end, valueEnd, options.strict, onError);
  alias.range = [offset, valueEnd, re.offset];
  if (re.comment)
    alias.comment = re.comment;
  return alias;
}

// node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value, end }, onError) {
  const opts = Object.assign({ _directives: directives }, options);
  const doc = new Document(undefined, opts);
  const ctx = {
    atKey: false,
    atRoot: true,
    directives: doc.directives,
    options: doc.options,
    schema: doc.schema
  };
  const props = resolveProps(start, {
    indicator: "doc-start",
    next: value ?? end?.[0],
    offset,
    onError,
    parentIndent: 0,
    startOnNewline: true
  });
  if (props.found) {
    doc.directives.docStart = true;
    if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
      onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
  }
  doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
  const contentEnd = doc.contents.range[2];
  const re = resolveEnd(end, contentEnd, false, onError);
  if (re.comment)
    doc.comment = re.comment;
  doc.range = [offset, contentEnd, re.offset];
  return doc;
}

// node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
  if (typeof src === "number")
    return [src, src + 1];
  if (Array.isArray(src))
    return src.length === 2 ? src : [src[0], src[1]];
  const { offset, source } = src;
  return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
  let comment = "";
  let atComment = false;
  let afterEmptyLine = false;
  for (let i = 0;i < prelude.length; ++i) {
    const source = prelude[i];
    switch (source[0]) {
      case "#":
        comment += (comment === "" ? "" : afterEmptyLine ? `

` : `
`) + (source.substring(1) || " ");
        atComment = true;
        afterEmptyLine = false;
        break;
      case "%":
        if (prelude[i + 1]?.[0] !== "#")
          i += 1;
        atComment = false;
        break;
      default:
        if (!atComment)
          afterEmptyLine = true;
        atComment = false;
    }
  }
  return { comment, afterEmptyLine };
}

class Composer {
  constructor(options = {}) {
    this.doc = null;
    this.atDirectives = false;
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
    this.onError = (source, code, message, warning) => {
      const pos = getErrorPos(source);
      if (warning)
        this.warnings.push(new YAMLWarning(pos, code, message));
      else
        this.errors.push(new YAMLParseError(pos, code, message));
    };
    this.directives = new Directives({ version: options.version || "1.2" });
    this.options = options;
  }
  decorate(doc, afterDoc) {
    const { comment, afterEmptyLine } = parsePrelude(this.prelude);
    if (comment) {
      const dc = doc.contents;
      if (afterDoc) {
        doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
      } else if (afterEmptyLine || doc.directives.docStart || !dc) {
        doc.commentBefore = comment;
      } else if (isCollection(dc) && !dc.flow && dc.items.length > 0) {
        let it = dc.items[0];
        if (isPair(it))
          it = it.key;
        const cb = it.commentBefore;
        it.commentBefore = cb ? `${comment}
${cb}` : comment;
      } else {
        const cb = dc.commentBefore;
        dc.commentBefore = cb ? `${comment}
${cb}` : comment;
      }
    }
    if (afterDoc) {
      Array.prototype.push.apply(doc.errors, this.errors);
      Array.prototype.push.apply(doc.warnings, this.warnings);
    } else {
      doc.errors = this.errors;
      doc.warnings = this.warnings;
    }
    this.prelude = [];
    this.errors = [];
    this.warnings = [];
  }
  streamInfo() {
    return {
      comment: parsePrelude(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  *compose(tokens, forceDoc = false, endOffset = -1) {
    for (const token of tokens)
      yield* this.next(token);
    yield* this.end(forceDoc, endOffset);
  }
  *next(token) {
    switch (token.type) {
      case "directive":
        this.directives.add(token.source, (offset, message, warning) => {
          const pos = getErrorPos(token);
          pos[0] += offset;
          this.onError(pos, "BAD_DIRECTIVE", message, warning);
        });
        this.prelude.push(token.source);
        this.atDirectives = true;
        break;
      case "document": {
        const doc = composeDoc(this.options, this.directives, token, this.onError);
        if (this.atDirectives && !doc.directives.docStart)
          this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
        this.decorate(doc, false);
        if (this.doc)
          yield this.doc;
        this.doc = doc;
        this.atDirectives = false;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(token.source);
        break;
      case "error": {
        const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
        const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
        if (this.atDirectives || !this.doc)
          this.errors.push(error);
        else
          this.doc.errors.push(error);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const msg = "Unexpected doc-end without preceding document";
          this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg));
          break;
        }
        this.doc.directives.docEnd = true;
        const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
        this.decorate(this.doc, true);
        if (end.comment) {
          const dc = this.doc.comment;
          this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
        }
        this.doc.range[2] = end.offset;
        break;
      }
      default:
        this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
    }
  }
  *end(forceDoc = false, endOffset = -1) {
    if (this.doc) {
      this.decorate(this.doc, true);
      yield this.doc;
      this.doc = null;
    } else if (forceDoc) {
      const opts = Object.assign({ _directives: this.directives }, this.options);
      const doc = new Document(undefined, opts);
      if (this.atDirectives)
        this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
      doc.range = [0, endOffset, endOffset];
      this.decorate(doc, false);
      yield doc;
    }
  }
}
// node_modules/yaml/browser/dist/parse/cst-visit.js
var BREAK2 = Symbol("break visit");
var SKIP2 = Symbol("skip children");
var REMOVE2 = Symbol("remove item");
function visit2(cst, visitor) {
  if ("type" in cst && cst.type === "document")
    cst = { start: cst.start, value: cst.value };
  _visit(Object.freeze([]), cst, visitor);
}
visit2.BREAK = BREAK2;
visit2.SKIP = SKIP2;
visit2.REMOVE = REMOVE2;
visit2.itemAtPath = (cst, path) => {
  let item = cst;
  for (const [field, index] of path) {
    const tok = item?.[field];
    if (tok && "items" in tok) {
      item = tok.items[index];
    } else
      return;
  }
  return item;
};
visit2.parentCollection = (cst, path) => {
  const parent = visit2.itemAtPath(cst, path.slice(0, -1));
  const field = path[path.length - 1][0];
  const coll = parent?.[field];
  if (coll && "items" in coll)
    return coll;
  throw new Error("Parent collection not found");
};
function _visit(path, item, visitor) {
  let ctrl = visitor(item, path);
  if (typeof ctrl === "symbol")
    return ctrl;
  for (const field of ["key", "value"]) {
    const token = item[field];
    if (token && "items" in token) {
      for (let i = 0;i < token.items.length; ++i) {
        const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
        if (typeof ci === "number")
          i = ci - 1;
        else if (ci === BREAK2)
          return BREAK2;
        else if (ci === REMOVE2) {
          token.items.splice(i, 1);
          i -= 1;
        }
      }
      if (typeof ctrl === "function" && field === "key")
        ctrl = ctrl(item, path);
    }
  }
  return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
}

// node_modules/yaml/browser/dist/parse/cst.js
var BOM = "\uFEFF";
var DOCUMENT = "\x02";
var FLOW_END = "\x18";
var SCALAR2 = "\x1F";
function tokenType(source) {
  switch (source) {
    case BOM:
      return "byte-order-mark";
    case DOCUMENT:
      return "doc-mode";
    case FLOW_END:
      return "flow-error-end";
    case SCALAR2:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case `
`:
    case `\r
`:
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (source[0]) {
    case " ":
    case "\t":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}

// node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty(ch) {
  switch (ch) {
    case undefined:
    case " ":
    case `
`:
    case "\r":
    case "\t":
      return true;
    default:
      return false;
  }
}
var hexDigits = new Set("0123456789ABCDEFabcdef");
var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
var flowIndicatorChars = new Set(",[]{}");
var invalidAnchorChars = new Set(` ,[]{}
\r	`);
var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);

class Lexer {
  constructor() {
    this.atEnd = false;
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    this.buffer = "";
    this.flowKey = false;
    this.flowLevel = 0;
    this.indentNext = 0;
    this.indentValue = 0;
    this.lineEndPos = null;
    this.next = null;
    this.pos = 0;
  }
  *lex(source, incomplete = false) {
    if (source) {
      if (typeof source !== "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + source : source;
      this.lineEndPos = null;
    }
    this.atEnd = !incomplete;
    let next = this.next ?? "stream";
    while (next && (incomplete || this.hasChars(1)))
      next = yield* this.parseNext(next);
  }
  atLineEnd() {
    let i = this.pos;
    let ch = this.buffer[i];
    while (ch === " " || ch === "\t")
      ch = this.buffer[++i];
    if (!ch || ch === "#" || ch === `
`)
      return true;
    if (ch === "\r")
      return this.buffer[i + 1] === `
`;
    return false;
  }
  charAt(n) {
    return this.buffer[this.pos + n];
  }
  continueScalar(offset) {
    let ch = this.buffer[offset];
    if (this.indentNext > 0) {
      let indent = 0;
      while (ch === " ")
        ch = this.buffer[++indent + offset];
      if (ch === "\r") {
        const next = this.buffer[indent + offset + 1];
        if (next === `
` || !next && !this.atEnd)
          return offset + indent + 1;
      }
      return ch === `
` || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
    }
    if (ch === "-" || ch === ".") {
      const dt = this.buffer.substr(offset, 3);
      if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
        return -1;
    }
    return offset;
  }
  getLine() {
    let end = this.lineEndPos;
    if (typeof end !== "number" || end !== -1 && end < this.pos) {
      end = this.buffer.indexOf(`
`, this.pos);
      this.lineEndPos = end;
    }
    if (end === -1)
      return this.atEnd ? this.buffer.substring(this.pos) : null;
    if (this.buffer[end - 1] === "\r")
      end -= 1;
    return this.buffer.substring(this.pos, end);
  }
  hasChars(n) {
    return this.pos + n <= this.buffer.length;
  }
  setNext(state) {
    this.buffer = this.buffer.substring(this.pos);
    this.pos = 0;
    this.lineEndPos = null;
    this.next = state;
    return null;
  }
  peek(n) {
    return this.buffer.substr(this.pos, n);
  }
  *parseNext(next) {
    switch (next) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let line = this.getLine();
    if (line === null)
      return this.setNext("stream");
    if (line[0] === BOM) {
      yield* this.pushCount(1);
      line = line.substring(1);
    }
    if (line[0] === "%") {
      let dirEnd = line.length;
      let cs = line.indexOf("#");
      while (cs !== -1) {
        const ch = line[cs - 1];
        if (ch === " " || ch === "\t") {
          dirEnd = cs - 1;
          break;
        } else {
          cs = line.indexOf("#", cs + 1);
        }
      }
      while (true) {
        const ch = line[dirEnd - 1];
        if (ch === " " || ch === "\t")
          dirEnd -= 1;
        else
          break;
      }
      const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
      yield* this.pushCount(line.length - n);
      this.pushNewline();
      return "stream";
    }
    if (this.atLineEnd()) {
      const sp = yield* this.pushSpaces(true);
      yield* this.pushCount(line.length - sp);
      yield* this.pushNewline();
      return "stream";
    }
    yield DOCUMENT;
    return yield* this.parseLineStart();
  }
  *parseLineStart() {
    const ch = this.charAt(0);
    if (!ch && !this.atEnd)
      return this.setNext("line-start");
    if (ch === "-" || ch === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const s = this.peek(3);
      if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
        yield* this.pushCount(3);
        this.indentValue = 0;
        this.indentNext = 0;
        return s === "---" ? "doc" : "stream";
      }
    }
    this.indentValue = yield* this.pushSpaces(false);
    if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
      this.indentNext = this.indentValue;
    return yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [ch0, ch1] = this.peek(2);
    if (!ch1 && !this.atEnd)
      return this.setNext("block-start");
    if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
      this.indentNext = this.indentValue + 1;
      this.indentValue += n;
      return yield* this.parseBlockStart();
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(true);
    const line = this.getLine();
    if (line === null)
      return this.setNext("doc");
    let n = yield* this.pushIndicators();
    switch (line[n]) {
      case "#":
        yield* this.pushCount(line.length - n);
      case undefined:
        yield* this.pushNewline();
        return yield* this.parseLineStart();
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel = 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        return "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        n += yield* this.parseBlockScalarHeader();
        n += yield* this.pushSpaces(true);
        yield* this.pushCount(line.length - n);
        yield* this.pushNewline();
        return yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let nl, sp;
    let indent = -1;
    do {
      nl = yield* this.pushNewline();
      if (nl > 0) {
        sp = yield* this.pushSpaces(false);
        this.indentValue = indent = sp;
      } else {
        sp = 0;
      }
      sp += yield* this.pushSpaces(true);
    } while (nl + sp > 0);
    const line = this.getLine();
    if (line === null)
      return this.setNext("flow");
    if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty(line[3])) {
      const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}");
      if (!atFlowEndMarker) {
        this.flowLevel = 0;
        yield FLOW_END;
        return yield* this.parseLineStart();
      }
    }
    let n = 0;
    while (line[n] === ",") {
      n += yield* this.pushCount(1);
      n += yield* this.pushSpaces(true);
      this.flowKey = false;
    }
    n += yield* this.pushIndicators();
    switch (line[n]) {
      case undefined:
        return "flow";
      case "#":
        yield* this.pushCount(line.length - n);
        return "flow";
      case "{":
      case "[":
        yield* this.pushCount(1);
        this.flowKey = false;
        this.flowLevel += 1;
        return "flow";
      case "}":
      case "]":
        yield* this.pushCount(1);
        this.flowKey = true;
        this.flowLevel -= 1;
        return this.flowLevel ? "flow" : "doc";
      case "*":
        yield* this.pushUntil(isNotAnchorChar);
        return "flow";
      case '"':
      case "'":
        this.flowKey = true;
        return yield* this.parseQuotedScalar();
      case ":": {
        const next = this.charAt(1);
        if (this.flowKey || isEmpty(next) || next === ",") {
          this.flowKey = false;
          yield* this.pushCount(1);
          yield* this.pushSpaces(true);
          return "flow";
        }
      }
      default:
        this.flowKey = false;
        return yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const quote = this.charAt(0);
    let end = this.buffer.indexOf(quote, this.pos + 1);
    if (quote === "'") {
      while (end !== -1 && this.buffer[end + 1] === "'")
        end = this.buffer.indexOf("'", end + 2);
    } else {
      while (end !== -1) {
        let n = 0;
        while (this.buffer[end - 1 - n] === "\\")
          n += 1;
        if (n % 2 === 0)
          break;
        end = this.buffer.indexOf('"', end + 1);
      }
    }
    const qb = this.buffer.substring(0, end);
    let nl = qb.indexOf(`
`, this.pos);
    if (nl !== -1) {
      while (nl !== -1) {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = qb.indexOf(`
`, cs);
      }
      if (nl !== -1) {
        end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
      }
    }
    if (end === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      end = this.buffer.length;
    }
    yield* this.pushToIndex(end + 1, false);
    return this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1;
    this.blockScalarKeep = false;
    let i = this.pos;
    while (true) {
      const ch = this.buffer[++i];
      if (ch === "+")
        this.blockScalarKeep = true;
      else if (ch > "0" && ch <= "9")
        this.blockScalarIndent = Number(ch) - 1;
      else if (ch !== "-")
        break;
    }
    return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
  }
  *parseBlockScalar() {
    let nl = this.pos - 1;
    let indent = 0;
    let ch;
    loop:
      for (let i = this.pos;ch = this.buffer[i]; ++i) {
        switch (ch) {
          case " ":
            indent += 1;
            break;
          case `
`:
            nl = i;
            indent = 0;
            break;
          case "\r": {
            const next = this.buffer[i + 1];
            if (!next && !this.atEnd)
              return this.setNext("block-scalar");
            if (next === `
`)
              break;
          }
          default:
            break loop;
        }
      }
    if (!ch && !this.atEnd)
      return this.setNext("block-scalar");
    if (indent >= this.indentNext) {
      if (this.blockScalarIndent === -1)
        this.indentNext = indent;
      else {
        this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      }
      do {
        const cs = this.continueScalar(nl + 1);
        if (cs === -1)
          break;
        nl = this.buffer.indexOf(`
`, cs);
      } while (nl !== -1);
      if (nl === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        nl = this.buffer.length;
      }
    }
    let i = nl + 1;
    ch = this.buffer[i];
    while (ch === " ")
      ch = this.buffer[++i];
    if (ch === "\t") {
      while (ch === "\t" || ch === " " || ch === "\r" || ch === `
`)
        ch = this.buffer[++i];
      nl = i - 1;
    } else if (!this.blockScalarKeep) {
      do {
        let i = nl - 1;
        let ch = this.buffer[i];
        if (ch === "\r")
          ch = this.buffer[--i];
        const lastChar = i;
        while (ch === " ")
          ch = this.buffer[--i];
        if (ch === `
` && i >= this.pos && i + 1 + indent > lastChar)
          nl = i;
        else
          break;
      } while (true);
    }
    yield SCALAR2;
    yield* this.pushToIndex(nl + 1, true);
    return yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const inFlow = this.flowLevel > 0;
    let end = this.pos - 1;
    let i = this.pos - 1;
    let ch;
    while (ch = this.buffer[++i]) {
      if (ch === ":") {
        const next = this.buffer[i + 1];
        if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
          break;
        end = i;
      } else if (isEmpty(ch)) {
        let next = this.buffer[i + 1];
        if (ch === "\r") {
          if (next === `
`) {
            i += 1;
            ch = `
`;
            next = this.buffer[i + 1];
          } else
            end = i;
        }
        if (next === "#" || inFlow && flowIndicatorChars.has(next))
          break;
        if (ch === `
`) {
          const cs = this.continueScalar(i + 1);
          if (cs === -1)
            break;
          i = Math.max(i, cs - 2);
        }
      } else {
        if (inFlow && flowIndicatorChars.has(ch))
          break;
        end = i;
      }
    }
    if (!ch && !this.atEnd)
      return this.setNext("plain-scalar");
    yield SCALAR2;
    yield* this.pushToIndex(end + 1, true);
    return inFlow ? "flow" : "doc";
  }
  *pushCount(n) {
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos += n;
      return n;
    }
    return 0;
  }
  *pushToIndex(i, allowEmpty) {
    const s = this.buffer.slice(this.pos, i);
    if (s) {
      yield s;
      this.pos += s.length;
      return s.length;
    } else if (allowEmpty)
      yield "";
    return 0;
  }
  *pushIndicators() {
    switch (this.charAt(0)) {
      case "!":
        return (yield* this.pushTag()) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
      case "&":
        return (yield* this.pushUntil(isNotAnchorChar)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
      case "-":
      case "?":
      case ":": {
        const inFlow = this.flowLevel > 0;
        const ch1 = this.charAt(1);
        if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
          if (!inFlow)
            this.indentNext = this.indentValue + 1;
          else if (this.flowKey)
            this.flowKey = false;
          return (yield* this.pushCount(1)) + (yield* this.pushSpaces(true)) + (yield* this.pushIndicators());
        }
      }
    }
    return 0;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let i = this.pos + 2;
      let ch = this.buffer[i];
      while (!isEmpty(ch) && ch !== ">")
        ch = this.buffer[++i];
      return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
    } else {
      let i = this.pos + 1;
      let ch = this.buffer[i];
      while (ch) {
        if (tagChars.has(ch))
          ch = this.buffer[++i];
        else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
          ch = this.buffer[i += 3];
        } else
          break;
      }
      return yield* this.pushToIndex(i, false);
    }
  }
  *pushNewline() {
    const ch = this.buffer[this.pos];
    if (ch === `
`)
      return yield* this.pushCount(1);
    else if (ch === "\r" && this.charAt(1) === `
`)
      return yield* this.pushCount(2);
    else
      return 0;
  }
  *pushSpaces(allowTabs) {
    let i = this.pos - 1;
    let ch;
    do {
      ch = this.buffer[++i];
    } while (ch === " " || allowTabs && ch === "\t");
    const n = i - this.pos;
    if (n > 0) {
      yield this.buffer.substr(this.pos, n);
      this.pos = i;
    }
    return n;
  }
  *pushUntil(test) {
    let i = this.pos;
    let ch = this.buffer[i];
    while (!test(ch))
      ch = this.buffer[++i];
    return yield* this.pushToIndex(i, false);
  }
}
// node_modules/yaml/browser/dist/parse/line-counter.js
class LineCounter {
  constructor() {
    this.lineStarts = [];
    this.addNewLine = (offset) => this.lineStarts.push(offset);
    this.linePos = (offset) => {
      let low = 0;
      let high = this.lineStarts.length;
      while (low < high) {
        const mid = low + high >> 1;
        if (this.lineStarts[mid] < offset)
          low = mid + 1;
        else
          high = mid;
      }
      if (this.lineStarts[low] === offset)
        return { line: low + 1, col: 1 };
      if (low === 0)
        return { line: 0, col: offset };
      const start = this.lineStarts[low - 1];
      return { line: low, col: offset - start + 1 };
    };
  }
}
// node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
  for (let i = 0;i < list.length; ++i)
    if (list[i].type === type)
      return true;
  return false;
}
function findNonEmptyIndex(list) {
  for (let i = 0;i < list.length; ++i) {
    switch (list[i].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return i;
    }
  }
  return -1;
}
function isFlowToken(token) {
  switch (token?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return true;
    default:
      return false;
  }
}
function getPrevProps(parent) {
  switch (parent.type) {
    case "document":
      return parent.start;
    case "block-map": {
      const it = parent.items[parent.items.length - 1];
      return it.sep ?? it.start;
    }
    case "block-seq":
      return parent.items[parent.items.length - 1].start;
    default:
      return [];
  }
}
function getFirstKeyStartProps(prev) {
  if (prev.length === 0)
    return [];
  let i = prev.length;
  loop:
    while (--i >= 0) {
      switch (prev[i].type) {
        case "doc-start":
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
        case "newline":
          break loop;
      }
    }
  while (prev[++i]?.type === "space") {}
  return prev.splice(i, prev.length);
}
function fixFlowSeqItems(fc) {
  if (fc.start.type === "flow-seq-start") {
    for (const it of fc.items) {
      if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
        if (it.key)
          it.value = it.key;
        delete it.key;
        if (isFlowToken(it.value)) {
          if (it.value.end)
            Array.prototype.push.apply(it.value.end, it.sep);
          else
            it.value.end = it.sep;
        } else
          Array.prototype.push.apply(it.start, it.sep);
        delete it.sep;
      }
    }
  }
}

class Parser {
  constructor(onNewLine) {
    this.atNewLine = true;
    this.atScalar = false;
    this.indent = 0;
    this.offset = 0;
    this.onKeyLine = false;
    this.stack = [];
    this.source = "";
    this.type = "";
    this.lexer = new Lexer;
    this.onNewLine = onNewLine;
  }
  *parse(source, incomplete = false) {
    if (this.onNewLine && this.offset === 0)
      this.onNewLine(0);
    for (const lexeme of this.lexer.lex(source, incomplete))
      yield* this.next(lexeme);
    if (!incomplete)
      yield* this.end();
  }
  *next(source) {
    this.source = source;
    if (this.atScalar) {
      this.atScalar = false;
      yield* this.step();
      this.offset += source.length;
      return;
    }
    const type = tokenType(source);
    if (!type) {
      const message = `Not a YAML token: ${source}`;
      yield* this.pop({ type: "error", offset: this.offset, message, source });
      this.offset += source.length;
    } else if (type === "scalar") {
      this.atNewLine = false;
      this.atScalar = true;
      this.type = "scalar";
    } else {
      this.type = type;
      yield* this.step();
      switch (type) {
        case "newline":
          this.atNewLine = true;
          this.indent = 0;
          if (this.onNewLine)
            this.onNewLine(this.offset + source.length);
          break;
        case "space":
          if (this.atNewLine && source[0] === " ")
            this.indent += source.length;
          break;
        case "explicit-key-ind":
        case "map-value-ind":
        case "seq-item-ind":
          if (this.atNewLine)
            this.indent += source.length;
          break;
        case "doc-mode":
        case "flow-error-end":
          return;
        default:
          this.atNewLine = false;
      }
      this.offset += source.length;
    }
  }
  *end() {
    while (this.stack.length > 0)
      yield* this.pop();
  }
  get sourceToken() {
    const st = {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
    return st;
  }
  *step() {
    const top = this.peek(1);
    if (this.type === "doc-end" && top?.type !== "doc-end") {
      while (this.stack.length > 0)
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!top)
      return yield* this.stream();
    switch (top.type) {
      case "document":
        return yield* this.document(top);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(top);
      case "block-scalar":
        return yield* this.blockScalar(top);
      case "block-map":
        return yield* this.blockMap(top);
      case "block-seq":
        return yield* this.blockSequence(top);
      case "flow-collection":
        return yield* this.flowCollection(top);
      case "doc-end":
        return yield* this.documentEnd(top);
    }
    yield* this.pop();
  }
  peek(n) {
    return this.stack[this.stack.length - n];
  }
  *pop(error) {
    const token = error ?? this.stack.pop();
    if (!token) {
      const message = "Tried to pop an empty stack";
      yield { type: "error", offset: this.offset, source: "", message };
    } else if (this.stack.length === 0) {
      yield token;
    } else {
      const top = this.peek(1);
      if (token.type === "block-scalar") {
        token.indent = "indent" in top ? top.indent : 0;
      } else if (token.type === "flow-collection" && top.type === "document") {
        token.indent = 0;
      }
      if (token.type === "flow-collection")
        fixFlowSeqItems(token);
      switch (top.type) {
        case "document":
          top.value = token;
          break;
        case "block-scalar":
          top.props.push(token);
          break;
        case "block-map": {
          const it = top.items[top.items.length - 1];
          if (it.value) {
            top.items.push({ start: [], key: token, sep: [] });
            this.onKeyLine = true;
            return;
          } else if (it.sep) {
            it.value = token;
          } else {
            Object.assign(it, { key: token, sep: [] });
            this.onKeyLine = !it.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const it = top.items[top.items.length - 1];
          if (it.value)
            top.items.push({ start: [], value: token });
          else
            it.value = token;
          break;
        }
        case "flow-collection": {
          const it = top.items[top.items.length - 1];
          if (!it || it.value)
            top.items.push({ start: [], key: token, sep: [] });
          else if (it.sep)
            it.value = token;
          else
            Object.assign(it, { key: token, sep: [] });
          return;
        }
        default:
          yield* this.pop();
          yield* this.pop(token);
      }
      if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
        const last = token.items[token.items.length - 1];
        if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
          if (top.type === "document")
            top.end = last.start;
          else
            top.items.push({ start: last.start });
          token.items.splice(-1, 1);
        }
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const doc = {
          type: "document",
          offset: this.offset,
          start: []
        };
        if (this.type === "doc-start")
          doc.start.push(this.sourceToken);
        this.stack.push(doc);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(doc) {
    if (doc.value)
      return yield* this.lineEnd(doc);
    switch (this.type) {
      case "doc-start": {
        if (findNonEmptyIndex(doc.start) !== -1) {
          yield* this.pop();
          yield* this.step();
        } else
          doc.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        doc.start.push(this.sourceToken);
        return;
    }
    const bv = this.startBlockValue(doc);
    if (bv)
      this.stack.push(bv);
    else {
      yield {
        type: "error",
        offset: this.offset,
        message: `Unexpected ${this.type} token in YAML document`,
        source: this.source
      };
    }
  }
  *scalar(scalar) {
    if (this.type === "map-value-ind") {
      const prev = getPrevProps(this.peek(2));
      const start = getFirstKeyStartProps(prev);
      let sep;
      if (scalar.end) {
        sep = scalar.end;
        sep.push(this.sourceToken);
        delete scalar.end;
      } else
        sep = [this.sourceToken];
      const map = {
        type: "block-map",
        offset: scalar.offset,
        indent: scalar.indent,
        items: [{ start, key: scalar, sep }]
      };
      this.onKeyLine = true;
      this.stack[this.stack.length - 1] = map;
    } else
      yield* this.lineEnd(scalar);
  }
  *blockScalar(scalar) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        scalar.props.push(this.sourceToken);
        return;
      case "scalar":
        scalar.source = this.source;
        this.atNewLine = true;
        this.indent = 0;
        if (this.onNewLine) {
          let nl = this.source.indexOf(`
`) + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf(`
`, nl) + 1;
          }
        }
        yield* this.pop();
        break;
      default:
        yield* this.pop();
        yield* this.step();
    }
  }
  *blockMap(map) {
    const it = map.items[map.items.length - 1];
    switch (this.type) {
      case "newline":
        this.onKeyLine = false;
        if (it.value) {
          const end = "end" in it.value ? it.value.end : undefined;
          const last = Array.isArray(end) ? end[end.length - 1] : undefined;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            map.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          it.start.push(this.sourceToken);
        }
        return;
      case "space":
      case "comment":
        if (it.value) {
          map.items.push({ start: [this.sourceToken] });
        } else if (it.sep) {
          it.sep.push(this.sourceToken);
        } else {
          if (this.atIndentedComment(it.start, map.indent)) {
            const prev = map.items[map.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              Array.prototype.push.apply(end, it.start);
              end.push(this.sourceToken);
              map.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= map.indent) {
      const atMapIndent = !this.onKeyLine && this.indent === map.indent;
      const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
      let start = [];
      if (atNextItem && it.sep && !it.value) {
        const nl = [];
        for (let i = 0;i < it.sep.length; ++i) {
          const st = it.sep[i];
          switch (st.type) {
            case "newline":
              nl.push(i);
              break;
            case "space":
              break;
            case "comment":
              if (st.indent > map.indent)
                nl.length = 0;
              break;
            default:
              nl.length = 0;
          }
        }
        if (nl.length >= 2)
          start = it.sep.splice(nl[1]);
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map.items.push({ start });
            this.onKeyLine = true;
          } else if (it.sep) {
            it.sep.push(this.sourceToken);
          } else {
            it.start.push(this.sourceToken);
          }
          return;
        case "explicit-key-ind":
          if (!it.sep && !it.explicitKey) {
            it.start.push(this.sourceToken);
            it.explicitKey = true;
          } else if (atNextItem || it.value) {
            start.push(this.sourceToken);
            map.items.push({ start, explicitKey: true });
          } else {
            this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken], explicitKey: true }]
            });
          }
          this.onKeyLine = true;
          return;
        case "map-value-ind":
          if (it.explicitKey) {
            if (!it.sep) {
              if (includesToken(it.start, "newline")) {
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              } else {
                const start = getFirstKeyStartProps(it.start);
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start, key: null, sep: [this.sourceToken] }]
                });
              }
            } else if (it.value) {
              map.items.push({ start: [], key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key: null, sep: [this.sourceToken] }]
              });
            } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
              const start = getFirstKeyStartProps(it.start);
              const key = it.key;
              const sep = it.sep;
              sep.push(this.sourceToken);
              delete it.key;
              delete it.sep;
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start, key, sep }]
              });
            } else if (start.length > 0) {
              it.sep = it.sep.concat(start, this.sourceToken);
            } else {
              it.sep.push(this.sourceToken);
            }
          } else {
            if (!it.sep) {
              Object.assign(it, { key: null, sep: [this.sourceToken] });
            } else if (it.value || atNextItem) {
              map.items.push({ start, key: null, sep: [this.sourceToken] });
            } else if (includesToken(it.sep, "map-value-ind")) {
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: [], key: null, sep: [this.sourceToken] }]
              });
            } else {
              it.sep.push(this.sourceToken);
            }
          }
          this.onKeyLine = true;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (atNextItem || it.value) {
            map.items.push({ start, key: fs, sep: [] });
            this.onKeyLine = true;
          } else if (it.sep) {
            this.stack.push(fs);
          } else {
            Object.assign(it, { key: fs, sep: [] });
            this.onKeyLine = true;
          }
          return;
        }
        default: {
          const bv = this.startBlockValue(map);
          if (bv) {
            if (bv.type === "block-seq") {
              if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else if (atMapIndent) {
              map.items.push({ start });
            }
            this.stack.push(bv);
            return;
          }
        }
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *blockSequence(seq) {
    const it = seq.items[seq.items.length - 1];
    switch (this.type) {
      case "newline":
        if (it.value) {
          const end = "end" in it.value ? it.value.end : undefined;
          const last = Array.isArray(end) ? end[end.length - 1] : undefined;
          if (last?.type === "comment")
            end?.push(this.sourceToken);
          else
            seq.items.push({ start: [this.sourceToken] });
        } else
          it.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (it.value)
          seq.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(it.start, seq.indent)) {
            const prev = seq.items[seq.items.length - 2];
            const end = prev?.value?.end;
            if (Array.isArray(end)) {
              Array.prototype.push.apply(end, it.start);
              end.push(this.sourceToken);
              seq.items.pop();
              return;
            }
          }
          it.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (it.value || this.indent <= seq.indent)
          break;
        it.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== seq.indent)
          break;
        if (it.value || includesToken(it.start, "seq-item-ind"))
          seq.items.push({ start: [this.sourceToken] });
        else
          it.start.push(this.sourceToken);
        return;
    }
    if (this.indent > seq.indent) {
      const bv = this.startBlockValue(seq);
      if (bv) {
        this.stack.push(bv);
        return;
      }
    }
    yield* this.pop();
    yield* this.step();
  }
  *flowCollection(fc) {
    const it = fc.items[fc.items.length - 1];
    if (this.type === "flow-error-end") {
      let top;
      do {
        yield* this.pop();
        top = this.peek(1);
      } while (top?.type === "flow-collection");
    } else if (fc.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          if (!it || it.sep)
            fc.items.push({ start: [this.sourceToken] });
          else
            it.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          if (!it || it.value)
            fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            Object.assign(it, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          if (!it || it.value)
            fc.items.push({ start: [this.sourceToken] });
          else if (it.sep)
            it.sep.push(this.sourceToken);
          else
            it.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const fs = this.flowScalar(this.type);
          if (!it || it.value)
            fc.items.push({ start: [], key: fs, sep: [] });
          else if (it.sep)
            this.stack.push(fs);
          else
            Object.assign(it, { key: fs, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          fc.end.push(this.sourceToken);
          return;
      }
      const bv = this.startBlockValue(fc);
      if (bv)
        this.stack.push(bv);
      else {
        yield* this.pop();
        yield* this.step();
      }
    } else {
      const parent = this.peek(2);
      if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
        yield* this.pop();
        yield* this.step();
      } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        fixFlowSeqItems(fc);
        const sep = fc.end.splice(1, fc.end.length);
        sep.push(this.sourceToken);
        const map = {
          type: "block-map",
          offset: fc.offset,
          indent: fc.indent,
          items: [{ start, key: fc, sep }]
        };
        this.onKeyLine = true;
        this.stack[this.stack.length - 1] = map;
      } else {
        yield* this.lineEnd(fc);
      }
    }
  }
  flowScalar(type) {
    if (this.onNewLine) {
      let nl = this.source.indexOf(`
`) + 1;
      while (nl !== 0) {
        this.onNewLine(this.offset + nl);
        nl = this.source.indexOf(`
`, nl) + 1;
      }
    }
    return {
      type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(parent) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        start.push(this.sourceToken);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, explicitKey: true }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = true;
        const prev = getPrevProps(parent);
        const start = getFirstKeyStartProps(prev);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(start, indent) {
    if (this.type !== "comment")
      return false;
    if (this.indent <= indent)
      return false;
    return start.every((st) => st.type === "newline" || st.type === "space");
  }
  *documentEnd(docEnd) {
    if (this.type !== "doc-mode") {
      if (docEnd.end)
        docEnd.end.push(this.sourceToken);
      else
        docEnd.end = [this.sourceToken];
      if (this.type === "newline")
        yield* this.pop();
    }
  }
  *lineEnd(token) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop();
        yield* this.step();
        break;
      case "newline":
        this.onKeyLine = false;
      case "space":
      case "comment":
      default:
        if (token.end)
          token.end.push(this.sourceToken);
        else
          token.end = [this.sourceToken];
        if (this.type === "newline")
          yield* this.pop();
    }
  }
}
// node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
  const prettyErrors = options.prettyErrors !== false;
  const lineCounter = options.lineCounter || prettyErrors && new LineCounter || null;
  return { lineCounter, prettyErrors };
}
function parseDocument(source, options = {}) {
  const { lineCounter, prettyErrors } = parseOptions(options);
  const parser = new Parser(lineCounter?.addNewLine);
  const composer = new Composer(options);
  let doc = null;
  for (const _doc of composer.compose(parser.parse(source), true, source.length)) {
    if (!doc)
      doc = _doc;
    else if (doc.options.logLevel !== "silent") {
      doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  }
  if (prettyErrors && lineCounter) {
    doc.errors.forEach(prettifyError(source, lineCounter));
    doc.warnings.forEach(prettifyError(source, lineCounter));
  }
  return doc;
}
function parse(src, reviver, options) {
  let _reviver = undefined;
  if (typeof reviver === "function") {
    _reviver = reviver;
  } else if (options === undefined && reviver && typeof reviver === "object") {
    options = reviver;
  }
  const doc = parseDocument(src, options);
  if (!doc)
    return null;
  doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
  if (doc.errors.length > 0) {
    if (doc.options.logLevel !== "silent")
      throw doc.errors[0];
    else
      doc.errors = [];
  }
  return doc.toJS(Object.assign({ reviver: _reviver }, options));
}
function stringify3(value, replacer, options) {
  let _replacer = null;
  if (typeof replacer === "function" || Array.isArray(replacer)) {
    _replacer = replacer;
  } else if (options === undefined && replacer) {
    options = replacer;
  }
  if (typeof options === "string")
    options = options.length;
  if (typeof options === "number") {
    const indent = Math.round(options);
    options = indent < 1 ? undefined : indent > 8 ? { indent: 8 } : { indent };
  }
  if (value === undefined) {
    const { keepUndefined } = options ?? replacer ?? {};
    if (!keepUndefined)
      return;
  }
  if (isDocument(value) && !_replacer)
    return value.toString(options);
  return new Document(value, _replacer, options).toString(options);
}
// src/trackerData.ts
function normalizeTrackerData(data) {
  if (Array.isArray(data.characters)) {
    return data;
  }
  const characters = [];
  for (const [key, value] of Object.entries(data)) {
    if (key === "worldData")
      continue;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      characters.push({ name: key, ...value });
    }
  }
  return {
    ...data,
    characters
  };
}

// src/typesafe.ts
var TYPESAFE_ENDPOINT = "https://api.typesafe.ai/v1/systemone";
async function evaluateTypeSafe(transport, settings, state, questions, timeoutMs = 20000) {
  if (!settings.apiKey)
    throw new Error("TypeSafe API key is not configured");
  const body = JSON.stringify({ state, model: settings.model, questions });
  const call = transport(TYPESAFE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${settings.apiKey}`
    },
    body
  });
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error(`TypeSafe request timed out after ${timeoutMs}ms`)), timeoutMs);
  });
  return extractAnswers(await Promise.race([call, timeout]));
}
function truncate(text, max = 300) {
  return text.length > max ? `${text.slice(0, max)}\u2026` : text;
}
function extractAnswers(raw) {
  let obj = raw;
  if (typeof obj === "string") {
    const text = obj;
    try {
      obj = JSON.parse(text);
    } catch {
      throw new Error(`TypeSafe proxy returned a non-JSON body: ${truncate(text)}`);
    }
  }
  if (!obj || typeof obj !== "object") {
    throw new Error(`TypeSafe proxy returned an unexpected payload: ${truncate(String(obj))}`);
  }
  const rec = obj;
  for (const key of ["body", "data", "json", "text"]) {
    const nested = rec[key];
    if (typeof nested === "string" || nested && typeof nested === "object") {
      const hasOwn = rec.answers !== undefined;
      if (!hasOwn)
        return extractAnswers(nested);
    }
  }
  const answers = rec.answers;
  if (answers && typeof answers === "object" && !Array.isArray(answers)) {
    return answers;
  }
  const status = typeof rec.status === "number" ? rec.status : null;
  const ok = typeof rec.ok === "boolean" ? rec.ok : null;
  if (ok === false || status !== null && status >= 400) {
    const detail = typeof rec.error === "string" ? rec.error : typeof rec.message === "string" ? rec.message : truncate(JSON.stringify(rec));
    throw new Error(`TypeSafe HTTP ${status ?? "error"}: ${truncate(detail)}`);
  }
  throw new Error(`TypeSafe proxy response missing \`answers\`: ${truncate(JSON.stringify(rec))}`);
}
var TYPE_MARKER_RE = /[\[(](?:number|integer|int|float|boolean|bool|string|text|array|list)[\])]/gi;
var ENUM_PAIR_RE = /(\d+)\s*=\s*([^,;]+)/g;
var RANGE_RE = /(-?\d+(?:\.\d+)?)\s*(?:to|[-\u2013\u2014])\s*(-?\d+(?:\.\d+)?)/;
var BOOLEAN_KEYS = { preg: true, inactive: true, alive: true, dead: true };
function cleanLabel(description) {
  return description.replace(TYPE_MARKER_RE, " ").replace(/\s+/g, " ").trim();
}
function classifyPatchableField(key, description) {
  const label = cleanLabel(description);
  const desc = description.toLowerCase();
  const pairs = [];
  for (const match of description.matchAll(ENUM_PAIR_RE)) {
    pairs.push([match[1], match[2].trim()]);
  }
  if (pairs.length >= 2) {
    const options = {};
    for (const [code, text] of pairs)
      options[code] = text;
    return { kind: "enum", key, label: label || key, options };
  }
  const range = RANGE_RE.exec(description);
  if (range) {
    const min = Number(range[1]);
    const max = Number(range[2]);
    if (Number.isFinite(min) && Number.isFinite(max) && min !== max) {
      const [lo, hi] = min < max ? [min, max] : [max, min];
      return { kind: "scale", key, label: label || key, min: lo, max: hi };
    }
  }
  if (/[\[(](?:boolean|bool)[\])]/.test(desc) || /\btrue\/false\b/.test(desc) || BOOLEAN_KEYS[key.toLowerCase()] === true) {
    return { kind: "flag", key, label: label || key };
  }
  return null;
}
var FAST_LANE_MAX_QUESTIONS = 24;
var FAST_LANE_MAX_CHARACTERS = 4;
var FAST_LANE_MESSAGE_CHAR_CAP = 8000;
var GATE_QUESTION_ID = "gate:magnitude";
var SCALE_LEVELS = [
  "Sharp decrease from the current value",
  "Small decrease",
  "Roughly unchanged",
  "Small increase",
  "Sharp increase"
];
var GATE_CRITERIA = {
  none: "Nothing in the message changes any tracked stat; an unchanged tracker append would add nothing",
  minor: "Only small shifts to existing numeric scales, enum codes, or boolean flags of already-tracked characters",
  significant: "Changes a full tracker update should capture: prose statuses, thoughts, clothing, location, relationships, or time progression",
  structural: "Introduces a new character to track, writes one out, or otherwise reshapes the tracked roster"
};
function buildFastLanePlan(input) {
  const characters = normalizeTrackerData(input.previousPayload).characters ?? [];
  if (characters.length === 0 || characters.length > FAST_LANE_MAX_CHARACTERS)
    return null;
  const patchable = input.fields.map((field) => classifyPatchableField(field.key, field.description)).filter((field) => field !== null && field.key !== "conceived");
  if (patchable.length === 0)
    return null;
  const questions = {
    [GATE_QUESTION_ID]: {
      type: "choice",
      instructions: "How much does this message change the tracked state of the characters listed in previous state?",
      criteria: GATE_CRITERIA
    }
  };
  const directives = [];
  const trackedCharacters = [];
  for (const character of characters) {
    const name = typeof character.name === "string" ? character.name.trim() : "";
    if (!name)
      continue;
    const tracked = { name };
    for (const field of patchable) {
      const priorRaw = character[field.key];
      if (field.kind === "flag") {
        if (typeof priorRaw !== "boolean")
          continue;
        const id = `c${directives.length}:${field.key}`;
        questions[id] = {
          type: "noul",
          instructions: `For ${name}: the "${field.key}" flag (${field.label}) is now true as of this message.`,
          criteria: {
            true: `The narrative establishes ${field.key} as true for ${name} at or before this point`,
            false: `${field.key} remains or becomes false for ${name}`
          }
        };
        directives.push({ id, character: name, field, prior: priorRaw });
        tracked[field.key] = priorRaw;
        continue;
      }
      const prior = Number(priorRaw);
      if (!Number.isFinite(prior))
        continue;
      if (field.kind === "scale") {
        const id = `c${directives.length}:${field.key}`;
        questions[id] = {
          type: "score",
          instructions: `For ${name}: new value of "${field.key}" (${field.label}) after this message, given the current value ${prior} on a ${field.min}\u2013${field.max} scale.`,
          criteria: [...SCALE_LEVELS]
        };
        directives.push({ id, character: name, field, prior });
      } else {
        const id = `c${directives.length}:${field.key}`;
        const criteria = {};
        for (const [code, text] of Object.entries(field.options))
          criteria[code] = text;
        const currentLabel = field.options[String(prior)] ?? "unlisted";
        questions[id] = {
          type: "choice",
          instructions: `For ${name}: new "${field.key}" code (${field.label}). Current: ${prior} (${currentLabel}).`,
          criteria
        };
        directives.push({ id, character: name, field, prior });
      }
      tracked[field.key] = prior;
      if (Object.keys(questions).length >= FAST_LANE_MAX_QUESTIONS)
        break;
    }
    trackedCharacters.push(tracked);
    if (Object.keys(questions).length >= FAST_LANE_MAX_QUESTIONS)
      break;
  }
  if (directives.length === 0)
    return null;
  const fieldDefinitions = {};
  for (const field of patchable)
    fieldDefinitions[field.key] = field.label;
  return {
    state: {
      message: input.message.slice(0, FAST_LANE_MESSAGE_CHAR_CAP),
      tracked_characters: trackedCharacters,
      field_definitions: fieldDefinitions
    },
    questions,
    directives
  };
}
function interpretGate(answers, confidenceFloor) {
  const gate = answers[GATE_QUESTION_ID];
  if (!gate || gate.type !== "choice")
    return "full";
  if (gate.choice === "none" && gate.confidence >= Math.max(confidenceFloor, 0.7))
    return "skip";
  if (gate.choice === "minor" && gate.confidence >= confidenceFloor)
    return "fast";
  return "full";
}
var FLAG_TRUE_THRESHOLD = 0.8;
var FLAG_FALSE_THRESHOLD = 0.2;
var SCALE_STEP_FRACTION = 10;
function applyFastLaneAnswers(previousPayload, directives, answers, confidenceFloor) {
  const payload = JSON.parse(JSON.stringify(previousPayload));
  const changed = [];
  const targetsFor = (name) => {
    const targets = [];
    const list = payload.characters;
    if (Array.isArray(list)) {
      const entry = list.find((entry) => entry && typeof entry === "object" && typeof entry.name === "string" && entry.name.trim().toLowerCase() === name.toLowerCase());
      if (entry)
        targets.push(entry);
    }
    const keyed = payload[name];
    if (keyed && typeof keyed === "object" && !Array.isArray(keyed)) {
      targets.push(keyed);
    }
    return targets;
  };
  for (const directive of directives) {
    const answer = answers[directive.id];
    if (!answer)
      continue;
    const targets = targetsFor(directive.character);
    if (targets.length === 0)
      continue;
    let next = null;
    if (directive.field.kind === "scale" && answer.type === "score") {
      if (answer.confidence >= confidenceFloor) {
        const step = (directive.field.max - directive.field.min) / SCALE_STEP_FRACTION;
        const delta = (answer.score - (SCALE_LEVELS.length - 1) / 2) * step;
        const clamped = Math.min(directive.field.max, Math.max(directive.field.min, directive.prior + delta));
        next = Math.round(clamped);
      }
    } else if (directive.field.kind === "enum" && answer.type === "choice") {
      if (answer.confidence >= confidenceFloor && directive.field.options[answer.choice] !== undefined) {
        const code = Number(answer.choice);
        if (Number.isFinite(code))
          next = code;
      }
    } else if (directive.field.kind === "flag" && answer.type === "noul") {
      if (answer.noul >= FLAG_TRUE_THRESHOLD)
        next = true;
      else if (answer.noul <= FLAG_FALSE_THRESHOLD)
        next = false;
    }
    if (next === null || next === directive.prior)
      continue;
    for (const target of targets)
      target[directive.field.key] = next;
    changed.push(`${directive.character}.${directive.field.key}: ${String(directive.prior)} \u2192 ${String(next)}`);
  }
  return { payload, changed };
}
var VERIFY_MAX_FIELD_QUESTIONS = 10;
var VERIFY_FIRE_THRESHOLD = 0.7;
var VERIFY_NARRATIVE_CHAR_CAP = 8000;
function buildVerifyPlan(input) {
  const previous = normalizeTrackerData(input.previousPayload).characters ?? [];
  if (previous.length === 0)
    return null;
  const generated = normalizeTrackerData(input.generatedPayload).characters ?? [];
  const generatedByName = new Map;
  for (const character of generated) {
    if (typeof character.name === "string")
      generatedByName.set(character.name.trim().toLowerCase(), character);
  }
  const questions = {};
  const previousByName = new Map;
  for (const character of previous) {
    if (typeof character.name !== "string")
      continue;
    previousByName.set(character.name.trim().toLowerCase(), character);
    const after = generatedByName.get(character.name.trim().toLowerCase());
    if (!after)
      continue;
    for (const [key, oldValue] of Object.entries(character)) {
      if (key === "name")
        continue;
      const newValue = after[key];
      if (newValue === oldValue)
        continue;
      if (typeof oldValue !== "number" && typeof oldValue !== "boolean" && typeof oldValue !== "string")
        continue;
      if (typeof newValue !== "number" && typeof newValue !== "boolean" && typeof newValue !== "string")
        continue;
      if (Object.keys(questions).length >= VERIFY_MAX_FIELD_QUESTIONS)
        break;
      const id = `field:${character.name}:${key}`;
      questions[id] = {
        type: "noul",
        instructions: `The generated tracker sets "${key}" for ${character.name} to "${String(newValue)}" (previously "${String(oldValue)}"). This new value is unsupported by, or contradicts, the narrative.`
      };
    }
  }
  questions["roster:dropped"] = {
    type: "noul",
    instructions: "A character tracked in the previous tracker disappears from the generated tracker without the narrative writing them out."
  };
  questions["roster:invented"] = {
    type: "noul",
    instructions: "The generated tracker introduces a character or field value that is neither present in the previous tracker nor supported by the narrative."
  };
  return {
    state: {
      narrative: input.narrative.slice(0, VERIFY_NARRATIVE_CHAR_CAP),
      previous_tracker: input.previousPayload,
      generated_tracker: input.generatedPayload
    },
    questions
  };
}
function interpretVerifyAnswers(answers, fireThreshold = VERIFY_FIRE_THRESHOLD) {
  const reasons = [];
  for (const [id, answer] of Object.entries(answers)) {
    if (answer.type !== "noul")
      continue;
    if (answer.noul >= fireThreshold) {
      reasons.push(`${id} (P(wrong) = ${answer.noul.toFixed(2)})`);
    }
  }
  return { ok: reasons.length === 0, reasons };
}
var CONCEPTION_FIRE_THRESHOLD = 0.5;
var CONCEPTION_FACTOR_KEYS = [
  "sex",
  "cycle_stage_id",
  "cycle_day",
  "womb_fullness_pct",
  "womb_receptivity_pct",
  "cervix_state_id",
  "breeding_count"
];
function buildConceptionQuestions(candidates) {
  const factors = {};
  const questions = {};
  for (const candidate of candidates) {
    const summary = CONCEPTION_FACTOR_KEYS.filter((key) => {
      const value = candidate.stats[key];
      return value !== undefined && value !== null && value !== "";
    }).map((key) => `${key}=${String(candidate.stats[key])}`);
    factors[candidate.name] = summary.join(", ");
    questions[`conceive:${candidate.name}`] = {
      type: "noul",
      instructions: `"${candidate.name}" is in a fertile window with womb fullness in the gray zone (above the 85% threshold, ` + `below the automatic 100%). Given her tracked factors (${summary.join(", ")}) and the scene narrative, ` + `does fertilization occur this turn? Repeated internal finishes (breeding_count), high womb receptivity, ` + `ovulation/rut, and a split cervix (cervix_state_id=7) raise the odds; contraception, low receptivity, ` + `and marginal cycle timing lower them.`,
      criteria: {
        true: `Fertilization occurs for ${candidate.name} this turn`,
        false: `No fertilization for ${candidate.name} this turn`
      }
    };
  }
  return { state: { tracked_characters: factors }, questions };
}
function interpretConceptionAnswers(answers, candidates, fireThreshold = CONCEPTION_FIRE_THRESHOLD) {
  const fired = [];
  for (const candidate of candidates) {
    const answer = answers[`conceive:${candidate.name}`];
    if (answer?.type !== "noul")
      continue;
    if (answer.noul >= fireThreshold)
      fired.push(candidate.name);
  }
  return fired;
}

// src/backend.ts
var typeSafeCorsTransport = (url, options) => spindle.cors(url, options);
spindle.frontendCapabilities?.declare("message_tag_interceptor");
var FERTILITY_CYCLE_BIAS_VALUES = [
  "random",
  "menstruating",
  "start_follicular",
  "close_ovulation",
  "ovulating",
  "start_luteal",
  "end_luteal"
];
var DEFAULT_CONFIG = {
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
  typeSafeConfidenceFloor: 0.6
};
var TYPE_SAFE_ENCLAVE_KEY = "typesafe_api_key";
var CONFIG_PATH = "preferences.json";
var config = { ...DEFAULT_CONFIG };
var lastSimStats = "{}";
var activeUserId = null;
var loadedConfigUserId = null;
var activeSimTrackerMacroContent = "";
var firstMessageFertilityHint = "";
var activeChatId = null;
var chatTrackerHistory = new Map;
var hydratedTrackerChats = new Map;
var trackerHydrations = new Map;
var trackerHistoryRevisions = new Map;
var trackerHistoryScope = "";
var conceptionNotified = new Set;
var CONCEPTION_CONFIG = {
  threshold: 85,
  autoAt: 100,
  earlyLutealMaxDay: 19
};
var runtime = {
  grantedPermissions: new Set,
  seededPresets: [],
  seededPresetsLoaded: false
};
function getAllPresets() {
  return mergeTemplatePresets(getTemplatePresets(), runtime.seededPresets, config.userPresets);
}
function getActivePreset() {
  return getAllPresets().find((preset) => preset.id === config.templateId) || getTemplatePresetById(config.templateId) || getTemplatePresetById(DEFAULT_CONFIG.templateId);
}
function sanitizeIdentifier(value) {
  if (typeof value !== "string")
    return DEFAULT_CONFIG.codeBlockIdentifier;
  const trimmed = value.trim().toLowerCase();
  if (!trimmed)
    return DEFAULT_CONFIG.codeBlockIdentifier;
  return trimmed.replace(/[^a-z0-9_-]/g, "") || DEFAULT_CONFIG.codeBlockIdentifier;
}
function sanitizeTagName(value) {
  if (typeof value !== "string")
    return DEFAULT_CONFIG.trackerTagName;
  const trimmed = value.trim().toLowerCase();
  if (!trimmed)
    return DEFAULT_CONFIG.trackerTagName;
  return trimmed.replace(/[^a-z0-9_-]/g, "") || DEFAULT_CONFIG.trackerTagName;
}
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function buildTrackerFenceRegex(identifier, flags = "i") {
  const cleanIdentifier = sanitizeIdentifier(identifier);
  const escapedIdentifier = escapeRegex(cleanIdentifier);
  return new RegExp(String.raw`\`\`\`[ \t]*${escapedIdentifier}(?=[ \t\r\n]|$)[^\n\r]*\r?\n([\s\S]*?)\r?\n?\s*\`\`\``, flags);
}
function parseTagAttributes(raw) {
  const out = {};
  const re = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  let match;
  while ((match = re.exec(raw)) !== null) {
    const key = match[1] || "";
    if (!key)
      continue;
    out[key] = match[2] ?? match[3] ?? match[4] ?? "";
  }
  return out;
}
function buildTrackerTagRegex(tagName, flags = "i") {
  const safeTag = escapeRegex(sanitizeTagName(tagName));
  return new RegExp(String.raw`<${safeTag}\b([^>]*)>([\s\S]*?)<\/${safeTag}>`, flags);
}
function extractSimBlock(message, identifier) {
  const re = buildTrackerFenceRegex(identifier, "i");
  const match = message.match(re);
  if (!match)
    return null;
  return match[1]?.trim() || null;
}
function extractTrackerTag(message, tagName, identifier) {
  const re = buildTrackerTagRegex(tagName, "ig");
  const cleanIdentifier = sanitizeIdentifier(identifier);
  let match;
  while ((match = re.exec(message)) !== null) {
    const attrs = parseTagAttributes(match[1] || "");
    const typeAttr = sanitizeIdentifier(attrs.type || "");
    if (typeAttr && typeAttr !== cleanIdentifier)
      continue;
    return (match[2] || "").trim() || null;
  }
  return null;
}
function extractTrackerTagLoose(message, tagName) {
  const re = buildTrackerTagRegex(tagName, "ig");
  const match = re.exec(message);
  return match ? (match[2] || "").trim() || null : null;
}
function extractAnyTrackerFencePayload(message) {
  const fenceRe = /```[ \t]*([a-z0-9_-]+)(?=[ \t\r\n]|$)[^\n\r]*\r?\n([\s\S]*?)\r?\n?\s*```/gi;
  let match;
  while ((match = fenceRe.exec(message)) !== null) {
    const payload = (match[2] || "").trim();
    if (!payload)
      continue;
    const directTagPayload = extractTrackerTagLoose(payload, config.trackerTagName);
    if (directTagPayload)
      return directTagPayload;
    const parsed = parseTrackerPayload(payload);
    if (parsed)
      return payload;
  }
  return null;
}
function legacyHiddenDivTrackerRanges(message) {
  const ranges = [];
  const divRe = /<div\b([^>]*)>([\s\S]*?)<\/div>/gi;
  let match;
  while ((match = divRe.exec(message)) !== null) {
    const attrs = match[1] || "";
    const inner = match[2] || "";
    const full = match[0] || "";
    if (typeof match.index !== "number" || !full)
      continue;
    if (!/style\s*=\s*(?:"[^"]*display\s*:\s*none\s*;?[^"]*"|'[^']*display\s*:\s*none\s*;?[^']*')/i.test(attrs)) {
      continue;
    }
    if (!extractLegacyHiddenDivNormalizedPayload(inner, config.codeBlockIdentifier))
      continue;
    ranges.push({ start: match.index, end: match.index + full.length });
  }
  return ranges;
}
function extractLegacyHiddenDivNormalizedPayload(inner, identifier) {
  const directTagPayload = extractTrackerTagLoose(inner, config.trackerTagName);
  if (directTagPayload)
    return directTagPayload;
  const fencedPayload = extractSimBlock(inner, identifier) || (identifier !== DEFAULT_CONFIG.codeBlockIdentifier ? extractSimBlock(inner, DEFAULT_CONFIG.codeBlockIdentifier) : null) || extractAnyTrackerFencePayload(inner);
  if (!fencedPayload)
    return null;
  return extractTrackerTagLoose(fencedPayload, config.trackerTagName) || fencedPayload.trim() || null;
}
function extractLegacyHiddenDivTrackerPayload(message) {
  const divRe = /<div\b([^>]*)>([\s\S]*?)<\/div>/gi;
  let match;
  while ((match = divRe.exec(message)) !== null) {
    const attrs = match[1] || "";
    const inner = match[2] || "";
    if (!/style\s*=\s*(?:"[^"]*display\s*:\s*none\s*;?[^"]*"|'[^']*display\s*:\s*none\s*;?[^']*')/i.test(attrs)) {
      continue;
    }
    const payload = extractLegacyHiddenDivNormalizedPayload(inner, config.codeBlockIdentifier);
    if (payload)
      return payload;
  }
  return null;
}
function extractTrackerPayloadFromMessage(message) {
  return extractTrackerTag(message, config.trackerTagName, config.codeBlockIdentifier) || extractSimBlock(message, config.codeBlockIdentifier) || extractLegacyHiddenDivTrackerPayload(message);
}
function sanitizeTrackerFormat(value) {
  return value === "yaml" ? "yaml" : "json";
}
function sanitizeTemplateId(value) {
  if (typeof value !== "string")
    return DEFAULT_CONFIG.templateId;
  const trimmed = value.trim();
  return trimmed || DEFAULT_CONFIG.templateId;
}
function sanitizeRetainCount(value) {
  if (typeof value !== "number" || Number.isNaN(value))
    return DEFAULT_CONFIG.retainTrackerCount;
  return Math.max(0, Math.min(20, Math.floor(value)));
}
function upgradeLegacyImportedPreset(preset) {
  const html = preset.htmlTemplate || "";
  const isMissingAttire = !html.includes("nw-attire");
  const bundled = getTemplatePresetById("narrative-weave-simtracker");
  const bundledRevision = Number(bundled.extSettings?.presetRevision) || 0;
  const importedRevision = Number(preset.extSettings?.presetRevision) || 0;
  const isOutdatedRevision = importedRevision < bundledRevision;
  const isLegacyNarrativeWeave = preset.templateName === "Narrative Weave SimTracker" && html.includes("nw-turn-updates") && html.includes("nw-delta-segment") && (!html.includes("nw-stat-numbers") || isMissingAttire || isOutdatedRevision);
  if (!isLegacyNarrativeWeave)
    return preset;
  return {
    ...preset,
    htmlTemplate: bundled.htmlTemplate || preset.htmlTemplate,
    ...isMissingAttire || isOutdatedRevision ? {
      sysPrompt: bundled.sysPrompt || preset.sysPrompt,
      displayInstructions: bundled.displayInstructions || preset.displayInstructions,
      inlineTemplatesEnabled: bundled.inlineTemplatesEnabled ?? preset.inlineTemplatesEnabled,
      inlineTemplates: bundled.inlineTemplates || preset.inlineTemplates,
      customFields: bundled.customFields || preset.customFields,
      extSettings: bundled.extSettings || preset.extSettings
    } : {}
  };
}
function sanitizePresetArray(value) {
  if (!Array.isArray(value))
    return [];
  return value.filter((item) => item && typeof item === "object").map((item, idx) => {
    const p = item;
    return upgradeLegacyImportedPreset({
      id: typeof p.id === "string" && p.id ? p.id : `user-preset-${idx}`,
      templateName: typeof p.templateName === "string" ? p.templateName : `User Preset ${idx + 1}`,
      templateAuthor: typeof p.templateAuthor === "string" ? p.templateAuthor : "User",
      htmlTemplate: typeof p.htmlTemplate === "string" ? p.htmlTemplate : "",
      sysPrompt: typeof p.sysPrompt === "string" ? p.sysPrompt : "",
      displayInstructions: typeof p.displayInstructions === "string" ? p.displayInstructions : "",
      inlineTemplatesEnabled: typeof p.inlineTemplatesEnabled === "boolean" ? p.inlineTemplatesEnabled : false,
      inlineTemplates: Array.isArray(p.inlineTemplates) ? p.inlineTemplates : [],
      customFields: Array.isArray(p.customFields) ? p.customFields : [],
      extSettings: p.extSettings && typeof p.extSettings === "object" ? p.extSettings : {}
    });
  });
}
function sanitizeSinglePreset(value, fallbackId) {
  if (!value || typeof value !== "object")
    return null;
  const p = value;
  return {
    id: typeof p.id === "string" && p.id ? p.id : fallbackId,
    templateName: typeof p.templateName === "string" && p.templateName ? p.templateName : fallbackId,
    templateAuthor: typeof p.templateAuthor === "string" ? p.templateAuthor : "Seeded",
    htmlTemplate: typeof p.htmlTemplate === "string" ? p.htmlTemplate : "",
    sysPrompt: typeof p.sysPrompt === "string" ? p.sysPrompt : "",
    displayInstructions: typeof p.displayInstructions === "string" ? p.displayInstructions : "",
    inlineTemplatesEnabled: typeof p.inlineTemplatesEnabled === "boolean" ? p.inlineTemplatesEnabled : false,
    inlineTemplates: Array.isArray(p.inlineTemplates) ? p.inlineTemplates : [],
    customFields: Array.isArray(p.customFields) ? p.customFields : [],
    extSettings: p.extSettings && typeof p.extSettings === "object" ? p.extSettings : {}
  };
}
function sanitizeInlinePacks(value) {
  if (!Array.isArray(value))
    return [];
  return value.filter((item) => item && typeof item === "object");
}
function sanitizeInlineEnabled(value) {
  return typeof value === "boolean" ? value : DEFAULT_CONFIG.enableInlineTemplates;
}
function sanitizeBool(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}
function sanitizeStr(value, fallback) {
  return typeof value === "string" ? value.trim() : fallback;
}
function sanitizeFertilityCycleBias(value) {
  return typeof value === "string" && FERTILITY_CYCLE_BIAS_VALUES.includes(value) ? value : DEFAULT_CONFIG.fertilityCycleBias;
}
function sanitizeSecondaryLLMModel(value, fallback) {
  const raw = sanitizeStr(value, fallback);
  const lowered = raw.toLowerCase();
  if (lowered === "string" || lowered === "your-model-here" || lowered === "model" || lowered === "null" || lowered === "undefined") {
    return "";
  }
  return raw;
}
function sanitizeMessageCount(value) {
  if (typeof value !== "number" || Number.isNaN(value))
    return DEFAULT_CONFIG.secondaryLLMMessageCount;
  return Math.max(1, Math.min(50, Math.floor(value)));
}
function sanitizeTemperature(value) {
  if (typeof value !== "number" || Number.isNaN(value))
    return DEFAULT_CONFIG.secondaryLLMTemperature;
  return Math.max(0, Math.min(2, Math.round(value * 100) / 100));
}
function sanitizeTypeSafeModel(value) {
  const model = sanitizeStr(value, DEFAULT_CONFIG.typeSafeModel);
  return model || DEFAULT_CONFIG.typeSafeModel;
}
function sanitizeConfidenceFloor(value) {
  const floor = typeof value === "number" && Number.isFinite(value) ? value : DEFAULT_CONFIG.typeSafeConfidenceFloor;
  return Math.min(0.95, Math.max(0.3, Math.round(floor * 100) / 100));
}
function hasPermission(name) {
  return runtime.grantedPermissions.has(name);
}
async function trackEvent(eventName, payload, options) {
  if (!hasPermission("event_tracking"))
    return;
  try {
    await spindle.events.track(eventName, payload, options);
  } catch {}
}
function readMessageContext(payload) {
  if (!payload || typeof payload !== "object") {
    return { chatId: null, messageId: null, content: null };
  }
  const obj = payload;
  const nestedMessage = obj.message && typeof obj.message === "object" ? obj.message : {};
  const nestedChat = obj.chat && typeof obj.chat === "object" ? obj.chat : {};
  const chatIdCandidates = [obj.chatId, obj.chat_id, nestedMessage.chatId, nestedMessage.chat_id, nestedChat.id, obj.id];
  const messageIdCandidates = [obj.messageId, obj.message_id, nestedMessage.id, nestedMessage.messageId, obj.id];
  const content = typeof nestedMessage.content === "string" ? nestedMessage.content : typeof obj.content === "string" ? obj.content : null;
  const chatId = chatIdCandidates.find((value) => typeof value === "string" && value.trim().length > 0);
  const messageId = messageIdCandidates.find((value) => typeof value === "string" && value.trim().length > 0);
  return {
    chatId: chatId || null,
    messageId: messageId || null,
    content,
    index: typeof nestedMessage.index_in_chat === "number" ? nestedMessage.index_in_chat : typeof obj.index_in_chat === "number" ? obj.index_in_chat : undefined
  };
}
function ensureTrackerHistoryScope() {
  const scope = JSON.stringify([loadedConfigUserId, config.trackerTagName, config.codeBlockIdentifier]);
  if (scope !== trackerHistoryScope) {
    trackerHistoryScope = scope;
    chatTrackerHistory.clear();
    hydratedTrackerChats.clear();
    trackerHydrations.clear();
    trackerHistoryRevisions.clear();
  }
  return scope;
}
function invalidateTrackerHistory(chatId) {
  ensureTrackerHistoryScope();
  if (!chatId)
    return;
  trackerHistoryRevisions.set(chatId, (trackerHistoryRevisions.get(chatId) || 0) + 1);
  hydratedTrackerChats.delete(chatId);
}
function recordChatTracker(chatId, messageId, payload, index) {
  ensureTrackerHistoryScope();
  if (!chatId || !messageId)
    return;
  const trimmed = payload.trim();
  if (!trimmed)
    return;
  let history = chatTrackerHistory.get(chatId);
  if (!history) {
    history = [];
    chatTrackerHistory.set(chatId, history);
  }
  const existingIdx = history.findIndex((entry) => entry.messageId === messageId);
  const existing = history[existingIdx];
  if (existing?.payload === trimmed && (index === undefined || existing.index === index))
    return;
  invalidateTrackerHistory(chatId);
  if (existingIdx >= 0) {
    history[existingIdx] = { messageId, payload: trimmed, index: index ?? existing.index, sourcePayload: trimmed };
  } else {
    history.push({ messageId, payload: trimmed, index, sourcePayload: trimmed });
  }
  history.sort((a, b) => (a.index ?? Infinity) - (b.index ?? Infinity));
}
function forgetChatTracker(chatId, messageId) {
  invalidateTrackerHistory(chatId);
  if (!chatId || !messageId)
    return;
  const history = chatTrackerHistory.get(chatId);
  if (!history)
    return;
  const idx = history.findIndex((entry) => entry.messageId === messageId);
  if (idx >= 0)
    history.splice(idx, 1);
}
function getChatTrackerHistory(chatId) {
  ensureTrackerHistoryScope();
  if (!chatId)
    return [];
  return chatTrackerHistory.get(chatId) || [];
}
function trackerHistoryLimit() {
  return Math.max(3, sanitizeRetainCount(config.retainTrackerCount) + 2);
}
async function rehydrateChatTrackerHistory(chatId, minimumEntries = trackerHistoryLimit()) {
  if (!chatId)
    return;
  const scope = ensureTrackerHistoryScope();
  while (scope === ensureTrackerHistoryScope()) {
    const revision = trackerHistoryRevisions.get(chatId) || 0;
    const cached = hydratedTrackerChats.get(chatId);
    if (cached?.revision === revision && (cached.complete || cached.minimum >= minimumEntries))
      return;
    const pending = trackerHydrations.get(chatId);
    if (pending) {
      try {
        await pending;
      } catch {
        return;
      }
      continue;
    }
    const hydration = (async () => {
      const lean = (spindle.host?.capabilities?.["chat-lean-messages-v1"] || 0) >= 1;
      const options = {
        light: true,
        includeExtra: false,
        ownMetadataOnly: true
      };
      const read = (readOptions) => spindle.chat.getMessages(chatId, readOptions);
      let messages = lean ? await read({ ...options, tail: 100 }) : await spindle.chat.getMessages(chatId);
      if (scope !== ensureTrackerHistoryScope())
        return;
      const scan = (rows) => {
        const entries = [];
        for (let i = rows.length - 1;i >= 0 && entries.length < minimumEntries; i -= 1) {
          const message = rows[i];
          const payload = extractTrackerPayloadFromMessage(message.content);
          if (payload)
            entries.unshift({
              messageId: message.id,
              payload: payload.trim(),
              index: message.index_in_chat,
              sourcePayload: payload.trim()
            });
        }
        return entries;
      };
      let found = scan(messages);
      let complete = !lean || messages.length < 100;
      if (!complete && found.length < minimumEntries) {
        messages = await read(options);
        if (scope !== ensureTrackerHistoryScope())
          return;
        found = scan(messages);
        complete = true;
      }
      if ((trackerHistoryRevisions.get(chatId) || 0) !== revision)
        return;
      const existing = new Map(getChatTrackerHistory(chatId).map((entry) => [entry.messageId, entry]));
      const rowsById = new Map(messages.map((message) => [message.id, message]));
      const preserveAdjustment = (entry) => {
        const previous = existing.get(entry.messageId);
        return previous && (previous.sourcePayload ?? previous.payload) === entry.payload ? { ...entry, payload: previous.payload } : entry;
      };
      const foundIds = new Set(found.map((entry) => entry.messageId));
      const history = [];
      for (const entry of existing.values()) {
        if (foundIds.has(entry.messageId))
          continue;
        const row = rowsById.get(entry.messageId);
        if (!row) {
          if (!complete)
            history.push(entry);
          continue;
        }
        const payload = extractTrackerPayloadFromMessage(row.content)?.trim();
        if (payload)
          history.push(preserveAdjustment({
            messageId: row.id,
            payload,
            sourcePayload: payload,
            index: row.index_in_chat
          }));
      }
      history.push(...found.map(preserveAdjustment));
      history.sort((a, b) => (a.index ?? Infinity) - (b.index ?? Infinity));
      chatTrackerHistory.set(chatId, history);
      hydratedTrackerChats.set(chatId, {
        minimum: minimumEntries,
        complete: complete && found.length < minimumEntries,
        revision
      });
    })();
    trackerHydrations.set(chatId, hydration);
    try {
      await hydration;
    } catch (error) {
      spindle.log.warn(`Tracker history lookup failed: ${error instanceof Error ? error.message : String(error)}`);
      return;
    } finally {
      if (trackerHydrations.get(chatId) === hydration)
        trackerHydrations.delete(chatId);
    }
  }
}
function getRecentChatTrackers(chatId, limit, excludeMessageId) {
  if (!chatId || limit <= 0)
    return [];
  const history = chatTrackerHistory.get(chatId);
  if (!history || history.length === 0)
    return [];
  const filtered = excludeMessageId ? history.filter((entry) => entry.messageId !== excludeMessageId) : history.slice();
  if (filtered.length <= limit)
    return filtered;
  return filtered.slice(filtered.length - limit);
}
function getCharactersFromPayload(payload) {
  const chars = payload.characters;
  if (!Array.isArray(chars))
    return [];
  return chars.filter((c) => c && typeof c === "object" && !Array.isArray(c));
}
function isFemaleOrFuta(stats) {
  const sex = String(stats.sex || "").toLowerCase();
  return ["female", "futanari", "futa", "both", "intersex", "hermaphrodite"].includes(sex);
}
function isInFertileWindow(stats) {
  const stage = String(stats.cycle_stage || "").toLowerCase();
  const stageId = Number(stats.cycle_stage_id || 0);
  if (stage === "ovulation" || stageId === 3)
    return true;
  if (stage === "rut" || stageId === 6)
    return true;
  if (stage === "luteal" || stageId === 4) {
    const day = Number(stats.cycle_day || 0);
    return day > 0 && day <= CONCEPTION_CONFIG.earlyLutealMaxDay;
  }
  return false;
}
function extractCurrentDate(payload) {
  const world = payload.worldData;
  const date = world?.current_date;
  if (typeof date === "string" && date.trim())
    return date.trim();
  return new Date().toISOString().slice(0, 10);
}
function isAlreadyConceivedOrPregnant(stats) {
  return stats.preg === true || stats.conceived === true || stats.conception_date === true;
}
function coinFlip() {
  return Math.random() < 0.5;
}
async function checkConceptionTriggers(chatId, payload, narrative) {
  if (!chatId)
    return [];
  const characters = getCharactersFromPayload(payload);
  const triggered = [];
  const grayZone = [];
  for (const stats of characters) {
    if (!isFemaleOrFuta(stats))
      continue;
    if (isAlreadyConceivedOrPregnant(stats)) {
      const key = `${chatId}::${stats.name}`;
      if (conceptionNotified.has(key))
        conceptionNotified.delete(key);
      continue;
    }
    if (!isInFertileWindow(stats))
      continue;
    const fullness = Number(stats.womb_fullness_pct);
    if (!Number.isFinite(fullness) || fullness <= CONCEPTION_CONFIG.threshold)
      continue;
    const name = String(stats.name || "Unknown");
    const key = `${chatId}::${name}`;
    if (conceptionNotified.has(key)) {
      triggered.push(name);
      continue;
    }
    if (fullness >= CONCEPTION_CONFIG.autoAt) {
      conceptionNotified.add(key);
      triggered.push(name);
    } else {
      grayZone.push({ name, stats });
    }
  }
  if (grayZone.length === 0)
    return triggered;
  for (const name of await resolveGrayZoneConception(chatId, grayZone, narrative)) {
    conceptionNotified.add(`${chatId}::${name}`);
    triggered.push(name);
  }
  return triggered;
}
async function resolveGrayZoneConception(chatId, candidates, narrative) {
  if (config.typeSafeEnabled && config.typeSafeConception && config.typeSafeApiKey.trim() && hasPermission("cors_proxy")) {
    try {
      const plan = buildConceptionQuestions(candidates);
      const answers = await evaluateTypeSafe(typeSafeCorsTransport, { apiKey: config.typeSafeApiKey.trim(), model: config.typeSafeModel }, { scene: narrative.slice(0, VERIFY_NARRATIVE_CHAR_CAP), ...plan.state }, plan.questions);
      const fired = interpretConceptionAnswers(answers, candidates);
      await trackEvent("sst.typesafe.conception_decided", { fired, considered: candidates.map((c) => c.name) }, { chatId: chatId ?? undefined });
      return fired;
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      spindle.log.warn(`TypeSafe conception gate unavailable, falling back to coin flip: ${detail}`);
      await trackEvent("sst.typesafe.error", { stage: "conception", error: detail }, { level: "warn", chatId: chatId ?? undefined });
    }
  }
  return candidates.filter(() => coinFlip()).map((c) => c.name);
}
function latestNarrativeBeat(messages) {
  for (let i = messages.length - 1;i >= 0; i -= 1) {
    const msg = messages[i];
    if (!msg || msg.role !== "user" || typeof msg.content !== "string" || !msg.content.trim())
      continue;
    return msg.content;
  }
  return "";
}
function planForcedConception(chatId, names, conceptionDate) {
  if (!chatId || names.length === 0)
    return null;
  const history = chatTrackerHistory.get(chatId);
  if (!history || history.length === 0)
    return null;
  const latest = history[history.length - 1];
  const parsed = parseTrackerPayload(latest.payload);
  if (!parsed)
    return null;
  const characters = getCharactersFromPayload(parsed);
  let mutated = false;
  for (const char of characters) {
    if (typeof char.name !== "string" || !names.includes(char.name))
      continue;
    if (char.preg === true || char.conceived === true)
      continue;
    char.conceived = true;
    if (typeof char.conception_date !== "string" || !char.conception_date.trim()) {
      char.conception_date = conceptionDate;
    }
    mutated = true;
  }
  if (!mutated)
    return null;
  const newPayload = JSON.stringify(parsed, null, 2);
  return { messageId: latest.messageId, oldPayload: latest.payload, newPayload };
}
function commitForcedConception(chatId, plan) {
  const history = chatTrackerHistory.get(chatId);
  if (!history)
    return;
  const idx = history.findIndex((entry) => entry.messageId === plan.messageId);
  if (idx === -1)
    return;
  history[idx] = { ...history[idx], payload: plan.newPayload };
}
function rewriteTrackerInMessages(messages, oldPayload, newPayload) {
  const oldTrim = oldPayload.trim();
  if (!oldTrim || oldTrim === newPayload.trim())
    return;
  for (let i = 0;i < messages.length; i += 1) {
    const msg = messages[i];
    if (!msg || typeof msg.content !== "string")
      continue;
    const found = extractTrackerPayloadFromMessage(msg.content);
    if (!found || found.trim() !== oldTrim)
      continue;
    messages[i] = { ...msg, content: msg.content.replace(oldPayload, newPayload) };
  }
}
function buildConceptionDirective(names) {
  if (names.length === 0)
    return "";
  const subject = names.length === 1 ? names[0] : names.join(", ");
  const verb = names.length === 1 ? "has" : "have";
  const pronoun = names.length === 1 ? "her" : "them";
  return `CONCEPTION DIRECTIVE: ${subject} ${verb} conceived. The prior tracker has been updated in-place to reflect this \u2014 \`conceived: true\` with \`conception_date\` set. PRESERVE this state on the next tracker emission; do not revert ${pronoun} to \`conceived: false\`. Do NOT set \`preg: true\` yet; that transition happens later as the narrative reveals the pregnancy.`;
}
function parseTrackerPayload(raw) {
  const cleaned = raw.trim().replace(/([\s:[,{])\+(\d+(?:\.\d+)?)([\s,}\]\n\r]|$)/g, "$1$2$3");
  if (!cleaned)
    return null;
  try {
    const json = JSON.parse(cleaned);
    if (json && typeof json === "object")
      return json;
  } catch {}
  try {
    const yaml = parse(cleaned);
    if (yaml && typeof yaml === "object")
      return yaml;
  } catch {
    return null;
  }
  return null;
}
function formatTrackerForPrompt(raw) {
  const parsed = parseTrackerPayload(raw);
  if (!parsed)
    return raw.trim();
  const lines = [];
  const indent = (depth) => "  ".repeat(depth);
  const scalar = (value) => {
    if (value === null)
      return "null";
    if (typeof value === "string") {
      const compact = value.replace(/\s*\r?\n\s*/g, " / ").trim();
      return compact || "(empty)";
    }
    return String(value);
  };
  const appendValue = (key, value, depth) => {
    const prefix = `${indent(depth)}- ${key}:`;
    if (Array.isArray(value)) {
      if (value.length === 0) {
        lines.push(`${prefix} (none)`);
        return;
      }
      if (value.every((item) => item === null || typeof item !== "object")) {
        lines.push(`${prefix} ${value.map(scalar).join(", ")}`);
        return;
      }
      lines.push(prefix);
      value.forEach((item, index) => {
        if (item && typeof item === "object" && !Array.isArray(item)) {
          const entries = Object.entries(item);
          if (entries.length === 0) {
            lines.push(`${indent(depth + 1)}- Item ${index + 1}: (empty)`);
            return;
          }
          const preferredIndex = entries.findIndex(([entryKey, entryValue]) => entryKey === "name" && (entryValue === null || typeof entryValue !== "object"));
          const firstIndex = preferredIndex >= 0 ? preferredIndex : 0;
          const [firstKey, firstValue] = entries[firstIndex];
          const remainingEntries = entries.filter((_, entryIndex) => entryIndex !== firstIndex);
          if (firstValue === null || typeof firstValue !== "object") {
            lines.push(`${indent(depth + 1)}- ${firstKey}: ${scalar(firstValue)}`);
          } else {
            lines.push(`${indent(depth + 1)}- Item ${index + 1}:`);
            appendValue(firstKey, firstValue, depth + 2);
          }
          remainingEntries.forEach(([childKey, childValue]) => {
            appendValue(childKey, childValue, depth + 2);
          });
          return;
        }
        appendValue(`Item ${index + 1}`, item, depth + 1);
      });
      return;
    }
    if (value && typeof value === "object") {
      const entries = Object.entries(value);
      if (entries.length === 0) {
        lines.push(`${prefix} (empty)`);
        return;
      }
      lines.push(prefix);
      entries.forEach(([childKey, childValue]) => appendValue(childKey, childValue, depth + 1));
      return;
    }
    lines.push(`${prefix} ${scalar(value)}`);
  };
  const entries = Object.entries(parsed);
  if (entries.length === 0)
    return "- Tracker: (none yet)";
  entries.forEach(([key, value]) => appendValue(key, value, 0));
  return lines.join(`
`);
}
function setDeep(target, path, value) {
  const parts = path.split(".").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0)
    return;
  let cursor = target;
  for (let i = 0;i < parts.length - 1; i += 1) {
    const key = parts[i];
    const existing = cursor[key];
    if (!existing || typeof existing !== "object" || Array.isArray(existing)) {
      cursor[key] = {};
    }
    cursor = cursor[key];
  }
  cursor[parts[parts.length - 1]] = value;
}
function inferExampleValue(key, description) {
  const k = key.toLowerCase();
  const d = description.toLowerCase();
  if (k === "name")
    return "Character Name";
  if (k.includes("date") && k.includes("time"))
    return "YYYY-MM-DD HH:MM";
  if (k.includes("date"))
    return "YYYY-MM-DD";
  if (k.includes("time"))
    return "HH:MM";
  if (k.includes("bg") || k.includes("color"))
    return "HEX_COLOR";
  if (/[\[(](?:number|integer|int|float)[\])]/.test(d))
    return 0;
  if (/[\[(](?:boolean|bool)[\])]/.test(d))
    return false;
  if (/[\[(](?:string|text)[\])]/.test(d))
    return "";
  if (/[\[(](?:array|list)[\])]/.test(d)) {
    if (k.includes("connection"))
      return [{ name: "Target", affinity: 0 }];
    return [];
  }
  if (/\b\d+\s*=/.test(d))
    return 0;
  if (/-?\d+\s*(?:to|[-\u2013\u2014])\s*-?\d+/.test(d))
    return 0;
  if (k === "preg" || k === "inactive" || k === "alive" || k === "dead")
    return false;
  if (/\btrue\/false\b|\bboolean\b/.test(d))
    return false;
  if (k.includes("icon") || k.includes("thought") || k.includes("status"))
    return "";
  if (d.includes("array") || d.includes("[{")) {
    if (k.includes("connection"))
      return [{ name: "Target", affinity: 0 }];
    return [];
  }
  const numericKeySignals = [
    "ap",
    "dp",
    "tp",
    "cp",
    "hp",
    "mp",
    "xp",
    "sp",
    "affection",
    "desire",
    "trust",
    "contempt",
    "affinity",
    "health",
    "vitality",
    "level",
    "turn",
    "count",
    "days",
    "months",
    "years",
    "hours",
    "minutes",
    "score",
    "points",
    "rating",
    "index",
    "react",
    "reason"
  ];
  if (numericKeySignals.some((term) => k.includes(term)))
    return 0;
  if (d.includes("number"))
    return 0;
  if (k.endsWith("s") && !k.endsWith("us") && !k.endsWith("ss") && !k.endsWith("is")) {
    if (k.includes("connection"))
      return [{ name: "Target", affinity: 0 }];
    return [];
  }
  return "";
}
function buildTemplateExampleData() {
  const preset = getActivePreset();
  const fields = Array.isArray(preset.customFields) ? preset.customFields : [];
  const worldData = {
    current_date: "YYYY-MM-DD",
    current_time: "HH:MM"
  };
  const character = {
    name: "Character Name"
  };
  for (const field of fields) {
    const key = typeof field?.key === "string" ? field.key.trim() : "";
    if (!key)
      continue;
    const description = typeof field?.description === "string" ? field.description : "";
    const sample = inferExampleValue(key, description);
    if (key.startsWith("worldData.")) {
      setDeep(worldData, key.slice("worldData.".length), sample);
      continue;
    }
    const normalizedKey = key.replace(/^character\./i, "").replace(/^characters\[\]\./i, "");
    if (!normalizedKey || normalizedKey.toLowerCase() === "name")
      continue;
    setDeep(character, normalizedKey, sample);
  }
  return {
    worldData,
    characters: [character]
  };
}
function buildExampleTrackerBlock(format, identifier) {
  const data = buildTemplateExampleData();
  return formatTrackerPayload(data, format, identifier);
}
function formatTrackerPayload(data, format, identifier) {
  const tagName = sanitizeTagName(config.trackerTagName);
  const safeIdentifier = sanitizeIdentifier(identifier);
  const body = format === "yaml" ? stringify3(data).trimEnd() : JSON.stringify(data, null, 2);
  return `<${tagName} type="${safeIdentifier}">
${body}
</${tagName}>`;
}
function buildCommandResponse(payload) {
  return {
    type: "command_result",
    payload
  };
}
function makeStarterTrackerBlock() {
  return buildExampleTrackerBlock(config.trackerFormat, config.codeBlockIdentifier);
}
function replaceTrackerBlock(content, identifier, replacementBlock) {
  const tagRe = buildTrackerTagRegex(config.trackerTagName, "ig");
  const desiredType = sanitizeIdentifier(identifier);
  let replaced = false;
  const withTag = content.replace(tagRe, (full, attrsRaw) => {
    const attrs = parseTagAttributes(String(attrsRaw || ""));
    const foundType = sanitizeIdentifier(attrs.type || "");
    if (foundType && foundType !== desiredType)
      return full;
    if (replaced)
      return full;
    replaced = true;
    return replacementBlock;
  });
  if (replaced)
    return withTag;
  const re = buildTrackerFenceRegex(identifier, "i");
  return withTag.replace(re, replacementBlock);
}
async function mutateChatForCommand(command, arg1, ctx) {
  if (!hasPermission("chat_mutation") || !ctx.chatId)
    return null;
  let messages = [];
  try {
    messages = await spindle.chat.getMessages(ctx.chatId);
  } catch {
    return null;
  }
  let latestTrackerMessage = null;
  for (let i = messages.length - 1;i >= 0; i -= 1) {
    const msg = messages[i];
    if (extractTrackerPayloadFromMessage(msg.content)) {
      latestTrackerMessage = msg;
      break;
    }
  }
  if (command === "/sst-add") {
    const target = messages.findLast((msg) => msg.role === "assistant") || null;
    if (!target) {
      return {
        command: "sst-add",
        ok: false,
        message: "No assistant message found to append tracker tag.",
        mode: "chat_mutation"
      };
    }
    if (extractTrackerPayloadFromMessage(target.content)) {
      return {
        command: "sst-add",
        ok: false,
        message: "Latest assistant message already contains a tracker tag.",
        mode: "chat_mutation"
      };
    }
    const block = makeStarterTrackerBlock();
    const updatedContent = `${target.content.trimEnd()}

${block}`;
    await spindle.chat.updateMessage(ctx.chatId, target.id, { content: updatedContent });
    await trackEvent("sst.command.add", { mode: "chat_mutation" }, { chatId: ctx.chatId });
    return {
      command: "sst-add",
      ok: true,
      message: "Added starter tracker tag to latest assistant message.",
      block,
      mode: "chat_mutation"
    };
  }
  if (!latestTrackerMessage) {
    return {
      command: command.replace("/", ""),
      ok: false,
      message: "No tracker tag found in current chat.",
      mode: "chat_mutation"
    };
  }
  const raw = extractTrackerPayloadFromMessage(latestTrackerMessage.content);
  if (!raw) {
    return {
      command: command.replace("/", ""),
      ok: false,
      message: "Latest tracker tag could not be read.",
      mode: "chat_mutation"
    };
  }
  const parsed = parseTrackerPayload(raw);
  if (!parsed) {
    return {
      command: command.replace("/", ""),
      ok: false,
      message: "Latest tracker tag is invalid and cannot be rewritten.",
      mode: "chat_mutation"
    };
  }
  const targetFormat = command === "/sst-convert" ? arg1 === "yaml" ? "yaml" : arg1 === "json" ? "json" : config.trackerFormat : config.trackerFormat;
  const replacement = formatTrackerPayload(parsed, targetFormat, config.codeBlockIdentifier);
  const updatedContent = replaceTrackerBlock(latestTrackerMessage.content, config.codeBlockIdentifier, replacement);
  await spindle.chat.updateMessage(ctx.chatId, latestTrackerMessage.id, { content: updatedContent });
  lastSimStats = targetFormat === "yaml" ? stringify3(parsed) : JSON.stringify(parsed, null, 2);
  pushMacroValues();
  await trackEvent(command === "/sst-convert" ? "sst.command.convert" : "sst.command.regen", { mode: "chat_mutation", format: targetFormat }, { chatId: ctx.chatId });
  return {
    command: command.replace("/", ""),
    ok: true,
    message: command === "/sst-convert" ? `Converted latest tracker to ${targetFormat.toUpperCase()} and updated chat message.` : "Rebuilt latest tracker tag in preferred format and updated chat message.",
    block: replacement,
    mode: "chat_mutation"
  };
}
async function handleSlashCommand(content, ctx) {
  const trimmed = content.trim();
  if (!trimmed.startsWith("/sst-"))
    return null;
  const [commandRaw, arg1] = trimmed.split(/\s+/);
  const command = commandRaw;
  if (!["/sst-add", "/sst-convert", "/sst-regen"].includes(command)) {
    return buildCommandResponse({
      command: commandRaw.replace("/", ""),
      ok: false,
      message: "Unknown SST command. Supported: /sst-add, /sst-convert, /sst-regen",
      mode: "fallback"
    });
  }
  const chatResult = await mutateChatForCommand(command, arg1, ctx);
  if (chatResult) {
    return buildCommandResponse(chatResult);
  }
  if (command === "/sst-convert") {
    const target = arg1 === "yaml" ? "yaml" : arg1 === "json" ? "json" : config.trackerFormat;
    if (!lastSimStats || lastSimStats === "{}") {
      return buildCommandResponse({
        command: "sst-convert",
        ok: false,
        message: "No tracker tag found yet.",
        mode: "fallback"
      });
    }
    const parsed = parseTrackerPayload(lastSimStats);
    if (!parsed) {
      return buildCommandResponse({
        command: "sst-convert",
        ok: false,
        message: "Latest tracker tag is invalid and cannot be converted.",
        mode: "fallback"
      });
    }
    const block = formatTrackerPayload(parsed, target, config.codeBlockIdentifier);
    lastSimStats = target === "yaml" ? stringify3(parsed) : JSON.stringify(parsed, null, 2);
    pushMacroValues();
    await trackEvent("sst.command.convert", { mode: "fallback", format: target }, ctx.chatId ? { chatId: ctx.chatId } : undefined);
    return buildCommandResponse({
      command: "sst-convert",
      ok: true,
      message: `Converted latest tracker to ${target.toUpperCase()}.`,
      block,
      mode: "fallback"
    });
  }
  if (command === "/sst-add") {
    const block = makeStarterTrackerBlock();
    await trackEvent("sst.command.add", { mode: "fallback" }, ctx.chatId ? { chatId: ctx.chatId } : undefined);
    return buildCommandResponse({
      command: "sst-add",
      ok: true,
      message: "Generated a starter tracker tag.",
      block,
      mode: "fallback"
    });
  }
  if (!lastSimStats || lastSimStats === "{}") {
    return buildCommandResponse({
      command: "sst-regen",
      ok: false,
      message: "No tracker tag to regenerate yet. Use /sst-add first.",
      mode: "fallback"
    });
  }
  const parsed = parseTrackerPayload(lastSimStats);
  if (!parsed) {
    return buildCommandResponse({
      command: "sst-regen",
      ok: false,
      message: "Latest tracker is invalid and cannot be regenerated.",
      mode: "fallback"
    });
  }
  const block = formatTrackerPayload(parsed, config.trackerFormat, config.codeBlockIdentifier);
  await trackEvent("sst.command.regen", { mode: "fallback", format: config.trackerFormat }, ctx.chatId ? { chatId: ctx.chatId } : undefined);
  return buildCommandResponse({
    command: "sst-regen",
    ok: true,
    message: "Rebuilt latest tracker tag in preferred format.",
    block,
    mode: "fallback"
  });
}
async function loadConfig(userId) {
  if (!userId)
    throw new Error("A user id is required to load SimTracker settings.");
  try {
    const parsed = await spindle.userStorage.getJson(CONFIG_PATH, {
      fallback: { ...DEFAULT_CONFIG },
      userId
    });
    config = {
      trackerTagName: sanitizeTagName(parsed.trackerTagName),
      codeBlockIdentifier: sanitizeIdentifier(parsed.codeBlockIdentifier),
      hideSimBlocks: sanitizeBool(parsed.hideSimBlocks, DEFAULT_CONFIG.hideSimBlocks),
      templateId: sanitizeTemplateId(parsed.templateId),
      trackerFormat: sanitizeTrackerFormat(parsed.trackerFormat),
      retainTrackerCount: sanitizeRetainCount(parsed.retainTrackerCount),
      enableInlineTemplates: sanitizeInlineEnabled(parsed.enableInlineTemplates),
      enableOrganSfx: sanitizeBool(parsed.enableOrganSfx, DEFAULT_CONFIG.enableOrganSfx),
      userPresets: sanitizePresetArray(parsed.userPresets),
      inlinePacks: sanitizeInlinePacks(parsed.inlinePacks),
      useSecondaryLLM: sanitizeBool(parsed.useSecondaryLLM, DEFAULT_CONFIG.useSecondaryLLM),
      secondaryLLMConnectionId: sanitizeStr(parsed.secondaryLLMConnectionId, DEFAULT_CONFIG.secondaryLLMConnectionId),
      secondaryLLMModel: sanitizeSecondaryLLMModel(parsed.secondaryLLMModel, DEFAULT_CONFIG.secondaryLLMModel),
      secondaryLLMMessageCount: sanitizeMessageCount(parsed.secondaryLLMMessageCount),
      secondaryLLMTemperature: sanitizeTemperature(parsed.secondaryLLMTemperature),
      secondaryLLMStripHTML: sanitizeBool(parsed.secondaryLLMStripHTML, DEFAULT_CONFIG.secondaryLLMStripHTML),
      fertilityCycleBias: sanitizeFertilityCycleBias(parsed.fertilityCycleBias),
      typeSafeEnabled: sanitizeBool(parsed.typeSafeEnabled, DEFAULT_CONFIG.typeSafeEnabled),
      typeSafeApiKey: "",
      typeSafeModel: sanitizeTypeSafeModel(parsed.typeSafeModel),
      typeSafeQuickAppend: sanitizeBool(parsed.typeSafeQuickAppend, DEFAULT_CONFIG.typeSafeQuickAppend),
      typeSafeVerify: sanitizeBool(parsed.typeSafeVerify, DEFAULT_CONFIG.typeSafeVerify),
      typeSafeConception: sanitizeBool(parsed.typeSafeConception, DEFAULT_CONFIG.typeSafeConception),
      typeSafeConfidenceFloor: sanitizeConfidenceFloor(parsed.typeSafeConfidenceFloor)
    };
    config.typeSafeApiKey = await loadTypeSafeApiKey(userId);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    spindle.log.error(`Failed to load SimTracker settings for user ${userId}: ${message}`);
    throw new Error(`Unable to load saved settings: ${message}`);
  }
  loadedConfigUserId = userId;
  pushMacroValues();
}
async function ensureConfigForUser(userId) {
  if (!userId)
    return;
  if (activeUserId === userId && loadedConfigUserId === userId)
    return;
  activeUserId = userId;
  await loadConfig(userId);
}
async function loadSeededTemplatePresets() {
  if (runtime.seededPresetsLoaded)
    return;
  const seeded = [];
  try {
    const templatesRoot = "templates";
    const hasTemplatesDir = await spindle.storage.exists(templatesRoot);
    if (!hasTemplatesDir) {
      runtime.seededPresets = [];
      runtime.seededPresetsLoaded = true;
      return;
    }
    const visited = new Set;
    const jsonPaths = new Set;
    const toStoragePath = (entry, base) => {
      const normalized = entry.replace(/^\/+/, "").replace(/\\/g, "/");
      if (!normalized)
        return base;
      if (normalized === base || normalized.startsWith(`${base}/`))
        return normalized;
      return `${base}/${normalized}`;
    };
    const walk = async (dirPath) => {
      if (visited.has(dirPath))
        return;
      visited.add(dirPath);
      const entries = await spindle.storage.list(dirPath);
      for (const entry of entries) {
        const fullPath = toStoragePath(entry, dirPath);
        try {
          const stat = await spindle.storage.stat(fullPath);
          if (!stat.exists)
            continue;
          if (stat.isDirectory) {
            await walk(fullPath);
            continue;
          }
          if (stat.isFile && fullPath.toLowerCase().endsWith(".json")) {
            jsonPaths.add(fullPath);
          }
        } catch {}
      }
    };
    await walk(templatesRoot);
    for (const path of jsonPaths) {
      try {
        const stat = await spindle.storage.stat(path);
        if (!stat.exists || !stat.isFile)
          continue;
        const fileName = path.split("/").pop() || "seeded-template";
        const fileId = fileName.replace(/\.json$/i, "").replace(/[^a-z0-9_-]+/gi, "-").toLowerCase();
        const parsed = await spindle.storage.getJson(path, { fallback: {} });
        const preset = sanitizeSinglePreset(parsed, fileId);
        if (preset && preset.htmlTemplate) {
          seeded.push(preset);
        }
      } catch {}
    }
  } catch {}
  runtime.seededPresets = seeded;
  runtime.seededPresetsLoaded = true;
}
async function saveConfig(userId, configToSave = config) {
  if (!userId)
    throw new Error("A user id is required to save SimTracker settings.");
  await spindle.userStorage.setJson(CONFIG_PATH, { ...configToSave, typeSafeApiKey: "" }, { indent: 2, userId });
}
async function loadTypeSafeApiKey(userId) {
  try {
    return await spindle.enclave.get(TYPE_SAFE_ENCLAVE_KEY, userId) ?? "";
  } catch (err) {
    spindle.log.warn(`Enclave unavailable; TypeSafe key not loaded: ${err instanceof Error ? err.message : String(err)}`);
  }
  return "";
}
async function syncTypeSafeKeyToEnclave(userId, nextKey, previousKey) {
  const next = nextKey.trim();
  try {
    if (next && next !== previousKey) {
      await spindle.enclave.put(TYPE_SAFE_ENCLAVE_KEY, next, userId);
    } else if (!next && previousKey) {
      await spindle.enclave.delete(TYPE_SAFE_ENCLAVE_KEY, userId);
    }
  } catch (err) {
    spindle.log.warn(`Failed to persist the TypeSafe key to the enclave: ${err instanceof Error ? err.message : String(err)}`);
  }
}
spindle.on("MESSAGE_SENT", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    const ctx = readMessageContext(payload);
    const message = ctx.content;
    if (typeof message !== "string")
      return;
    if (ctx.chatId) {
      activeChatId = ctx.chatId;
      rehydrateChatTrackerHistory(ctx.chatId);
    }
    const commandResult = await handleSlashCommand(message, ctx);
    if (commandResult) {
      spindle.sendToFrontend(commandResult, activeUserId || undefined);
      await trackEvent("sst.command.result", {
        command: commandResult.payload.command,
        ok: commandResult.payload.ok,
        mode: commandResult.payload.mode || "fallback"
      }, ctx.chatId ? { chatId: ctx.chatId } : undefined);
    }
    const sim = extractTrackerPayloadFromMessage(message);
    if (sim) {
      lastSimStats = sim;
      recordChatTracker(ctx.chatId, ctx.messageId, sim, ctx.index);
      pushMacroValues();
      await trackEvent("sst.tracker.detected", { identifier: config.codeBlockIdentifier }, ctx.chatId ? { chatId: ctx.chatId } : undefined);
    }
  })();
});
spindle.on("MESSAGE_EDITED", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    const ctx = readMessageContext(payload);
    if (ctx.chatId)
      activeChatId = ctx.chatId;
    if (typeof ctx.content !== "string")
      return;
    const sim = extractTrackerPayloadFromMessage(ctx.content);
    if (sim) {
      lastSimStats = sim;
      recordChatTracker(ctx.chatId, ctx.messageId, sim, ctx.index);
      pushMacroValues();
      await trackEvent("sst.tracker.detected", { identifier: config.codeBlockIdentifier, source: "message_edited" }, ctx.chatId ? { chatId: ctx.chatId } : undefined);
      return;
    }
    forgetChatTracker(ctx.chatId, ctx.messageId);
  })();
});
var onTrackerSwipe = (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    if (!payload || typeof payload !== "object")
      return;
    const obj = payload;
    const chatId = typeof obj.chatId === "string" ? obj.chatId : null;
    if (chatId)
      activeChatId = chatId;
    const message = obj.message && typeof obj.message === "object" ? obj.message : null;
    if (!chatId || !message)
      return;
    const messageId = typeof message.id === "string" ? message.id : null;
    if (!messageId)
      return;
    const action = typeof obj.action === "string" ? obj.action : "";
    const activeSwipeId = typeof message.swipe_id === "number" ? message.swipe_id : 0;
    const activeContent = typeof message.content === "string" ? message.content : Array.isArray(message.swipes) && typeof message.swipes[activeSwipeId] === "string" ? message.swipes[activeSwipeId] : "";
    const payloadText = extractTrackerPayloadFromMessage(activeContent);
    if (payloadText) {
      recordChatTracker(chatId, messageId, payloadText, typeof message.index_in_chat === "number" ? message.index_in_chat : undefined);
      lastSimStats = payloadText;
      pushMacroValues();
    } else {
      forgetChatTracker(chatId, messageId);
    }
    await trackEvent("sst.swipe.synced", { action, swipeId: typeof obj.swipeId === "number" ? obj.swipeId : null }, { chatId });
  })();
};
spindle.on("MESSAGE_SWIPED", onTrackerSwipe);
spindle.on("SWIPE_EDITED", onTrackerSwipe);
spindle.on("MESSAGE_TAG_INTERCEPTED", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    if (!payload || typeof payload !== "object")
      return;
    const obj = payload;
    const tagName = typeof obj.tagName === "string" ? sanitizeTagName(obj.tagName) : "";
    if (tagName !== sanitizeTagName(config.trackerTagName))
      return;
    const attrs = obj.attrs && typeof obj.attrs === "object" ? obj.attrs : {};
    const tagType = sanitizeIdentifier(typeof attrs.type === "string" ? attrs.type : "");
    if (tagType && tagType !== sanitizeIdentifier(config.codeBlockIdentifier))
      return;
    const content = typeof obj.content === "string" ? obj.content.trim() : "";
    if (!content)
      return;
    const isStreaming = obj.isStreaming === true;
    if (isStreaming)
      return;
    const chatId = typeof obj.chatId === "string" ? obj.chatId : null;
    const messageId = typeof obj.messageId === "string" ? obj.messageId : null;
    const history = getChatTrackerHistory(chatId);
    const latest = history[history.length - 1];
    if (!latest || latest.messageId !== messageId || (latest.sourcePayload ?? latest.payload) === content)
      return;
    if (chatId)
      activeChatId = chatId;
    lastSimStats = content;
    recordChatTracker(chatId, messageId, content, latest.index);
    pushMacroValues();
    await trackEvent("sst.tracker.detected", { identifier: config.codeBlockIdentifier, source: "message_tag_intercepted" });
  })();
});
spindle.registerMacro({
  name: "sim_format",
  category: "extension:silly_sim_tracker",
  description: "Example tracker tag format",
  returnType: "string",
  handler: ""
});
spindle.registerMacro({
  name: "sim_tracker",
  category: "extension:silly_sim_tracker",
  description: "Main tracker instructions for the active template",
  returnType: "string",
  handler: ""
});
spindle.registerMacro({
  name: "last_sim_stats",
  category: "extension:silly_sim_tracker",
  description: "The latest tracker state as a compact Markdown list",
  returnType: "string",
  handler: ""
});
function sanitizeSysPromptForWireFormat(base, tagName, identifier) {
  if (!base)
    return base;
  const safeTag = sanitizeTagName(tagName);
  const safeId = sanitizeIdentifier(identifier);
  const idEsc = escapeRegex(safeId);
  const wrap = (body) => `<${safeTag} type="${safeId}">
${body.trim()}
</${safeTag}>`;
  const idFenceRe = new RegExp(String.raw`\`\`\`[ \t]*${idEsc}\b[^\n]*\r?\n([\s\S]*?)\r?\n?[ \t]*\`\`\``, "gi");
  let out = base.replace(idFenceRe, (_m, body) => wrap(body));
  const dataFenceRe = /```[ \t]*(?:json|yaml|yml)\b[^\n]*\r?\n([\s\S]*?)\r?\n?[ \t]*```/gi;
  out = out.replace(dataFenceRe, (match, body) => {
    const looksLikeTracker = /\bworldData\b|\bcharacters?\b|"name"\s*:/.test(body);
    return looksLikeTracker ? wrap(body) : match;
  });
  const textRe = new RegExp(String.raw`\`?${idEsc}\`?[ \t]*code[ \t-]*block(?:s)?`, "gi");
  out = out.replace(textRe, `${safeTag} tag`);
  return out;
}
var FIELD_APPLICABILITY_DIRECTIVE = [
  "### FIELD APPLICABILITY \u2014 OMIT FIELDS THAT CANNOT APPLY",
  "",
  "The schema example above lists every field this template can track; it is a schema reference, not a fill-in sheet to copy onto every character. For each character, emit only the fields their anatomy allows and omit the rest entirely:",
  "",
  '- **Anatomy gate.** The schema marks which groups apply to which `sex` (e.g. groups labeled "female / futanari" or "male / futanari"). Never emit, for a character, a field describing anatomy or biology that character does not have.',
  "- **Universal fields stay.** Groups the schema marks for all characters \u2014 bodily functions every body has, like bladder/urination and anal state \u2014 are emitted every turn even when they hold defaults. Scene content never removes them.",
  '- **Absent, not blank.** "Omit" means the key is missing from that character\'s object \u2014 never `0`, `""`, or `false` standing in for "does not apply".',
  `- **Prune inherited state.** If a previous tracker state lists a field that this character's anatomy cannot have, drop it instead of carrying it forward as "unchanged".`,
  "- **Reversible.** When a previously omitted field becomes applicable \u2014 e.g. a biology or anatomy change such as a transformation \u2014 begin emitting it that turn and keep it thereafter.",
  '- **Precedence.** These rules override any instruction to emit "every field" / "full schema" / "no omissions", and any per-group "`0` for others" default: fields outside a character\'s anatomy are omitted, not zeroed. Never drop a field the character\'s anatomy allows.'
].join(`
`);
function pushMacroValues() {
  const fmt = buildExampleTrackerBlock(config.trackerFormat, config.codeBlockIdentifier);
  spindle.updateMacroValue("sim_format", fmt);
  const tag = sanitizeTagName(config.trackerTagName);
  const id = sanitizeIdentifier(config.codeBlockIdentifier);
  const rawBase = getActivePreset().sysPrompt || "";
  const base = sanitizeSysPromptForWireFormat(rawBase, tag, id);
  const directive = [
    "IMPORTANT OUTPUT FORMAT:",
    "Do not emit markdown code fences for tracker data.",
    "Emit a single XML block using this exact wrapper:",
    `<${tag} type="${id}">`,
    "{...tracker JSON or YAML...}",
    `</${tag}>`,
    "Narrative text must remain outside the tracker tag."
  ].join(`
`);
  let simTracker = base ? directive + `

` + base.replace(/\{\{sim_format\}\}/g, fmt) : directive + `

` + fmt;
  simTracker += `

` + FIELD_APPLICABILITY_DIRECTIVE;
  if (firstMessageFertilityHint) {
    simTracker += `

` + firstMessageFertilityHint;
  }
  activeSimTrackerMacroContent = simTracker;
  spindle.updateMacroValue("sim_tracker", simTracker);
  spindle.updateMacroValue("last_sim_stats", formatTrackerForPrompt(lastSimStats || "{}"));
}
var secondaryGenerationChain = Promise.resolve();
var queuedSecondaryJobs = new Set;
function enqueueSecondaryGeneration(chatId, messageId) {
  const key = `${chatId}::${messageId}`;
  if (queuedSecondaryJobs.has(key))
    return secondaryGenerationChain;
  queuedSecondaryJobs.add(key);
  secondaryGenerationChain = secondaryGenerationChain.catch(() => {
    return;
  }).then(() => generateTrackerWithSecondaryLLM(chatId, messageId)).catch((err) => {
    spindle.log.error(`Queued secondary LLM generation failed: ${err instanceof Error ? err.message : String(err)}`);
  }).finally(() => {
    queuedSecondaryJobs.delete(key);
  });
  return secondaryGenerationChain;
}
function stripStructuralHTML(text) {
  if (!text)
    return text;
  const tagsToRemove = [
    "div",
    "details",
    "summary",
    "section",
    "article",
    "aside",
    "nav",
    "header",
    "footer",
    "main",
    "figure",
    "figcaption",
    "blockquote",
    "pre",
    "code",
    "script",
    "style",
    "iframe",
    "object",
    "embed"
  ];
  let stripped = text;
  for (const tag of tagsToRemove) {
    stripped = stripped.replace(new RegExp(`<${tag}[^>]*>[\\s\\S]*?<\\/${tag}>`, "gi"), "");
    stripped = stripped.replace(new RegExp(`<${tag}[^>]*\\/>`, "gi"), "");
  }
  return stripped.replace(/\s+/g, " ").trim();
}
var SECONDARY_LLM_MODEL_PLACEHOLDERS = new Set(["", "string", "model", "your-model-here", "null", "undefined"]);
function describeMissingModelGuidance() {
  return "Secondary LLM model is not configured. Open SimTracker settings \u2192 Secondary LLM and enter a real model id (e.g. `gpt-4o-mini`, `claude-haiku-4-5`, `deepseek-chat`). The provider rejected the request because the model field was empty or a placeholder.";
}
function describeRejectedModelGuidance(model) {
  return `The provider rejected the configured model id \`${model}\`. Open SimTracker settings \u2192 Secondary LLM and confirm the override matches a model this connection can serve, or clear the override to fall back to the connection's default.`;
}
async function commitTrackerAppend(chatId, targetMessage, parsed, via) {
  const trackerBlock = formatTrackerPayload(parsed, config.trackerFormat, config.codeBlockIdentifier);
  const updatedContent = `${targetMessage.content.trimEnd()}

${trackerBlock}`;
  await spindle.chat.updateMessage(chatId, targetMessage.id, { content: updatedContent });
  lastSimStats = config.trackerFormat === "yaml" ? stringify3(parsed) : JSON.stringify(parsed, null, 2);
  recordChatTracker(chatId, targetMessage.id, lastSimStats, targetMessage.index_in_chat);
  pushMacroValues();
  spindle.log.info(`Tracker append complete via ${via}`);
  spindle.sendToFrontend({
    type: "secondary_generation_complete",
    chatId,
    messageId: targetMessage.id,
    content: updatedContent,
    via
  }, activeUserId || undefined);
}
async function generateTrackerWithSecondaryLLM(chatId, targetMessageId) {
  if (!config.useSecondaryLLM)
    return;
  if (!hasPermission("generation")) {
    spindle.log.warn("Secondary LLM generation requires 'generation' permission");
    return;
  }
  if (!hasPermission("chat_mutation")) {
    spindle.log.warn("Secondary LLM generation requires 'chat_mutation' permission");
    return;
  }
  const trimmedModel = (config.secondaryLLMModel || "").trim();
  spindle.sendToFrontend({ type: "secondary_generation_started", chatId, messageId: targetMessageId }, activeUserId || undefined);
  try {
    await rehydrateChatTrackerHistory(chatId);
    const messages = await spindle.chat.getMessages(chatId);
    if (!messages.length)
      return;
    const targetMessage = messages.find((m) => m.id === targetMessageId);
    if (!targetMessage || targetMessage.role !== "assistant")
      return;
    if (extractTrackerPayloadFromMessage(targetMessage.content))
      return;
    const preset = getActivePreset();
    const systemPrompt = preset.sysPrompt || "";
    const formatExample = buildExampleTrackerBlock(config.trackerFormat, config.codeBlockIdentifier);
    let processedPrompt = systemPrompt.replace(/\{\{sim_format\}\}/g, formatExample);
    processedPrompt += `

` + FIELD_APPLICABILITY_DIRECTIVE;
    const tagName = sanitizeTagName(config.trackerTagName);
    const identifier = config.codeBlockIdentifier;
    const messageCount = config.secondaryLLMMessageCount;
    const recentMessages = messages.filter((m) => m.role !== "system").slice(-messageCount);
    const retainSetting = Number.isFinite(config.retainTrackerCount) ? config.retainTrackerCount : 3;
    const historyLimit = Math.max(0, Math.min(10, retainSetting));
    let historicalTrackers = historyLimit === 0 ? [] : getRecentChatTrackers(chatId, historyLimit, targetMessageId).map((entry) => entry.payload);
    if (historyLimit > 0 && historicalTrackers.length === 0) {
      const nonSystem = messages.filter((m) => m.role !== "system");
      const targetIdx = nonSystem.findIndex((m) => m.id === targetMessageId);
      const scanEnd = targetIdx >= 0 ? targetIdx : nonSystem.length;
      const found = [];
      for (let i = scanEnd - 1;i >= 0 && found.length < historyLimit; i -= 1) {
        const payload = extractTrackerPayloadFromMessage(nonSystem[i].content);
        if (payload)
          found.unshift(payload);
      }
      historicalTrackers = found;
    }
    if (config.typeSafeEnabled && config.typeSafeQuickAppend && config.typeSafeApiKey.trim() && hasPermission("cors_proxy")) {
      const previousPayload = historicalTrackers.length > 0 ? parseTrackerPayload(historicalTrackers[historicalTrackers.length - 1]) : null;
      if (previousPayload) {
        let fastLaneMessage = targetMessage.content.replace(buildTrackerTagRegex(tagName, "ig"), "").replace(buildTrackerFenceRegex(identifier, "gi"), "");
        if (config.secondaryLLMStripHTML)
          fastLaneMessage = stripStructuralHTML(fastLaneMessage);
        const fields = (Array.isArray(preset.customFields) ? preset.customFields : []).map((field) => ({
          key: typeof field?.key === "string" ? field.key : "",
          description: typeof field?.description === "string" ? field.description : ""
        })).filter((field) => field.key);
        const plan = buildFastLanePlan({ message: fastLaneMessage.trim(), previousPayload, fields });
        if (plan) {
          let answers = null;
          try {
            answers = await evaluateTypeSafe(typeSafeCorsTransport, { apiKey: config.typeSafeApiKey.trim(), model: config.typeSafeModel }, plan.state, plan.questions);
          } catch (err) {
            const detail = err instanceof Error ? err.message : String(err);
            spindle.log.warn(`TypeSafe fast lane unavailable, falling back to full secondary LLM: ${detail}`);
            await trackEvent("sst.typesafe.error", { stage: "fast-lane", error: detail }, { level: "warn", chatId });
          }
          if (answers) {
            const gate = interpretGate(answers, config.typeSafeConfidenceFloor);
            if (gate === "skip") {
              spindle.log.info("TypeSafe gate: no tracker changes warranted for this message");
              await trackEvent("sst.typesafe.gate_skip", { messageId: targetMessageId }, { chatId });
              spindle.sendToFrontend({ type: "secondary_generation_skipped", chatId, messageId: targetMessageId }, activeUserId || undefined);
              return;
            }
            if (gate === "fast") {
              const result = applyFastLaneAnswers(previousPayload, plan.directives, answers, config.typeSafeConfidenceFloor);
              if (result.changed.length > 0) {
                await commitTrackerAppend(chatId, targetMessage, result.payload, "typesafe-fast-lane");
                await trackEvent("sst.typesafe.fast_append", { changed: result.changed }, { chatId });
                return;
              }
              await trackEvent("sst.typesafe.fast_append_fallback", { reason: "no-confident-changes" }, { chatId });
            }
          }
        }
      }
    }
    if (!hasPermission("generation_parameters")) {
      const guidance = "Secondary LLM generation requires the 'generation_parameters' permission so the configured model id reaches the provider. Grant it in SimTracker's permission prompt and try again.";
      spindle.log.warn(guidance);
      spindle.sendToFrontend({ type: "secondary_generation_error", message: guidance, chatId, messageId: targetMessageId }, activeUserId || undefined);
      return;
    }
    if (SECONDARY_LLM_MODEL_PLACEHOLDERS.has(trimmedModel.toLowerCase())) {
      const guidance = describeMissingModelGuidance();
      spindle.log.warn(guidance);
      spindle.sendToFrontend({ type: "secondary_generation_error", message: guidance, chatId, messageId: targetMessageId }, activeUserId || undefined);
      return;
    }
    const tagRe = buildTrackerTagRegex(tagName, "ig");
    const fenceRe = buildTrackerFenceRegex(identifier, "gi");
    const cleanedMessages = recentMessages.map((msg) => {
      let content = msg.content;
      content = content.replace(tagRe, "").trim();
      content = content.replace(fenceRe, "").trim();
      if (config.secondaryLLMStripHTML) {
        content = stripStructuralHTML(content);
      }
      return { role: msg.role, content };
    });
    let conversationText = processedPrompt + `

`;
    if (historicalTrackers.length === 1) {
      conversationText += `Previous tracker state:
` + formatTrackerForPrompt(historicalTrackers[0]) + `

`;
    } else if (historicalTrackers.length > 1) {
      conversationText += `Previous tracker states (oldest \u2192 most recent, ${historicalTrackers.length} shown):

`;
      historicalTrackers.forEach((snap, idx) => {
        const stepsBack = historicalTrackers.length - 1 - idx;
        const label = stepsBack === 0 ? "Most recent" : `${stepsBack} turn${stepsBack === 1 ? "" : "s"} ago`;
        conversationText += `--- ${label} ---
${formatTrackerForPrompt(snap)}

`;
      });
    }
    conversationText += `Recent conversation:

`;
    for (const msg of cleanedMessages) {
      conversationText += `${msg.role === "user" ? "User" : "Character"}: ${msg.content}

`;
    }
    const hasHistory = historicalTrackers.length > 0;
    conversationText += `
Based on the above conversation${hasHistory ? " and the previous tracker state(s) above" : ""}, generate ONLY the raw ${config.trackerFormat.toUpperCase()} data (without code fences or backticks). ${hasHistory ? "Treat the most recent prior state as the baseline and mutate only the fields that the new narrative actually changes \u2014 keep unchanged fields stable so the tracker progression stays consistent. " : ""}Output ONLY the ${config.trackerFormat.toUpperCase()} structure directly, with no comments or acknowledgements of any instructions.`;
    const llmMessages = [
      { role: "user", content: conversationText }
    ];
    const parameters = {
      model: trimmedModel,
      temperature: config.secondaryLLMTemperature
    };
    spindle.log.info(`Secondary LLM request \u2192 chat=${chatId} target=${targetMessageId} connection=${config.secondaryLLMConnectionId || "(default)"} model=${trimmedModel} temperature=${config.secondaryLLMTemperature} history=${historicalTrackers.length} contextMessages=${cleanedMessages.length}`);
    const generationRequest = {
      type: "raw",
      messages: llmMessages,
      parameters,
      connection_id: config.secondaryLLMConnectionId || undefined,
      userId: activeUserId || undefined,
      model: trimmedModel
    };
    const result = await spindle.generate.raw(generationRequest);
    const resultObj = result;
    const generatedText = typeof resultObj.content === "string" ? resultObj.content : "";
    if (!generatedText) {
      spindle.log.warn("Secondary LLM returned empty response");
      spindle.sendToFrontend({ type: "secondary_generation_error", message: "Empty response from LLM", chatId, messageId: targetMessageId }, activeUserId || undefined);
      return;
    }
    let sanitized = generatedText.trim();
    sanitized = sanitized.replace(/^```(?:json|yaml|yml)\s*/i, "");
    sanitized = sanitized.replace(/^```\s*/, "");
    sanitized = sanitized.replace(/\s*```\s*$/, "");
    sanitized = sanitized.trim();
    const parsed = parseTrackerPayload(sanitized);
    if (!parsed) {
      spindle.log.warn("Secondary LLM response could not be parsed as valid tracker data");
      spindle.sendToFrontend({ type: "secondary_generation_error", message: "LLM response was not valid tracker data", chatId, messageId: targetMessageId }, activeUserId || undefined);
      return;
    }
    if (config.typeSafeEnabled && config.typeSafeVerify && config.typeSafeApiKey.trim() && hasPermission("cors_proxy") && historicalTrackers.length > 0) {
      const previousPayload = parseTrackerPayload(historicalTrackers[historicalTrackers.length - 1]);
      const narrative = cleanedMessages.map((msg) => `${msg.role === "user" ? "User" : "Character"}: ${msg.content}`).join(`

`);
      const verifyPlan = previousPayload ? buildVerifyPlan({ narrative, previousPayload, generatedPayload: parsed }) : null;
      if (verifyPlan) {
        try {
          const verdict = interpretVerifyAnswers(await evaluateTypeSafe(typeSafeCorsTransport, { apiKey: config.typeSafeApiKey.trim(), model: config.typeSafeModel }, verifyPlan.state, verifyPlan.questions));
          if (!verdict.ok) {
            const message = `TypeSafe verification rejected the generated tracker: ${verdict.reasons.join("; ")}`;
            spindle.log.warn(message);
            spindle.sendToFrontend({ type: "secondary_generation_error", message, chatId, messageId: targetMessageId }, activeUserId || undefined);
            await trackEvent("sst.typesafe.verify_reject", { reasons: verdict.reasons }, { level: "warn", chatId });
            return;
          }
          await trackEvent("sst.typesafe.verify_pass", {}, { chatId });
        } catch (err) {
          const detail = err instanceof Error ? err.message : String(err);
          spindle.log.warn(`TypeSafe verification unavailable, appending anyway: ${detail}`);
          await trackEvent("sst.typesafe.error", { stage: "verify", error: detail }, { level: "warn", chatId });
        }
      }
    }
    await commitTrackerAppend(chatId, targetMessage, parsed, "secondary-llm");
    await trackEvent("sst.secondary_generation.complete", {
      connectionId: config.secondaryLLMConnectionId,
      model: config.secondaryLLMModel
    }, { chatId });
  } catch (err) {
    const rawMessage = err instanceof Error ? err.message : String(err);
    const looksLikeModelError = /\bmodel\b/i.test(rawMessage) && /(missing|invalid|empty|required|not.*found)/i.test(rawMessage);
    const message = looksLikeModelError ? `${rawMessage}

${describeRejectedModelGuidance(trimmedModel)}` : rawMessage;
    spindle.log.error(`Secondary LLM generation failed: ${rawMessage}`);
    spindle.sendToFrontend({ type: "secondary_generation_error", message, chatId, messageId: targetMessageId }, activeUserId || undefined);
    await trackEvent("sst.secondary_generation.failed", { error: rawMessage }, { level: "error" });
  }
}
function pickInitialCycleState(bias) {
  const roll = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  switch (bias) {
    case "menstruating": {
      const day = roll(1, 5);
      return { day, description: `menstruating (cycle_stage_id 1)` };
    }
    case "start_follicular": {
      const day = roll(6, 10);
      return { day, description: `in the early follicular phase (cycle_stage_id 2)` };
    }
    case "close_ovulation": {
      const day = roll(11, 13);
      return { day, description: `late in the follicular phase, approaching ovulation (cycle_stage_id 2)` };
    }
    case "ovulating": {
      const day = roll(14, 16);
      return { day, description: `ovulating (cycle_stage_id 3)` };
    }
    case "start_luteal": {
      const day = roll(17, 21);
      return { day, description: `in the early luteal phase (cycle_stage_id 4)` };
    }
    case "end_luteal": {
      const day = roll(24, 28);
      return { day, description: `late in the luteal phase, pre-menstrual (cycle_stage_id 4)` };
    }
    case "random":
    default: {
      const day = roll(1, 28);
      return { day, description: "" };
    }
  }
}
function buildFirstMessageHint(bias) {
  const { day, description } = pickInitialCycleState(bias);
  if (!description && bias !== "random")
    return "";
  const qualifier = description ? `, ${description}` : "";
  return `INITIAL STATE: Female and Futanari characters begin on day ${day} of their fertility cycle already${qualifier}. Reflect this in the first tracker.`;
}
spindle.on("GENERATION_STARTED", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    if (!payload || typeof payload !== "object")
      return;
    const obj = payload;
    const chatId = typeof obj.chatId === "string" ? obj.chatId : null;
    if (!chatId)
      return;
    activeChatId = chatId;
    await rehydrateChatTrackerHistory(chatId);
    const previousHint = firstMessageFertilityHint;
    firstMessageFertilityHint = "";
    try {
      const isNewChat = getChatTrackerHistory(chatId).length === 0 && await (async () => {
        const msgs = await spindle.chat.getMessages(chatId);
        return msgs.filter((m) => m.role === "user").length === 1;
      })();
      if (isNewChat) {
        firstMessageFertilityHint = buildFirstMessageHint(config.fertilityCycleBias);
      }
    } catch {}
    if (previousHint !== firstMessageFertilityHint)
      pushMacroValues();
  })();
});
spindle.on("CHAT_SWITCHED", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    if (!payload || typeof payload !== "object")
      return;
    const obj = payload;
    const chatId = typeof obj.chatId === "string" ? obj.chatId : typeof obj.chat_id === "string" ? obj.chat_id : null;
    if (chatId)
      activeChatId = chatId;
    if (chatId) {
      rehydrateChatTrackerHistory(chatId, 2);
    }
  })();
});
spindle.on("MESSAGE_DELETED", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    const ctx = readMessageContext(payload);
    if (!ctx.chatId || !ctx.messageId)
      return;
    forgetChatTracker(ctx.chatId, ctx.messageId);
    spindle.log.info(`Forgot tracker side-channel entry for deleted message ${ctx.messageId} in chat ${ctx.chatId}`);
  })();
});
spindle.on("GENERATION_ENDED", (payload, userId) => {
  (async () => {
    await ensureConfigForUser(userId);
    const ctx = readMessageContext(payload);
    if (ctx.chatId) {
      activeChatId = ctx.chatId;
      rehydrateChatTrackerHistory(ctx.chatId);
    }
    if (!config.useSecondaryLLM)
      return;
    if (!hasPermission("generation") || !hasPermission("chat_mutation"))
      return;
    if (!ctx.chatId)
      return;
    let chatMessages;
    try {
      chatMessages = await spindle.chat.getMessages(ctx.chatId);
    } catch {
      return;
    }
    const latestAssistant = chatMessages.findLast((m) => m.role === "assistant");
    if (!latestAssistant)
      return;
    const existingPayload = extractTrackerPayloadFromMessage(latestAssistant.content);
    if (existingPayload) {
      recordChatTracker(ctx.chatId, latestAssistant.id, existingPayload, latestAssistant.index_in_chat);
      return;
    }
    enqueueSecondaryGeneration(ctx.chatId, latestAssistant.id);
  })();
});
function collectTrackerBlockRanges(content, identifier) {
  if (!content)
    return [];
  const desiredType = sanitizeIdentifier(identifier);
  const ranges = [];
  const seenStarts = new Set;
  const fenceRe = buildTrackerFenceRegex(identifier, "gi");
  const tagRe = buildTrackerTagRegex(config.trackerTagName, "gi");
  for (const match of content.matchAll(fenceRe)) {
    const text = match[0] || "";
    const start = match.index;
    if (typeof start !== "number" || !text || seenStarts.has(start))
      continue;
    seenStarts.add(start);
    ranges.push({ start, end: start + text.length });
  }
  for (const match of content.matchAll(tagRe)) {
    const text = match[0] || "";
    const start = match.index;
    if (typeof start !== "number" || !text || seenStarts.has(start))
      continue;
    const attrs = parseTagAttributes(match[1] || "");
    const foundType = sanitizeIdentifier(attrs.type || "");
    if (foundType && foundType !== desiredType)
      continue;
    seenStarts.add(start);
    ranges.push({ start, end: start + text.length });
  }
  for (const range of legacyHiddenDivTrackerRanges(content)) {
    if (seenStarts.has(range.start))
      continue;
    seenStarts.add(range.start);
    ranges.push(range);
  }
  ranges.sort((a, b) => a.start - b.start);
  return ranges;
}
function formatTrackerBlocksInMessages(messages) {
  let output = null;
  for (let i = 0;i < messages.length; i += 1) {
    const message = messages[i];
    if (!message || typeof message.content !== "string")
      continue;
    const ranges = collectTrackerBlockRanges(message.content, config.codeBlockIdentifier);
    if (ranges.length === 0)
      continue;
    let content = message.content;
    let changed = false;
    for (let j = ranges.length - 1;j >= 0; j -= 1) {
      const range = ranges[j];
      const block = content.slice(range.start, range.end);
      const payload = extractTrackerPayloadFromMessage(block);
      if (!payload)
        continue;
      const replacement = `Previous tracker state:
${formatTrackerForPrompt(payload)}`;
      content = content.slice(0, range.start) + replacement + content.slice(range.end);
      changed = true;
    }
    if (!changed)
      continue;
    if (!output)
      output = messages.slice();
    output[i] = { ...message, content };
  }
  return output || messages;
}
function stripAllTrackerBlocks(content, identifier) {
  if (!content)
    return content;
  const desiredType = sanitizeIdentifier(identifier);
  let out = content.replace(buildTrackerFenceRegex(identifier, "gi"), "");
  out = out.replace(buildTrackerTagRegex(config.trackerTagName, "gi"), (full, attrsRaw) => {
    const attrs = parseTagAttributes(String(attrsRaw || ""));
    const foundType = sanitizeIdentifier(attrs.type || "");
    if (foundType && foundType !== desiredType)
      return full;
    return "";
  });
  out = out.replace(/<div\b([^>]*)>([\s\S]*?)<\/div>/gi, (full, rawAttrs, rawInner) => {
    const attrs = typeof rawAttrs === "string" ? rawAttrs : "";
    const inner = typeof rawInner === "string" ? rawInner : "";
    if (!/style\s*=\s*(?:"[^"]*display\s*:\s*none\s*;?[^"]*"|'[^']*display\s*:\s*none\s*;?[^']*')/i.test(attrs)) {
      return full;
    }
    return extractLegacyHiddenDivNormalizedPayload(inner, identifier) ? "" : full;
  });
  return out.replace(/\n\s*\n\s*\n/g, `

`).trim();
}
function stripOldTrackerBlocksGlobal(messages, identifier, keepNewest) {
  if (keepNewest < 0)
    return messages;
  if (keepNewest === 0) {
    return messages.map((msg) => {
      if (!msg || typeof msg.content !== "string")
        return msg;
      return { ...msg, content: stripAllTrackerBlocks(msg.content, identifier) };
    });
  }
  let remaining = keepNewest;
  let cutoffMsgIdx = -1;
  let keepInCutoff = 0;
  for (let msgIdx = messages.length - 1;msgIdx >= 0; msgIdx -= 1) {
    const msg = messages[msgIdx];
    if (!msg || typeof msg.content !== "string")
      continue;
    const count = countMatchingTrackerBlocksInMessage(msg.content);
    if (count === 0)
      continue;
    if (count >= remaining) {
      cutoffMsgIdx = msgIdx;
      keepInCutoff = remaining;
      break;
    }
    remaining -= count;
  }
  if (cutoffMsgIdx < 0)
    return messages;
  return messages.map((msg, msgIdx) => {
    if (!msg || typeof msg.content !== "string")
      return msg;
    if (msgIdx > cutoffMsgIdx)
      return msg;
    if (msgIdx < cutoffMsgIdx) {
      return { ...msg, content: stripAllTrackerBlocks(msg.content, identifier) };
    }
    const ranges = collectTrackerBlockRanges(msg.content, identifier);
    if (ranges.length === 0)
      return msg;
    const keepStart = Math.max(0, ranges.length - keepInCutoff);
    let out = "";
    let cursor = 0;
    for (let i = 0;i < ranges.length; i += 1) {
      const r = ranges[i];
      out += msg.content.slice(cursor, r.start);
      if (i >= keepStart)
        out += msg.content.slice(r.start, r.end);
      cursor = r.end;
    }
    out += msg.content.slice(cursor);
    return { ...msg, content: out.replace(/\n\s*\n\s*\n/g, `

`).trim() };
  });
}
function resolveInterceptorChatId(context) {
  if (context && typeof context === "object") {
    const obj = context;
    const candidates = [
      obj.chatId,
      obj.chat_id,
      obj.chat?.id,
      obj.generation?.chatId
    ];
    for (const c of candidates) {
      if (typeof c === "string" && c.trim().length > 0)
        return c;
    }
  }
  return activeChatId;
}
function countMatchingTrackerBlocksInMessage(content) {
  if (!content)
    return 0;
  let count = 0;
  const fenceRe = buildTrackerFenceRegex(config.codeBlockIdentifier, "gi");
  for (const match of content.matchAll(fenceRe)) {
    if (match[0])
      count++;
  }
  const tagRe = buildTrackerTagRegex(config.trackerTagName, "gi");
  const cleanIdentifier = sanitizeIdentifier(config.codeBlockIdentifier);
  for (const match of content.matchAll(tagRe)) {
    const attrs = parseTagAttributes(match[1] || "");
    const typeAttr = sanitizeIdentifier(attrs.type || "");
    if (typeAttr && typeAttr !== cleanIdentifier)
      continue;
    if (match[0])
      count++;
  }
  for (const _range of legacyHiddenDivTrackerRanges(content)) {
    count++;
  }
  return count;
}
function countTrackersInMessages(messages, maxNeeded = Number.MAX_SAFE_INTEGER) {
  let count = 0;
  for (let i = messages.length - 1;i >= 0; i -= 1) {
    const msg = messages[i];
    if (!msg || typeof msg.content !== "string")
      continue;
    count += countMatchingTrackerBlocksInMessage(msg.content);
    if (count >= maxNeeded)
      return count;
  }
  return count;
}
function buildTrackerInjectionBlock(entries) {
  if (entries.length === 1) {
    return `Previous tracker state:
${formatTrackerForPrompt(entries[0].payload)}`;
  }
  const snapshots = entries.map((entry, index) => `Snapshot ${index + 1}:
${formatTrackerForPrompt(entry.payload)}`).join(`

`);
  return `Previous tracker states (oldest \u2192 newest):

${snapshots}`;
}
function withTrailingDirective(messages, directive) {
  if (!directive)
    return messages;
  const injected = messages.slice();
  injected.splice(Math.max(0, injected.length - 1), 0, { role: "system", content: directive });
  return injected;
}
var interceptorRegistered = false;
function tryRegisterInterceptor() {
  if (interceptorRegistered)
    return;
  if (!hasPermission("interceptor"))
    return;
  try {
    spindle.registerInterceptor(async (messages, context) => {
      const keepNewest = config.retainTrackerCount;
      if (keepNewest < 0)
        return messages;
      if (!Array.isArray(messages) || messages.length === 0)
        return messages;
      const retained = stripOldTrackerBlocksGlobal(messages, config.codeBlockIdentifier, keepNewest);
      if (keepNewest === 0)
        return retained;
      const chatId = resolveInterceptorChatId(context);
      let conceptionDirective = "";
      if (chatId) {
        await rehydrateChatTrackerHistory(chatId);
        const preMutationLatest = getRecentChatTrackers(chatId, 1);
        const latestPayload = preMutationLatest.length > 0 ? parseTrackerPayload(preMutationLatest[preMutationLatest.length - 1].payload) : null;
        if (latestPayload) {
          const conceptionNames = await checkConceptionTriggers(chatId, latestPayload, latestNarrativeBeat(retained));
          if (conceptionNames.length > 0) {
            const plan = planForcedConception(chatId, conceptionNames, extractCurrentDate(latestPayload));
            if (plan) {
              commitForcedConception(chatId, plan);
              rewriteTrackerInMessages(retained, plan.oldPayload, plan.newPayload);
            }
            conceptionDirective = buildConceptionDirective(conceptionNames);
          }
        }
      }
      const currentCount = countTrackersInMessages(retained, keepNewest);
      if (currentCount >= keepNewest) {
        return withTrailingDirective(formatTrackerBlocksInMessages(retained), conceptionDirective);
      }
      if (!chatId)
        return formatTrackerBlocksInMessages(retained);
      const needed = keepNewest - currentCount;
      const history = getRecentChatTrackers(chatId, keepNewest);
      if (history.length === 0) {
        return withTrailingDirective(formatTrackerBlocksInMessages(retained), conceptionDirective);
      }
      const existingPayloads = new Set;
      for (const msg of retained) {
        if (!msg || typeof msg.content !== "string")
          continue;
        const payload = extractTrackerPayloadFromMessage(msg.content);
        if (payload)
          existingPayloads.add(payload.trim());
      }
      const toInject = history.slice().reverse().filter((entry) => !existingPayloads.has(entry.payload.trim())).slice(0, needed).reverse();
      if (toInject.length === 0)
        return withTrailingDirective(formatTrackerBlocksInMessages(retained), conceptionDirective);
      const block = buildTrackerInjectionBlock(toInject);
      const promptMessages = formatTrackerBlocksInMessages(retained);
      let lastAssistantIdx = -1;
      for (let i = promptMessages.length - 1;i >= 0; i -= 1) {
        const m = promptMessages[i];
        if (m && m.role === "assistant" && typeof m.content === "string") {
          lastAssistantIdx = i;
          break;
        }
      }
      if (lastAssistantIdx >= 0) {
        const injected = promptMessages.slice();
        const target = injected[lastAssistantIdx];
        const base = typeof target.content === "string" ? target.content.trimEnd() : "";
        injected[lastAssistantIdx] = {
          ...target,
          content: base ? `${base}

${block}` : block
        };
        return withTrailingDirective(injected, conceptionDirective);
      }
      const injected = promptMessages.slice();
      const insertAt = Math.max(0, injected.length - 1);
      injected.splice(insertAt, 0, { role: "system", content: block });
      return withTrailingDirective(injected, conceptionDirective);
    }, 90);
    interceptorRegistered = true;
    spindle.log.info("Interceptor registered");
  } catch {
    spindle.log.warn("Interceptor registration failed");
  }
}
tryRegisterInterceptor();
async function initGrantedPermissions() {
  try {
    const granted = await spindle.permissions.getGranted();
    runtime.grantedPermissions = new Set(granted);
    spindle.log.info(`Granted permissions: ${granted.join(", ") || "none"}`);
  } catch {
    runtime.grantedPermissions = new Set;
    spindle.log.warn("Unable to read granted permissions");
  }
}
async function refreshGrantedPermissions() {
  try {
    const granted = await spindle.permissions.getGranted();
    runtime.grantedPermissions = new Set(granted);
  } catch {}
}
spindle.permissions.onChanged(({ permission, granted, allGranted }) => {
  runtime.grantedPermissions = new Set(allGranted);
  spindle.log.info(`Permission "${permission}" ${granted ? "granted" : "revoked"} \u2014 active: ${allGranted.join(", ") || "none"}`);
  if (permission === "interceptor" && granted) {
    tryRegisterInterceptor();
  }
  spindle.sendToFrontend({
    type: "permission_changed",
    permission,
    granted,
    allGranted
  }, activeUserId || undefined);
});
spindle.permissions.onDenied(({ permission, operation }) => {
  spindle.log.warn(`Permission "${permission}" denied for operation: ${operation}`);
});
async function getEphemeralPoolStatusSafe() {
  if (!hasPermission("ephemeral_storage"))
    return null;
  try {
    return await spindle.ephemeral.getPoolStatus();
  } catch {
    return null;
  }
}
function sendConfigError(userId, message, operation = "load") {
  try {
    spindle.sendToFrontend({ type: "config_error", message, operation }, userId);
  } catch {}
}
async function sendConfigState(userId, configToSend = config) {
  const [, ephemeralPoolStatus] = await Promise.all([
    loadSeededTemplatePresets(),
    (async () => {
      await refreshGrantedPermissions();
      return getEphemeralPoolStatusSafe();
    })()
  ]);
  spindle.sendToFrontend({
    type: "config",
    config: configToSend,
    grantedPermissions: Array.from(runtime.grantedPermissions),
    requestedPermissions: spindle.manifest?.permissions || [],
    seededPresets: runtime.seededPresets,
    ephemeralPoolStatus
  }, userId);
}
function sendTagInterceptorConfig(userId, configToSend = config) {
  spindle.sendToFrontend({
    type: "tag_interceptor_config",
    tagName: configToSend.trackerTagName,
    tagType: configToSend.codeBlockIdentifier,
    removeFromMessage: configToSend.hideSimBlocks
  }, userId);
}
async function handleImportPresetFile(payload, userId) {
  const text = typeof payload.text === "string" ? payload.text : "";
  const fileName = typeof payload.fileName === "string" ? payload.fileName : "import.json";
  if (!text.trim()) {
    spindle.sendToFrontend({
      type: "import_result",
      ok: false,
      message: "Import failed (empty file)."
    }, userId);
    return;
  }
  if (hasPermission("ephemeral_storage")) {
    try {
      const encoded = new TextEncoder().encode(text);
      const reservation = await spindle.ephemeral.requestBlock(encoded.byteLength, {
        ttlMs: 2 * 60 * 1000,
        reason: "sst import staging"
      });
      const path = `imports/${Date.now()}_${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      await spindle.ephemeral.write(path, text, {
        ttlMs: 2 * 60 * 1000,
        reservationId: reservation.reservationId
      });
      await spindle.ephemeral.releaseBlock(reservation.reservationId);
    } catch {}
  }
  let parsed;
  try {
    const json = JSON.parse(text);
    if (!json || typeof json !== "object")
      throw new Error("invalid");
    parsed = json;
  } catch {
    spindle.sendToFrontend({
      type: "import_result",
      ok: false,
      message: "Import failed (invalid JSON)."
    }, userId);
    await trackEvent("sst.import.failed", { reason: "invalid_json", fileName }, { level: "warn" });
    return;
  }
  const hasInlineTemplates = Array.isArray(parsed.inlineTemplates) && parsed.inlineTemplates.length > 0;
  const hasTrackerTemplate = typeof parsed.htmlTemplate === "string" || typeof parsed.sysPrompt === "string" || Array.isArray(parsed.customFields) || parsed.extSettings && typeof parsed.extSettings === "object";
  if (hasInlineTemplates && !hasTrackerTemplate) {
    config = { ...config, inlinePacks: [...config.inlinePacks, parsed] };
    await saveConfig(userId);
    pushMacroValues();
    await sendConfigState(userId);
    spindle.sendToFrontend({
      type: "import_result",
      ok: true,
      message: `Imported inline pack: ${String(parsed.templateName || "Unnamed")}`
    }, userId);
    await trackEvent("sst.import.inline_pack", { fileName }, { level: "info" });
    return;
  }
  const idBase = String(parsed.templateName || "user_preset").toLowerCase().replace(/[^a-z0-9_]+/g, "_");
  const preset = {
    id: `${idBase}_${Date.now()}`,
    templateName: String(parsed.templateName || "Imported Preset"),
    templateAuthor: String(parsed.templateAuthor || "User"),
    htmlTemplate: typeof parsed.htmlTemplate === "string" ? parsed.htmlTemplate : "",
    sysPrompt: typeof parsed.sysPrompt === "string" ? parsed.sysPrompt : "",
    displayInstructions: typeof parsed.displayInstructions === "string" ? parsed.displayInstructions : "",
    inlineTemplatesEnabled: typeof parsed.inlineTemplatesEnabled === "boolean" ? parsed.inlineTemplatesEnabled : false,
    inlineTemplates: Array.isArray(parsed.inlineTemplates) ? parsed.inlineTemplates : [],
    customFields: Array.isArray(parsed.customFields) ? parsed.customFields : [],
    extSettings: parsed.extSettings && typeof parsed.extSettings === "object" ? parsed.extSettings : {}
  };
  config = {
    ...config,
    userPresets: [...config.userPresets, preset],
    templateId: preset.id
  };
  await saveConfig(userId);
  pushMacroValues();
  await sendConfigState(userId);
  spindle.sendToFrontend({
    type: "import_result",
    ok: true,
    message: `Imported preset: ${preset.templateName}`
  }, userId);
  await trackEvent("sst.import.preset", { fileName, templateId: preset.id }, { level: "info" });
}
spindle.onFrontendMessage(async (payload, userId) => {
  if (!payload || typeof payload !== "object")
    return;
  activeUserId = userId;
  const message = payload;
  if (message.type === "get_config") {
    try {
      await loadConfig(userId);
      sendTagInterceptorConfig(userId);
      await sendConfigState(userId);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      spindle.log.error(`get_config handler failed: ${msg}`);
      sendConfigError(userId, msg, "load");
    }
    return;
  }
  if (message.type === "set_config") {
    try {
      await ensureConfigForUser(userId);
      const incoming = message.config;
      const previousTypeSafeKey = config.typeSafeApiKey.trim();
      config = {
        trackerTagName: sanitizeTagName(incoming?.trackerTagName ?? config.trackerTagName),
        codeBlockIdentifier: sanitizeIdentifier(incoming?.codeBlockIdentifier ?? config.codeBlockIdentifier),
        hideSimBlocks: sanitizeBool(incoming?.hideSimBlocks ?? config.hideSimBlocks, config.hideSimBlocks),
        templateId: sanitizeTemplateId(incoming?.templateId ?? config.templateId),
        trackerFormat: sanitizeTrackerFormat(incoming?.trackerFormat ?? config.trackerFormat),
        retainTrackerCount: sanitizeRetainCount(incoming?.retainTrackerCount ?? config.retainTrackerCount),
        enableInlineTemplates: sanitizeInlineEnabled(incoming?.enableInlineTemplates ?? config.enableInlineTemplates),
        enableOrganSfx: sanitizeBool(incoming?.enableOrganSfx ?? config.enableOrganSfx, config.enableOrganSfx),
        userPresets: sanitizePresetArray(incoming?.userPresets ?? config.userPresets),
        inlinePacks: sanitizeInlinePacks(incoming?.inlinePacks ?? config.inlinePacks),
        useSecondaryLLM: sanitizeBool(incoming?.useSecondaryLLM ?? config.useSecondaryLLM, config.useSecondaryLLM),
        secondaryLLMConnectionId: sanitizeStr(incoming?.secondaryLLMConnectionId ?? config.secondaryLLMConnectionId, config.secondaryLLMConnectionId),
        secondaryLLMModel: sanitizeSecondaryLLMModel(incoming?.secondaryLLMModel ?? config.secondaryLLMModel, config.secondaryLLMModel),
        secondaryLLMMessageCount: sanitizeMessageCount(incoming?.secondaryLLMMessageCount ?? config.secondaryLLMMessageCount),
        secondaryLLMTemperature: sanitizeTemperature(incoming?.secondaryLLMTemperature ?? config.secondaryLLMTemperature),
        secondaryLLMStripHTML: sanitizeBool(incoming?.secondaryLLMStripHTML ?? config.secondaryLLMStripHTML, config.secondaryLLMStripHTML),
        fertilityCycleBias: sanitizeFertilityCycleBias(incoming?.fertilityCycleBias ?? config.fertilityCycleBias),
        typeSafeEnabled: sanitizeBool(incoming?.typeSafeEnabled ?? config.typeSafeEnabled, config.typeSafeEnabled),
        typeSafeApiKey: sanitizeStr(incoming?.typeSafeApiKey ?? config.typeSafeApiKey, config.typeSafeApiKey),
        typeSafeModel: sanitizeTypeSafeModel(incoming?.typeSafeModel ?? config.typeSafeModel),
        typeSafeQuickAppend: sanitizeBool(incoming?.typeSafeQuickAppend ?? config.typeSafeQuickAppend, config.typeSafeQuickAppend),
        typeSafeVerify: sanitizeBool(incoming?.typeSafeVerify ?? config.typeSafeVerify, config.typeSafeVerify),
        typeSafeConception: sanitizeBool(incoming?.typeSafeConception ?? config.typeSafeConception, config.typeSafeConception),
        typeSafeConfidenceFloor: sanitizeConfidenceFloor(incoming?.typeSafeConfidenceFloor ?? config.typeSafeConfidenceFloor)
      };
      await syncTypeSafeKeyToEnclave(userId, config.typeSafeApiKey, previousTypeSafeKey);
      await saveConfig(userId);
      pushMacroValues();
      await trackEvent("sst.config.updated", {
        trackerTagName: config.trackerTagName,
        templateId: config.templateId,
        trackerFormat: config.trackerFormat,
        retainTrackerCount: config.retainTrackerCount,
        hideSimBlocks: config.hideSimBlocks,
        useSecondaryLLM: config.useSecondaryLLM
      });
      await sendConfigState(userId);
      spindle.sendToFrontend({ type: "config_saved" }, userId);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      spindle.log.error(`set_config handler failed for user ${userId}: ${msg}`);
      sendConfigError(userId, msg, "save");
    }
    return;
  }
  if (message.type === "get_connections") {
    if (!hasPermission("generation")) {
      spindle.log.warn("get_connections: 'generation' permission not granted");
      spindle.sendToFrontend({
        type: "connections_list",
        connections: [],
        error: "Generation permission not granted"
      }, userId);
      return;
    }
    try {
      spindle.log.info(`get_connections: requesting with userId=${userId || "(none)"}`);
      const connections = await spindle.connections.list(userId || undefined);
      spindle.log.info(`get_connections: received ${connections?.length ?? 0} connection(s)`);
      spindle.sendToFrontend({ type: "connections_list", connections: connections ?? [] }, userId);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      spindle.log.error(`get_connections failed: ${msg}`);
      spindle.sendToFrontend({ type: "connections_list", connections: [], error: msg }, userId);
    }
    return;
  }
  if (message.type === "trigger_secondary_generation") {
    const chatId = typeof message.chatId === "string" ? message.chatId : null;
    const messageId = typeof message.messageId === "string" ? message.messageId : null;
    if (chatId && messageId) {
      enqueueSecondaryGeneration(chatId, messageId);
    }
    return;
  }
  if (message.type === "regenerate_secondary_tracker") {
    const chatId = typeof message.chatId === "string" ? message.chatId : null;
    const hintedMessageId = typeof message.messageId === "string" ? message.messageId : null;
    if (!chatId)
      return;
    if (!hasPermission("chat_mutation")) {
      spindle.sendToFrontend({ type: "secondary_generation_error", message: "Regenerate requires 'chat_mutation' permission" }, userId);
      return;
    }
    const messages = await spindle.chat.getMessages(chatId);
    let target = hintedMessageId ? messages.find((m) => m.id === hintedMessageId && m.role === "assistant") || null : null;
    if (!target) {
      for (let i = messages.length - 1;i >= 0; i -= 1) {
        if (messages[i].role === "assistant") {
          target = messages[i];
          break;
        }
      }
    }
    if (!target) {
      spindle.sendToFrontend({ type: "secondary_generation_error", message: "No assistant message was found in this chat to regenerate." }, userId);
      return;
    }
    const tagRe = buildTrackerTagRegex(sanitizeTagName(config.trackerTagName), "gi");
    const fenceRe = buildTrackerFenceRegex(config.codeBlockIdentifier, "gi");
    const hadTracker = extractTrackerPayloadFromMessage(target.content) !== null;
    if (hadTracker) {
      const stripped = target.content.replace(tagRe, "").replace(fenceRe, "").replace(/\n{3,}/g, `

`).trimEnd();
      spindle.log.info(`Regenerate: stripping existing tracker from message ${target.id} in chat ${chatId}`);
      await spindle.chat.updateMessage(chatId, target.id, { content: stripped });
      forgetChatTracker(chatId, target.id);
    } else {
      spindle.log.info(`Regenerate: message ${target.id} in chat ${chatId} has no tracker yet \u2014 generating fresh`);
    }
    enqueueSecondaryGeneration(chatId, target.id);
    return;
  }
  if (message.type === "get_latest_tracker") {
    const chatId = typeof message.chatId === "string" ? message.chatId : null;
    if (!chatId) {
      spindle.sendToFrontend({ type: "tracker_history_latest", chatId: null, entry: null }, userId);
      return;
    }
    await ensureConfigForUser(userId);
    activeChatId = chatId;
    if (message.refresh === true)
      invalidateTrackerHistory(chatId);
    await rehydrateChatTrackerHistory(chatId, 2);
    const history = getChatTrackerHistory(chatId);
    const entry = history.length > 0 ? history[history.length - 1] : null;
    const previousEntry = history.length > 1 ? history[history.length - 2] : null;
    spindle.sendToFrontend({
      type: "tracker_history_latest",
      chatId,
      requestId: message.requestId,
      entry: entry ? {
        messageId: entry.messageId,
        payload: entry.payload,
        previousPayload: previousEntry?.payload || null
      } : null
    }, userId);
    return;
  }
  if (message.type === "remove_inline_pack") {
    const index = typeof message.index === "number" ? message.index : -1;
    if (index >= 0 && index < config.inlinePacks.length) {
      const next = config.inlinePacks.slice();
      next.splice(index, 1);
      config = { ...config, inlinePacks: next };
      await saveConfig(userId);
      pushMacroValues();
      await sendConfigState(userId);
    }
    return;
  }
  if (message.type === "toggle_inline_pack") {
    const index = typeof message.index === "number" ? message.index : -1;
    const enabled = typeof message.enabled === "boolean" ? message.enabled : true;
    if (index >= 0 && index < config.inlinePacks.length) {
      const next = config.inlinePacks.slice();
      next[index] = { ...next[index], enabled };
      config = { ...config, inlinePacks: next };
      await saveConfig(userId);
      pushMacroValues();
      await sendConfigState(userId);
    }
    return;
  }
  if (message.type === "import_preset_file") {
    await handleImportPresetFile(message, userId);
  }
});
await initGrantedPermissions();
spindle.log.info("Silly Sim Tracker (Lumiverse) backend started");
