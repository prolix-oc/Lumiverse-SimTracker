import { type Mesh, Vector3 } from "three";
import { CHEST_SPRING, HIP_SPRING, TissueSpring } from "./pulseSprings";

export type SurfaceFace = { a: number; b: number; c: number };

// Each side has independent lateral, lift and delayed depth displacement.
// The displacement maps themselves fall to zero at the chest wall or pelvis.
export class TissueLobe {
  readonly sway: TissueSpring;
  readonly lift: TissueSpring;
  private swayKey: string;
  private liftKey: string;
  private recoilKey: string;

  constructor(readonly region: "chest" | "hip", readonly side: "Left" | "Right") {
    const preset = region === "chest" ? CHEST_SPRING : HIP_SPRING;
    this.sway = new TissueSpring(preset);
    this.lift = new TissueSpring(preset, preset);
    const prefix = region + side;
    this.swayKey = prefix + "Sway";
    this.liftKey = prefix + "Lift";
    this.recoilKey = prefix + "Recoil";
  }

  coverage(mesh: Mesh, { a, b, c }: SurfaceFace) {
    const lift = mesh.geometry.morphAttributes.position![mesh.morphTargetDictionary![this.liftKey]];
    return (lift.getY(a) + lift.getY(b) + lift.getY(c)) / (3 * .018);
  }

  turn(dx: number, dy: number) {
    const front = this.region === "chest";
    this.sway.impulse(dx * (front ? -9 : 6));
    this.lift.impulse(dy * (front ? 8 : -5), dx * 5 * (front === (this.side === "Left") ? -1 : 1));
  }

  displacement() {
    return new Vector3(this.sway.position, this.lift.position, this.lift.recoil);
  }

  hold(start: Vector3, offset: Vector3, gain: number) {
    this.sway.hold(start.x + gain * offset.x / .014);
    this.lift.hold(start.y + gain * offset.y / .018,
      start.z + gain * offset.z / (this.region === "chest" ? .019 : -.022));
  }

  write(mesh: Mesh) {
    const w = mesh.morphTargetInfluences!, keys = mesh.morphTargetDictionary!;
    w[keys[this.swayKey]] = this.sway.position;
    w[keys[this.liftKey]] = this.lift.position;
    w[keys[this.recoilKey]] = this.lift.recoil;
  }

  advance(dt: number, mass: number) {
    const swaying = this.sway.advance(dt, mass);
    return this.lift.advance(dt, mass) || swaying;
  }

  release() { this.sway.release(); this.lift.release(); }
  reset() { this.sway.reset(); this.lift.reset(); }
}
