// Run with bun test scripts/pulse-motion.test.ts.
import { expect, test } from "bun:test";
import { gunzipSync } from "node:zlib";
import { Mesh, SkinnedMesh, Vector2, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { PelvicMotion } from "../src/pulsePelvicMotion";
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

test("the bundled rig bends the morphed surface, pins its attachments and settles", async () => {
  const bytes = gunzipSync(await Bun.file(new URL("../src/assets/pulse-body.glb.gz", import.meta.url)).arrayBuffer());
  // Exercise the shipped geometry and skeleton without a browser image decoder.
  const size = bytes.readUInt32LE(12);
  const metadata = JSON.parse(bytes.toString("utf8", 20, 20 + size));
  delete metadata.materials[0].pbrMetallicRoughness.baseColorTexture;
  bytes.write(JSON.stringify(metadata).padEnd(size), 20, size);
  const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, "");
  const skin = scene.getObjectByProperty("isSkinnedMesh", true) as SkinnedMesh;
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
