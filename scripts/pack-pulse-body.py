"""Build the embedded GLB from a MakeHuman checkout and system asset pack.

python3 scripts/pack-pulse-body.py /path/to/makehuman/makehuman/data /path/to/makehuman_system_assets_cc0.zip
Uses ImageMagick to downsample and neutralize the UV atlas for tinting.
Source revision a8bc2d54ff0ac92e78ff71431b1023eda42bf482, CC0-1.0.
Coordinates throughout the authoring pass use the original decimetres.
"""
import gzip
import json
import math
from pathlib import Path
import struct
import sys
import subprocess
import zipfile

from pulse_pelvis import add_pelvic_topology, interpolate, pelvic_quads, smoothstep

source = Path(sys.argv[1])
positions, texcoords, faces, body_quads = [], [], [], []
group = ""
for line in (source / "3dobjs/base.obj").read_text().splitlines():
    row = line.split()
    if not row:
        continue
    if row[0] == "v":
        positions.append(tuple(map(float, row[1:4])))
    elif row[0] == "vt":
        texcoords.append(tuple(map(float, row[1:3])))
    elif row[0] == "g":
        group = row[1]
    elif row[0] == "f" and group in ("body", "helper-l-eye", "helper-r-eye"):
        corners = [tuple(int(i) - 1 for i in token.split("/")[:2]) for token in row[1:]]
        if group == "body" and len(corners) == 4:
            body_quads.append(corners)
        for end in range(2, len(corners)):
            faces.append((group, [corners[0], corners[end - 1], corners[end]]))


def load_target(name):
    offsets = [(0., 0., 0.)] * len(positions)
    for line in (source / "targets" / (name + ".target")).read_text().splitlines():
        row = line.split()
        if row and row[0].isdigit():
            offsets[int(row[0])] = tuple(map(float, row[1:]))
    return offsets


def adult_frame(sex):
    targets = [load_target(f"macrodetails/{name}-{sex}-young") for name in ("african", "asian", "caucasian")]
    return [tuple(x + sum(delta) / len(targets) for x, *delta in zip(*vectors))
            for vectors in zip(positions, *targets)]


def feminine_contour(point):
    x, y, z = point
    side = abs(x)
    # The hm08 arms sit outside the torso at these heights. Fade lateral
    # shaping out before the inner thighs and the welded pelvic patch.
    if side >= 2.05 or y <= -3.1 or y >= 3.0:
        return point
    flank = smoothstep((side - .45) / .88) * smoothstep((2.05 - side) / .15)
    waist = 1 - smoothstep(abs(y - 2.04) / .96)
    hip = 1 - smoothstep(abs(y + .36) / 2.7)
    dx = flank * (.105 * hip - .055 * waist)
    # Round the back of each glute, fading into the sacrum and thigh.
    seat = (1 - smoothstep(abs(y + .09) / 1.42)) * smoothstep((-.22 - z) / .49)
    dz = .065 * seat * smoothstep((side - .15) / .52) * smoothstep((1.83 - side) / .52)
    return x + math.copysign(1., x) * dx, y, z - dz


reference = adult_frame("female")
base = [feminine_contour(p) for p in reference]
male = adult_frame("male")
cup = "breast/female-young-averagemuscle-averageweight-"
# Anchor both frames at the same floor and stature. The tracker specifies
# proportions independently from cup size. Offset the masc chest by the
# minimum-cup shape so applying that key recovers the authored flat chest.
body_vertices = {i for group, corners in faces if group == "body" for i, _ in corners}
female_bounds, male_bounds = [(min(points[i][1] for i in body_vertices), max(points[i][1] for i in body_vertices))
             for points in (base, male)]
scale = (female_bounds[1] - female_bounds[0]) / (male_bounds[1] - male_bounds[0])
male = [(x * scale, (y - male_bounds[0]) * scale + female_bounds[0], z * scale) for x, y, z in male]
small_chest = load_target(cup + "mincup-averagefirmness")
targets = {
    "frame": [tuple(y - x - d for x, y, d in zip(a, b, delta)) for a, b, delta in zip(base, male, small_chest)],
    "smallChest": small_chest,
    "fullChest": load_target(cup + "maxcup-averagefirmness"),
    "abdomen": load_target("stomach/stomach-pregnant-incr"),
}

# Smooth weights anchor the skin to the ribcage and pelvis. Relative offsets
# are in decimetres at full spring travel. Motion stays continuous at seams.
for region, cx, cy, cz, rx, ry, rz in [
    ("chest", .88, 3.38, 1.46, .87, .85, .72),
    ("hip", .85, -.16, -.69, .97, 1.18, .74),
]:
    lateral, vertical, recoil = [], [], []
    # Keep the existing motion weights attached to their reference vertices.
    for x, y, z in reference:
        radius = ((abs(x) - cx) / rx)**2 + ((y - cy) / ry)**2 + ((z - cz) / rz)**2
        w = max(0., 1. - radius)**2
        lateral.append((.14 * w, 0., 0.))
        vertical.append((0., .18 * w, -.04 * w if region == "chest" else .04 * w))
        # The delayed surface response projects outward and narrows slightly
        # around each breast or glute as the bulk returns to its rest height.
        recoil.append((-.045 * (x-math.copysign(cx, x)) / rx * w, -.035 * w,
                       (.19 if region == "chest" else -.22) * w))
    for side, sign in [("Left", 1), ("Right", -1)]:
        targets[region + side + "Sway"] = [v if p[0] * sign > 0 else (0., 0., 0.)
                                          for p, v in zip(base, lateral)]
        targets[region + side + "Lift"] = [v if p[0] * sign > 0 else (0., 0., 0.)
                                          for p, v in zip(base, vertical)]
        targets[region + side + "Recoil"] = [v if p[0] * sign > 0 else (0., 0., 0.)
                                             for p, v in zip(base, recoil)]

# Local compliance at the medial thigh. The cage is pinned above the
# crotch so the contact correction cannot displace the pelvic attachments.
pelvic_cage = {i for cell in pelvic_quads(body_quads, base).values() for i, _ in cell}
for side, sign in [("Left", 1), ("Right", -1)]:
    offsets = []
    for i, (x, y, z) in enumerate(reference):
        fade = (smoothstep((-.75-y)/.23) * smoothstep((y+2.35)/.65)
                * smoothstep((.72-abs(x))/.42) * smoothstep((z-.03)/.41)
                * smoothstep((1.28-z)/.4))
        offsets.append((sign * .16 * fade if x*sign > 0 and i not in pelvic_cage else 0., 0., 0.))
    targets["innerThigh" + side] = offsets


def material_at(group, corners):
    x, y, z = (sum(v) / 3 for v in zip(*(base[i] for i, _ in corners)))
    if group != "body":
        radius = math.hypot(abs(x) - .28, y - 6.68)
        return "iris" if z > 1.18 and radius < .076 else "eye"
    return "skin"


def normals(points, topology):
    accum = [[0., 0., 0.] for _ in points]
    for _, corners in topology:
        a, b, c = (points[i] for i, _ in corners)
        u, v = ([x - y for x, y in zip(p, a)] for p in (b, c))
        n = [u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]]
        for i, _ in corners:
            for j in range(3):
                accum[i][j] += n[j]
    return [tuple(x / (math.hypot(*v) or 1.) for x in v) for v in accum]


original_faces = list(faces)
original_count = len(base)
pigment, scrotal_skin, samples, joints, landmarks = add_pelvic_topology(body_quads, faces, base, texcoords, targets)


def unit(v):
    size = math.hypot(*v) or 1.
    return tuple(x / size for x in v)


def smooth_body_normals(points):
    coarse = normals(points[:original_count], original_faces)
    # The original body interpolates normals across each coarse polygon. Keep
    # that normal field on the dense inset and on its welded boundary.
    return coarse + [unit(interpolate([coarse[i] for i in indices], weights))
                     for indices, weights in samples]


base_normals = smooth_body_normals(base)
rest_normals = normals(base, faces)
normal_targets = {}
pelvic_keys = ("labia", "phallus", "combinedPelvis")
for name, delta in targets.items():
    if name in ("labialRecoil", "combinedLabialRecoil"):
        keys = pelvic_keys if name == "combinedLabialRecoil" else ("labia",)
        resting = [tuple(map(sum, zip(*values))) for values in zip(base, *(targets[k] for k in keys))]
        displaced = [tuple(a+b for a, b in zip(p, d)) for p, d in zip(resting, delta)]
        normal_targets[name] = [tuple(a-b for a, b in zip(new, old))
                                for new, old in zip(normals(displaced, faces), normals(resting, faces))]
        continue
    if name == "combinedPelvis":
        # Corrective keys act on the sum of the two anatomy shapes.
        delta = [tuple(map(sum, zip(*v))) for v in zip(*(targets[k] for k in pelvic_keys))]
    deformed = [tuple(a + b for a, b in zip(p, d)) for p, d in zip(base, delta)]
    if name in pelvic_keys:
        shaped = normals(deformed, faces)
        surface = []
        for i, (actual, rest, smooth) in enumerate(zip(shaped, rest_normals, base_normals)):
            # As the surface turns into a fold or an extrusion, let its new
            # orientation take over from the underlying body's normal field.
            blend = max(0., sum(a*b for a, b in zip(actual, rest))) ** 4
            detail = unit([a + (s-r)*blend for a, s, r in zip(actual, smooth, rest)])
            # Feather the projecting loft into the body. In the combined
            # shape keep the normal relief of the separate perineal folds.
            loft = math.hypot(*targets["phallus"][i])
            weight = smoothstep(loft / .17) if name != "labia" and loft > 0 else 1.
            surface.append(unit([s + (d-s)*weight for s, d in zip(smooth, detail)]))
    else:
        surface = smooth_body_normals(deformed)
    normal_targets[name] = [tuple(a - b for a, b in zip(n, old))
                            for n, old in zip(surface, base_normals)]
    if name == "combinedPelvis":
        normal_targets[name] = [tuple(v-a-b for v, a, b in zip(*vectors))
                                for vectors in zip(normal_targets[name], normal_targets["labia"], normal_targets["phallus"])]

binary = bytearray()
views, accessors = [], []


def view(data):
    binary.extend(bytes(-len(binary) % 4))
    views.append(dict(buffer=0, byteOffset=len(binary), byteLength=len(data)))
    binary.extend(data)
    return len(views) - 1


def accessor(rows, kind, sparse=False):
    width = len(rows[0])
    spec = dict(count=len(rows), componentType=5123 if kind == "H" else 5126,
                type={1: "SCALAR", 2: "VEC2", 3: "VEC3", 4: "VEC4"}[width],
                min=list(map(min, zip(*rows))), max=list(map(max, zip(*rows))))
    pack = struct.Struct("<" + str(width) + kind).pack
    used = [i for i, row in enumerate(rows) if any(row)] if sparse else []
    if sparse and len(used) < len(rows) * .75:
        if used:
            spec["sparse"] = dict(count=len(used), indices=dict(componentType=5123, bufferView=view(struct.pack("<%dH" % len(used), *used))),
                                  values=dict(bufferView=view(b"".join(pack(*rows[i]) for i in used))))
    else:
        spec["bufferView"] = view(b"".join(pack(*r) for r in rows))
    accessors.append(spec)
    return len(accessors) - 1


materials = ["skin", "eye", "iris"]
parts = []
for mat, material in enumerate(materials):
    unique, indices = {}, []
    for group, corners in faces:
        if material_at(group, corners) == material:
            indices.extend((unique.setdefault(v, len(unique)),) for v in corners)
    verts = [i for i, _ in unique]
    attrs = dict(POSITION=accessor([tuple(x / 10 for x in base[i]) for i in verts], "f"),
                 NORMAL=accessor([base_normals[i] for i in verts], "f"),
                 TEXCOORD_0=accessor([(texcoords[uv][0], 1 - texcoords[uv][1]) for _, uv in unique], "f"))
    if material == "skin":
        attrs["_PELVIC_TINT"] = accessor([pigment[i] for i in verts], "f")
        attrs["_SCROTAL_SKIN"] = accessor([(scrotal_skin[i],) for i in verts], "f", True)
        attrs["JOINTS_0"] = accessor([(0, j, j+1, 0) for j, _, _ in (joints[i] for i in verts)], "H")
        attrs["WEIGHTS_0"] = accessor([(max(0., 1-a-b), a, b, 0.) for _, a, b in (joints[i] for i in verts)], "f")
        vertex_index = {v: i for i, v in enumerate(verts)}
        centers = {name: [[vertex_index[v] for v in ring] for ring in rings] for name, rings in landmarks.items()}
    shapes = [dict(POSITION=accessor([tuple(x / 10 for x in delta[i]) for i in verts], "f", True),
                   NORMAL=accessor([normal_targets[name][i] for i in verts], "f", True)) for name, delta in targets.items()]
    parts.append(dict(attributes=attrs, indices=accessor(indices, "H"), targets=shapes, material=mat))

with zipfile.ZipFile(sys.argv[2]) as archive:
    diffuse = archive.read("skins/young_caucasian_female/young_lightskinned_female_diffuse.png")
atlas = subprocess.run([
    "magick", "png:-", "-resize", "1024x1024", "-channel", "R", "-evaluate", "multiply", "1.24",
    "-channel", "G", "-evaluate", "multiply", "1.50", "-channel", "B", "-evaluate", "multiply", "1.62",
    "+channel", "-strip", "-quality", "86", "jpg:-",
], input=diffuse, capture_output=True, check=True).stdout
image_view = view(atlas)
gltf = dict(asset=dict(version="2.0", copyright="MakeHuman hm08 and adult targets (CC0-1.0)"),
            scene=0, scenes=[dict(nodes=[0, 1, 2])],
            nodes=[dict(mesh=0, skin=0), dict(mesh=1), dict(name="Pelvis", children=[3, 5]),
                   dict(name="ShaftRoot", children=[4]), dict(name="ShaftTip"),
                   dict(name="SacRoot", children=[6]), dict(name="SacTip")],
            skins=[dict(joints=[2, 3, 4, 5, 6], skeleton=2)],
            meshes=[dict(primitives=parts[:1], extras=dict(targetNames=list(targets), pelvicLandmarks=centers)),
                    dict(primitives=parts[1:], extras=dict(targetNames=list(targets)))],
            images=[dict(mimeType="image/jpeg", bufferView=image_view)], textures=[dict(source=0)],
            materials=[dict(name=m, pbrMetallicRoughness=dict(metallicFactor=0, **(
                {"baseColorTexture": dict(index=0)} if m == "skin" else {}))) for m in materials],
            buffers=[dict(byteLength=len(binary))],
            bufferViews=views, accessors=accessors)
meta = json.dumps(gltf, separators=(",", ":")).encode()
meta += b" " * (-len(meta) % 4)
binary.extend(bytes(-len(binary) % 4))
glb = struct.pack("<4sIIII", b"glTF", 2, 28 + len(meta) + len(binary), len(meta), 0x4e4f534a) + meta
glb += struct.pack("<II", len(binary), 0x004e4942) + binary
out = Path(__file__).resolve().parents[1] / "src/assets/pulse-body.glb.gz"
out.write_bytes(gzip.compress(glb, mtime=0))
