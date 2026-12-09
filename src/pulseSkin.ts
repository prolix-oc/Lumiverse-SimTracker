import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshStandardMaterial,
  RepeatWrapping, SRGBColorSpace, Vector2,
} from "three";

export type SkinTexture = "natural" | "smooth" | "freckled";
const tileSize = 256;
const tiles = new Map<SkinTexture, Uint8Array<ArrayBuffer>>();

// One seamless tile carries two independent maps. RGB is sRGB pigment and
// alpha is linear height, so both can use the same filtered projection.
function skinPixels(style: SkinTexture) {
  const size = tileSize;
  const pixels = new Uint8ClampedArray(size * size * 4);
  let seed = 104729;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 | 0) >>> 0) / 4294967296;
  const smooth = style === "smooth";
  const grain = Float32Array.from({ length: 128 * 128 }, random);
  const mottle = Float32Array.from({ length: 16 * 16 }, random);
  function sample(grid: Float32Array, width: number, x: number, y: number) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy, mask = width - 1;
    const row = (iy & mask) * width, next = ((iy + 1) & mask) * width;
    const left = ix & mask, right = (ix + 1) & mask;
    return (grid[row + left] * (1 - fx) + grid[row + right] * fx) * (1 - fy)
         + (grid[next + left] * (1 - fx) + grid[next + right] * fx) * fy;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const base = 255 - (smooth ? 3 : 14) * sample(grain, 128, x / 2 - .25, y / 2 - .25);
      const shade = (sample(mottle, 16, x / 16, y / 16) - .5) * (smooth ? 2 : 6);
      pixels[i] = base + shade * .65;
      pixels[i + 1] = base + shade;
      pixels[i + 2] = base + shade * 1.2;
      pixels[i + 3] = 155 + random() * 8;
    }
  }

  function spots(count: number, freckle: boolean) {
    for (let n = 0; n < count; n++) {
      const cx = random() * size, cy = random() * size;
      const radius = freckle ? 1.8 + random() * 3.4 : .9 + random() * 1.65;
      const depth = 55 + random() * 78;
      for (let y = Math.floor(cy - radius); y <= cy + radius; y++) {
        for (let x = Math.floor(cx - radius); x <= cx + radius; x++) {
          const falloff = 1 - ((x - cx) ** 2 + (y - cy) ** 2) / radius ** 2;
          if (falloff <= 0) continue;
          const weight = falloff * falloff;
          const i = (((y + size) % size) * size + (x + size) % size) * 4;
          if (freckle) {
            pixels[i] -= weight * 42;
            pixels[i + 1] -= weight * 68;
            pixels[i + 2] -= weight * 77;
          } else {
            pixels[i + 3] -= weight * depth;
          }
        }
      }
    }
  }
  spots(3200, false);
  if (style === "freckled") spots(280, true);

  return new Uint8Array(pixels.buffer);
}

export function makeSkinDetail(style: SkinTexture, anisotropy: number) {
  let data = tiles.get(style);
  if (!data) {
    data = skinPixels(style);
    tiles.set(style, data);
  }
  // Each canvas owns its GPU texture. The immutable pixel data is shared.
  const tile = new DataTexture(data, tileSize, tileSize);
  tile.wrapS = tile.wrapT = RepeatWrapping;
  tile.repeat.set(9, 9);
  tile.magFilter = LinearFilter;
  tile.minFilter = LinearMipmapLinearFilter;
  tile.generateMipmaps = true;
  tile.anisotropy = anisotropy;
  tile.colorSpace = SRGBColorSpace;
  tile.needsUpdate = true;
  return tile;
}

export function configureSkin(material: MeshStandardMaterial, tissues: Vector2, keys: Record<string, number>) {
  material.onBeforeCompile = shader => {
    shader.uniforms.pelvicTissues = { value: tissues };
    shader.uniforms.pelvicMorphs = { value: [keys.labia, keys.phallus, keys.combinedPelvis] };
    const varyings = `
      varying vec4 vPelvicTint;
      varying vec4 vDetailPosition;
      varying vec3 vDetailNormal;
      varying float vScrotalSkin;
    `;
    shader.vertexShader = varyings + "attribute vec4 _pelvic_tint;\nattribute float _scrotal_skin;\nuniform ivec3 pelvicMorphs;\n" +
      shader.vertexShader.replace("#include <morphtarget_vertex>", `#include <morphtarget_vertex>
        vPelvicTint = _pelvic_tint;
        vScrotalSkin = _scrotal_skin;
        // hm08 metres in its reference frame. Feather across adjacent skin.
        vec3 region = (position - vec3(0.0, -0.045, 0.065)) / vec3(0.085, 0.115, 0.14);
        float coverage = 1.0 - smoothstep(0.76, 1.35, length(region));
        vec3 surface = position;
        vDetailNormal = normal;
        if (coverage > 0.0) {
          // Anchor detail to the chosen anatomical shape through animated
          // changes of frame, abdomen, secondary motion and camera rotation.
          for (int i = 0; i < 3; i++) {
            int key = pelvicMorphs[i];
            float weight = morphTargetInfluences[key];
            if (weight != 0.0) {
              surface += weight * getMorph(gl_VertexID, key, 0).xyz;
              vDetailNormal += weight * getMorph(gl_VertexID, key, 1).xyz;
            }
          }
        }
        vDetailPosition = vec4(surface / 0.052, coverage);
      `);
    shader.fragmentShader = varyings + `
      uniform vec2 pelvicTissues;
      // Value noise and its spatial gradient. Evaluating the gradient at
      // each fragment keeps narrow folds smooth at close range.
      vec4 foldNoise(vec3 pos) {
        vec3 cell = floor(pos);
        vec3 f = fract(pos);
        vec3 df = 6.0*f*(1.0-f);
        f = f*f*(3.0-2.0*f);
        vec4 corners = dot(cell, vec3(1.0, 67.0, 149.0)) + vec4(0.0, 67.0, 149.0, 216.0);
        vec4 low = fract(sin(corners) * 43758.54);
        vec4 stepX = fract(sin(corners + 1.0) * 43758.54) - low;
        vec4 values = low + stepX * f.x;
        vec2 slices = mix(values.xz, values.yw, f.y);
        vec2 slopeX = mix(stepX.xz, stepX.yw, f.y);
        vec3 gradient = df * vec3(mix(slopeX.x, slopeX.y, f.z),
                                  mix(values.y-values.x, values.w-values.z, f.z),
                                  slices.y-slices.x);
        return vec4(mix(slices.x, slices.y, f.z), gradient);
      }
    ` + shader.fragmentShader
      .replace("#include <map_fragment>", `
        vec4 detail = texture2D(bumpMap, vBumpMapUv);
        vec3 atlas = texture2D(map, vMapUv).rgb;
        vec2 uvPixels = vMapUv * vec2(textureSize(map, 0));
        float atlasFootprint = max(length(dFdx(uvPixels)), length(dFdy(uvPixels)));
        vec3 p = vDetailPosition.xyz;
        vec3 dx = dFdx(p), dy = dFdy(p);
        float coverage = vDetailPosition.w;
        if (coverage > 0.0) {
          vec3 weights = abs(vDetailNormal);
          weights *= weights;
          weights *= weights;
          weights /= max(dot(weights, vec3(1.0)), 0.00001);
          vec4 projected = weights.x * textureGrad(bumpMap, p.yz, dx.yz, dy.yz)
                         + weights.y * textureGrad(bumpMap, p.zx, dx.zx, dy.zx)
                         + weights.z * textureGrad(bumpMap, p.xy, dx.xy, dy.xy);
          detail = mix(detail, projected, coverage);
          // Preserve the local skin tone. Replace stretched atlas grain
          // with the projected tile while retaining broad color variation.
          float toneLod = log2(max(12.0, atlasFootprint));
          atlas = mix(atlas, textureLod(map, vMapUv, toneLod).rgb, coverage);
        }
        float labial = mix(vPelvicTint.x, vPelvicTint.z, pelvicTissues.y) * pelvicTissues.x;
        float warmth = clamp(max(labial, vPelvicTint.y * pelvicTissues.y), 0.0, 1.0);
        // Keep inner tissue pigmentation softer than freckled outer skin.
        diffuseColor.rgb *= atlas * mix(detail.rgb, vec3(0.956, 0.947, 0.939), 0.85 * warmth);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.87, 0.56, 0.56), warmth);
      `)
      // The narrow inner walls occlude light from the studio lights and
      // sky. The rim receives the same directional lighting as the glans.
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>
        float lumenVisibility = 1.0 - 0.93 * vPelvicTint.w * pelvicTissues.y;
        reflectedLight.indirectDiffuse *= lumenVisibility;
        reflectedLight.directDiffuse *= lumenVisibility;
        reflectedLight.directSpecular *= lumenVisibility;
      `)
      .replace("#include <normal_fragment_maps>", `
        // Convert height differences to slopes in metres before applying
        // Three's surface-gradient bump. Inner tissue has finer relief.
        vec2 footprint = max(vec2(length(dFdx(vViewPosition)), length(dFdy(vViewPosition))), vec2(0.000001));
        vec2 slope = vec2(dFdx(detail.a), dFdy(detail.a)) * bumpScale * (1.0 - 0.65 * warmth);
        // Shallow, irregular rugae in anatomical coordinates. Fade them
        // out below the pixel footprint to avoid shimmer in full-body view.
        float resolved = 1.0 - smoothstep(0.45, 1.8, 52.0 * max(length(dx), length(dy)));
        float foldMask = vScrotalSkin * pelvicTissues.y * resolved;
        if (foldMask > 0.0) {
          vec3 mm = p * 52.0;
          vec3 domain = mm * vec3(0.19, 0.34, 0.23);
          float bend = 0.14 * mm.x + 0.11 * mm.z;
          domain.y += 0.45 * sin(bend) + 0.20 * domain.x;
          vec4 noise = foldNoise(domain);
          vec3 gradient = noise.yzw * vec3(0.19, 0.34, 0.23);
          gradient.xz += noise.z * (vec2(0.038, 0.0) + 0.45 * cos(bend) * vec2(0.14, 0.11));
          float valley = noise.x - 0.5;
          float t = min(abs(valley) / 0.21, 1.0);
          float relief = foldMask * (0.000055 + 0.42 * bumpScale);
          float derivative = relief * sign(valley) * 6.0*t*(1.0-t) / 0.21;
          slope += 52.0 * derivative * vec2(dot(gradient, dx), dot(gradient, dy));
        }
        normal = perturbNormalArb(-vViewPosition, normal, slope / footprint, faceDirection);
      `);
  };
}
