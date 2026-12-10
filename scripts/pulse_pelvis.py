"""Model the external anatomy on a continuous patch of the CC0 hm08 pelvis.

The midline runs from the mons towards the perineum. u advances around the
pelvis and v along the midline. Coordinates inside the patch are in dm.
"""
from collections import Counter, defaultdict
from math import ceil, cos, exp, floor, hypot, pi, sin

MIDLINE = [4329, 4335, 4341, 4347, 4370, 4372, 6431, 4374, 4376]
STEPS = 12


def pelvic_quads(quads, base, midline=MIDLINE, columns=2):
    """Walk adjacent quad columns on each side of an hm08 midline."""
    edges = defaultdict(list)
    for quad in quads:
        for a, b in zip(quad, quad[1:] + quad[:1]):
            edges[frozenset([a[0], b[0]])].append(quad)

    cells = {}
    for row, (top, bottom) in enumerate(zip(midline, midline[1:])):
        for side in (-1, 1):
            a, b = top, bottom
            for depth in range(columns):
                candidates = edges[frozenset([a, b])]
                quad = max(candidates, key=lambda q: side * sum(base[i][0] for i, _ in q))
                verts = [i for i, _ in quad]

                def opposite(i, neighbor):
                    index = verts.index(i)
                    return quad[index - 1] if verts[index - 1] != neighbor else quad[(index + 1) % 4]

                c, d = opposite(a, b), opposite(b, a)
                near_top, near_bottom = quad[verts.index(a)], quad[verts.index(b)]
                if side > 0:
                    cells[depth, row] = (near_top, c, near_bottom, d)
                else:
                    cells[-depth - 1, row] = (c, near_top, d, near_bottom)
                a, b = c[0], d[0]
    return cells


def smoothstep(t):
    t = min(1., max(0., t))
    return t * t * (3 - 2 * t)


def interpolate(values, weights):
    return tuple(sum(component * weight for component, weight in zip(column, weights))
                 for column in zip(*values))


def refine_profile(profile):
    """Sample the resting skin densely enough to resolve narrow labial folds.

    Monotone cubic interpolation of each loft measurement keeps curved
    sections smooth and preserves the authored extrema at the glans and tip.
    """
    slopes = [tuple((b - a) / (end[0] - start[0]) for a, b in zip(start[1:], end[1:]))
              for start, end in zip(profile, profile[1:])]
    tangents = [slopes[0]]
    for left, right in zip(slopes, slopes[1:]):
        tangents.append(tuple(2*a*b/(a+b) if a*b > 0 else 0. for a, b in zip(left, right)))
    tangents.append(slopes[-1])
    for index, (start, end) in enumerate(zip(profile, profile[1:])):
        span = end[0] - start[0]
        steps = ceil(abs(span) / .05)
        for j in range(steps):
            t = j / steps
            blend = smoothstep(t)
            values = [a*(1-blend) + b*blend + span*t*(1-t)*((1-t)*m - t*n)
                      for a, b, m, n in zip(start[1:], end[1:], tangents[index], tangents[index+1])]
            yield (start[0] + span*t, *values)
    yield profile[-1]


def add_pelvic_topology(quads, faces, base, texcoords, targets):
    cells = pelvic_quads(quads, base)
    old_quads = {frozenset(i for i, _ in cell) for cell in cells.values()}
    removed = {frozenset([q[0][0], q[k-1][0], q[k][0]])
               for q in quads if frozenset(i for i, _ in q) in old_quads for k in (2, 3)}
    replaced = [f for g, f in faces if g == "body" and frozenset(i for i, _ in f) in removed]
    faces[:] = [(g, f) for g, f in faces
                if g != "body" or frozenset(i for i, _ in f) not in removed]
    first_new_face = len(faces)

    offsets = {k: [(0., 0., 0.)] * len(base) for k in
               ("labia", "phallus", "combinedPelvis", "labialRecoil", "combinedLabialRecoil")}
    # Joint 0 pins the body. Each loft has a proximal and distal joint.
    joint_weights = [(0, 0., 0.)] * len(base)
    landmarks = {}
    pigment = [(0., 0., 0., 0.)] * len(base)
    scrotal_skin = [0.] * len(base)
    cache = {}
    samples = []
    rows = len(MIDLINE) - 1
    distances = [0.]
    for a, b in zip(MIDLINE, MIDLINE[1:]):
        distances.append(distances[-1] + hypot(base[a][1] - base[b][1], base[a][2] - base[b][2]))

    # Smooth sagittal tangents keep the projecting folds continuous as the
    # skin turns underneath the pubis.
    sagittal = []
    for i in range(rows+1):
        prev = base[MIDLINE[max(0, i-1)]]
        following = base[MIDLINE[min(rows, i+1)]]
        dy, dz = following[1] - prev[1], following[2] - prev[2]
        size = hypot(dy, dz)
        sagittal.append((dz / size, -dy / size))

    def vertex(u, v, loft=None):
        # Keep the outside perimeter at exactly the original mesh resolution.
        # The first interior row fans to these corners; no T-junctions remain.
        border = abs(u) >= 2 - 1e-8 or v <= 1e-8 or v >= rows - 1e-8
        if border:
            u, v = round(u), round(v)
        key = round(u, 8), round(v, 8)
        if key in cache:
            return cache[key]
        col, row = min(1, floor(u)), min(rows-1, floor(v))
        corners = cells[col, row]
        du, dv = u - col, v - row
        weights = [(1-du)*(1-dv), du*(1-dv), (1-du)*dv, du*dv]
        if border:
            result = corners[int(du) + 2 * int(dv)]
            cache[key] = result
            return result

        indices = [i for i, _ in corners]
        x, y, z = interpolate([base[i] for i in indices], weights)
        samples.append((indices, weights))
        idx = len(base)
        base.append((x, y, z))
        uv = interpolate([texcoords[t] for _, t in corners], weights)
        cache[key] = idx, len(texcoords)
        texcoords.append(uv)
        for delta in targets.values():
            delta.append(interpolate([delta[i] for i in indices], weights))

        # Displace both pairs of labial folds along the local outward normal.
        # The vestibule is recessed, with the hood at the anterior commissure.
        s = distances[row] * (1 - dv) + distances[row+1] * dv
        ny, nz = interpolate(sagittal[row:row+2], [1-dv, dv])
        normal_length = hypot(ny, nz)
        ny, nz = ny / normal_length, nz / normal_length
        fade = smoothstep(2-abs(u)) * smoothstep(v) * smoothstep(rows-v)

        def folds(anterior, posterior):
            along = max(0., min(1., (s-anterior)/(posterior-anterior)))
            arch = sin(pi * along)
            outer = exp(-((abs(x) - .118 * arch) / .071)**2)
            inner = exp(-((abs(x) - .047 * arch) / .024)**2)
            cleft = exp(-(x / .027)**2)
            hood = exp(-(x/.040)**2 - ((along-.20)/.085)**2)
            height = fade * arch * (.105*outer + .057*inner - .067*cleft + .047*hood)
            return (0., height*ny, height*nz), fade * arch * (inner*.75 + cleft*.9)

        # Distances follow the curved midline, so the folds and hood move
        # together underneath the pelvis and retain their length.
        vulva, inner_color = folds(.59, 1.635)
        # In combined mode the vulva opens onto the perineum behind the sac.
        posterior_vulva, posterior_color = folds(.98, 1.77)
        phallus, combined_adjust = (0., 0., 0.), (0., 0., 0.)
        surface_color = cavity = 0.
        if loft:
            phallus, combined_adjust, surface_color, cavity = loft(x, y, z)
        # Shape the actual shared strip at row 3 into the penoscrotal
        # junction. The web tapers into the ventral shaft and the anterior
        # scrotal wall, including the vertices on their common edge.
        web = (smoothstep((v-2.48)/.41) * smoothstep((3.70-v)/.48)
               * exp(-(x/.165)**2) * smoothstep((1.75-abs(u))/.75))
        phallus = (phallus[0], phallus[1] - .215*web, phallus[2] + .18*web)
        offsets["labia"].append(vulva)
        offsets["phallus"].append(phallus)
        offsets["combinedPelvis"].append(tuple(p-a+d for p, a, d in zip(posterior_vulva, vulva, combined_adjust)))
        for name, fold in (("labialRecoil", vulva), ("combinedLabialRecoil", posterior_vulva)):
            height = max(0., fold[1]*ny + fold[2]*nz)
            offsets[name].append((height*.20, -height*.09, 0.))
        joint_weights.append((0, 0., 0.))
        pigment.append((inner_color, surface_color, posterior_color, cavity))
        # Follow the sac's authored chart, including its attachment feather.
        radius = hypot(u/2, v-4)
        scrotal_skin.append((1-smoothstep((radius-.54)/.36)) * (.65+.35*smoothstep(radius/.45)))
        return cache[key]

    def triangle(a, b, c):
        if len({a[0], b[0], c[0]}) == 3:
            faces.append(("body", (a, b, c)))

    # Plain parts of the patch. The two rectangular openings receive polar
    # topology so each shaft/sac cross-section is a closed ring of vertices.
    for col, row in cells:
        if 1 <= row < 5:
            continue
        for j in range(STEPS):
            for i in range(STEPS):
                u, v = col + i/STEPS, row + j/STEPS
                a, b = vertex(u, v), vertex(u+1/STEPS, v)
                c, d = vertex(u, v+1/STEPS), vertex(u+1/STEPS, v+1/STEPS)
                triangle(a, c, b)
                triangle(b, c, d)

    # (ring radius in resting chart, downward and forward center offsets,
    #  transverse radius, sagittal radius, section tilt). Each section has
    #  its own geometry, including the corona, glans, and meatal rim and lumen.
    shaft = [
        (1., 0, 0, 0, 0, 0), (.97, 0., .013, .174, .18, .10),
        (.94, .003, .031, .167, .17, .17), (.91, .008, .049, .161, .164, .23),
        (.88, .015, .07, .158, .161, .30),
        (.77, .052, .14, .145, .148, .50), (.65, .15, .211, .142, .14, .81),
        (.53, .30, .265, .139, .139, 1.04), (.41, .45, .30, .132, .135, 1.20),
        (.32, .56, .318, .12, .126, 1.30), (.285, .577, .32, .121, .127, 1.31),
        (.25, .596, .324, .153, .147, 1.32), (.20, .65, .335, .145, .141, 1.35),
        (.14, .714, .343, .116, .114, 1.33), (.08, .761, .354, .075, .081, 1.19),
        # An elongated rim turns back into the glans. Successive nested
        # rings form interior walls and a recessed end on the same mesh.
        (.048, .782, .366, .045, .059, 1.10), (.035, .790, .372, .023, .050, 1.04),
        (.027, .793, .374, .013, .042, 1.00), (.020, .786, .370, .0105, .039, 1.00),
        (.012, .760, .353, .0090, .034, 1.00), (.006, .743, .342, .005, .022, 1.00),
        (0., .740, .340, 0, 0, 1.00),
    ]
    # The neck stays narrow behind the root. The widest ring is in the
    # dependent half, where the scrotum hangs clear of the inner thighs.
    sac = [
        (1., 0, 0, 0, 0, 0), (.97, .004, .003, .155, .13, .52),
        (.94, .012, .009, .160, .140, .55), (.90, .025, .023, .164, .144, .59),
        (.87, .042, .038, .167, .146, .64),
        (.73, .147, .084, .188, .161, .94), (.55, .295, .143, .233, .195, 1.23),
        (.38, .427, .180, .259, .212, 1.43), (.23, .519, .196, .219, .180, 1.52),
        (.10, .566, .204, .122, .111, 1.55), (0., .581, .205, 0, 0, 1.55),
    ]

    for is_shaft, center_row, profile in [(True, 2, shaft), (False, 4, sac)]:
        _, cy, cz = base[MIDLINE[center_row]]
        # Walk the square perimeter counter-clockwise in chart coordinates.
        # Keeping every edge sample lets the rings weld directly to the grid.
        corners = [(1, -1), (1, 1), (-1, 1), (-1, -1)]
        perimeter = []
        for a, b in zip(corners, corners[1:] + corners[:1]):
            steps = (4 if a[1] == b[1] else 2) * STEPS
            for step in range(steps):
                t = step / steps
                perimeter.append((a[0]+t*(b[0]-a[0]), a[1]+t*(b[1]-a[1])))

        outer = []
        for r, drop, forward, width, depth, tilt in refine_profile(profile):
            ring = []
            for u, v in perimeter:
                # Unit circular section in the interior, rectangular seam.
                ex, ey = u / hypot(u, v), v / hypot(u, v)

                def loft(x, y, z):
                    px, py, pz = width*ex, cy-drop, cz+forward
                    section_depth = depth
                    if is_shaft:
                        lip = smoothstep((.060-r)/.030)
                        px = -.018*(1-r) + px*(1-.42*lip*ey*ey)
                        adjust = (0., 0., 0.)
                        color = smoothstep((.30-r)/.06)*.75
                        cavity = smoothstep((.031-r)/.013)
                    else:
                        # Two ovoid contours beneath one skin envelope. Use
                        # physical position so they meet smoothly at the pole.
                        lower = smoothstep((.67-r)/.45)
                        left = exp(-((px-.119)/.098)**2)
                        right = exp(-((px+.113)/.096)**2)
                        py -= lower * (.084*left + .039*right)
                        pz += lower * .017 * px/.25
                        # A shallow groove with a fine median raphe follows
                        # the anterior wall and fades into the neck.
                        groove = exp(-(px/.069)**2)
                        raphe = exp(-(px/.017)**2)
                        section_depth *= 1 - lower*(.16*groove - .032*raphe)
                        adjust = (0., drop*.12, drop*.10)
                        color, cavity = .22*(1-r), 0.
                    py -= section_depth*ey*cos(tilt)
                    pz -= section_depth*ey*sin(tilt)
                    # Ease into the unmodified skin prior to the first full
                    # section. The rectangular chart boundary stays invisible.
                    blend = smoothstep((.94-r)/.42)
                    return tuple(d*blend for d in (px-x, py-y, pz-z)), tuple(d*blend for d in adjust), color, cavity

                # Only the outer seam is rectangular. The working chart is
                # elliptical, with a broad footprint for the pubic attachment.
                # Complete the square-to-ellipse transition in the resting
                # skin. Carrying square corners onto a raised surface leaves
                # four diagonal creases in the lighting, even with smooth UVs.
                square = smoothstep((r - .94) / .06)
                chart_u = 2 * r * (ex + (u-ex)*square)
                chart_v = center_row + r * (ey + (v-ey)*square)
                vert = vertex(chart_u, chart_v, loft if r < 1 else None)
                ring.append(vert)
                if r < .92:
                    moving = smoothstep((.92-r)/.33)
                    distal = smoothstep((.66-r)/.34)
                    joint_weights[vert[0]] = (1 if is_shaft else 3, moving*(1-distal), moving*distal)
            # Opposed ring samples locate the joint centers after any body
            # morph. Use the raised meatal rim instead of the recessed pole.
            joint_radii = (.88, .53, .027) if is_shaft else (.87, .55, .10)
            for joint, radius in enumerate(joint_radii):
                if abs(r-radius) < 1e-6:
                    chain = landmarks.setdefault("shaft" if is_shaft else "sac", [None]*3)
                    chain[joint] = [ring[k][0] for k in range(0, len(ring), len(ring)//4)]
            if outer:
                for i, a in enumerate(outer):
                    j = (i+1) % len(outer)
                    triangle(a, ring[i], outer[j])
                    triangle(outer[j], ring[i], ring[j])
            outer = ring
    def boundary(triangles):
        edges = Counter((a[0], b[0]) for tri in triangles
                        for a, b in zip(tri, tri[1:] + tri[:1]))
        if any(n != 1 for n in edges.values()):
            raise ValueError("Overlapping or inconsistently wound pelvic faces")
        return {edge for edge in edges if (edge[1], edge[0]) not in edges}

    if boundary(replaced) != boundary(f for _, f in faces[first_new_face:]):
        raise ValueError("Pelvic inset must weld to the original hm08 perimeter")
    targets.update(offsets)
    return pigment, scrotal_skin, samples, joint_weights, landmarks
