import { Mesh, Quaternion, SkinnedMesh, Vector2, Vector3 } from "three";
import { SAC_SWING, SHAFT_SWING, springMassScales } from "./pulseSprings";

export type PelvicPart = "shaft" | "sac";
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
const scratch = new Vector3();
const rotation = new Quaternion();

class Pendulum {
  angle = new Vector2();
  private velocity = new Vector2();
  private root = new Vector3();
  private middle = new Vector3();
  private tip = new Vector3();
  private axis = new Vector3();
  private lateral = new Vector3();
  private forward = new Vector3();
  private direction = new Vector3();
  private bend = new Vector3();
  private solvedMiddle = new Vector3();
  private solvedTip = new Vector3();
  private reach = 0;
  private previousRoot = new Vector3();
  private haveAnchor = false;
  private held?: Vector2;

  constructor(private surface: SkinnedMesh, private rings: number[][], readonly part: PelvicPart) {}

  private landmark(indices: number[], center: Vector3) {
    center.set(0, 0, 0);
    for (const index of indices) {
      // Read the morphed rest surface before this frame's bone deformation.
      center.add(Mesh.prototype.getVertexPosition.call(this.surface, index, scratch));
    }
    center.multiplyScalar(1 / indices.length);
  }

  fit() {
    this.landmark(this.rings[0], this.root);
    this.landmark(this.rings[1], this.middle);
    this.landmark(this.rings[2], this.tip);
    this.axis.subVectors(this.tip, this.root);
    this.reach = this.axis.length();
    this.axis.divideScalar(this.reach);
    this.lateral.set(1, 0, 0).addScaledVector(this.axis, -this.axis.x).normalize();
    this.forward.crossVectors(this.axis, this.lateral).normalize();
    if (this.haveAnchor) {
      scratch.subVectors(this.previousRoot, this.root).divideScalar(this.reach);
      this.impulse(6 * scratch.dot(this.lateral), 6 * scratch.dot(this.forward));
    }
    this.previousRoot.copy(this.root);
    this.haveAnchor = true;
  }

  impulse(side: number, forward: number) {
    this.velocity.set(clamp(this.velocity.x + side, -4, 4), clamp(this.velocity.y + forward, -4, 4));
  }

  grab(offset: Vector3, start: Vector2) {
    if (!this.haveAnchor) return;
    this.held ??= new Vector2();
    this.held.set(start.x + offset.dot(this.lateral) / this.reach,
                  start.y + offset.dot(this.forward) / this.reach);
    this.limit(this.held);
  }

  release() { this.held = undefined; }
  get isHeld() { return this.held !== undefined; }

  private limit(a: Vector2) {
    const shaft = this.part === "shaft";
    a.x = clamp(a.x, shaft ? -.26 : -.18, shaft ? .26 : .18);
    a.y = clamp(a.y, shaft ? -.075 : -.09, shaft ? .23 : .09);
  }

  applyThighContact() {
    // In the standing hm08 pose the narrower frame has almost no resting
    // clearance. A backward swing also approaches both sloped inner thighs.
    const w = this.surface.morphTargetInfluences!, keys = this.surface.morphTargetDictionary!;
    const clearance = .00035 + .009 * w[keys.frame] + .001 * w[keys.combinedPelvis];
    const dx = this.solvedTip.x - this.tip.x;
    const dz = this.solvedTip.z - this.tip.z;
    w[keys.innerThighLeft] = clamp((dx - .52 * dz - clearance) / .012, 0, 1);
    w[keys.innerThighRight] = clamp((-dx - .52 * dz - clearance) / .012, 0, 1);
  }

  step(h: number, neighbor: Vector2, scale: ReturnType<typeof springMassScales>) {
    const preset = this.part === "shaft" ? SHAFT_SWING : SAC_SWING;
    const gravity = 9.81 / this.reach;
    for (const key of ["x", "y"] as const) {
      const angle = this.angle[key];
      const tangent = key === "x" ? this.lateral : this.forward;
      // Subtract static gravitational torque: the modeled tissue supports
      // the authored resting inclination. Angles are in radians, length in m.
      const tilt = Math.atan2(tangent.y, -this.axis.y);
      const torque = -gravity * (Math.sin(tilt + angle) - Math.sin(tilt));
      let acceleration = torque - preset.rotStiffness * scale.stiffness * .28 * angle
        - preset.rotDamping * scale.damping * 2.35 * this.velocity[key] + 24 * (neighbor[key] - angle);
      if (this.held) acceleration += 950 * (this.held[key] - angle) - 40 * this.velocity[key];
      this.velocity[key] += acceleration * h;
    }
    this.angle.addScaledVector(this.velocity, h);
    const x = this.angle.x, y = this.angle.y;
    this.limit(this.angle);
    if (x !== this.angle.x) this.velocity.x = 0;
    if (y !== this.angle.y) this.velocity.y = 0;
  }

  separateFrom(shaft: Pendulum) {
    // The two hanging surfaces can swing forward together. At close range
    // share closing motion across the penoscrotal web before they overlap.
    const gap = .004;
    const closing = this.reach * this.angle.y - shaft.reach * shaft.angle.y - gap;
    if (closing <= 0) return;
    this.angle.y -= .5 * closing / this.reach;
    shaft.angle.y += .5 * closing / shaft.reach;
    const speed = Math.max(0, this.velocity.y * this.reach - shaft.velocity.y * shaft.reach);
    this.velocity.y -= .5 * speed / this.reach;
    shaft.velocity.y += .5 * speed / shaft.reach;
  }

  pose(pairHeld = false) {
    const moving = this.velocity.lengthSq() > .000025;
    if (!this.held && !moving && this.angle.lengthSq() < .00000025) {
      this.angle.set(0, 0);
      this.velocity.set(0, 0);
    }

    // Analytic two-link IK. Place the tip on its allowed swing arc, then
    // intersect the two fixed-length segments in the authored bend plane.
    this.direction.copy(this.axis).addScaledVector(this.lateral, Math.tan(this.angle.x))
      .addScaledVector(this.forward, Math.tan(this.angle.y)).normalize();
    this.solvedTip.copy(this.root).addScaledVector(this.direction, this.reach);
    this.bend.subVectors(this.middle, this.root);
    const along = this.bend.dot(this.axis);
    this.bend.addScaledVector(this.axis, -along);
    const height = this.bend.length();
    this.bend.addScaledVector(this.direction, -this.bend.dot(this.direction)).setLength(height);
    this.solvedMiddle.copy(this.root).addScaledVector(this.direction, along).add(this.bend);

    // Bind transforms stay identity and immutable across cloned canvases.
    // Encode rotation about each morphed joint as a local rigid transform.
    const index = this.part === "shaft" ? 1 : 3;
    const upper = this.surface.skeleton.bones[index], lower = this.surface.skeleton.bones[index + 1];
    upper.quaternion.setFromUnitVectors(scratch.subVectors(this.middle, this.root).normalize(),
      this.bend.subVectors(this.solvedMiddle, this.root).normalize());
    upper.position.copy(this.root).applyQuaternion(upper.quaternion).negate().add(this.root);
    rotation.setFromUnitVectors(scratch.subVectors(this.tip, this.middle).normalize(),
      this.bend.subVectors(this.solvedTip, this.solvedMiddle).normalize());
    lower.quaternion.copy(upper.quaternion).invert().multiply(rotation);
    lower.position.copy(this.middle).applyQuaternion(lower.quaternion).negate().add(this.middle);
    // Holding a stationary pose can sleep until the next pointer event.
    return moving || (!pairHeld && this.angle.lengthSq() > 0);
  }

  reset() {
    this.release();
    this.angle.set(0, 0);
    this.velocity.set(0, 0);
    this.haveAnchor = false;
    const index = this.part === "shaft" ? 1 : 3;
    for (let i = index; i < index + 2; i++) {
      const bone = this.surface.skeleton.bones[i];
      bone.position.set(0, 0, 0);
      bone.quaternion.identity();
    }
  }
}

export class PelvicMotion {
  readonly shaft: Pendulum;
  readonly sac: Pendulum;

  constructor(readonly surface: SkinnedMesh) {
    const rings = surface.userData.pelvicLandmarks;
    this.shaft = new Pendulum(surface, rings.shaft, "shaft");
    this.sac = new Pendulum(surface, rings.sac, "sac");
  }

  advance(dt: number, sacMass: number) {
    this.shaft.fit();
    this.sac.fit();
    const shaftScale = springMassScales(1), sacScale = springMassScales(sacMass);
    const steps = Math.max(1, Math.ceil(dt * 120));
    for (let i = 0; i < steps; i++) {
      this.shaft.step(dt / steps, this.sac.angle, shaftScale);
      this.sac.step(dt / steps, this.shaft.angle, sacScale);
      this.sac.separateFrom(this.shaft);
    }
    const held = this.shaft.isHeld || this.sac.isHeld;
    const shaftMoving = this.shaft.pose(held);
    const sacMoving = this.sac.pose(held);
    this.sac.applyThighContact();
    return shaftMoving || sacMoving;
  }

  hitPart(a: number, b: number, c: number): PelvicPart | undefined {
    const { skinWeight, skinIndex } = this.surface.geometry.attributes;
    let shaft = 0, sac = 0;
    for (const i of [a, b, c]) {
      const weight = skinWeight.getY(i) + skinWeight.getZ(i);
      if (skinIndex.getY(i) === 1) shaft += weight;
      if (skinIndex.getY(i) === 3) sac += weight;
    }
    if (Math.max(shaft, sac) > .45) return shaft > sac ? "shaft" : "sac";
  }

  reset() {
    this.shaft.reset();
    this.sac.reset();
    const w = this.surface.morphTargetInfluences!, keys = this.surface.morphTargetDictionary!;
    w[keys.innerThighLeft] = w[keys.innerThighRight] = 0;
  }
}
