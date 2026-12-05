/**
 * Continuum Soft-Body Elastic Geometry Solvers (Pulse Thread Anatomy).
 *
 * Pure, deterministic parametric Bezier skinning shared between:
 *  - Static rest rendering in Handlebars templates (zero-deflection state)
 *  - Live 60fps viscoelastic multi-mode soft-body deformation in frontend.ts
 *
 * Every anatomical complex stays mathematically welded to its skeletal/fascial
 * root anchors while free adipose/soft-tissue volumes, overhangs, cast shadows,
 * specular highlights, and distal tips deform with volume preservation and
 * 2nd-mode surface wave lag.
 */

export interface SoftBodyDeflection {
  dx: number;
  dy: number;
  wx: number;
  wy: number;
  sq: number;
}

export const ZERO_DEFLECTION: Readonly<SoftBodyDeflection> = Object.freeze({
  dx: 0,
  dy: 0,
  wx: 0,
  wy: 0,
  sq: 0,
});

export function roundCoord(n: number): number {
  return Math.round(n * 100) / 100;
}

export function fmtCoord(n: number): string {
  const r = roundCoord(n);
  if (Number.isInteger(r)) return String(r);
  return r.toFixed(2).replace(/\.?0+$/, "");
}

export function softClamp(value: number, limit: number): number {
  if (limit <= 0) return 0;
  return limit * Math.tanh(value / limit);
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

interface Vec2 {
  x: number;
  y: number;
}

function evalCubic(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function evalCubicNormal(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const mt = 1 - t;
  const tx = 3 * mt * mt * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x);
  const ty = 3 * mt * mt * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y);
  const len = Math.hypot(tx, ty) || 1;
  // Right-hand perpendicular when traveling upward (ty < 0): (+x when going up)
  // For general direction (tx, ty): (-ty / len, tx / len) points right when going up (0, -1) -> (+1, 0)
  return { x: -ty / len, y: tx / len };
}

// =========================================================================
// 1. BREASTS — Chest-Root-Pinned Elastic Bezier Skinning (2-mode ripple)
// =========================================================================

export interface BreastSideElasticState {
  bodyPath: string;
  rimPath: string;
  underShadePath: string;
  cleavageShadePath: string;
  axillaPath: string;
  castPath: string;
  veinPath: string;
  xrayContourPath: string;
  xraySpecularPath: string;
  xrayFoldPath: string;
  xrayDuctPath: string;
  rootTopY: number;
  bottomY: number;
  apexX: number;
  areolaY: number;
  domeX: number;
  domeY: number;
  domeRX: number;
  domeRY: number;
  sheenX: number;
  sheenY: number;
  sheenRX: number;
  sheenRY: number;
  castOpacity: number;
  rimOpacity: number;
  underShadeOpacity: number;
  cleavageOpacity: number;
  sheenOpacity: number;
  nippleTiltDeg: number;
}

export function computeBreastSideElastic(
  side: "left" | "right",
  xS: number,
  yS: number,
  dx = 0,
  dy = 0,
  sq = 0,
  wx = 0,
  wy = 0,
): BreastSideElasticState {
  const sgn = side === "left" ? -1 : 1;
  const rootTopY = 36.2;
  const cupT = Math.max(0, yS - 0.56);

  const restHeight = 34.5 + 16.5 * cupT + 10.2 * cupT * cupT;
  const restBottomY = rootTopY + restHeight;

  const restInnerOffset = Math.max(0.45, 2.25 - (xS - 0.58) * 3.9);
  const restOuterOffset = 17.5 + 18.5 * xS;
  const restWidth = restOuterOffset - restInnerOffset;

  // Fixed chest-wall anatomical anchors (0% displacement during jiggle)
  const sternalRootX = 50 + sgn * (restInnerOffset + 3.4 + restWidth * 0.06);
  const sternalRootY = 39.5;
  const pecTopX = 50 + sgn * (restInnerOffset + restWidth * 0.48);
  const axillaOffset = Math.min(34.2, Math.max(25.5, restOuterOffset * 0.89));
  const axillaX = 50 + sgn * axillaOffset;
  const axillaY = 41.6;

  // High-amplitude soft-tissue compliance + expressive 2nd-mode surface wave ripple
  const isInward = sgn * dx < 0;
  const dxEff = isInward ? dx * 0.86 : dx * 1.04;
  const dyEff = dy < 0 ? dy * 0.94 : dy * 1.02;
  const waveX = wx * 0.74;
  const waveY = wy * 0.70;

  // Poisson volume-preserving horizontal plump when lifted/squashed, teardrop narrowing when stretched down
  const volScaleX = 1 + clamp(-dyEff * 0.015 + sq * 0.56 + (isInward ? 0.02 : waveY * 0.012), -0.13, 0.17);
  const hw = restWidth * 0.5 * volScaleX;

  const restMidX = 50 + sgn * (restInnerOffset + restWidth * 0.50);
  const moundCenterX = restMidX + dxEff * 0.96 + waveX * 0.62;
  const bottomY = Math.max(rootTopY + 19.5, restBottomY + dyEff * 0.98 + waveY * 0.66);
  const effHeight = bottomY - rootTopY;

  const outerX = moundCenterX + sgn * hw * 1.02 + dxEff * 0.14 + waveX * 0.34;
  const rawInnerX = moundCenterX - sgn * hw * 0.99 + dxEff * 0.12 + waveX * 0.24;
  // Physical midline cleavage collision cushion
  const innerX = side === "left"
    ? Math.min(49.68, rawInnerX)
    : Math.max(50.32, rawInnerX);

  const effSpanX = Math.max(11.5, Math.abs(outerX - innerX));
  const bottomX = innerX + sgn * effSpanX * 0.51 + dxEff * 0.06 + waveX * 0.48;
  const outHalfW = Math.abs(outerX - bottomX);
  const inHalfW = Math.abs(bottomX - innerX);

  const outDrop = Math.min(effHeight * 0.46, Math.max(8.8, outHalfW * (0.86 + 0.14 * cupT) + dyEff * 0.22 + waveY * 0.20));
  const inDrop = Math.min(effHeight * 0.42, Math.max(8.2, inHalfW * (0.78 + 0.13 * cupT) + dyEff * 0.20 + waveY * 0.18));
  const outerY = bottomY - outDrop;
  const innerY = bottomY - inDrop;
  const outRise = Math.max(6.8, outerY - axillaY);
  const inRise = Math.max(6.8, innerY - sternalRootY);
  const c2aX = outerX;
  const c2aY = outerY + outDrop * 0.552;
  const c2bX = bottomX + sgn * outHalfW * 0.552;
  const c2bY = bottomY;
  const c3aX = bottomX - sgn * inHalfW * 0.552;
  const c3aY = bottomY;
  const c3bX = innerX;
  const c3bY = innerY + inDrop * 0.552;

  const F = fmtCoord;

  const bodyPath = [
    `M ${F(sternalRootX)} ${F(sternalRootY)}`,
    `Q ${F(pecTopX)} ${F(rootTopY)} ${F(axillaX)} ${F(axillaY)}`,
    `C ${F(axillaX + sgn * (Math.abs(outerX - axillaX) * 0.26) + dxEff * 0.12)} ${F(axillaY + outRise * 0.42)}, ${F(outerX)} ${F(outerY - outRise * 0.46)}, ${F(outerX)} ${F(outerY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
    `C ${F(innerX)} ${F(innerY - inRise * 0.50)}, ${F(sternalRootX - sgn * 0.8)} ${F(sternalRootY + inRise * 0.42)}, ${F(sternalRootX)} ${F(sternalRootY)}`,
    "Z",
  ].join(" ");

  const rimPath = [
    `M ${F(outerX)} ${F(outerY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
  ].join(" ");

  const crescentMidY = bottomY - outDrop * 0.54;
  const underShadePath = [
    `M ${F(outerX)} ${F(outerY - outRise * 0.06)}`,
    `L ${F(outerX)} ${F(outerY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
    `Q ${F(innerX + sgn * effSpanX * 0.03)} ${F(innerY - inRise * 0.08)} ${F(innerX + sgn * effSpanX * 0.07)} ${F(innerY - inRise * 0.04)}`,
    `C ${F(bottomX - sgn * inHalfW * 0.46)} ${F(crescentMidY)}, ${F(bottomX + sgn * outHalfW * 0.48)} ${F(crescentMidY)}, ${F(outerX - sgn * effSpanX * 0.06)} ${F(outerY - outRise * 0.04)}`,
    "Z",
  ].join(" ");

  const inwardPress = isInward ? Math.abs(dxEff) : -Math.abs(dxEff) * 0.35;
  const cleavWidth = Math.min(effSpanX * 0.40, Math.max(2.2, (3.6 + 6.4 * cupT) + inwardPress * 0.62 + sq * 4.5));
  const cleavTopX = sternalRootX + sgn * 0.9;
  const cleavTopY = sternalRootY + inRise * 0.14;
  const cleavBotX = bottomX - sgn * inHalfW * 0.28;
  const cleavBotY = bottomY - inDrop * 0.03;
  const cleavageShadePath = [
    `M ${F(cleavTopX)} ${F(cleavTopY)}`,
    `C ${F(innerX)} ${F(innerY - inRise * 0.48)}, ${F(innerX)} ${F(innerY - inRise * 0.15)}, ${F(innerX)} ${F(innerY)}`,
    `C ${F(c3bX)} ${F(c3bY)}, ${F(c3aX)} ${F(c3aY)}, ${F(cleavBotX)} ${F(cleavBotY)}`,
    `Q ${F(innerX + sgn * cleavWidth)} ${F(innerY + inDrop * 0.12)} ${F(cleavTopX)} ${F(cleavTopY)}`,
    "Z",
  ].join(" ");

  const axStartX = 50 + sgn * 35.1;
  const axStartY = 36.8;
  const axMidX = 50 + sgn * 34.4 + dxEff * 0.08;
  const axMidY = 42.2 + dyEff * 0.05;
  const axEndX = 50 + sgn * Math.max(32.0, Math.min(34.4, restOuterOffset * 0.91)) + dxEff * 0.10;
  const axEndY = 47.4 + dyEff * 0.08;
  const axillaPath = `M ${F(axStartX)} ${F(axStartY)} Q ${F(axMidX)} ${F(axMidY)} ${F(axEndX)} ${F(axEndY)}`;

  const castOuterX = outerX - sgn * effSpanX * 0.12;
  const castOuterY = outerY + outDrop * 0.50;
  const castInnerX = innerX + sgn * effSpanX * 0.11;
  const castInnerY = innerY + inDrop * 0.54;
  const castDrop = Math.max(0.9, 2.2 + 5.0 * cupT + dyEff * 0.42 + waveY * 0.28);
  const castOpacity = roundCoord(clamp(0.46 + 0.44 * cupT + (dyEff + waveY * 0.45) * 0.052, 0.10, 0.96));
  // Dynamic fold unfolding: lifting breast upward stretches inframammary crease taut; dropping deepens it
  const rimOpacity = roundCoord(clamp(1.0 + (dyEff + waveY * 0.35) * 0.068 + sq * 0.35, 0.16, 1.0));
  const underShadeOpacity = roundCoord(clamp(1.0 + (dyEff + waveY * 0.30) * 0.042, 0.36, 1.0));
  const cleavageOpacity = roundCoord(clamp(0.86 + inwardPress * 0.048 + sq * 0.45, 0.42, 1.0));
  const sheenOpacity = roundCoord(clamp(0.88 - dyEff * 0.028 + Math.hypot(dxEff, dyEff) * 0.018, 0.56, 1.0));
  const nippleTiltDeg = roundCoord(clamp(dxEff * 1.15 + waveX * 0.85, -14, 14));
  const castPath = [
    `M ${F(castOuterX)} ${F(castOuterY)}`,
    `Q ${F(bottomX)} ${F(bottomY + 0.8)} ${F(castInnerX)} ${F(castInnerY)}`,
    `Q ${F(bottomX)} ${F(bottomY + castDrop)} ${F(castOuterX)} ${F(castOuterY)}`,
    "Z",
  ].join(" ");

  const apexX = innerX + sgn * effSpanX * 0.51 + waveX * 0.56;
  const areolaY = rootTopY + effHeight * (0.61 + 0.05 * Math.min(1.0, cupT)) + dyEff * 0.06 + waveY * 0.50;
  const v1StartX = pecTopX - sgn * restWidth * 0.16;
  const v1StartY = rootTopY + 5.5;
  const v1MidX = (v1StartX + apexX) * 0.5 - sgn * effSpanX * 0.08;
  const v1MidY = (v1StartY + areolaY) * 0.5;
  const v1EndX = apexX - sgn * effSpanX * 0.12;
  const v1EndY = areolaY - effHeight * 0.14;

  const v2StartX = pecTopX + sgn * restWidth * 0.18;
  const v2StartY = rootTopY + 6.8;
  const v2MidX = (v2StartX + apexX) * 0.5 + sgn * effSpanX * 0.10;
  const v2MidY = (v2StartY + areolaY) * 0.52;
  const v2EndX = apexX + sgn * effSpanX * 0.15;
  const v2EndY = areolaY - effHeight * 0.12;
  const veinPath = [
    `M ${F(v1StartX)} ${F(v1StartY)} Q ${F(v1MidX)} ${F(v1MidY)} ${F(v1EndX)} ${F(v1EndY)}`,
    `M ${F(v2StartX)} ${F(v2StartY)} Q ${F(v2MidX)} ${F(v2MidY)} ${F(v2EndX)} ${F(v2EndY)}`,
  ].join(" ");

  const domeX = innerX + sgn * effSpanX * 0.46 + waveX * 0.34;
  const domeY = rootTopY + effHeight * 0.51 + waveY * 0.28;
  const domeRX = Math.max(8.0, effSpanX * 0.52);
  const domeRY = Math.max(9.6, effHeight * 0.47);

  const sheenX = innerX + sgn * effSpanX * 0.44 - dxEff * 0.24 - waveX * 0.28;
  const sheenY = rootTopY + effHeight * 0.41 - dyEff * 0.19 - waveY * 0.22;
  const sheenRX = Math.max(5.6, effSpanX * 0.34);
  const sheenRY = Math.max(6.6, effHeight * 0.29);
  const xStartX = axillaX + dxEff * 0.10 - sgn * effSpanX * 0.02;
  const xStartY = axillaY + outRise * 0.18;
  const xEndX = innerX + sgn * effSpanX * 0.04;
  const xEndY = innerY - inRise * 0.34;
  const xrayContourPath = [
    `M ${F(xStartX)} ${F(xStartY)}`,
    `C ${F(outerX - sgn * effSpanX * 0.02)} ${F(outerY - outRise * 0.44)}, ${F(outerX)} ${F(outerY - outRise * 0.14)}, ${F(outerX)} ${F(outerY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
    `Q ${F(innerX)} ${F(innerY - inRise * 0.16)} ${F(xEndX)} ${F(xEndY)}`,
  ].join(" ");

  const sp1X = innerX + sgn * effSpanX * 0.24 - dxEff * 0.14;
  const sp1Y = rootTopY + effHeight * 0.34 - dyEff * 0.10;
  const sp2X = innerX + sgn * effSpanX * 0.70 - dxEff * 0.14;
  const sp2Y = rootTopY + effHeight * 0.47 - dyEff * 0.10;
  const spCtrlX = innerX + sgn * effSpanX * 0.50 - dxEff * 0.16;
  const spCtrlY = rootTopY + effHeight * 0.24 - dyEff * 0.12;
  const xraySpecularPath = `M ${F(sp1X)} ${F(sp1Y)} Q ${F(spCtrlX)} ${F(spCtrlY)} ${F(sp2X)} ${F(sp2Y)}`;

  const foldOuter = outerX - sgn * effSpanX * 0.18;
  const foldInner = innerX + sgn * effSpanX * 0.18;
  const foldStartY = bottomY - outDrop * 0.16;
  const foldDipY = bottomY + Math.max(2.0, 4.2 + dyEff * 0.25);
  const xrayFoldPath = `M ${F(foldOuter)} ${F(foldStartY)} Q ${F(bottomX)} ${F(foldDipY)} ${F(foldInner)} ${F(foldStartY + 0.5)}`;

  const rX = effSpanX * 0.36;
  const rY = effHeight * 0.32;
  const xrayDuctPath = [
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.42)} ${F(areolaY - rY * 0.64)} ${F(pecTopX + sgn * restWidth * 0.28)} ${F(rootTopY + effHeight * 0.28)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.04)} ${F(areolaY - rY * 0.68)} ${F(pecTopX - sgn * restWidth * 0.04)} ${F(rootTopY + effHeight * 0.25)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX - sgn * rX * 0.34)} ${F(areolaY - rY * 0.62)} ${F(sternalRootX + sgn * restWidth * 0.10)} ${F(rootTopY + effHeight * 0.34)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.66)} ${F(areolaY - rY * 0.14)} ${F(apexX + sgn * rX * 0.92)} ${F(areolaY - rY * 0.30)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX + sgn * rX * 0.50)} ${F(areolaY + rY * 0.30)} ${F(apexX + sgn * rX * 0.66)} ${F(areolaY + rY * 0.52)}`,
    `M ${F(apexX)} ${F(areolaY)} Q ${F(apexX - sgn * rX * 0.44)} ${F(areolaY + rY * 0.22)} ${F(apexX - sgn * rX * 0.62)} ${F(areolaY + rY * 0.42)}`,
  ].join(" ");

  return {
    bodyPath,
    rimPath,
    underShadePath,
    cleavageShadePath,
    axillaPath,
    castPath,
    veinPath,
    xrayContourPath,
    xraySpecularPath,
    xrayFoldPath,
    xrayDuctPath,
    rootTopY,
    bottomY: roundCoord(bottomY),
    apexX: roundCoord(apexX),
    areolaY: roundCoord(areolaY),
    domeX: roundCoord(domeX),
    domeY: roundCoord(domeY),
    domeRX: roundCoord(domeRX),
    domeRY: roundCoord(domeRY),
    sheenX: roundCoord(sheenX),
    sheenY: roundCoord(sheenY),
    sheenRX: roundCoord(sheenRX),
    sheenRY: roundCoord(sheenRY),
    castOpacity,
    rimOpacity,
    underShadeOpacity,
    cleavageOpacity,
    sheenOpacity,
    nippleTiltDeg,
  };
}

// =========================================================================
// 2. MALE GENITALIA — Root-Welded Penoscrotal Complex (Flesh + X-Ray)
// =========================================================================
//
// Solves the root-to-testes detachment structurally:
//  - Penile shaft root (y≈86.2 in Flesh, y≈84 in X-Ray) stays anchored to the
//    pubic symphysis with micro skin give only.
//  - Scrotal sac neck originates directly from the LIVE penoscrotal junction
//    points (overlapping behind the live shaft root at every frame) and drapes
//    smoothly around both independent live testicular lobes (with physical
//    inter-testicular cushion collision).
//  - Erect shaft bends as an arc-length-preserving cubic cantilever beam with
//    tangent-aligned glans + corona + easter-egg emitter mounted at the tip.
//  - X-Ray vas deferens cords dynamically reconnect live testes to live shaft.

export interface MaleGenitalElasticState {
  // Flesh mode
  fleshSacPath: string;
  fleshSacCleftX: number;
  fleshSacCleftY: number;
  fleshSacCleftRY: number;
  fleshRaphePath: string;
  fleshLobeLX: number;
  fleshLobeLY: number;
  fleshLobeLRX: number;
  fleshLobeLRY: number;
  fleshLobeLRot: number;
  fleshLobeRX: number;
  fleshLobeRY: number;
  fleshLobeRRX: number;
  fleshLobeRRY: number;
  fleshLobeRRot: number;
  fleshRootBridgePath: string;
  fleshRootShadowPath: string;
  fleshShaftShadowX: number;
  fleshShaftShadowY: number;
  fleshShaftPath: string;
  fleshShaftGleamPath: string;
  fleshShaftVeinPath: string;
  fleshShaftVeinTintPath: string;
  fleshPrepucePath: string;
  fleshSulcusPath: string;
  fleshGlansTx: number;
  fleshGlansTy: number;
  fleshGlansRot: number;
  // X-Ray mode
  xraySacPath: string;
  xrayRaphePath: string;
  xraySacGleamPath: string;
  xrayVasPath: string;
  xrayTestisLTx: number;
  xrayTestisLTy: number;
  xrayTestisLRot: number;
  xrayTestisRTx: number;
  xrayTestisRTy: number;
  xrayTestisRRot: number;
  xrayRootShadowX: number;
  xrayRootShadowY: number;
  xrayShaftPath: string;
  xrayUrethraPath: string;
  xrayVasPulseShaftPath: string;
  xrayShaftGleamPath: string;
  xrayShaftVeinPath: string;
  xrayShaftVeinGlossPath: string;
  xraySulcusPath: string;
  xrayGlansTx: number;
  xrayGlansTy: number;
  xrayGlansRot: number;
}

export function computeMaleGenitalElastic(
  penis: SoftBodyDeflection = ZERO_DEFLECTION,
  scrotum: SoftBodyDeflection = ZERO_DEFLECTION,
  testisL: SoftBodyDeflection = ZERO_DEFLECTION,
  testisR: SoftBodyDeflection = ZERO_DEFLECTION,
  semenPct = 50,
): MaleGenitalElasticState {
  const F = fmtCoord;
  const fullNorm = clamp(semenPct, 0, 100) / 100;
  const fullS = 1 + fullNorm * 0.065;

  // Shared penoscrotal root (strictly pelvic-anchored; NEVER detaches from groin or sac)
  const rootDx = softClamp(penis.dx * 0.18 + scrotum.dx * 0.12, 1.9);
  const rootDy = softClamp(penis.dy * 0.15 + scrotum.dy * 0.12, 1.9);

  // ── FLESH MODE ───────────────────────────────────────────────────────
  const rootX = 50 + rootDx;
  const rootY = 86.2 + rootDy;

  const tipDx = softClamp(penis.dx * 1.48 + penis.wx * 0.92, 15.2);
  const tipDy = softClamp(penis.dy * 0.96 + penis.wy * 0.56, 8.6);
  const restShaftLen = 43.8; // 86.2 -> 42.4
  const arcDrop = (tipDx * tipDx) / (2 * restShaftLen);
  const neckX = rootX + tipDx;
  const neckY = clamp(rootY - restShaftLen + tipDy + arcDrop, 29.0, 54.5);
  const spanY = rootY - neckY;

  // 2nd-mode lagging wave feeds differentially into p1 vs p2 for authentic S-curve cantilever whip!
  const whipX = softClamp(penis.wx * 0.56, 4.2);
  const p0: Vec2 = { x: rootX, y: rootY };
  const p1: Vec2 = { x: rootX + tipDx * 0.18 - whipX * 0.38, y: rootY - spanY * 0.36 };
  const p2: Vec2 = { x: rootX + tipDx * 0.68 + whipX * 0.46, y: neckY + spanY * 0.34 };
  const p3: Vec2 = { x: neckX, y: neckY };

  const girthScale = clamp(1 + penis.sq * 0.44 - tipDy * 0.010, 0.86, 1.18);
  const wRoot = 8.9 * girthScale;
  const wMid1 = 8.2 * girthScale;
  const wMid2 = 7.7 * girthScale;
  const wNeck = 7.2 * girthScale;
  const n0 = evalCubicNormal(p0, p1, p2, p3, 0);
  const n1 = evalCubicNormal(p0, p1, p2, p3, 0.34);
  const n2 = evalCubicNormal(p0, p1, p2, p3, 0.68);
  const n3 = evalCubicNormal(p0, p1, p2, p3, 1);

  const q1 = evalCubic(p0, p1, p2, p3, 0.34);
  const q2 = evalCubic(p0, p1, p2, p3, 0.68);

  const rL: Vec2 = { x: p0.x - n0.x * wRoot, y: p0.y - n0.y * wRoot };
  const rR: Vec2 = { x: p0.x + n0.x * wRoot, y: p0.y + n0.y * wRoot };
  const m1L: Vec2 = { x: q1.x - n1.x * wMid1, y: q1.y - n1.y * wMid1 };
  const m1R: Vec2 = { x: q1.x + n1.x * wMid1, y: q1.y + n1.y * wMid1 };
  const m2L: Vec2 = { x: q2.x - n2.x * wMid2, y: q2.y - n2.y * wMid2 };
  const m2R: Vec2 = { x: q2.x + n2.x * wMid2, y: q2.y + n2.y * wMid2 };
  const tan3x = p3.x - p2.x;
  const tan3y = p3.y - p2.y;
  const tan3Len = Math.hypot(tan3x, tan3y) || 1;
  const t3x = tan3x / tan3Len;
  const t3y = tan3y / tan3Len;
  const tL: Vec2 = { x: p3.x - n3.x * wNeck, y: p3.y - n3.y * wNeck };
  const tR: Vec2 = { x: p3.x + n3.x * wNeck, y: p3.y + n3.y * wNeck };
  // Extend upper shaft 2.2 units into coronal pocket so high-angle bends (±35°) never reveal a gap
  const tCapL: Vec2 = { x: tL.x + t3x * 2.2, y: tL.y + t3y * 2.2 };
  const tCapR: Vec2 = { x: tR.x + t3x * 2.2, y: tR.y + t3y * 2.2 };
  // Smooth continuous shaft silhouette with gentle pubic-root saddle (zero severed pill edge)
  const fleshShaftPath = [
    `M ${F(rL.x)} ${F(rL.y)}`,
    `C ${F(m1L.x)} ${F(m1L.y)}, ${F(m2L.x)} ${F(m2L.y)}, ${F(tCapL.x)} ${F(tCapL.y)}`,
    `L ${F(tCapR.x)} ${F(tCapR.y)}`,
    `C ${F(m2R.x)} ${F(m2R.y)}, ${F(m1R.x)} ${F(m1R.y)}, ${F(rR.x)} ${F(rR.y)}`,
    `C ${F(rootX + wRoot * 0.56)} ${F(rootY + 2.8)}, ${F(rootX - wRoot * 0.56)} ${F(rootY + 2.8)}, ${F(rL.x)} ${F(rL.y)}`,
    "Z",
  ].join(" ");

  // Seamless penoscrotal root skin bridge welding shaft base into scrotal neck
  const bridgeTopY = rootY - 2.6;
  const bridgeBotY = rootY + 6.4;
  const fleshRootBridgePath = [
    `M ${F(rL.x - 1.2)} ${F(bridgeTopY)}`,
    `C ${F(rL.x - 1.8)} ${F(rootY + 2.0)}, ${F(rootX - wRoot * 0.85)} ${F(bridgeBotY)}, ${F(rootX)} ${F(bridgeBotY + 0.8)}`,
    `C ${F(rootX + wRoot * 0.85)} ${F(bridgeBotY)}, ${F(rR.x + 1.8)} ${F(rootY + 2.0)}, ${F(rR.x + 1.2)} ${F(bridgeTopY)}`,
    `Q ${F(rootX)} ${F(bridgeTopY - 1.6)} ${F(rL.x - 1.2)} ${F(bridgeTopY)}`,
    "Z",
  ].join(" ");

  // Soft dynamic underside shadow beneath the live shaft root onto the upper scrotal neck
  const fleshRootShadowPath = [
    `M ${F(rL.x - 0.6)} ${F(rootY + 0.4)}`,
    `Q ${F(rootX)} ${F(rootY + 5.2)} ${F(rR.x + 0.6)} ${F(rootY + 0.4)}`,
    `Q ${F(rootX)} ${F(rootY + 2.6)} ${F(rL.x - 0.6)} ${F(rootY + 0.4)}`,
    "Z",
  ].join(" ");

  // Specular highlight strip & dorsal vein along bent shaft spline
  const g0 = evalCubic(p0, p1, p2, p3, 0.14);
  const g1 = evalCubic(p0, p1, p2, p3, 0.50);
  const g2 = evalCubic(p0, p1, p2, p3, 0.86);
  const gn0 = evalCubicNormal(p0, p1, p2, p3, 0.14);
  const gn1 = evalCubicNormal(p0, p1, p2, p3, 0.50);
  const gn2 = evalCubicNormal(p0, p1, p2, p3, 0.86);
  const fleshShaftGleamPath = `M ${F(g0.x - gn0.x * 2.5)} ${F(g0.y - gn0.y * 2.5)} Q ${F(g1.x - gn1.x * 2.4)} ${F(g1.y - gn1.y * 2.4)} ${F(g2.x - gn2.x * 2.2)} ${F(g2.y - gn2.y * 2.2)}`;

  const v0 = evalCubic(p0, p1, p2, p3, 0.92);
  const v1 = evalCubic(p0, p1, p2, p3, 0.68);
  const v2 = evalCubic(p0, p1, p2, p3, 0.36);
  const v3 = evalCubic(p0, p1, p2, p3, 0.06);
  const vn0 = evalCubicNormal(p0, p1, p2, p3, 0.92);
  const vn1 = evalCubicNormal(p0, p1, p2, p3, 0.68);
  const vn2 = evalCubicNormal(p0, p1, p2, p3, 0.36);
  const vn3 = evalCubicNormal(p0, p1, p2, p3, 0.06);
  const fleshShaftVeinPath = `M ${F(v0.x + vn0.x * 1.8)} ${F(v0.y + vn0.y * 1.8)} C ${F(v1.x + vn1.x * 3.5)} ${F(v1.y + vn1.y * 3.5)}, ${F(v2.x + vn2.x * 0.6)} ${F(v2.y + vn2.y * 0.6)}, ${F(v3.x + vn3.x * 2.1)} ${F(v3.y + vn3.y * 2.1)}`;
  const fleshShaftVeinTintPath = `M ${F(v0.x + vn0.x * 1.5)} ${F(v0.y + vn0.y * 1.5)} C ${F(v1.x + vn1.x * 3.2)} ${F(v1.y + vn1.y * 3.2)}, ${F(v2.x + vn2.x * 0.3)} ${F(v2.y + vn2.y * 0.3)}, ${F(v3.x + vn3.x * 1.8)} ${F(v3.y + vn3.y * 1.8)}`;

  const prP = evalCubic(p0, p1, p2, p3, 0.88);
  const prN = evalCubicNormal(p0, p1, p2, p3, 0.88);
  const fleshPrepucePath = `M ${F(prP.x - prN.x * (wNeck + 0.3))} ${F(prP.y - prN.y * (wNeck + 0.3))} Q ${F(prP.x)} ${F(prP.y + 2.4)} ${F(prP.x + prN.x * (wNeck + 0.3))} ${F(prP.y + prN.y * (wNeck + 0.3))}`;

  const fleshSulcusPath = `M ${F(tL.x - 0.3)} ${F(tL.y + 0.6)} C ${F(p3.x - n3.x * 4.6)} ${F(p3.y + 4.0)}, ${F(p3.x + n3.x * 4.6)} ${F(p3.y + 4.0)}, ${F(tR.x + 0.3)} ${F(tR.y + 0.6)}`;

  const fleshGlansRot = roundCoord(clamp((Math.atan2(p3.x - p2.x, p2.y - p3.y) * 180) / Math.PI * 0.94, -35, 35));
  const fleshGlansTx = roundCoord(neckX - 50);
  const fleshGlansTy = roundCoord(neckY - 42.4);

  // ── FLESH SCROTUM & COUPLED INDEPENDENT TESTES LOBES ─────────────────
  // Natural anatomical asymmetry: left hangs slightly lower than right
  const restLX = 40.4;
  const restLY = 104.2 + (fullS - 1) * 14;
  const restRX = 59.6;
  const restRY = 102.0 + (fullS - 1) * 12;

  const lDx = softClamp(scrotum.dx * 1.12 + testisL.dx * 0.88 + scrotum.wx * 0.68 + testisL.wx * 0.56 + rootDx * 0.40, 11.2);
  const lDy = softClamp(scrotum.dy * 1.12 + testisL.dy * 0.88 + scrotum.wy * 0.64 + testisL.wy * 0.52 + rootDy * 0.40, 11.6);
  const rDx = softClamp(scrotum.dx * 1.12 + testisR.dx * 0.88 + scrotum.wx * 0.68 + testisR.wx * 0.56 + rootDx * 0.40, 11.2);
  const rDy = softClamp(scrotum.dy * 1.12 + testisR.dy * 0.88 + scrotum.wy * 0.64 + testisR.wy * 0.52 + rootDy * 0.40, 11.6);

  let cxL = restLX + lDx;
  const cyL = Math.max(rootY + 10.6, restLY + lDy);
  let cxR = restRX + rDx;
  const cyR = Math.max(rootY + 9.8, restRY + rDy);

  // Physical inter-testicular cushion separation (prevents lobe overlap)
  const minSep = 15.6 * fullS;
  if (cxR - cxL < minSep) {
    const push = (minSep - (cxR - cxL)) * 0.5;
    cxL -= push;
    cxR += push;
  }

  const sqL = clamp(scrotum.sq * 0.68 + testisL.sq * 0.78 - lDy * 0.015, -0.18, 0.20);
  const sqR = clamp(scrotum.sq * 0.68 + testisR.sq * 0.78 - rDy * 0.015, -0.18, 0.20);
  const lRx = 9.3 * fullS * (1 + sqL);
  const lRy = 12.2 * fullS / (1 + sqL * 0.72);
  const rRx = 9.0 * fullS * (1 + sqR);
  const rRy = 11.5 * fullS / (1 + sqR * 0.72);

  // Scrotal neck anchors — tucked behind & welded directly inside the live shaft root walls!
  const sacNeckLX = rL.x + 1.5;
  const sacNeckRX = rR.x - 1.5;
  const sacNeckY = rootY - 4.0;
  const outerLX = cxL - lRx;
  const outerLY = cyL + 0.4;
  const botLX = cxL + 2.2;
  const botLY = cyL + lRy;

  const outerRX = cxR + rRx;
  const outerRY = cyR + 0.4;
  const botRX = cxR - 2.2;
  const botRY = cyR + rRy;

  const midX = (cxL + cxR) * 0.5 + (cxL - restLX - (cxR - restRX)) * 0.06;
  const midBotY = Math.min(botLY, botRY) - 3.6;

  // Smooth elastic scrotal sling connecting root neck seamlessly around both live lobes
  const lSlingMidX = sacNeckLX + (outerLX - sacNeckLX) * 0.72;
  const lSlingMidY = sacNeckY + (outerLY - sacNeckY) * 0.36;
  const rSlingMidX = sacNeckRX + (outerRX - sacNeckRX) * 0.72;
  const rSlingMidY = sacNeckY + (outerRY - sacNeckY) * 0.36;

  const fleshSacPath = [
    `M ${F(sacNeckLX)} ${F(sacNeckY)}`,
    `C ${F(lSlingMidX)} ${F(lSlingMidY)}, ${F(outerLX - 0.6)} ${F(outerLY - lRy * 0.52)}, ${F(outerLX)} ${F(outerLY)}`,
    `C ${F(outerLX + 0.6)} ${F(outerLY + lRy * 0.72)}, ${F(botLX - lRx * 0.56)} ${F(botLY + 0.5)}, ${F(botLX)} ${F(botLY)}`,
    `C ${F(botLX + 3.4)} ${F(botLY - 0.4)}, ${F(midX - 1.4)} ${F(midBotY + 2.0)}, ${F(midX)} ${F(midBotY)}`,
    `C ${F(midX + 1.4)} ${F(midBotY + 1.8)}, ${F(botRX - 3.4)} ${F(botRY - 0.3)}, ${F(botRX)} ${F(botRY)}`,
    `C ${F(botRX + rRx * 0.56)} ${F(botRY + 0.5)}, ${F(outerRX - 0.6)} ${F(outerRY + rRy * 0.72)}, ${F(outerRX)} ${F(outerRY)}`,
    `C ${F(outerRX + 0.6)} ${F(outerRY - rRy * 0.52)}, ${F(rSlingMidX)} ${F(rSlingMidY)}, ${F(sacNeckRX)} ${F(sacNeckY)}`,
    `Q ${F(rootX)} ${F(sacNeckY - 2.6)} ${F(sacNeckLX)} ${F(sacNeckY)}`,
    "Z",
  ].join(" ");

  const rapheStartY = rootY + 1.8;
  const fleshRaphePath = `M ${F(rootX)} ${F(rapheStartY)} C ${F(rootX * 0.65 + midX * 0.35 - 0.3)} ${F(rapheStartY + (midBotY - rapheStartY) * 0.42)}, ${F(rootX * 0.25 + midX * 0.75 + 0.2)} ${F(rapheStartY + (midBotY - rapheStartY) * 0.76)}, ${F(midX)} ${F(midBotY)}`;

  const fleshLobeLRot = roundCoord(clamp(5 + (cxL - sacNeckLX) * 0.38 - lDx * 1.05, -22, 28));
  const fleshLobeRRot = roundCoord(clamp(-5 + (cxR - sacNeckRX) * 0.38 - rDx * 1.05, -28, 22));

  // ── X-RAY MODE (Root-Welded Cutaway Shaft, Dynamic Vas Deferens & Sac) ──
  const xRootX = 50 + rootDx;
  const xRootY = 84.0 + rootDy;
  const xTipDx = softClamp(penis.dx * 1.54 + penis.wx * 0.94, 16.5);
  const xTipDy = softClamp(penis.dy * 1.02 + penis.wy * 0.58, 9.4);
  const xRestLen = 56.0; // 84 -> 28
  const xArcDrop = (xTipDx * xTipDx) / (2 * xRestLen);
  const xNeckX = xRootX + xTipDx;
  const xNeckY = clamp(xRootY - xRestLen + xTipDy + xArcDrop, 14.5, 41.0);
  const xSpanY = xRootY - xNeckY;

  const xp0: Vec2 = { x: xRootX, y: xRootY };
  const xp1: Vec2 = { x: xRootX + xTipDx * 0.18 - whipX * 0.42, y: xRootY - xSpanY * 0.36 };
  const xp2: Vec2 = { x: xRootX + xTipDx * 0.68 + whipX * 0.50, y: xNeckY + xSpanY * 0.34 };
  const xp3: Vec2 = { x: xNeckX, y: xNeckY };
  const xw0 = 14.2 * girthScale;
  const xw1 = 14.8 * girthScale;
  const xw2 = 14.4 * girthScale;
  const xw3 = 13.8 * girthScale;
  const xn0 = evalCubicNormal(xp0, xp1, xp2, xp3, 0);
  const xn1 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.35);
  const xn2 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.68);
  const xn3 = evalCubicNormal(xp0, xp1, xp2, xp3, 1);
  const xq1 = evalCubic(xp0, xp1, xp2, xp3, 0.35);
  const xq2 = evalCubic(xp0, xp1, xp2, xp3, 0.68);

  const xrL: Vec2 = { x: xp0.x - xn0.x * xw0, y: xp0.y - xn0.y * xw0 };
  const xrR: Vec2 = { x: xp0.x + xn0.x * xw0, y: xp0.y + xn0.y * xw0 };
  const xm1L: Vec2 = { x: xq1.x - xn1.x * xw1, y: xq1.y - xn1.y * xw1 };
  const xm1R: Vec2 = { x: xq1.x + xn1.x * xw1, y: xq1.y + xn1.y * xw1 };
  const xm2L: Vec2 = { x: xq2.x - xn2.x * xw2, y: xq2.y - xn2.y * xw2 };
  const xm2R: Vec2 = { x: xq2.x + xn2.x * xw2, y: xq2.y + xn2.y * xw2 };
  const xtL: Vec2 = { x: xp3.x - xn3.x * xw3, y: xp3.y - xn3.y * xw3 };
  const xtR: Vec2 = { x: xp3.x + xn3.x * xw3, y: xp3.y + xn3.y * xw3 };

  const xrayShaftPath = [
    `M ${F(xrL.x)} ${F(xrL.y)}`,
    `C ${F(xm1L.x)} ${F(xm1L.y)}, ${F(xm2L.x)} ${F(xm2L.y)}, ${F(xtL.x)} ${F(xtL.y)}`,
    `L ${F(xtR.x)} ${F(xtR.y)}`,
    `C ${F(xm2R.x)} ${F(xm2R.y)}, ${F(xm1R.x)} ${F(xm1R.y)}, ${F(xrR.x)} ${F(xrR.y)}`,
    `C ${F(xRootX + 10)} ${F(xRootY + 4.5)}, ${F(xRootX - 10)} ${F(xRootY + 4.5)}, ${F(xrL.x)} ${F(xrL.y)}`,
    "Z",
  ].join(" ");

  const xrayUrethraPath = `M ${F(xp3.x)} ${F(xp3.y - 10)} C ${F(xp2.x)} ${F(xp2.y)}, ${F(xp1.x)} ${F(xp1.y)}, ${F(xp0.x)} ${F(xp0.y - 2)}`;
  const xrayVasPulseShaftPath = `M ${F(xp0.x)} ${F(xp0.y - 2)} C ${F(xp1.x)} ${F(xp1.y)}, ${F(xp2.x)} ${F(xp2.y)}, ${F(xp3.x)} ${F(xp3.y - 16)}`;

  const xg0 = evalCubic(xp0, xp1, xp2, xp3, 0.94);
  const xg1 = evalCubic(xp0, xp1, xp2, xp3, 0.50);
  const xg2 = evalCubic(xp0, xp1, xp2, xp3, 0.06);
  const xgn0 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.94);
  const xgn1 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.50);
  const xgn2 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.06);
  const xrayShaftGleamPath = `M ${F(xg0.x - xgn0.x * 8.8)} ${F(xg0.y - xgn0.y * 8.8)} Q ${F(xg1.x - xgn1.x * 9.5)} ${F(xg1.y - xgn1.y * 9.5)} ${F(xg2.x - xgn2.x * 8.6)} ${F(xg2.y - xgn2.y * 8.6)}`;

  const xv0 = evalCubic(xp0, xp1, xp2, xp3, 0.90);
  const xv1 = evalCubic(xp0, xp1, xp2, xp3, 0.66);
  const xv2 = evalCubic(xp0, xp1, xp2, xp3, 0.34);
  const xv3 = evalCubic(xp0, xp1, xp2, xp3, 0.02);
  const xvn0 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.90);
  const xvn1 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.66);
  const xvn2 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.34);
  const xvn3 = evalCubicNormal(xp0, xp1, xp2, xp3, 0.02);
  const xrayShaftVeinPath = `M ${F(xv0.x + xvn0.x * 5.2)} ${F(xv0.y + xvn0.y * 5.2)} C ${F(xv1.x + xvn1.x * 7.8)} ${F(xv1.y + xvn1.y * 7.8)}, ${F(xv2.x + xvn2.x * 3.0)} ${F(xv2.y + xvn2.y * 3.0)}, ${F(xv3.x + xvn3.x * 3.6)} ${F(xv3.y + xvn3.y * 3.6)}`;
  const xrayShaftVeinGlossPath = `M ${F(xv0.x + xvn0.x * 4.5)} ${F(xv0.y + xvn0.y * 4.5)} C ${F(xv1.x + xvn1.x * 7.1)} ${F(xv1.y + xvn1.y * 7.1)}, ${F(xv2.x + xvn2.x * 2.3)} ${F(xv2.y + xvn2.y * 2.3)}, ${F(xv3.x + xvn3.x * 2.9)} ${F(xv3.y + xvn3.y * 2.9)}`;
  const xraySulcusPath = `M ${F(xtL.x - 0.6)} ${F(xtL.y + 1.2)} Q ${F(xp3.x)} ${F(xp3.y + 8.2)} ${F(xtR.x + 0.6)} ${F(xtR.y + 1.2)}`;

  const xrayGlansRot = roundCoord(clamp((Math.atan2(xp3.x - xp2.x, xp2.y - xp3.y) * 180) / Math.PI * 0.94, -35, 35));
  const xrayGlansTx = roundCoord(xNeckX - 50);
  const xrayGlansTy = roundCoord(xNeckY - 28.0);

  // X-Ray Testes Centers & Root-Welded Cutaway Scrotal Sac
  let xCxL = 32 + lDx * 0.95;
  const xCyL = Math.max(xRootY + 15.8, 108 + lDy * 0.95);
  let xCxR = 68 + rDx * 0.95;
  const xCyR = Math.max(xRootY + 15.8, 108 + rDy * 0.95);
  const xMinSep = 33.8;
  if (xCxR - xCxL < xMinSep) {
    const push = (xMinSep - (xCxR - xCxL)) * 0.5;
    xCxL -= push;
    xCxR += push;
  }

  const xSacNeckLX = xrL.x - 1.8;
  const xSacNeckRX = xrR.x + 1.8;
  const xSacNeckY = xRootY - 6.0;
  const xOutLX = xCxL - 20.0;
  const xOutLY = xCyL + 4.5;
  const xBotLX = xCxL + 5.0;
  const xBotLY = xCyL + 27.0;
  const xOutRX = xCxR + 20.0;
  const xOutRY = xCyR + 4.5;
  const xBotRX = xCxR - 5.0;
  const xBotRY = xCyR + 27.0;
  const xMidX = (xCxL + xCxR) * 0.5;
  const xMidBotY = Math.min(xBotLY, xBotRY) - 7.5;

  const xraySacPath = [
    `M ${F(xSacNeckLX)} ${F(xSacNeckY)}`,
    `C ${F(xOutLX + 3.5)} ${F(xSacNeckY + 6)}, ${F(xOutLX - 2.0)} ${F(xOutLY - 16)}, ${F(xOutLX)} ${F(xOutLY)}`,
    `C ${F(xOutLX + 2.0)} ${F(xOutLY + 15)}, ${F(xBotLX - 13)} ${F(xBotLY + 1)}, ${F(xBotLX)} ${F(xBotLY)}`,
    `C ${F(xBotLX + 7)} ${F(xBotLY - 0.5)}, ${F(xMidX - 2)} ${F(xMidBotY + 3)}, ${F(xMidX)} ${F(xMidBotY)}`,
    `C ${F(xMidX + 2)} ${F(xMidBotY + 3)}, ${F(xBotRX - 7)} ${F(xBotRY - 0.5)}, ${F(xBotRX)} ${F(xBotRY)}`,
    `C ${F(xBotRX + 13)} ${F(xBotRY + 1)}, ${F(xOutRX - 2.0)} ${F(xOutRY + 15)}, ${F(xOutRX)} ${F(xOutRY)}`,
    `C ${F(xOutRX + 2.0)} ${F(xOutRY - 16)}, ${F(xOutRX - 3.5)} ${F(xSacNeckY + 6)}, ${F(xSacNeckRX)} ${F(xSacNeckY)}`,
    "Z",
  ].join(" ");

  const xrayRaphePath = `M ${F(xRootX)} ${F(xRootY + 2)} C ${F(xRootX * 0.6 + xMidX * 0.4 - 0.4)} ${F(xRootY + 18)}, ${F(xRootX * 0.2 + xMidX * 0.8 + 0.4)} ${F(xMidBotY - 12)}, ${F(xMidX)} ${F(xMidBotY - 0.5)}`;
  const xraySacGleamPath = `M ${F(xOutLX + 4.5)} ${F(xOutLY - 10)} C ${F(xOutLX + 3.5)} ${F(xOutLY)}, ${F(xOutLX + 6.5)} ${F(xOutLY + 10)}, ${F(xBotLX - 12)} ${F(xBotLY - 6)}`;

  // Dynamic vas deferens cords connecting live epididymis poles straight into live shaft base
  const vasRootL = evalCubic(xp0, xp1, xp2, xp3, 0.34);
  const vasRootR = vasRootL;
  const vasN = evalCubicNormal(xp0, xp1, xp2, xp3, 0.34);
  const vEndLX = vasRootL.x - vasN.x * 6.0;
  const vEndLY = vasRootL.y - vasN.y * 6.0;
  const vEndRX = vasRootR.x + vasN.x * 6.0;
  const vEndRY = vasRootR.y + vasN.y * 6.0;
  const xrayVasPath = [
    `M ${F(xCxL - 5)} ${F(xCyL - 19)} C ${F(xCxL - 2)} ${F(xRootY - 6)}, ${F(vEndLX - 5)} ${F(xRootY - 10)}, ${F(vEndLX)} ${F(vEndLY)}`,
    `M ${F(xCxR + 5)} ${F(xCyR - 19)} C ${F(xCxR + 2)} ${F(xRootY - 6)}, ${F(vEndRX + 5)} ${F(xRootY - 10)}, ${F(vEndRX)} ${F(vEndRY)}`,
  ].join(" ");

  return {
    fleshSacPath,
    fleshSacCleftX: roundCoord(midX),
    fleshSacCleftY: roundCoord((rootY + midBotY) * 0.5 + 3.0),
    fleshSacCleftRY: roundCoord(clamp((midBotY - rootY) * 0.48, 9.5, 18.0)),
    fleshRaphePath,
    fleshLobeLX: roundCoord(cxL - 0.2),
    fleshLobeLY: roundCoord(cyL - 0.4),
    fleshLobeLRX: roundCoord(lRx * 0.94),
    fleshLobeLRY: roundCoord(lRy * 0.94),
    fleshLobeLRot,
    fleshLobeRX: roundCoord(cxR + 0.2),
    fleshLobeRY: roundCoord(cyR - 0.4),
    fleshLobeRRX: roundCoord(rRx * 0.94),
    fleshLobeRRY: roundCoord(rRy * 0.94),
    fleshLobeRRot,
    fleshRootBridgePath,
    fleshRootShadowPath,
    fleshShaftShadowX: roundCoord(rootX + tipDx * 0.36),
    fleshShaftShadowY: roundCoord(58 + tipDy * 0.25),
    fleshShaftPath,
    fleshShaftGleamPath,
    fleshShaftVeinPath,
    fleshShaftVeinTintPath,
    fleshPrepucePath,
    fleshSulcusPath,
    fleshGlansTx,
    fleshGlansTy,
    fleshGlansRot,
    xraySacPath,
    xrayRaphePath,
    xraySacGleamPath,
    xrayVasPath,
    xrayTestisLTx: roundCoord(xCxL - 32),
    xrayTestisLTy: roundCoord(xCyL - 108),
    xrayTestisLRot: roundCoord(clamp(-lDx * 1.15, -14, 14)),
    xrayTestisRTx: roundCoord(xCxR - 68),
    xrayTestisRTy: roundCoord(xCyR - 108),
    xrayTestisRRot: roundCoord(clamp(-rDx * 1.15, -14, 14)),
    xrayRootShadowX: roundCoord(xRootX),
    xrayRootShadowY: roundCoord(xRootY),
    xrayShaftPath,
    xrayUrethraPath,
    xrayVasPulseShaftPath,
    xrayShaftGleamPath,
    xrayShaftVeinPath,
    xrayShaftVeinGlossPath,
    xraySulcusPath,
    xrayGlansTx,
    xrayGlansTy,
    xrayGlansRot,
  };
}

// =========================================================================
// 3. GLUTES & ANAL ROSETTE — Full-Silhouette Volumetric 3D Dual-Cheek Engine
// =========================================================================
//
// Solves glute shading, infragluteal fold lines, AND full-amplitude bounce
// WITHOUT restricting movement:
//  - Dynamic Posterior Body Silhouette (`bodySilhouettePath`): Waist (y=2..30)
//    and lower thighs (y=112..135) stay skeletally anchored while each cheek's
//    outer hip/buttock contour bulges, sways, ripples, and carves a sculpted
//    anatomical subgluteal "peach-notch" where the overhanging cheek meets the
//    narrower upper thigh — separating glutes from legs by 3D silhouette form!
//  - Closed 3D Foreground Cheek Volumes (`cheekBodyPath` per cheek): Masked into
//    the lumbar/sacrum at top, each cheek renders as a true 3D overhanging flesh
//    hemisphere rolling over the stationary hamstring cylinder underneath.
//  - 4-Layer Optical Fold Shading (ZERO hard wire stroke!):
//      1. Receiver Hamstring Cast Shadow on the thigh below (retracts & lightens
//         when cheek lifts up; rolls down & deepens on heavy drop/slap).
//      2. 3D Lower-Pole Subsurface Form Shadow + Warm Thigh Bounce-Light Rim
//         clipped inside the cheek (lightens when lifted taut).
//      3. Radial Medial Intergluteal Cushion Shadow inside each cheek's inner
//         wall (opens to light when spread outward; deepens on inward clap).
//      4. Contact-Only Sulcus Whisper (0% opacity across outer 38% IT-band
//         transition; dynamically UNFOLDS & dissolves when cheek is lifted!).
//  - Light-Reactive Dual Specular (`dome` + counter-tilting glossy `sheen` +
//    grazing outer-hip Fresnel `rimSheenPath`).
//  - Pelvic-floor anchored Rosette (< 0.32 units midline drift) with organic
//    pleat/veil/cuff response to bilateral cheek spread & squeeze.

export interface GluteCheekElasticState {
  cheekBodyPath: string;
  domeCX: number;
  domeCY: number;
  domeRX: number;
  domeRY: number;
  domeTilt: number;
  sheenCX: number;
  sheenCY: number;
  sheenRX: number;
  sheenRY: number;
  sheenOpacity: number;
  rimSheenPath: string;
  rimSheenOpacity: number;
  hipDipCX: number;
  hipDipCY: number;
  cleftShadePath: string;
  cleftShadeOpacity: number;
  underCheekPath: string;
  underCheekOpacity: number;
  creasePath: string;
  creaseOpacity: number;
  creaseWidth: number;
  hamstringShadowPath: string;
  hamstringShadowOpacity: number;
  // Live outer contour anchor points exported for unified bodySilhouettePath
  hipTopX: number;
  hipTopY: number;
  hipCtrl1X: number;
  hipCtrl1Y: number;
  hipCtrl2X: number;
  hipCtrl2Y: number;
  outerPeakX: number;
  outerPeakY: number;
  lowCtrl1X: number;
  lowCtrl1Y: number;
  lowCtrl2X: number;
  lowCtrl2Y: number;
  notchX: number;
  notchY: number;
  thighMidX: number;
  thighBotX: number;
  innerCrotchX: number;
  innerCrotchY: number;
  innerBotX: number;
}

export interface GlutesElasticState {
  bodySilhouettePath: string;
  xraySilhouettePath: string;
  left: GluteCheekElasticState;
  right: GluteCheekElasticState;
  cleftHollowX: number;
  cleftHollowRX: number;
  cleftLinePath: string;
  cleftLineOpacity: number;
  rosetteX: number;
  rosetteY: number;
  rosetteBlushRX: number;
  rosetteBlushRY: number;
  rosetteHaloRX: number;
  rosetteHaloRY: number;
  rosettePleatsPath: string;
  rosetteCoreRX: number;
  rosetteCoreRY: number;
  rosetteCavityRX: number;
  rosetteCavityRY: number;
  veilLeftX: number;
  veilRightX: number;
  veilOpacity: number;
  cuffOuterPath: string;
  cuffMidPath: string;
  cuffHighlightPath: string;
}

function solveGluteCheek(
  side: -1 | 1,
  frame: "fem" | "masc",
  d: SoftBodyDeflection,
): GluteCheekElasticState {
  const F = fmtCoord;
  const isFem = frame === "fem";

  // Un-muted anisotropic cheek compliance + strong 2nd-mode jelly ripple
  const isInward = side * d.dx < 0;
  const dxEff = isInward ? d.dx * 0.72 : d.dx * 1.06;
  const dyEff = d.dy < 0 ? d.dy * 0.92 : d.dy * 1.08;
  const wx = d.wx * 0.78;
  const wy = d.wy * 0.82;

  // Poisson volume preservation: squashing/lifting plumps cheek horizontally
  const volS = clamp(1 + d.sq * 0.56 - dyEff * 0.015 + wy * 0.012, 0.85, 1.22);
  const plumpOut = (volS - 1) * (isFem ? 15.5 : 10.5);

  // 1. Smooth C1-Continuous Posterior Hip-to-Thigh Silhouette (ZERO waist or outer-thigh kinks!)
  const hipTopOff = isFem ? 28.5 : 38.4; // y=28 (fem x=21.5/78.5) or y=53 (masc x=11.6/88.4)
  const hipTopY = isFem ? 28.0 : 53.0;
  const hipTopX = 50 + side * hipTopOff;

  const basePeakOff = isFem ? 48.2 : 40.2; // fem x=1.8/98.2, masc x=9.8/90.2
  const basePeakY = isFem ? 77.5 : 78.5;
  const rawOutShift = side * (side * (dxEff * 0.66 + wx * 0.50) + plumpOut);
  const outerPeakX = side === -1
    ? clamp(50 - basePeakOff + rawOutShift, -3.1, 18.0)
    : clamp(50 + basePeakOff + rawOutShift, 82.0, 103.1);
  const outerPeakY = clamp(basePeakY + dyEff * 0.58 + wy * 0.45, 63.0, 91.5);

  // Gentle C1-collinear subgluteal waist-of-thigh inflection (smooth S-taper into stationary thigh!)
  const sagRaw = dyEff * 0.86 + wy * 0.66 + d.sq * 6.0;
  const baseNotchOff = isFem ? 46.4 : 38.6; // fem x=3.6/96.4, masc x=11.4/88.6
  const baseNotchY = isFem ? 104.5 : 102.5;
  const notchTuck = clamp((isFem ? 0.35 : 0.20) + sagRaw * 0.045, -0.6, 1.4);
  const notchX = 50 + side * (baseNotchOff - notchTuck) + (dxEff * 0.14 + wx * 0.10);
  const notchY = clamp(baseNotchY + dyEff * 0.20 + wy * 0.14, 97.0, 109.5);

  const hipSpanY = outerPeakY - hipTopY;
  const hipCtrl1X = isFem
    ? hipTopX + side * 9.6 + dxEff * 0.18
    : hipTopX; // Collinear vertical tangent at masc y=53 eliminates iliac pinch!
  const hipCtrl1Y = hipTopY + hipSpanY * 0.36;
  const hipCtrl2X = outerPeakX; // Collinear vertical tangent at outerPeak!
  const hipCtrl2Y = outerPeakY - hipSpanY * 0.40;

  const lowSpanY = notchY - outerPeakY;
  const bulgeLow = Math.max(0, sagRaw * 0.12) + Math.max(0, plumpOut * 0.22);
  const lowCtrl1X = outerPeakX + side * bulgeLow * 0.35; // Collinear tangent from outerPeak!
  const lowCtrl1Y = outerPeakY + lowSpanY * 0.46;
  const lowCtrl2X = notchX + side * (isFem ? 0.45 : 0.25); // Smooth C1 arrival into upper thigh!
  const lowCtrl2Y = notchY - lowSpanY * 0.36;

  const thighMidX = 50 + side * (isFem ? 46.0 : 37.8);
  const thighBotX = 50 + side * (isFem ? 45.0 : 36.2);
  const innerCrotchX = 50 + side * clamp((isFem ? 1.65 : 1.85) + side * dxEff * 0.06, 1.05, 2.8);
  const innerCrotchY = (isFem ? 101.4 : 99.6) + softClamp(dyEff * 0.10, 0.9);
  const innerBotX = 50 + side * (isFem ? 7.2 : 7.8);

  // 2. Plush 3D Cheek Volume & Counter-Shifting Studio Specular
  const baseDomeOffX = isFem ? 24.2 : 18.2;
  const baseDomeY = isFem ? 67.2 : 69.2;
  const baseDomeRX = isFem ? 24.2 : 16.8;
  const baseDomeRY = isFem ? 32.0 : 22.8;

  const domeCX = 50 + side * baseDomeOffX + dxEff * 0.90 + wx * 0.70;
  const domeCY = baseDomeY + dyEff * 0.92 + wy * 0.74;
  const domeRX = baseDomeRX * volS;
  const domeRY = baseDomeRY / (1 + (volS - 1) * 0.65);
  const domeTilt = roundCoord((isFem ? -side * 5 : side * 4) + clamp(dxEff * 0.95 + wx * 0.70, -11, 11));

  // Crisp skin specular highlight counter-shifts toward overhead-back studio key light!
  const sheenCX = 50 + side * (isFem ? 23.0 : 17.5) + dxEff * 0.44 - wx * 0.32;
  const sheenCY = (isFem ? 58.2 : 61.2) + dyEff * 0.40 - wy * 0.30;
  const sheenRX = Math.max(6.4, domeRX * 0.46);
  const sheenRY = Math.max(8.2, domeRY * 0.40);
  const sheenOpacity = roundCoord(clamp(0.76 - dyEff * 0.026 + Math.hypot(dxEff, dyEff) * 0.022 + Math.max(0, d.sq) * 0.55, 0.46, 1.0));

  // Unused wire rim path kept empty so zero faint vertical stripe ever appears inside the hip
  const rimSheenPath = "M 0 0";
  const rimSheenOpacity = 0;

  // Masc trochanteric hip-dip hollow
  const hipDipCX = 50 + side * 32.2 + dxEff * 0.34 + wx * 0.20;
  const hipDipCY = 68.0 + dyEff * 0.34 + wy * 0.20;

  // 3. True Rounded Peach-Globe Lower Hemisphere (Kappa Bezier Crescent — ZERO outer hip shelf!)
  //    Outer cheek rounds UPWARD into (outerPeakX, outerPeakY); lowest overhang is at (bottomX, bottomY);
  //    inner cheek rounds UPWARD into (innerX, innerY) at the perianal cleft!
  const crestGlideX = dxEff * 0.60 + wx * 0.48;
  const bottomX = 50 + side * (isFem ? 24.0 : 19.8) + crestGlideX * 0.85;
  const bottomY = clamp((isFem ? 103.6 : 100.6) + sagRaw * 0.92, outerPeakY + 12.0, 118.5);
  const innerX = 50 + side * clamp((isFem ? 2.6 : 2.2) + side * dxEff * 0.22, 1.4, 5.8);
  const innerY = clamp((isFem ? 95.8 : 95.0) + dyEff * 0.34 + wy * 0.20, outerPeakY + 6.0, bottomY - 3.2);

  const outHalfW = Math.max(8.0, Math.abs(outerPeakX - bottomX));
  const inHalfW = Math.max(6.0, Math.abs(bottomX - innerX));
  const outDrop = Math.max(9.0, bottomY - outerPeakY);
  const inDrop = Math.max(3.2, bottomY - innerY);

  const c2aX = outerPeakX;
  const c2aY = outerPeakY + outDrop * 0.56;
  const c2bX = bottomX + side * outHalfW * 0.56;
  const c2bY = bottomY;
  const c3aX = bottomX - side * inHalfW * 0.55;
  const c3aY = bottomY;
  const c3bX = innerX + side * 0.6;
  const c3bY = innerY + inDrop * 0.58;

  // Closed 3D Foreground Peach-Globe Cheek Volume Path
  const cleftTopY = isFem ? 33.5 : 36.5;
  const cleftMidWallX = 50 + side * clamp(0.30 + Math.max(0, side * dxEff) * 0.26, 0.12, 3.0);
  const cheekBodyPath = [
    `M 50 ${F(cleftTopY)}`,
    `L ${F(hipTopX)} ${F(hipTopY)}`,
    `C ${F(hipCtrl1X)} ${F(hipCtrl1Y)}, ${F(hipCtrl2X)} ${F(hipCtrl2Y)}, ${F(outerPeakX)} ${F(outerPeakY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
    `C ${F(cleftMidWallX)} ${F(innerY - 12)}, ${F(cleftMidWallX)} ${F(cleftTopY + 18)}, 50 ${F(cleftTopY)}`,
    "Z",
  ].join(" ");

  // Contact-Only Sulcus Whisper along the rounded peach overhang:
  // 0% opacity across outer 38% via gradient, AND dynamically UNFOLDS when lifted upward!
  const creasePath = [
    `M ${F(outerPeakX)} ${F(outerPeakY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
  ].join(" ");
  const creaseOpacity = roundCoord(clamp(0.58 + sagRaw * 0.068, 0.06, 0.88));
  const creaseWidth = roundCoord(clamp((isFem ? 0.94 : 0.88) + sagRaw * 0.042, 0.48, 1.32));

  // 4. True Tapered Moon-Crescent Lower-Pole Form Shadow + Reflected Thigh Bounce Light
  //    (tapers to 0 thickness at outerPeak AND innerY — ZERO horizontal outer shelf!)
  const crescentMidY = bottomY - outDrop * (isFem ? 0.44 : 0.42);
  const underCheekPath = [
    `M ${F(outerPeakX)} ${F(outerPeakY)}`,
    `C ${F(c2aX)} ${F(c2aY)}, ${F(c2bX)} ${F(c2bY)}, ${F(bottomX)} ${F(bottomY)}`,
    `C ${F(c3aX)} ${F(c3aY)}, ${F(c3bX)} ${F(c3bY)}, ${F(innerX)} ${F(innerY)}`,
    `Q ${F(innerX + side * 1.4)} ${F(innerY - 2.6)} ${F(innerX + side * 2.4)} ${F(innerY - 1.8)}`,
    `C ${F(bottomX - side * inHalfW * 0.46)} ${F(crescentMidY)}, ${F(bottomX + side * outHalfW * 0.48)} ${F(crescentMidY)}, ${F(outerPeakX - side * 1.2)} ${F(outerPeakY + 1.5)}`,
    "Z",
  ].join(" ");
  const underCheekOpacity = roundCoord(clamp((isFem ? 0.68 : 0.58) + sagRaw * 0.042, 0.22, 0.96));

  // 5. Soft Medial Intergluteal Cushion Shadow (warm inner-cheek roundness)
  const inwardPress = isInward ? Math.abs(dxEff) : -Math.abs(dxEff) * 0.45;
  const cleftW = clamp((isFem ? 8.2 : 6.8) + inwardPress * 0.48 + d.sq * 4.4, 4.2, 13.0);
  const cleftShadePath = [
    `M 50 ${F(cleftTopY + 3)}`,
    `C ${F(cleftMidWallX)} ${F(cleftTopY + 18)}, ${F(cleftMidWallX)} ${F(innerY - 11)}, ${F(innerX)} ${F(innerY)}`,
    `Q ${F(50 + side * cleftW)} ${F((cleftTopY + innerY) * 0.56)} 50 ${F(cleftTopY + 3)}`,
    "Z",
  ].join(" ");
  const cleftShadeOpacity = roundCoord(clamp(0.58 + inwardPress * 0.042, 0.26, 0.88));

  // 6. Feathered Receiver Upper-Hamstring Cast Shadow (tapers cleanly inside outer thigh!)
  const castOutX = bottomX + side * outHalfW * 0.68;
  const castOutY = outerPeakY + outDrop * 0.62;
  const shadowDrop = clamp((isFem ? 10.6 : 8.8) + sagRaw * 0.98, 2.4, 19.5);
  const innerLegX = 50 + side * (isFem ? 4.4 : 3.8);
  const innerLegY = innerY + shadowDrop * 0.68;
  const hamstringShadowPath = [
    `M ${F(castOutX)} ${F(castOutY)}`,
    `Q ${F(bottomX)} ${F(bottomY + 0.6)} ${F(innerX)} ${F(innerY + 1.0)}`,
    `Q ${F(innerLegX)} ${F(innerY + shadowDrop * 0.36)} ${F(innerLegX + side * 0.8)} ${F(innerLegY)}`,
    `Q ${F(bottomX)} ${F(bottomY + shadowDrop)} ${F(castOutX)} ${F(castOutY)}`,
    "Z",
  ].join(" ");
  const hamstringShadowOpacity = roundCoord(clamp(0.68 + sagRaw * 0.052, 0.16, 0.94));
  return {
    cheekBodyPath,
    domeCX: roundCoord(domeCX),
    domeCY: roundCoord(domeCY),
    domeRX: roundCoord(domeRX),
    domeRY: roundCoord(domeRY),
    domeTilt,
    sheenCX: roundCoord(sheenCX),
    sheenCY: roundCoord(sheenCY),
    sheenRX: roundCoord(sheenRX),
    sheenRY: roundCoord(sheenRY),
    sheenOpacity,
    rimSheenPath,
    rimSheenOpacity,
    hipDipCX: roundCoord(hipDipCX),
    hipDipCY: roundCoord(hipDipCY),
    cleftShadePath,
    cleftShadeOpacity,
    underCheekPath,
    underCheekOpacity,
    creasePath,
    creaseOpacity,
    creaseWidth,
    hamstringShadowPath,
    hamstringShadowOpacity,
    hipTopX: roundCoord(hipTopX),
    hipTopY: roundCoord(hipTopY),
    hipCtrl1X: roundCoord(hipCtrl1X),
    hipCtrl1Y: roundCoord(hipCtrl1Y),
    hipCtrl2X: roundCoord(hipCtrl2X),
    hipCtrl2Y: roundCoord(hipCtrl2Y),
    outerPeakX: roundCoord(outerPeakX),
    outerPeakY: roundCoord(outerPeakY),
    lowCtrl1X: roundCoord(lowCtrl1X),
    lowCtrl1Y: roundCoord(lowCtrl1Y),
    lowCtrl2X: roundCoord(lowCtrl2X),
    lowCtrl2Y: roundCoord(lowCtrl2Y),
    notchX: roundCoord(notchX),
    notchY: roundCoord(notchY),
    thighMidX: roundCoord(thighMidX),
    thighBotX: roundCoord(thighBotX),
    innerCrotchX: roundCoord(innerCrotchX),
    innerCrotchY: roundCoord(innerCrotchY),
    innerBotX: roundCoord(innerBotX),
  };
}

export function computeGlutesElastic(
  frame: "fem" | "masc" = "fem",
  left: SoftBodyDeflection = ZERO_DEFLECTION,
  right: SoftBodyDeflection = ZERO_DEFLECTION,
  penetrated = false,
): GlutesElasticState {
  const F = fmtCoord;
  const isFem = frame === "fem";

  const L = solveGluteCheek(-1, frame, left);
  const R = solveGluteCheek(1, frame, right);

  // Build unified dynamic posterior body silhouette (closed for Flesh clip/fill, open top for X-Ray)
  const crotchApexY = roundCoord((L.innerCrotchY + R.innerCrotchY) * 0.5 - 1.5);
  const silhouetteCore = isFem
    ? [
        "M 25 2",
        `C 25 12, 24 20, ${F(L.hipTopX)} ${F(L.hipTopY)}`,
        `C ${F(L.hipCtrl1X)} ${F(L.hipCtrl1Y)}, ${F(L.hipCtrl2X)} ${F(L.hipCtrl2Y)}, ${F(L.outerPeakX)} ${F(L.outerPeakY)}`,
        `C ${F(L.lowCtrl1X)} ${F(L.lowCtrl1Y)}, ${F(L.lowCtrl2X)} ${F(L.lowCtrl2Y)}, ${F(L.notchX)} ${F(L.notchY)}`,
        `C ${F(L.thighMidX)} 113, ${F(L.thighMidX + 0.8)} 124, ${F(L.thighBotX)} 135`,
        `L ${F(L.innerBotX)} 135`,
        `C ${F(L.innerBotX + 3.2)} 121, ${F(L.innerCrotchX - 0.4)} 109, ${F(L.innerCrotchX)} ${F(L.innerCrotchY)}`,
        `Q 50 ${F(crotchApexY)} ${F(R.innerCrotchX)} ${F(R.innerCrotchY)}`,
        `C ${F(R.innerCrotchX + 0.4)} 109, ${F(R.innerBotX - 3.2)} 121, ${F(R.innerBotX)} 135`,
        `L ${F(R.thighBotX)} 135`,
        `C ${F(R.thighMidX - 0.8)} 124, ${F(R.thighMidX)} 113, ${F(R.notchX)} ${F(R.notchY)}`,
        `C ${F(R.lowCtrl2X)} ${F(R.lowCtrl2Y)}, ${F(R.lowCtrl1X)} ${F(R.lowCtrl1Y)}, ${F(R.outerPeakX)} ${F(R.outerPeakY)}`,
        `C ${F(R.hipCtrl2X)} ${F(R.hipCtrl2Y)}, ${F(R.hipCtrl1X)} ${F(R.hipCtrl1Y)}, ${F(R.hipTopX)} ${F(R.hipTopY)}`,
        "C 76 20, 75 12, 75 2",
      ].join(" ")
    : [
        "M 11.5 2",
        `C 13.0 12, 16.8 21, 16.8 29`,
        `C 16.8 37, ${F(L.hipTopX)} 44, ${F(L.hipTopX)} ${F(L.hipTopY)}`,
        `C ${F(L.hipCtrl1X)} ${F(L.hipCtrl1Y)}, ${F(L.hipCtrl2X)} ${F(L.hipCtrl2Y)}, ${F(L.outerPeakX)} ${F(L.outerPeakY)}`,
        `C ${F(L.lowCtrl1X)} ${F(L.lowCtrl1Y)}, ${F(L.lowCtrl2X)} ${F(L.lowCtrl2Y)}, ${F(L.notchX)} ${F(L.notchY)}`,
        `C ${F(L.thighMidX)} 114, ${F(L.thighMidX + 0.9)} 125, ${F(L.thighBotX)} 135`,
        `L ${F(L.innerBotX)} 135`,
        `C ${F(L.innerBotX + 2.6)} 121, ${F(L.innerCrotchX - 0.8)} 108, ${F(L.innerCrotchX)} ${F(L.innerCrotchY)}`,
        `Q 50 ${F(crotchApexY)} ${F(R.innerCrotchX)} ${F(R.innerCrotchY)}`,
        `C ${F(R.innerCrotchX + 0.8)} 108, ${F(R.innerBotX - 2.6)} 121, ${F(R.innerBotX)} 135`,
        `L ${F(R.thighBotX)} 135`,
        `C ${F(R.thighMidX - 0.9)} 125, ${F(R.thighMidX)} 114, ${F(R.notchX)} ${F(R.notchY)}`,
        `C ${F(R.lowCtrl2X)} ${F(R.lowCtrl2Y)}, ${F(R.lowCtrl1X)} ${F(R.lowCtrl1Y)}, ${F(R.outerPeakX)} ${F(R.outerPeakY)}`,
        `C ${F(R.hipCtrl2X)} ${F(R.hipCtrl2Y)}, ${F(R.hipCtrl1X)} ${F(R.hipCtrl1Y)}, ${F(R.hipTopX)} ${F(R.hipTopY)}`,
        `C ${F(R.hipTopX)} 44, 83.2 37, 83.2 29`,
        "C 83.2 21, 87.0 12, 88.5 2",
      ].join(" ");
  const bodySilhouettePath = `${silhouetteCore} Z`;
  const xraySilhouettePath = silhouetteCore;

  const avgDx = (left.dx + right.dx) * 0.5;
  const avgDy = (left.dy + right.dy) * 0.5;
  const spread = right.dx - left.dx; // >0 parting apart, <0 squeezing inward
  const spreadNorm = softClamp(spread * 0.12, 1.0);

  // Intergluteal cleft: pinned at sacral top, curves naturally with cheek shear, softens when spread
  const stemTopY = isFem ? 41.0 : 44.0;
  const stemBotY = 85.5;
  const cleftMidX = 50 + softClamp(avgDx * 0.38 + (left.wx + right.wx) * 0.18, 2.8);
  const cleftBotX = 50 + softClamp(avgDx * 0.10, 0.55);
  const cleftLinePath = `M 50 ${F(stemTopY)} C ${F(cleftMidX)} ${F(stemTopY + (stemBotY - stemTopY) * 0.46)}, ${F(cleftMidX * 0.45 + cleftBotX * 0.55)} ${F(stemBotY - 10)}, ${F(cleftBotX)} ${F(stemBotY)}`;
  const cleftLineOpacity = roundCoord(clamp(0.68 - spreadNorm * 0.34, 0.24, 0.88));

  const cleftHollowX = roundCoord(50 + (cleftMidX - 50) * 0.65);
  const cleftHollowRX = roundCoord(clamp((isFem ? 4.8 : 4.0) + spreadNorm * 1.45, 2.8, 7.2));
  // Pelvic-floor anchored rosette (rock-solid midline anchor — max drift < 0.32 SVG units!)
  const rosX = 50 + softClamp(avgDx * 0.04, 0.30);
  const rosY = 91.2 + softClamp(avgDy * 0.04, 0.30);

  const openBoost = penetrated ? 0.12 : 0;
  const rxScale = clamp(1 + spreadNorm * 0.20 + openBoost, 0.76, 1.28);
  const ryScale = clamp(1 - spreadNorm * 0.06, 0.86, 1.12);

  const rosetteHaloRX = roundCoord(4.4 * rxScale);
  const rosetteHaloRY = roundCoord(4.9 * ryScale);
  const rosetteBlushRX = roundCoord(9.4 * (1 + spreadNorm * 0.10));
  const rosetteBlushRY = roundCoord(8.4);
  const rosetteCoreRX = roundCoord(0.85 * rxScale);
  const rosetteCoreRY = roundCoord(1.05 * ryScale);
  const rosetteCavityRX = roundCoord(7.6 * clamp(1 + spreadNorm * 0.14, 0.85, 1.22));
  const rosetteCavityRY = roundCoord(4.1 * ryScale);

  // Delicate curved organic mucosal radial pleats
  const p = (ox: number, oy: number) => `${F(rosX + ox * rxScale)} ${F(rosY + oy * ryScale)}`;
  const rosettePleatsPath = [
    `M ${p(0, -2.9)} Q ${p(-0.35, -1.9)} ${p(0, -1.1)}`,
    `M ${p(0, 2.9)} Q ${p(0.35, 1.9)} ${p(0, 1.1)}`,
    `M ${p(-2.5, -0.2)} Q ${p(-1.6, 0.35)} ${p(-0.95, 0.05)}`,
    `M ${p(2.5, -0.2)} Q ${p(1.6, 0.35)} ${p(0.95, 0.05)}`,
    `M ${p(-1.95, -2.0)} Q ${p(-1.35, -1.1)} ${p(-0.72, -0.78)}`,
    `M ${p(1.95, -2.0)} Q ${p(1.35, -1.1)} ${p(0.72, -0.78)}`,
    `M ${p(-1.85, 1.95)} Q ${p(-1.15, 1.35)} ${p(-0.68, 0.78)}`,
    `M ${p(1.85, 1.95)} Q ${p(1.15, 1.35)} ${p(0.68, 0.78)}`,
  ].join(" ");

  // Inner-cheek overhang veils cradle or reveal the recessed rosette as cheeks compress/part
  const veilLeftX = roundCoord(46.3 + softClamp(left.dx * 0.32, 2.2) - Math.max(0, spreadNorm) * 0.85);
  const veilRightX = roundCoord(53.7 + softClamp(right.dx * 0.32, 2.2) + Math.max(0, spreadNorm) * 0.85);
  const veilOpacity = roundCoord(clamp(0.68 - spreadNorm * 0.28, 0.28, 0.90));

  // Penetrated stretched mucosal cuff stays centered on live pelvic floor opening
  const cSpan = 8.4 * clamp(1 + spreadNorm * 0.12, 0.86, 1.18);
  const cuffOuterPath = `M ${F(rosX - cSpan)} ${F(rosY + 1.6)} C ${F(rosX - cSpan * 0.64)} ${F(rosY - 2.4)}, ${F(rosX + cSpan * 0.64)} ${F(rosY - 2.4)}, ${F(rosX + cSpan)} ${F(rosY + 1.6)}`;
  const cuffMidPath = `M ${F(rosX - cSpan * 0.93)} ${F(rosY + 0.8)} C ${F(rosX - cSpan * 0.60)} ${F(rosY - 2.9)}, ${F(rosX + cSpan * 0.60)} ${F(rosY - 2.9)}, ${F(rosX + cSpan * 0.93)} ${F(rosY + 0.8)}`;
  const cuffHighlightPath = `M ${F(rosX - cSpan * 0.74)} ${F(rosY + 1.1)} C ${F(rosX - cSpan * 0.45)} ${F(rosY - 1.8)}, ${F(rosX + cSpan * 0.45)} ${F(rosY - 1.8)}, ${F(rosX + cSpan * 0.74)} ${F(rosY + 1.1)}`;

  return {
    bodySilhouettePath,
    xraySilhouettePath,
    left: L,
    right: R,
    cleftHollowX,
    cleftHollowRX,
    cleftLinePath,
    cleftLineOpacity,
    rosetteX: roundCoord(rosX),
    rosetteY: roundCoord(rosY),
    rosetteBlushRX,
    rosetteBlushRY,
    rosetteHaloRX,
    rosetteHaloRY,
    rosettePleatsPath,
    rosetteCoreRX,
    rosetteCoreRY,
    rosetteCavityRX,
    rosetteCavityRY,
    veilLeftX,
    veilRightX,
    veilOpacity,
    cuffOuterPath,
    cuffMidPath,
    cuffHighlightPath,
  };
}

// =========================================================================
// 4. VULVA & LABIA MAJORA — Pelvic-Arch-Pinned Compliant Cushion Skinner
// =========================================================================
//
// Solves "too shifty" left-to-right sliding of the entire labia majora on BOTH
// Womb/Vulva AND Female Bladder SVGs:
//  - Anterior commissure (clitoral hood) and posterior fourchette (crotch apex)
//    stay strictly pinned to the pubic arch / midline (max drift < 0.25 units!).
//  - Lateral/vertical touch cushions & plumps the outer labial pads and gently
//    parts/closes the inner medial edges while keeping the entire vulva firmly
//    seated at the crotch apex.

export interface VulvaElasticState {
  monsCX: number;
  monsCY: number;
  monsRX: number;
  monsRY: number;
  hollowCX: number;
  hollowCY: number;
  hollowRX: number;
  labiaMajLeftPath: string;
  labiaMajRightPath: string;
  labiaMinLeftPath: string;
  labiaMinRightPath: string;
  labiaMinClosedPath: string;
  hoodPath: string;
  clitCX: number;
  clitCY: number;
  clitHiCX: number;
  clitHiCY: number;
  cleftLinePath: string;
  cleftSheenPath: string;
  entryCavityCX: number;
  entryCavityCY: number;
  entryCavityRX: number;
  cuffOuterPath: string;
  cuffMidPath: string;
  cuffHiPath: string;
}

export function computeVulvaElastic(
  variant: "womb" | "bladder" = "womb",
  d: SoftBodyDeflection = ZERO_DEFLECTION,
  penetrated = false,
): VulvaElasticState {
  const F = fmtCoord;
  const isBladder = variant === "bladder";

  // Anchor coordinates for Womb (y=112.5..131.2) vs Bladder (y=108.5..126.2)
  const baseTopY = isBladder ? 108.5 : (penetrated ? 112.8 : 112.5);
  const baseBotY = isBladder ? 126.2 : 131.2;
  const baseMonsY = isBladder ? 106.0 : 110.0;
  const baseMidY = (baseTopY + baseBotY) * 0.5;
  const spanY = baseBotY - baseTopY;

  // Strictly pelvic-arch-pinned commissures (NEVER slides sideways off crotch apex!)
  const microX = softClamp(d.dx * 0.055, 0.22);
  const topX = 50 + microX;
  const topY = baseTopY + softClamp(d.dy * 0.10, 0.42);
  const botX = 50 + microX * 0.45;
  const botY = baseBotY + softClamp(d.dy * 0.07, 0.30);

  // Expressive soft cushion parting & pillowy plumpness (commissure ends stay strictly pinned!)
  const pushL = clamp(-d.dx * 0.40 - d.wx * 0.24, -0.45, 1.85);
  const pushR = clamp(d.dx * 0.40 + d.wx * 0.24, -0.45, 1.85);
  // Bilateral elastic parting when pressed downward or squashed outward
  const symPart = clamp(d.dy * 0.12 + d.sq * 2.4, -0.42, 1.05);
  const partL = clamp(pushL + symPart * 0.55, -0.48, 1.95);
  const partR = clamp(pushR + symPart * 0.55, -0.48, 1.95);

  const plump = clamp(d.sq * 3.0 + Math.abs(d.dy) * 0.12 + Math.abs(d.wy) * 0.08, -0.65, 1.35);
  const bellyShiftY = softClamp(d.dy * 0.34 + d.wy * 0.24, 1.45);

  const outerHalfW = isBladder ? 7.3 : (penetrated ? 9.8 : 7.6);
  const innerBotGap = penetrated ? 3.6 : 1.05;
  const innerMidGapL = (penetrated ? 2.6 : 0.25) + Math.max(0, partL * 0.72) + Math.min(0, partL * 0.28);
  const innerMidGapR = (penetrated ? 2.6 : 0.25) + Math.max(0, partR * 0.72) + Math.min(0, partR * 0.28);
  // Left & Right Labia Majora (top & bottom welded to anterior/posterior commissures!)
  const lOuterX = 50 - outerHalfW - plump * 0.55 - partL * 0.42;
  const rOuterX = 50 + outerHalfW + plump * 0.55 + partR * 0.42;
  const lInnerX = 50 - innerMidGapL;
  const rInnerX = 50 + innerMidGapR;

  const labiaMajLeftPath = [
    `M ${F(topX - (penetrated ? 0.4 : 0.2))} ${F(topY)}`,
    `C ${F(topX - outerHalfW * 0.66 - partL * 0.20)} ${F(topY + spanY * 0.09)}, ${F(lOuterX - 0.35)} ${F(baseMidY - spanY * 0.14 + bellyShiftY * 0.5)}, ${F(lOuterX)} ${F(baseMidY + spanY * 0.18 + bellyShiftY)}`,
    `C ${F(lOuterX + 0.6)} ${F(botY - spanY * 0.08 + bellyShiftY * 0.4)}, ${F(botX - innerBotGap - 2.6)} ${F(botY + 0.4)}, ${F(botX - innerBotGap)} ${F(botY)}`,
    `C ${F(lInnerX + (penetrated ? 0.4 : 0.6))} ${F(botY - spanY * 0.16 + bellyShiftY * 0.3)}, ${F(lInnerX)} ${F(baseMidY - spanY * 0.12 + bellyShiftY * 0.4)}, ${F(topX - (penetrated ? 0.4 : 0.2))} ${F(topY)}`,
    "Z",
  ].join(" ");

  const labiaMajRightPath = [
    `M ${F(topX + (penetrated ? 0.4 : 0.2))} ${F(topY)}`,
    `C ${F(topX + outerHalfW * 0.66 + partR * 0.20)} ${F(topY + spanY * 0.09)}, ${F(rOuterX + 0.35)} ${F(baseMidY - spanY * 0.14 + bellyShiftY * 0.5)}, ${F(rOuterX)} ${F(baseMidY + spanY * 0.18 + bellyShiftY)}`,
    `C ${F(rOuterX - 0.6)} ${F(botY - spanY * 0.08 + bellyShiftY * 0.4)}, ${F(botX + innerBotGap + 2.6)} ${F(botY + 0.4)}, ${F(botX + innerBotGap)} ${F(botY)}`,
    `C ${F(rInnerX - (penetrated ? 0.4 : 0.6))} ${F(botY - spanY * 0.16 + bellyShiftY * 0.3)}, ${F(rInnerX)} ${F(baseMidY - spanY * 0.12 + bellyShiftY * 0.4)}, ${F(topX + (penetrated ? 0.4 : 0.2))} ${F(topY)}`,
    "Z",
  ].join(" ");

  // Labia Minora (resting closed almond vs penetrated parted petals)
  const minTopY = topY + (isBladder ? 2.9 : 2.7);
  const minBotY = botY - 0.35;
  const minHalfL = (isBladder ? 1.9 : 2.2) + partL * 0.48;
  const minHalfR = (isBladder ? 1.9 : 2.2) + partR * 0.48;
  const labiaMinClosedPath = [
    `M ${F(topX)} ${F(minTopY)}`,
    `C ${F(topX - minHalfL * 0.92)} ${F(minTopY + 1.8)}, ${F(50 - minHalfL)} ${F(baseMidY + 0.5 + bellyShiftY * 0.45)}, ${F(50 - minHalfL * 0.72)} ${F(minBotY - 3.2 + bellyShiftY * 0.25)}`,
    `C ${F(botX - 1.2)} ${F(minBotY - 1.3)}, ${F(botX - 0.65)} ${F(minBotY - 0.25)}, ${F(botX)} ${F(minBotY)}`,
    `C ${F(botX + 0.65)} ${F(minBotY - 0.25)}, ${F(botX + 1.2)} ${F(minBotY - 1.3)}, ${F(50 + minHalfR * 0.72)} ${F(minBotY - 3.2 + bellyShiftY * 0.25)}`,
    `C ${F(50 + minHalfR)} ${F(baseMidY + 0.5 + bellyShiftY * 0.45)}, ${F(topX + minHalfR * 0.92)} ${F(minTopY + 1.8)}, ${F(topX)} ${F(minTopY)}`,
    "Z",
  ].join(" ");

  const labiaMinLeftPath = [
    `M ${F(topX - 0.4)} ${F(minTopY)}`,
    `C ${F(topX - 3.2 - partL * 0.25)} ${F(minTopY + 2.0)}, ${F(42.8 - partL * 0.45)} ${F(121.6 + bellyShiftY * 0.4)}, ${F(42.8 - partL * 0.45)} ${F(126.0 + bellyShiftY * 0.35)}`,
    `C ${F(44.0 - partL * 0.25)} ${F(127.1 + bellyShiftY * 0.3)}, ${F(45.4 - partL * 0.15)} ${F(126.2 + bellyShiftY * 0.3)}, ${F(46.7 - partL * 0.12)} ${F(124.0 + bellyShiftY * 0.3)}`,
    `C ${F(48.0)} ${F(121.8 + bellyShiftY * 0.2)}, ${F(topX - 1.0)} ${F(minTopY + 3.0)}, ${F(topX - 0.4)} ${F(minTopY)}`,
    "Z",
  ].join(" ");

  const labiaMinRightPath = [
    `M ${F(topX + 0.4)} ${F(minTopY)}`,
    `C ${F(topX + 3.2 + partR * 0.25)} ${F(minTopY + 2.0)}, ${F(57.2 + partR * 0.45)} ${F(121.6 + bellyShiftY * 0.4)}, ${F(57.2 + partR * 0.45)} ${F(126.0 + bellyShiftY * 0.35)}`,
    `C ${F(56.0 + partR * 0.25)} ${F(127.1 + bellyShiftY * 0.3)}, ${F(54.6 + partR * 0.15)} ${F(126.2 + bellyShiftY * 0.3)}, ${F(53.3 + partR * 0.12)} ${F(124.0 + bellyShiftY * 0.3)}`,
    `C ${F(52.0)} ${F(121.8 + bellyShiftY * 0.2)}, ${F(topX + 1.0)} ${F(minTopY + 3.0)}, ${F(topX + 0.4)} ${F(minTopY)}`,
    "Z",
  ].join(" ");

  // Clitoral hood & glans (anchored at pubic symphysis midline!)
  const hoodY = topY + (penetrated ? 4.2 : 4.8);
  const hoodPath = `M ${F(topX - 1.85)} ${F(hoodY)} Q ${F(topX)} ${F(hoodY - 3.0)} ${F(topX + 1.85)} ${F(hoodY)}`;
  const clitCX = roundCoord(topX);
  const clitCY = roundCoord(hoodY - 0.2);

  // Midline cleft (micro bow at center, welded at hood & fourchette!)
  const cleftMidX = 50 + (partR - partL) * 0.10;
  const cleftStartY = isBladder ? topY + 5.0 : hoodY + 0.8;
  const cleftLinePath = `M ${F(topX)} ${F(cleftStartY)} C ${F(cleftMidX - 0.15)} ${F(baseMidY)}, ${F(cleftMidX + 0.15)} ${F(botY - 3.8)}, ${F(botX)} ${F(botY - 0.2)}`;
  const cleftSheenPath = `M ${F(topX - 0.72)} ${F(cleftStartY + 1.3)} C ${F(cleftMidX - 0.90)} ${F(baseMidY + 0.4)}, ${F(cleftMidX - 0.65)} ${F(botY - 4.0)}, ${F(botX - 0.5)} ${F(botY - 1.6)}`;

  // Penetrated introitus cuff (pinned to crotch apex)
  const eCX = 50 + microX * 0.8;
  const eCY = 126.2 + softClamp(d.dy * 0.14, 0.5);
  const cuffHalfW = 7.0 + (partL + partR) * 0.28;
  const cuffOuterPath = `M ${F(eCX - cuffHalfW)} ${F(eCY + 0.2)} C ${F(eCX - cuffHalfW * 0.64)} ${F(eCY - 3.3)}, ${F(eCX + cuffHalfW * 0.64)} ${F(eCY - 3.3)}, ${F(eCX + cuffHalfW)} ${F(eCY + 0.2)}`;
  const cuffMidPath = `M ${F(eCX - cuffHalfW * 0.94)} ${F(eCY - 0.6)} C ${F(eCX - cuffHalfW * 0.59)} ${F(eCY - 3.8)}, ${F(eCX + cuffHalfW * 0.59)} ${F(eCY - 3.8)}, ${F(eCX + cuffHalfW * 0.94)} ${F(eCY - 0.6)}`;
  const cuffHiPath = `M ${F(eCX - cuffHalfW * 0.73)} ${F(eCY - 0.4)} C ${F(eCX - cuffHalfW * 0.44)} ${F(eCY - 2.8)}, ${F(eCX + cuffHalfW * 0.44)} ${F(eCY - 2.8)}, ${F(eCX + cuffHalfW * 0.73)} ${F(eCY - 0.4)}`;

  const monsS = clamp(1 + d.sq * 0.26, 0.90, 1.12);
  return {
    monsCX: roundCoord(50 + microX * 1.4),
    monsCY: roundCoord(baseMonsY + softClamp(d.dy * 0.20, 0.85)),
    monsRX: roundCoord(15.0 * monsS),
    monsRY: roundCoord((isBladder ? 9.0 : 9.5) / (1 + (monsS - 1) * 0.65)),
    hollowCX: roundCoord(50 + microX * 0.7),
    hollowCY: roundCoord(baseMidY + 0.5 + bellyShiftY * 0.3),
    hollowRX: roundCoord((isBladder ? 7.0 : 7.2) + (partL + partR) * 0.24),
    labiaMajLeftPath,
    labiaMajRightPath,
    labiaMinLeftPath,
    labiaMinRightPath,
    labiaMinClosedPath,
    hoodPath,
    clitCX,
    clitCY,
    clitHiCX: roundCoord(clitCX - 0.25),
    clitHiCY: roundCoord(clitCY - 0.4),
    cleftLinePath,
    cleftSheenPath,
    entryCavityCX: roundCoord(eCX),
    entryCavityCY: roundCoord(eCY),
    entryCavityRX: roundCoord(6.6 + (partL + partR) * 0.30),
    cuffOuterPath,
    cuffMidPath,
    cuffHiPath,
  };
}

// =========================================================================
// 5. BLADDER HANGING PHALLUS — Root-Welded Pendulum Continuum Skinner
// =========================================================================
//
// Keeps the hanging male/futanari phallus seamlessly rooted into the pubic
// mons & coupled with the bilobed scrotum behind it (zero mask cutoff or
// rigid detachment!).

export interface BladderPhallusElasticState {
  // Flesh mode
  fleshShaftPath: string;
  fleshRootFlanksPath: string;
  fleshGleamPath: string;
  fleshVeinPath: string;
  fleshVeinTintPath: string;
  fleshGlansTx: number;
  fleshGlansTy: number;
  fleshGlansRot: number;
  // Coupled Male Bladder Scrotum (welded behind hanging phallus root)
  fleshScrotumPath: string;
  fleshScrotumRaphePath: string;
  fleshScrotumLobeLX: number;
  fleshScrotumLobeLY: number;
  fleshScrotumLobeRX: number;
  fleshScrotumLobeRY: number;
  // X-Ray mode
  xrayShaftPath: string;
  xrayGleamPath: string;
  xrayGlansTx: number;
  xrayGlansTy: number;
  xrayGlansRot: number;
}

export function computeBladderPhallusElastic(
  anatomy: "male" | "futanari" = "male",
  d: SoftBodyDeflection = ZERO_DEFLECTION,
): BladderPhallusElasticState {
  const F = fmtCoord;
  const isMale = anatomy === "male";

  // Root welded into pubic mons funnel (micro skin give only)
  const rootDx = softClamp(d.dx * 0.14, 1.15);
  const rootDy = softClamp(d.dy * 0.10, 0.95);
  const rootX = 50 + rootDx;
  const rootY = 105.0 + rootDy;

  const restNeckY = isMale ? 137.2 : 136.6;
  const restLen = restNeckY - 105.0;
  const tipDx = softClamp(d.dx * 1.42 + d.wx * 0.88, 12.2);
  const tipDy = softClamp(d.dy * 0.88 + d.wy * 0.48, 7.6);
  const arcRise = (tipDx * tipDx) / (2 * restLen);
  const neckX = rootX + tipDx;
  const neckY = clamp(rootY + restLen + tipDy - arcRise, 126.5, 145.0);
  const spanY = neckY - rootY;

  const bWhipX = softClamp(d.wx * 0.46, 3.4);
  const p0: Vec2 = { x: rootX, y: rootY };
  const p1: Vec2 = { x: rootX + tipDx * 0.18 - bWhipX * 0.35, y: rootY + spanY * 0.36 };
  const p2: Vec2 = { x: rootX + tipDx * 0.68 + bWhipX * 0.45, y: neckY - spanY * 0.32 };
  const p3: Vec2 = { x: neckX, y: neckY };

  const girthS = clamp(1 + d.sq * 0.40 - tipDy * 0.010, 0.87, 1.18);
  const w0 = (isMale ? 9.8 : 9.4) * girthS;
  const w1 = (isMale ? 7.2 : 6.8) * girthS;
  const w2 = (isMale ? 7.0 : 6.6) * girthS;
  const w3 = (isMale ? 6.5 : 6.2) * girthS;
  // Note: spline travels DOWNWARD (+y), so evalCubicNormal points LEFT (-x); negate for right (+x)
  const rn = (t: number) => {
    const n = evalCubicNormal(p0, p1, p2, p3, t);
    return { x: -n.x, y: -n.y };
  };
  const n0 = rn(0);
  const n1 = rn(0.36);
  const n2 = rn(0.70);
  const n3 = rn(1);
  const q1 = evalCubic(p0, p1, p2, p3, 0.36);
  const q2 = evalCubic(p0, p1, p2, p3, 0.70);

  const fleshShaftPath = [
    `M ${F(p0.x - n0.x * w0)} ${F(p0.y - n0.y * w0)}`,
    `C ${F(q1.x - n1.x * w1)} ${F(q1.y - n1.y * w1)}, ${F(q2.x - n2.x * w2)} ${F(q2.y - n2.y * w2)}, ${F(p3.x - n3.x * w3)} ${F(p3.y - n3.y * w3)}`,
    `L ${F(p3.x + n3.x * w3)} ${F(p3.y + n3.y * w3)}`,
    `C ${F(q2.x + n2.x * w2)} ${F(q2.y + n2.y * w2)}, ${F(q1.x + n1.x * w1)} ${F(q1.y + n1.y * w1)}, ${F(p0.x + n0.x * w0)} ${F(p0.y + n0.y * w0)}`,
    "Z",
  ].join(" ");

  const f0 = evalCubic(p0, p1, p2, p3, 0.16);
  const f1 = evalCubic(p0, p1, p2, p3, 0.28);
  const f2 = evalCubic(p0, p1, p2, p3, 0.42);
  const fn0 = rn(0.16);
  const fn1 = rn(0.28);
  const fn2 = rn(0.42);
  const fleshRootFlanksPath = [
    `M ${F(f0.x - fn0.x * (w0 * 0.90))} ${F(f0.y)} C ${F(f1.x - fn1.x * (w1 * 1.04))} ${F(f1.y)}, ${F(f2.x - fn2.x * (w1 * 0.99))} ${F(f2.y - 1)}, ${F(f2.x - fn2.x * (w1 * 0.99))} ${F(f2.y)}`,
    `M ${F(f0.x + fn0.x * (w0 * 0.90))} ${F(f0.y)} C ${F(f1.x + fn1.x * (w1 * 1.04))} ${F(f1.y)}, ${F(f2.x + fn2.x * (w1 * 0.99))} ${F(f2.y - 1)}, ${F(f2.x + fn2.x * (w1 * 0.99))} ${F(f2.y)}`,
  ].join(" ");

  const g0 = evalCubic(p0, p1, p2, p3, 0.20);
  const g1 = evalCubic(p0, p1, p2, p3, 0.56);
  const g2 = evalCubic(p0, p1, p2, p3, 0.90);
  const gn0 = rn(0.20);
  const gn1 = rn(0.56);
  const gn2 = rn(0.90);
  const fleshGleamPath = `M ${F(g0.x - gn0.x * 2.1)} ${F(g0.y)} Q ${F(g1.x - gn1.x * 2.1)} ${F(g1.y)} ${F(g2.x - gn2.x * 1.9)} ${F(g2.y)}`;

  const v0 = evalCubic(p0, p1, p2, p3, 0.22);
  const v1 = evalCubic(p0, p1, p2, p3, 0.54);
  const v2 = evalCubic(p0, p1, p2, p3, 0.88);
  const vn0 = rn(0.22);
  const vn1 = rn(0.54);
  const vn2 = rn(0.88);
  const fleshVeinPath = `M ${F(v0.x + vn0.x * 1.5)} ${F(v0.y)} C ${F(v1.x + vn1.x * 2.5)} ${F(v1.y)}, ${F(v2.x + vn2.x * 0.8)} ${F(v2.y - 4)}, ${F(v2.x + vn2.x * 1.6)} ${F(v2.y)}`;
  const fleshVeinTintPath = `M ${F(v0.x + vn0.x * 1.2)} ${F(v0.y)} C ${F(v1.x + vn1.x * 2.2)} ${F(v1.y)}, ${F(v2.x + vn2.x * 0.5)} ${F(v2.y - 4)}, ${F(v2.x + vn2.x * 1.3)} ${F(v2.y)}`;

  const fleshGlansRot = roundCoord(clamp((-Math.atan2(p3.x - p2.x, p3.y - p2.y) * 180) / Math.PI * 0.95, -33, 33));
  const fleshGlansTx = roundCoord(neckX - 50);
  const fleshGlansTy = roundCoord(neckY - restNeckY);

  // Coupled Male Bladder Scrotum behind hanging phallus (welded at pubic neck!)
  const sDx = softClamp(d.dx * 0.56 + d.wx * 0.38, 4.8);
  const sDy = softClamp(d.dy * 0.42 + d.wy * 0.28, 4.2);
  const sNeckLX = rootX - 8.6;
  const sNeckRX = rootX + 8.6;
  const sNeckY = 114.6 + rootDy;
  const sLx = 42.2 + sDx;
  const sLy = 130.6 + sDy;
  const sRx = 57.8 + sDx;
  const sRy = 128.8 + sDy;
  const sMidX = (sLx + sRx) * 0.5;
  const sMidY = 137.8 + sDy;
  const fleshScrotumPath = [
    `M ${F(sNeckLX)} ${F(sNeckY)}`,
    `C ${F(sLx - 6.0)} ${F(sNeckY + 3.4)}, ${F(sLx - 8.0)} ${F(sLy - 5.2)}, ${F(sLx - 7.2)} ${F(sLy + 2.9)}`,
    `C ${F(sLx - 6.5)} ${F(sLy + 9.2)}, ${F(sLx - 2.6)} ${F(sLy + 12.2)}, ${F(sLx + 2.6)} ${F(sLy + 11.5)}`,
    `C ${F(sLx + 5.4)} ${F(sLy + 11.1)}, ${F(sMidX - 0.9)} ${F(sMidY + 1.8)}, ${F(sMidX)} ${F(sMidY)}`,
    `C ${F(sMidX + 1.1)} ${F(sMidY + 1.4)}, ${F(sRx - 4.6)} ${F(sRy + 11.8)}, ${F(sRx - 1.8)} ${F(sRy + 11.4)}`,
    `C ${F(sRx + 3.2)} ${F(sRy + 10.8)}, ${F(sRx + 6.8)} ${F(sRy + 6.8)}, ${F(sRx + 7.2)} ${F(sRy + 0.8)}`,
    `C ${F(sRx + 7.6)} ${F(sRy - 6.0)}, ${F(sRx + 5.0)} ${F(sNeckY + 2.5)}, ${F(sNeckRX)} ${F(sNeckY)}`,
    "Z",
  ].join(" ");
  const fleshScrotumRaphePath = `M ${F(rootX)} ${F(sNeckY + 5.2)} C ${F(rootX * 0.5 + sMidX * 0.5 - 0.3)} ${F(sNeckY + 13)}, ${F(sMidX + 0.2)} ${F(sMidY - 4.2)}, ${F(sMidX)} ${F(sMidY)}`;

  // X-Ray hanging shaft (pinned at prostatic collar y=122.2 -> 137.4)
  const xp0: Vec2 = { x: 50 + rootDx * 0.5, y: 122.2 + rootDy * 0.5 };
  const xNeckX = xp0.x + tipDx * 0.72;
  const xNeckY = clamp(137.4 + tipDy * 0.60 - arcRise * 0.45, 132.0, 142.5);
  const xp1: Vec2 = { x: xp0.x + (xNeckX - xp0.x) * 0.25, y: xp0.y + (xNeckY - xp0.y) * 0.38 };
  const xp2: Vec2 = { x: xp0.x + (xNeckX - xp0.x) * 0.72, y: xNeckY - (xNeckY - xp0.y) * 0.30 };
  const xp3: Vec2 = { x: xNeckX, y: xNeckY };
  const xrn = (t: number) => {
    const n = evalCubicNormal(xp0, xp1, xp2, xp3, t);
    return { x: -n.x, y: -n.y };
  };
  const xn0 = xrn(0);
  const xn1 = xrn(0.5);
  const xn2 = xrn(1);
  const xqm = evalCubic(xp0, xp1, xp2, xp3, 0.5);
  const xw = 6.9 * girthS;
  const xwTip = 6.5 * girthS;
  const xrayShaftPath = [
    `M ${F(xp0.x - xn0.x * xw)} ${F(xp0.y)}`,
    `Q ${F(xqm.x - xn1.x * xw)} ${F(xqm.y)} ${F(xp3.x - xn2.x * xwTip)} ${F(xp3.y)}`,
    `L ${F(xp3.x + xn2.x * xwTip)} ${F(xp3.y)}`,
    `Q ${F(xqm.x + xn1.x * xw)} ${F(xqm.y)} ${F(xp0.x + xn0.x * xw)} ${F(xp0.y)}`,
    "Z",
  ].join(" ");
  const xrayGleamPath = `M ${F(xp0.x - 4.6)} ${F(xp0.y + 2.8)} Q ${F(xqm.x - 4.5)} ${F(xqm.y)} ${F(xp3.x - 4.5)} ${F(xp3.y - 1.4)}`;
  const xrayGlansRot = roundCoord(clamp((-Math.atan2(xp3.x - xp2.x, xp3.y - xp2.y) * 180) / Math.PI * 0.92, -30, 30));

  return {
    fleshShaftPath,
    fleshRootFlanksPath,
    fleshGleamPath,
    fleshVeinPath,
    fleshVeinTintPath,
    fleshGlansTx,
    fleshGlansTy,
    fleshGlansRot,
    fleshScrotumPath,
    fleshScrotumRaphePath,
    fleshScrotumLobeLX: roundCoord(sLx),
    fleshScrotumLobeLY: roundCoord(sLy),
    fleshScrotumLobeRX: roundCoord(sRx),
    fleshScrotumLobeRY: roundCoord(sRy),
    xrayShaftPath,
    xrayGleamPath,
    xrayGlansTx: roundCoord(xNeckX - 50),
    xrayGlansTy: roundCoord(xNeckY - 137.4),
    xrayGlansRot,
  };
}
