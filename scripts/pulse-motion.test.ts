// Run with bun test scripts/pulse-motion.test.ts.
import { expect, test } from "bun:test";
import { gunzipSync } from "node:zlib";
import { Mesh, SkinnedMesh, Vector2, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { PelvicMotion } from "../src/pulsePelvicMotion";
import { StandingRig, standingIdle, standingSeed } from "../src/pulseStandingIdle";
import { CHEST_SPRING, HIP_SPRING, TissueSpring } from "../src/pulseSprings";

for (const [name, preset] of [["breast", CHEST_SPRING], ["glute", HIP_SPRING]] as const) {
  test(name + " releases a held pose, rebounds in depth, and sleeps across frame rates", () => {
    for (const mass of [.65, 1.08, 1.65]) {
      const samples = [];
      for (const fps of [30, 60, 120]) {
        const spring = new TissueSpring(preset, preset);
        spring.hold(.7, -.4);
        for (let i = 0; i < fps; i++) spring.advance(1 / fps, mass);
        expect(spring.position).toBe(.7);
        spring.release();
        let rebound = 0, depth = 0, moving = true;
        for (let i = 0; i < fps * 4; i++) {
          moving = spring.advance(1 / fps, mass);
          rebound = Math.min(rebound, spring.position);
          depth = Math.max(depth, spring.recoil);
          if (i + 1 === fps / 2) samples.push(spring.recoil);
        }
        expect(rebound).toBeLessThan(-.1);
        expect(depth).toBeGreaterThan(.1);
        expect(moving).toBe(false);
        expect(spring.position).toBe(0);
        expect(spring.recoil).toBe(0);
      }
      expect(Math.max(...samples) - Math.min(...samples)).toBeLessThan(.005);
    }
  });
}

async function loadModel() {
  const bytes = gunzipSync(await Bun.file(new URL("../src/assets/pulse-body.glb.gz", import.meta.url)).arrayBuffer());
  // Exercise the shipped geometry and skeleton without a browser image decoder.
  const size = bytes.readUInt32LE(12);
  const metadata = JSON.parse(bytes.toString("utf8", 20, 20 + size));
  delete metadata.materials[0].pbrMetallicRoughness.baseColorTexture;
  bytes.write(JSON.stringify(metadata).padEnd(size), 20, size);
  const { scene, animations } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, "");
  const skin = scene.getObjectByProperty("isSkinnedMesh", true) as SkinnedMesh;
  return { scene, skin, animations };
}

test("the frame selects the ActorCore take and a turn has a stable entry time", () => {
  expect(standingIdle(0)).toBe("Female Idle");
  expect(standingIdle(1)).toBe("Male Relax Idle");
  expect(standingSeed("turn-1", "Aster")).toBe(standingSeed("turn-1", "Aster"));
  expect(standingSeed("turn-1", "Rowan")).not.toBe(standingSeed("turn-1", "Aster"));
  expect(standingSeed("turn-2", "Aster")).not.toBe(standingSeed("turn-1", "Aster"));
});

test("both 60 Hz captures loop, animate the retargeted skeleton and maintain floor contact", async () => {
  const { scene, skin, animations } = await loadModel();
  const position = skin.geometry.getAttribute("position");
  const feet = Array.from({length: position.count}, (_, i) => i).filter(i => position.getY(i) < -.78);
  const at = new Vector3();
  expect(animations.map(clip => clip.name)).toEqual(["Female Idle", "Male Relax Idle"]);
  for (const [frame, clip] of animations.entries()) {
    const standing = new StandingRig(skin, animations);
    const count = frame === 0 ? 920 : 1061;
    expect(clip.duration).toBeCloseTo((count-1)/60, 5);
    for (const track of clip.tracks) {
      expect(track.times.length).toBe(count);
      expect(track.times[1]).toBeCloseTo(1/60, 7);
      const width = track.getValueSize();
      const last = track.values.length - width;
      const sign = track.name.endsWith(".quaternion") && track.values[3]*track.values[last+3] < 0 ? -1 : 1;
      for (let i = 0; i < width; i++) expect(Math.abs(track.values[i] - sign*track.values[last+i])).toBeLessThan(.0001);
    }
    skin.morphTargetInfluences![skin.morphTargetDictionary!.frame] = frame;
    const floor = Math.min(...feet.map(i => Mesh.prototype.getVertexPosition.call(skin, i, at).y));
    const joints = ["Head", "RightWrist", "LeftFinger3", "LeftFoot"].map(name => skin.skeleton.getBoneByName(name)!);
    standing.apply(frame, frame, 0, 0);
    const first = joints.map(j => j.quaternion.clone());
    const head = joints[0], step = clip.duration/48;
    let headTravel = 0;
    for (let i = 0; i < 48; i++) {
      standing.apply(frame, frame, 0, step);
      scene.updateMatrixWorld(true);
      const lowest = Math.min(...feet.map(i => skin.getVertexPosition(i, at).y));
      expect(Math.abs(lowest-floor)).toBeLessThan(.002);
      headTravel = Math.max(headTravel, head.quaternion.angleTo(first[0]));
    }
    expect(headTravel).toBeGreaterThan(.05);
    joints.forEach((j, i) => expect(j.quaternion.angleTo(first[i])).toBeLessThan(.0001));
    const frozen = head.quaternion.clone();
    standing.apply(frame, frame, 0, 0);
    expect(head.quaternion.angleTo(frozen)).toBeLessThan(1e-6);
  }
});

test("switching captures blends from the displayed posture and resumes cleanly after suspension", async () => {
  const { skin, animations } = await loadModel();
  const rig = new StandingRig(skin, animations);
  const head = skin.skeleton.getBoneByName("Head")!;
  const travel = new Vector3();
  rig.apply(0, 0, 0, 2);
  const previous = head.quaternion.clone();
  rig.apply(.1, 1, 123456, 1/60);
  expect(head.quaternion.angleTo(previous)).toBeLessThan(.01);
  let impulse = 0;
  for (let i = 0; i < 90; i++) {
    rig.apply(Math.min(1, .1+i/50), 1, 123456, 1/60);
    impulse = Math.max(impulse, rig.chest.impulse.length(), rig.hips.impulse.length());
  }
  expect(head.quaternion.angleTo(previous)).toBeGreaterThan(.01);
  expect(impulse).toBeGreaterThan(0);
  expect(rig.pelvisTravel(travel, 1).length()).toBeLessThan(.35);
  rig.suspend();
  rig.apply(1, 1, 123456, 1/60);
  expect(rig.chest.impulse.length() + rig.hips.impulse.length()).toBe(0);
});

test("the upper-thigh skin carries through hip rotation without collapsing or overstretching", async () => {
  const { scene, skin, animations } = await loadModel();
  const position = skin.geometry.getAttribute("position"), index = skin.geometry.index!;
  const rig = new StandingRig(skin, animations);
  const vertices = new Map<number, Vector3>();
  const pairs: [number, number][] = [];
  for (let i = 0; i < index.count; i += 3) {
    const face = [index.getX(i), index.getX(i+1), index.getX(i+2)];
    if (!face.every(v => position.getY(v) < -.09 && position.getY(v) > -.23)) continue;
    for (let j = 0; j < 3; j++) {
      const a = face[j], b = face[(j+1)%3];
      if (!vertices.has(a)) vertices.set(a, new Vector3());
      pairs.push([a,b]);
    }
  }
  for (const [style, clip] of animations.entries()) for (const frame of [style, .5]) {
    skin.morphTargetInfluences![skin.morphTargetDictionary!.frame] = frame;
    for (const [i, point] of vertices) Mesh.prototype.getVertexPosition.call(skin, i, point);
    const edges = pairs.map(([a,b]) => {
      const start = vertices.get(a)!, end = vertices.get(b)!;
      return {start, end, rest: start.distanceTo(end)};
    }).filter(edge => edge.rest > .006);
    expect(edges.length).toBeGreaterThan(100);
    let min = 1, max = 1;
    rig.apply(frame, style, 0, 0);
    for (let i = 0; i < 48; i++) {
      rig.apply(frame, style, 0, clip.duration/48);
      scene.updateMatrixWorld(true);
      for (const [id, point] of vertices) skin.getVertexPosition(id, point);
      for (const {start, end, rest} of edges) {
        const ratio = start.distanceTo(end)/rest;
        min = Math.min(min, ratio);
        max = Math.max(max, ratio);
      }
    }
    expect(min).toBeGreaterThan(.55);
    expect(max).toBeLessThan(1.50);
  }
});

test("the bundled rig bends the morphed surface, pins its attachments and settles", async () => {
  const { scene, skin } = await loadModel();
  const rig = new PelvicMotion(skin);
  const weights = skin.morphTargetInfluences!, keys = skin.morphTargetDictionary!;
  weights[keys.phallus] = 1;
  const rings = skin.userData.pelvicLandmarks;
  for (const frame of [0, .5, 1]) for (const combined of [0, 1]) {
    rig.reset();
    weights[keys.frame] = frame;
    weights[keys.abdomen] = 1.2 * (1-frame);
    weights[keys.combinedPelvis] = weights[keys.labia] = combined;
    rig.advance(1/60, .85);
    scene.updateMatrixWorld(true);
    const sample = (id: number) => skin.getVertexPosition(id, new Vector3());
    for (const part of ["shaft", "sac"] as const) {
      const [root, , tip] = rings[part].map((indices: number[]) =>
        indices.reduce((v, i) => v.add(Mesh.prototype.getVertexPosition.call(skin, i, new Vector3())), new Vector3())
          .divideScalar(indices.length));
      const first = part === "shaft" ? 1 : 3;
      const distal = skin.skeleton.bones[first+1];
      const endVertex = rings[part][2][0], rest = sample(endVertex);
      rig[part].grab(new Vector3(.012, 0, .003), new Vector2());
      let heldMoving = true;
      for (let i = 0; i < 300 && heldMoving; i++) heldMoving = rig.advance(1/60, .85);
      expect(heldMoving).toBe(false);
      expect(rig[part].angle.length()).toBeGreaterThan(.06);
      rig[part].release();
      rig[part].impulse(2.4, .8);
      for (let i = 0; i < 7; i++) rig.advance(1/60, .85);
      scene.updateMatrixWorld(true);
      const rootBone = skin.skeleton.bones[first];
      expect(root.clone().applyMatrix4(rootBone.matrixWorld).distanceTo(root)).toBeLessThan(1e-7);
      expect(Math.abs(tip.clone().applyMatrix4(distal.matrixWorld).distanceTo(root) - tip.distanceTo(root))).toBeLessThan(1e-7);
      expect(sample(endVertex).distanceTo(rest)).toBeGreaterThan(.002);
      let moving = true;
      for (let i = 0; i < 300 && moving; i++) moving = rig.advance(1/60, .85);
      expect(moving).toBe(false);
      scene.updateMatrixWorld(true);
      expect(sample(endVertex).distanceTo(rest)).toBeLessThan(1e-7);
    }
  }
});
