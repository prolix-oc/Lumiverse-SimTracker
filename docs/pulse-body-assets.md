# Pulse Thread 3D assets

The model combines the MakeHuman hm08 body and eye geometry with the adult frame, cup-size, and pregnancy targets from revision `a8bc2d54ff0ac92e78ff71431b1023eda42bf482`. The detail atlas comes from the `young_caucasian_female` system skin. Both the geometry and the skin are CC0. The extension neutralizes the atlas for tinting and adds local displacement targets for secondary motion. [MakeHuman mesh and targets](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data) · [System asset pack](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) · [Asset license](https://www.makehumancommunity.org/about/license.html)

The external genital shapes are modeled specifically for Pulse Thread in `scripts/pulse_pelvis.py`. The exporter replaces a patch of hm08 quads with a denser surface welded around the original perimeter. The labial folds and hood follow the curved pelvic midline between the legs. The penile shape includes an elongated urethral opening with a rim and recessed inner walls. A shared strip of skin forms the penoscrotal junction between the underside of the shaft and the front of the scrotum. A corrective shape places the folds behind the scrotum in the combined configuration.

Breast and glute motion uses separate left and right lift, lateral sway, and depth targets. The depth spring responds to bulk acceleration, so the surface recoils after release. Two weighted joint chains drive the shaft and scrotum. Each frame, the rig reads three ring centers from the morphed surface, advances coupled gravity pendulums, and solves two-link inverse kinematics with fixed segment lengths. Joint weights fade to zero at the attachments. Small inner-thigh corrections provide clearance during a swing. The labial folds use a separate local displacement for each anatomical configuration.

The skin material takes broad pelvic coloration from the shared body atlas. It projects fine detail onto each anatomical shape at a 52 mm repeat and blends back into the UV-mapped skin across the groin. Pigment and pore height occupy separate channels of a mipmapped tile. A scrotal skin mask adds shallow folds over the two asymmetric lower contours and fades them into the attachment. Frame and abdomen changes, secondary motion, and camera rotation preserve the placement of that detail.

The standing motions come from the supplied Reallusion ActorCore Blender exports. Archive `391107` contains `idle-378963.fbx` (female, 920 samples) and `402017` contains `relax-378947.fbx` (male, 1,061 samples). The exporter retargets both takes at 60 samples per second using the hm08 joint landmarks and the FBX bind poses. A two-link leg solve preserves the captured foot placements at the tracker’s proportions. The hands and fingers follow the capture, and chest and pelvis acceleration feed the secondary-motion springs.

The Bun build compiles the 3D viewer into a separate `dist/body3d.js` bundle, and `spindle.json` seeds that bundle plus the gzipped model (`src/assets/pulse-body.glb.gz`) into Spindle storage. The frontend requests the module and model from the backend only when a Pulse Thread 3D body card is rendered, keeping Three.js and the base64 model out of the always-loaded frontend bundle. To regenerate the asset, install the project’s Bun dependencies and run the following with Python 3 and ImageMagick installed.

```sh
python3 scripts/pack-pulse-body.py /path/to/makehuman/makehuman/data /path/to/makehuman_system_assets_cc0.zip /path/to/Actorcore-Blender-1209-391107.zip /path/to/Actorcore-Blender-1209-402017.zip
bun run build
```

## Three.js license

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
