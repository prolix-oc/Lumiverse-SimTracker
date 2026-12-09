import { AnimationClip, Bone, Interpolant, Quaternion, SkinnedMesh, Vector3 } from "three";

// A turn gets a repeatable starting point within its frame's capture.
export function standingSeed(messageId: string | null, name: string) {
  let hash = 2166136261;
  const key = JSON.stringify([messageId, name]);
  for (let i = 0; i < key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
  return hash >>> 0;
}

export const standingIdle = (frame: number) => frame < .5 ? "Female Idle" : "Male Relax Idle";

const point = new Vector3(), velocity = new Vector3(), pivot = new Vector3();
class MotionAnchor {
  readonly impulse = new Vector3();
  private position = new Vector3();
  private speed = new Vector3();
  private samples = 0;

  reset() {
    this.samples = 0;
    this.impulse.set(0, 0, 0);
  }

  track(at: Vector3, dt: number) {
    this.impulse.set(0, 0, 0);
    if (dt > 0 && this.samples > 0) {
      velocity.subVectors(at, this.position).divideScalar(dt);
      if (this.samples > 1) this.impulse.subVectors(this.speed, velocity).clampLength(0, .025);
      this.speed.copy(velocity);
    }
    this.position.copy(at);
    this.samples = dt > 0 ? Math.min(2, this.samples + 1) : 0;
  }
}

interface Joint {
  bone: Bone;
  feminine: Vector3;
  masculine: Vector3;
  previous: Quaternion;
  previousPosition: Vector3;
}
interface Take {
  duration: number;
  tracks: { joint: Joint; rotation: Interpolant; placement?: Interpolant; bindPivot: Vector3 }[];
}

export class StandingRig {
  readonly chest = new MotionAnchor();
  readonly hips = new MotionAnchor();
  private pelvis: Bone;
  private ribs: Bone;
  private joints = new Map<string, Joint>();
  private takes = new Map<string, Take>();
  private active?: Take;
  private seed = -1;
  private time = 0;
  private blendTime = 1;

  constructor(surface: SkinnedMesh, clips: AnimationClip[]) {
    const skeleton = surface.skeleton;
    this.pelvis = skeleton.getBoneByName("Pelvis")!;
    this.ribs = skeleton.getBoneByName("Chest")!;
    for (const bone of skeleton.bones) {
      const anchors = surface.userData.standingPivots[bone.name];
      if (anchors) this.joints.set(bone.name, {bone, feminine: new Vector3().fromArray(anchors[0]),
        masculine: new Vector3().fromArray(anchors[1]), previous: new Quaternion(), previousPosition: new Vector3()});
    }
    for (const [frame, name] of [standingIdle(0), standingIdle(1)].entries()) {
      const clip = AnimationClip.findByName(clips, name);
      if (!clip) throw new Error("Missing standing clip " + name);
      const keys = new Map(clip.tracks.map(track => [track.name, track]));
      const tracks = Array.from(this.joints.values(), joint => {
        const bone = joint.bone.name;
        return {joint, bindPivot: frame === 0 ? joint.feminine : joint.masculine,
          rotation: keys.get(bone+".quaternion")!.InterpolantFactoryMethodLinear(),
          placement: bone === "Pelvis" || bone.endsWith("Clavicle")
            ? keys.get(bone+".position")!.InterpolantFactoryMethodLinear() : undefined};
      });
      this.takes.set(name, {duration: clip.duration, tracks});
    }
  }

  apply(frame: number, style: number, seed: number, elapsed: number) {
    const take = this.takes.get(standingIdle(style))!;
    if (take !== this.active || seed !== this.seed) {
      this.blendTime = this.active && elapsed > 0 ? 0 : 1;
      if (this.blendTime === 0) {
        for (const joint of this.joints.values()) {
          joint.previous.copy(joint.bone.quaternion);
          joint.previousPosition.copy(joint.bone.position);
        }
      }
      this.active = take;
      this.seed = seed;
      this.time = (seed / 0x100000000) * take.duration;
    }
    this.time = (this.time + elapsed) % take.duration;
    this.blendTime = Math.min(1, this.blendTime + elapsed/.45);
    const t = this.blendTime, blend = t*t*(3-2*t);
    // Rotate rigid limbs about the current morph's joint centers, even
    // between captured samples. The hips and collarbones also translate.
    for (const {joint, bindPivot, rotation, placement} of take.tracks) {
      const bone = joint.bone;
      bone.quaternion.fromArray(rotation.evaluate(this.time)).normalize();
      pivot.copy(joint.feminine).lerp(joint.masculine, frame);
      bone.position.set(0, 0, 0);
      if (placement) {
        bone.position.fromArray(placement.evaluate(this.time));
        pivot.sub(bindPivot);
      }
      bone.position.add(pivot).sub(point.copy(pivot).applyQuaternion(bone.quaternion));
      if (t < 1) {
        bone.quaternion.slerp(joint.previous, 1-blend);
        bone.position.lerp(joint.previousPosition, 1-blend);
      }
    }

    // Track in model coordinates, keeping camera orbit out of tissue inertia.
    point.set(0, .34, .14);
    for (let bone: Bone | null = this.ribs; bone; bone = bone.parent as Bone | null) {
      point.applyQuaternion(bone.quaternion).add(bone.position);
      if (bone === this.pelvis) break;
    }
    this.chest.track(point, elapsed);
    this.hips.track(point.set(0, -.025, -.075).applyQuaternion(this.pelvis.quaternion).add(this.pelvis.position), elapsed);
  }

  localPointer(at: Vector3, chest: boolean) {
    return (chest ? this.ribs : this.pelvis).worldToLocal(at);
  }

  pelvisTravel(result: Vector3, frame: number) {
    const hip = this.joints.get("Pelvis")!;
    pivot.copy(hip.feminine).lerp(hip.masculine, frame);
    return result.copy(pivot).applyQuaternion(this.pelvis.quaternion).add(this.pelvis.position).sub(pivot);
  }

  suspend() {
    this.chest.reset();
    this.hips.reset();
  }
}
