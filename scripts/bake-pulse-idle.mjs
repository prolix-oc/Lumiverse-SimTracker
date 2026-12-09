// Called by pack-pulse-body.py with one Blender FBX and the destination landmarks.
import { AnimationMixer, LoopOnce, Matrix4, Quaternion, Vector3 } from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";

const [fbxPath] = process.argv.slice(2);
const { pivots, parents, soles, floor, armClearance, shoulderWidth } = await Bun.stdin.json();
const model = new FBXLoader().parse(await Bun.file(fbxPath).arrayBuffer(), "");
if (model.animations.length !== 1) throw new Error("Expected one ActorCore motion");
const clip = model.animations[0];
model.updateMatrixWorld(true);
const bones = {}, rest = {}, inverseBind = {};
model.traverse(node => {
  if (!node.name.startsWith("CC_Base_")) return;
  const key = node.name.slice(8);
  bones[key] = node;
  rest[key] = node.getWorldPosition(new Vector3());
  inverseBind[key] = node.getWorldQuaternion(new Quaternion()).invert();
});
const pivot = Object.fromEntries(Object.entries(pivots).map(([k, v]) => [k, new Vector3(...v)]));
const names = { Pelvis: "Hip", Spine: "Spine01", Chest: "Spine02", Neck: "NeckTwist01", Head: "Head" };
const alignment = {};
const sides = ["Left", "Right"];
const segment = (start, end) => end.clone().sub(start).normalize();
function align(key, end, srcEnd, basis = new Quaternion()) {
  const a = segment(pivot[key], pivot[end]).applyQuaternion(basis);
  const b = segment(rest[names[key]], rest[srcEnd]);
  return new Quaternion().setFromUnitVectors(a, b).multiply(basis);
}
function palm(wrist, middle, index, pinky) {
  const long = segment(wrist, middle);
  const normal = long.clone().cross(segment(index, pinky)).normalize();
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(long, normal.clone().cross(long), normal));
}
for (const side of sides) {
  const p = side[0]+"_";
  for (const [dest, src] of Object.entries({Clavicle:"Clavicle", Arm:"Upperarm", Forearm:"Forearm", Wrist:"Hand", Thigh:"Thigh", Shin:"Calf", Foot:"Foot", Toe:"ToeBase"})) {
    names[side+dest] = p+src;
  }
  for (const [joint, next] of [["Clavicle","Arm"],["Arm","Forearm"],["Forearm","Wrist"],["Thigh","Shin"],["Shin","Foot"]]) {
    alignment[side+joint] = align(side+joint, side+next, names[side+next]);
  }
  const hand = palm(rest[p+"Hand"], rest[p+"Mid1"], rest[p+"Index1"], rest[p+"Pinky1"])
    .multiply(palm(pivot[side+"Wrist"], pivot[side+"Finger3"], pivot[side+"Finger2"], pivot[side+"Finger5"]).invert());
  alignment[side+"Wrist"] = hand;
  for (const [i, digit] of ["Thumb","Index","Mid","Ring","Pinky"].entries()) {
    const dst = side+"Finger"+(i+1), src = p+digit;
    names[dst] = src+"1";
    names[dst+"Mid"] = src+"2";
    alignment[dst] = align(dst, dst+"Mid", src+"2", hand);
    alignment[dst+"Mid"] = align(dst+"Mid", dst+"Tip", src+"3", hand);
  }
}
for (const [key, src] of Object.entries(names)) {
  if (!bones[src] || !pivot[key]) throw new Error("Missing retarget joint " + key + " / " + src);
  alignment[key] ??= new Quaternion();
}

const scale = (pivot.Pelvis.y - pivot.LeftFoot.y) / (rest.Hip.y - rest.L_Foot.y);
const mixer = new AnimationMixer(model);
const action = mixer.clipAction(clip).setLoop(LoopOnce, 1);
action.clampWhenFinished = true;
action.play();
const fps = 60, frames = Math.round(clip.duration * fps) + 1;
const channels = Object.fromEntries(Object.keys(names).map(name => [name, {rotation: [], translation: []}]));
const current = {}, positions = {};
const ground = new Quaternion();
for (let i = 0; i < frames; i++) {
  mixer.setTime(Math.min(i/fps, clip.duration));
  model.updateMatrixWorld(true);
  for (const [name, src] of Object.entries(names)) {
    positions[name] = bones[src].getWorldPosition(new Vector3());
    current[name] = bones[src].getWorldQuaternion(new Quaternion()).multiply(inverseBind[src]).multiply(alignment[name]).normalize();
  }
  const offset = positions.Pelvis.clone().sub(rest.Hip).multiplyScalar(scale);
  // Preserve the capture's foot placements and knee bend on the shorter or
  // longer hm08 limbs. Straight FK alone makes the support foot skate.
  const legs = sides.map(side => {
    const thigh = side+"Thigh", shin = side+"Shin", foot = side+"Foot";
    const hip = pivot[thigh].clone().sub(pivot.Pelvis).applyQuaternion(current.Pelvis).add(pivot.Pelvis).add(offset);
    const goal = positions[foot].clone().sub(rest.Hip).multiplyScalar(scale).add(pivot.Pelvis);
    const a = pivot[thigh].distanceTo(pivot[shin]), b = pivot[shin].distanceTo(pivot[foot]);
    return {thigh, shin, foot, hip, goal, a, b};
  });
  let drop = 0;
  for (const {hip,goal,a,b} of legs) {
    const d = hip.clone().sub(goal);
    drop = Math.max(drop, d.y - Math.sqrt(Math.max(0, (a+b-.0001)**2 - d.x*d.x - d.z*d.z)));
  }
  offset.y -= drop;
  for (const {thigh,shin,foot,hip,goal,a,b} of legs) {
    hip.y -= drop;
    const axis = segment(hip, goal), d = goal.distanceTo(hip);
    const along = (a*a - b*b + d*d)/(2*d);
    const pole = positions[shin].clone().sub(positions[thigh]);
    const sourceAxis = segment(positions[thigh], positions[foot]);
    pole.addScaledVector(sourceAxis, -pole.dot(sourceAxis));
    // Near a straight leg the capture's knee plane is poorly conditioned.
    // Maintain a forward bend pole through extension instead of flipping it.
    const forward = new Vector3(0,0,1).applyQuaternion(current.Pelvis);
    forward.addScaledVector(sourceAxis,-forward.dot(sourceAxis)).normalize();
    pole.addScaledVector(forward, Math.max(0, 2 - pole.dot(forward)));
    pole.addScaledVector(axis, -pole.dot(axis)).normalize();
    const knee = hip.clone().addScaledVector(axis, along).addScaledVector(pole, Math.sqrt(Math.max(0, a*a-along*along)));
    for (const [name, end, aim] of [[thigh,shin,segment(hip,knee)],[shin,foot,segment(knee,goal)]]) {
      const dir = segment(pivot[name],pivot[end]).applyQuaternion(current[name]);
      current[name].premultiply(new Quaternion().setFromUnitVectors(dir,aim));
    }
  }
  // The reference mesh has different sole thickness and toe lengths.
  // Place its lowest support point on the stage while preserving toe-off.
  let lowest = Infinity;
  for (const [i, side] of sides.entries()) {
    const foot = side+"Foot", toe = side+"Toe", ankle = legs[i].goal;
    const ball = pivot[toe].clone().sub(pivot[foot]).applyQuaternion(current[foot]).add(ankle);
    const heelPoint = new Vector3(), toePoint = new Vector3();
    for (const [x,y,z,weight] of soles[side]) {
      heelPoint.set(x,y,z).sub(pivot[foot]).applyQuaternion(current[foot]).add(ankle);
      toePoint.set(x,y,z).sub(pivot[toe]).applyQuaternion(current[toe]).add(ball);
      lowest = Math.min(lowest, heelPoint.y + weight*(toePoint.y-heelPoint.y));
    }
  }
  offset.y += floor - lowest;
  for (const [name, track] of Object.entries(channels)) {
    const parent = current[parents[name]] ?? ground;
    const q = parent.clone().invert().multiply(current[name]).normalize();
    // Allow for the reference body's upper-arm and flank thickness.
    if (name === "LeftArm" || name === "RightArm") {
      q.premultiply(new Quaternion().setFromAxisAngle(new Vector3(0,0,1),
        (name === "LeftArm" ? 1 : -1) * armClearance * Math.PI/180));
    }
    const t = pivot[name].clone().applyQuaternion(q).negate().add(pivot[name]);
    if (name === "Pelvis") t.add(offset);
    if (name === "LeftClavicle") t.x += shoulderWidth;
    if (name === "RightClavicle") t.x -= shoulderWidth;
    // glTF uses shortest-arc rotations. Keep every signed key continuous.
    const prev = track.rotation.at(-1);
    if (prev && q.dot(new Quaternion(...prev)) < 0) q.set(-q.x,-q.y,-q.z,-q.w);
    track.rotation.push(q.toArray());
    track.translation.push(t.toArray());
  }
}
// The Relax take ends a few millimetres from its start. Distribute just
// that residual over the final 0.4 s so looping keeps the original timing.
for (const [name, track] of Object.entries(channels)) {
  const q0 = new Quaternion(...track.rotation[0]), q1 = new Quaternion(...track.rotation.at(-1));
  const residual = q1.clone().invert().multiply(q0);
  const atPivot = q => pivot[name].clone().sub(pivot[name].clone().applyQuaternion(q));
  const rootDelta = new Vector3(...track.translation[0]).sub(atPivot(q0))
    .sub(new Vector3(...track.translation.at(-1)).sub(atPivot(q1)));
  const count = Math.min(frames-1, 24);
  for (let j = 1; j <= count; j++) {
    const frame = frames - count - 1 + j, t = j/count, blend = t*t*(3-2*t);
    const q = new Quaternion(...track.rotation[frame]);
    const offset = new Vector3(...track.translation[frame]).sub(atPivot(q));
    q.multiply(new Quaternion().slerp(residual, blend)).normalize();
    track.rotation[frame] = q.toArray();
    track.translation[frame] = atPivot(q).add(offset).addScaledVector(rootDelta, blend).toArray();
  }
}
process.stdout.write(JSON.stringify({ fps, frames, channels }));
