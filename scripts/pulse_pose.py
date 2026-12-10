"""Standing rig for the hm08 reference mesh, using its own joint markers."""
from math import dist

from pulse_pelvis import smoothstep

# Preserve the pelvic solver's two chains at joint indices 1–4. Bind matrices
# are identity; the viewer rotates each joint about its current frame's pivot.
RIG = [
    ("Pelvis", "Ground", "pelvis"),
    ("ShaftRoot", "Pelvis", None), ("ShaftTip", "ShaftRoot", None),
    ("SacRoot", "Pelvis", None), ("SacTip", "SacRoot", None),
    ("Ground", None, None), ("Spine", "Pelvis", "spine-4"), ("Chest", "Spine", "spine-2"),
    ("Neck", "Chest", "neck"), ("Head", "Neck", "head"),
]
for side, prefix in (("Left", "l-"), ("Right", "r-")):
    for name, parent, marker in [
        ("Clavicle", "Chest", "clavicle"), ("Arm", side+"Clavicle", "shoulder"), ("Forearm", side+"Arm", "elbow"),
        ("Wrist", side+"Forearm", "hand"),
        ("Thigh", "Pelvis", "upper-leg"), ("Shin", side+"Thigh", "knee"),
        ("Foot", side+"Shin", "ankle"), ("Toe", side+"Foot", "foot-1"),
    ]:
        RIG.append((side+name, parent, prefix+marker))
    for digit in range(1, 6):
        base = f"{side}Finger{digit}"
        RIG.append((base, side+"Wrist", f"{prefix}finger-{digit}-1"))
        RIG.append((base+"Mid", base, f"{prefix}finger-{digit}-2"))
BONES = {name: i for i, (name, _, _) in enumerate(RIG)}


def rig_nodes():
    nodes = [dict(mesh=0, skin=0), dict(mesh=1)] + [dict(name=name) for name, _, _ in RIG]
    for i, (_, parent, _) in enumerate(RIG):
        if parent:
            nodes[2+BONES[parent]].setdefault("children", []).append(2+i)
    # The eye primitives carry their own frame morphs and follow the skull.
    nodes[2+BONES["Head"]].setdefault("children", []).append(1)
    return nodes


def rig_pivots(markers, female, male):
    def center(ids, points):
        return [sum(points[i][k] for i in ids) / (10 * len(ids)) for k in range(3)]
    names = {name: marker for name, _, marker in RIG if marker}
    for side, prefix in (("Left", "l-"), ("Right", "r-")):
        for digit in range(1, 6):
            names[f"{side}Finger{digit}Tip"] = f"{prefix}finger-{digit}-4"
    return {name: [center(markers[marker], points) for points in (female, male)]
            for name, marker in names.items()}


def hand_weights(point, side, pivots):
    # Work in the same metres as the exported joint centers. Use distances
    # to the actual phalanges to keep each digit attached to its own chain.
    def project(p, a, b):
        delta = [v-u for u,v in zip(a,b)]
        length = dist(a,b)
        along = sum((v-u)*d for v,u,d in zip(p,a,delta)) / length
        t = min(1., max(0., along/length))
        return along, dist(p, [u+t*d for u,d in zip(a,delta)])

    p = [v/10 for v in point]
    wrist = pivots[side+"Wrist"][0]
    along, _ = project(p, wrist, pivots[side+"Finger3"][0])
    hand = smoothstep((along+.012)/.025)
    if hand == 0:
        return None
    candidates = []
    for digit in range(1, 6):
        name = f"{side}Finger{digit}"
        first, mid, tip = (pivots[name+suffix][0] for suffix in ("", "Mid", "Tip"))
        root_d, root_gap = project(p, first, mid)
        mid_d, mid_gap = project(p, mid, tip)
        candidates.append((min(root_gap, mid_gap), name, root_d, mid_d))
    gap, name, root_d, mid_d = min(candidates)
    finger = smoothstep((root_d+.006)/.014) * (1-smoothstep((gap-.011)/.011))
    middle = smoothstep((mid_d+.006)/.013)
    return ((BONES[side+"Forearm"], BONES[side+"Wrist"], BONES[name], BONES[name+"Mid"]),
            (1-hand, hand*(1-finger), hand*finger*(1-middle), hand*finger*middle))


def body_weights(point, pelvic, pivots):
    joint, near, far = pelvic
    if near + far > 0:
        return (0, joint, joint+1, 0), (max(0., 1-near-far), near, far, 0.)
    x, y, z = point
    side = "Left" if x > 0 else "Right"
    lateral = abs(x)
    if lateral > 3.65 and y < 2.05:
        hand = hand_weights(point, side, pivots)
        if hand:
            return hand
    if y < .25:
        # The hip crease slopes down toward the perineum. Start the blend
        # above the outer hip and below the pelvic inset at the midline.
        # Bring both sides fully onto the femur at the same depth so the
        # adductors do not bunch up when the leg rotates under the pelvis.
        crease_depth = .92 - 1.17 * smoothstep(lateral / 1.60)
        leg = smoothstep((-y - crease_depth) / (2.30 - crease_depth))
        shin = smoothstep((-y - 3.28) / .92)
        foot = smoothstep((-y - 7.12) / .55)
        toe_z = pivots[side+"Toe"][0][2] * 10
        toe = smoothstep((z - toe_z + .10) / .45)
        pairs = [(0, 1-leg), (BONES[side+"Thigh"], leg*(1-shin)),
                 (BONES[side+"Shin"], leg*shin*(1-foot)), (BONES[side+"Foot"], leg*shin*foot*(1-toe)),
                 (BONES[side+"Toe"], leg*shin*foot*toe)]
    else:
        # The cut separating arm and flank follows the sloping hm08 A-pose.
        # Blend through the axilla so the medial upper arm can fold against
        # a broad ribcage when an ActorCore take lowers the humerus.
        shoulder_blend = .66 - .20 * smoothstep((y-2.55)/.85)
        arm = smoothstep((lateral - 1.22 - .46 * max(0., 4.34-y)) / shoulder_blend)
        forearm = smoothstep((lateral - .9*y - .19) / 1.02)
        head = smoothstep((y - 4.98) / .65)
        skull = smoothstep((y - 5.41) / .55)
        chest = smoothstep((y - .48) / 2.35)
        spine = smoothstep((y - .30) / .94)
        collar = smoothstep((lateral-.36)/.95) * smoothstep((y-3.68)/.68)
        torso = (1-arm)*(1-head)
        pairs = [(0, torso*(1-chest)*(1-spine)), (BONES["Spine"], torso*(1-chest)*spine),
                 (BONES["Chest"], torso*chest*(1-collar)), (BONES[side+"Clavicle"], torso*chest*collar),
                 (BONES["Neck"], (1-arm)*head*(1-skull)), (BONES["Head"], (1-arm)*head*skull), (BONES[side+"Arm"], arm*(1-forearm)),
                 (BONES[side+"Forearm"], arm*forearm)]
    pairs = [(i,w) for i,w in pairs if w > 0]
    if len(pairs) > 4:
        pairs = sorted(pairs, key=lambda pair: pair[1], reverse=True)[:4]
        total = sum(w for _, w in pairs)
        pairs = [(i, w/total) for i, w in pairs]
    pairs += [(0, 0.)] * (4-len(pairs))
    return tuple(zip(*pairs))
