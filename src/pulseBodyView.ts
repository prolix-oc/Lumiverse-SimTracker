import {
  AmbientLight, BufferGeometry, CircleGeometry, Color, DataTexture, DirectionalLight, Group,
  HemisphereLight, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, OrthographicCamera, Raycaster, RingGeometry, Scene,
  SkinnedMesh, Vector2, Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as cloneRig } from "three/addons/utils/SkeletonUtils.js";
import { StandingRig, standingIdle } from "./pulseStandingIdle";
import { standingSeed } from "./pulseStandingSeed";
import { PelvicMotion, type PelvicPart } from "./pulsePelvicMotion";
import { configureSkin, makeSkinDetail } from "./pulseSkin";
import { TissueLobe, type SurfaceFace } from "./pulseTissueMotion";
import { LABIAL_SPRING, TissueSpring } from "./pulseSprings";
import type { BodyState } from "./pulseBodyTypes";

const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
let bodyModelLoader: (() => Promise<Uint8Array>) | null = null;
export function configureBodyModelLoader(loader: () => Promise<Uint8Array>): void {
  bodyModelLoader = loader;
}
let baseModel: Promise<Group> | undefined;
function loadBody(): Promise<Group> {
  if (!baseModel) {
    baseModel = (async () => {
      if (!bodyModelLoader) throw new Error("Pulse body model loader is not configured");
      const data = await bodyModelLoader();
      const compressed = new Uint8Array(data.byteLength);
      compressed.set(data);
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("gzip"));
      const gltf = await new GLTFLoader().parseAsync(await new Response(stream).arrayBuffer(), "");
      gltf.scene.animations = gltf.animations;
      return gltf.scene;
    })().catch(error => { baseModel = undefined; throw error; });
  }
  return baseModel;
}

type Pick = { kind: "pendulum"; part: PelvicPart }
  | { kind: "lobe"; near: TissueLobe; far: TissueLobe; strength: number }
  | { kind: "labia" };

class BodyView {
  private renderer?: WebGLRenderer;
  private scene = new Scene();
  private camera = new OrthographicCamera(-1, 1, 1, -1, .01, 20);
  private cameraOffset = new Vector3();
  private body = new Group();
  private meshes: Mesh[] = [];
  private skin = new MeshStandardMaterial();
  private stageMaterials: MeshBasicMaterial[] = [];
  private stageGeometry: BufferGeometry[] = [];
  private map?: DataTexture;
  private texture?: BodyState["texture"];
  private tone = new Color();
  private pelvicTissues = new Vector2();
  private target?: BodyState;
  private current?: BodyState;
  private selectedName?: string;
  private stage?: HTMLElement;
  private select?: HTMLSelectElement;
  private button?: HTMLButtonElement;
  private root?: HTMLElement;
  private uiEvents?: AbortController;
  private canvasEvents?: AbortController;
  private resize?: ResizeObserver;
  private observer: IntersectionObserver;
  private reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  private visible = false;
  private failed = false;
  private frame = 0;
  private last = 0;
  private yaw = .18;
  private pitch = 0;
  private framing: "body" | "torso" | "pelvis" = "body";
  private pelvic?: PelvicMotion;
  private standing?: StandingRig;
  private paused = false;
  private idleButton?: HTMLButtonElement;
  private drag?: {
    id: number; x: number; y: number; travel: number; pick?: Pick;
    move?: (offset: Vector3) => void; origin?: Vector3;
  };
  private labialSpring = new TissueSpring(LABIAL_SPRING);
  private lobes = [new TissueLobe("chest", "Left"), new TissueLobe("chest", "Right"),
                   new TissueLobe("hip", "Left"), new TissueLobe("hip", "Right")];

  constructor(private host: Element) {
    this.observer = new IntersectionObserver(entries => {
      if (!host.isConnected) { releaseBodyView(host); return; }
      this.visible = entries.some(entry => entry.target === this.stage && entry.isIntersecting);
      if (this.visible) this.wake();
      else this.stop();
    });
    this.reduced.addEventListener("change", this.onMotionPreference);
    document.addEventListener("visibilitychange", this.onVisibility);
    this.scene.add(this.body, new HemisphereLight(0xfff5e8, 0x879897, 1.55), new AmbientLight(0xffffff, .25));
    for (const [x, y, z, color, intensity] of [
      [-3, 4, 4, 0xffe7d7, 2.1], [2, 2, -3, 0xb9e6d5, 2.9],
    ]) {
      const light = new DirectionalLight(color, intensity);
      light.position.set(x, y, z);
      this.scene.add(light);
    }
    for (const [geometry, color, height] of [
      [new CircleGeometry(.7, 80), 0x34443f, -.819],
      [new RingGeometry(.671, .676, 80), 0x667d71, -.8185],
    ] as const) {
      const material = new MeshBasicMaterial({color});
      this.stageGeometry.push(geometry);
      this.stageMaterials.push(material);
      const disc = new Mesh(geometry, material);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = height;
      this.scene.add(disc);
    }
  }

  bind(root: HTMLElement) {
    if (root === this.root) return;
    this.uiEvents?.abort();
    this.observer.disconnect();
    this.resize?.disconnect();
    this.root = root;
    this.stage = root.querySelector<HTMLElement>(".pt-body-stage")!;
    this.select = root.querySelector("select")!;
    this.button = root.querySelector<HTMLButtonElement>("[data-body-view]")!;
    this.uiEvents = new AbortController();
    const options = { signal: this.uiEvents.signal };
    const previousIndex = Array.from(this.select.options).findIndex(o => o.text === this.selectedName);
    if (previousIndex >= 0) this.select.selectedIndex = previousIndex;
    this.select.addEventListener("change", () => this.selectCharacter(), options);
    this.idleButton = root.querySelector<HTMLButtonElement>("[data-body-idle]") ?? undefined;
    this.idleButton?.addEventListener("click", () => {
      this.paused = !this.paused;
      this.updateIdleControl();
      this.wake();
    }, options);
    this.button.textContent = this.nextViewLabel();
    this.button.addEventListener("click", () => {
      this.framing = this.framing === "body" ? "torso" : this.framing === "torso" ? "pelvis" : "body";
      this.button!.textContent = this.nextViewLabel();
      this.wake();
    }, options);
    if (this.renderer && !this.failed) this.stage.append(this.renderer.domElement);
    this.selectCharacter();
    this.status(this.failed ? "3D view unavailable on this device." : this.meshes.length ? "" : "Loading body…");
    this.resize = new ResizeObserver(this.wake);
    this.resize.observe(this.stage);
    this.observer.observe(this.stage);
  }

  private nextViewLabel() {
    return { body: "Torso view", torso: "Pelvis view", pelvis: "Full body" }[this.framing];
  }

  private selectCharacter() {
    const option = this.select!.selectedOptions[0];
    if (!option) return;
    this.root!.querySelectorAll<HTMLElement>(".pt-body-info").forEach((info, i) => {
      info.hidden = i !== this.select!.selectedIndex;
    });
    // An imported template may contain a partial or edited data attribute.
    const readState = (raw?: string): BodyState | undefined => {
      try {
        const s = JSON.parse(raw || "");
        if (![s.frame, s.chest, s.abdomen, s.mass].every(Number.isFinite) || !/^#[0-9a-f]{6}$/i.test(s.skin)) return;
        return { labia: s.labia === true, phallus: s.phallus === true, frame: clamp(s.frame, 0, 1), chest: clamp(s.chest, -1, 1.18), abdomen: clamp(s.abdomen, 0, 1.2),
          idleSeed: Number.isInteger(s.idleSeed) ? s.idleSeed >>> 0 : standingSeed(null, option.text),
          mass: clamp(s.mass, .65, 1.65), sacMass: Number.isFinite(s.sacMass) ? clamp(s.sacMass, .85, 1.5) : .85, skin: s.skin,
          texture: s.texture === "smooth" || s.texture === "freckled" ? s.texture : "natural" };
      } catch { return; }
    };
    const next = readState(option.dataset.body);
    if (!next) return;
    if (this.selectedName !== option.text || !this.current) {
      this.current = readState(option.dataset.previous) || { ...next };
      this.skin.color.set(this.current.skin);
      this.resetMotion();
    }
    if (this.target && (next.phallus !== this.target.phallus || next.labia !== this.target.labia)) {
      this.resetMotion();
    }
    this.selectedName = option.text;
    this.target = next;
    this.updateIdleControl();
    this.pelvicTissues.set(Number(next.labia), Number(next.phallus));
    this.tone.set(next.skin);
    if (this.texture !== next.texture && this.renderer) this.applyTexture();
    this.wake();
  }

  private applyTexture() {
    const style = this.target!.texture;
    this.map?.dispose();
    this.map = makeSkinDetail(style, Math.max(1, Math.min(4, this.renderer!.capabilities.getMaxAnisotropy())));
    this.texture = style;
    this.skin.bumpMap = this.map;
    this.skin.bumpScale = style === "smooth" ? .000035 : .00016;
    this.skin.roughness = style === "smooth" ? .51 : .72;
    this.skin.needsUpdate = true;
  }

  private status(message: string) {
    const status = this.stage?.querySelector<HTMLElement>('[role="status"]');
    if (status) status.textContent = message;
    if (this.button) this.button.disabled = !!message;
    if (this.idleButton) this.idleButton.disabled = !!message;
    const hint = this.stage?.querySelector("small");
    if (hint) hint.hidden = !!message;
  }

  private onVisibility = () => { if (document.hidden) this.stop(); else this.wake(); };
  private onMotionPreference = () => { this.resetMotion(); this.updateIdleControl(); this.wake(); };

  private updateIdleControl() {
    if (!this.target) return;
    const idle = standingIdle(this.target.frame);
    if (this.root) this.root.dataset.idlePose = idle;
    if (this.idleButton) {
      this.idleButton.textContent = this.paused ? "Resume idle" : "Pause idle";
      this.idleButton.title = idle;
      this.idleButton.hidden = this.reduced.matches;
    }
  }

  private pointer(x: number, y: number) {
    const bounds = this.renderer!.domElement.getBoundingClientRect();
    return new Vector2((x - bounds.left) / bounds.width * 2 - 1, 1 - (y - bounds.top) / bounds.height * 2);
  }

  private pointerInBody(x: number, y: number) {
    const p = this.pointer(x, y);
    const pick = this.drag?.pick;
    return this.standing!.localPointer(new Vector3(p.x, p.y, 0).unproject(this.camera),
      pick?.kind === "lobe" && pick.near.region === "chest");
  }

  private hitAt(x: number, y: number) {
    if (this.reduced.matches || !this.pelvic) return;
    const ray = new Raycaster();
    ray.setFromCamera(this.pointer(x, y), this.camera);
    return ray.intersectObject(this.pelvic.surface, false)[0]?.face ?? undefined;
  }

  private pick(hit: SurfaceFace): Pick | undefined {
    const { a, b, c } = hit;
    const surface = this.pelvic!.surface;
    const part = this.target!.phallus && this.pelvic!.hitPart(a, b, c);
    if (part) return { kind: "pendulum", part };
    if (this.target!.labia) {
      const key = this.target!.phallus ? "combinedLabialRecoil" : "labialRecoil";
      const offsets = surface.geometry.morphAttributes.position![surface.morphTargetDictionary![key]];
      if (Math.max(offsets.getX(a), offsets.getX(b), offsets.getX(c)) > .00015) return { kind: "labia" };
    }
    for (let i = 0; i < this.lobes.length; i++) {
      const near = this.lobes[i], coverage = near.coverage(surface, hit);
      if (coverage > .035) return { kind: "lobe", near, far: this.lobes[i + (near.side === "Left" ? 1 : -1)],
        strength: Math.min(1, 1.5 * coverage) };
    }
  }

  private nudge(pick: Pick) {
    if (this.reduced.matches) return;
    if (pick.kind === "pendulum") {
      const shaft = pick.part === "shaft";
      this.pelvic![pick.part].impulse(shaft ? 2.4 : -1.8, shaft ? 1.1 : .7);
    } else if (pick.kind === "lobe") {
      const impulse = -6 * pick.strength;
      pick.near.lift.impulse(impulse, impulse * .9);
      pick.far.lift.impulse(impulse * .28, impulse * .2);
    } else this.labialSpring.impulse(6);
    this.wake();
  }

  private init() {
    const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    this.renderer = renderer;
    this.applyTexture();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Body view. Use arrow keys to rotate.");
    this.stage!.append(canvas);
    this.canvasEvents = new AbortController();
    const events = { signal: this.canvasEvents.signal };
    const rotate = (dx: number, dy: number) => {
      this.yaw += dx;
      const pitch = clamp(this.pitch + dy, -.24, .3);
      dy = pitch - this.pitch;
      this.pitch = pitch;
      if (!this.reduced.matches) {
        for (const lobe of this.lobes) lobe.turn(dx, dy);
        if (this.target?.phallus) {
          this.pelvic?.shaft.impulse(-dx * 5, dy * 4);
          this.pelvic?.sac.impulse(-dx * 3, dy * 2.5);
        }
        if (this.target?.labia) this.labialSpring.impulse(-dx * 4 + dy * 2);
      }
      this.wake();
    };
    canvas.addEventListener("keydown", event => {
      const delta = { ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08] }[event.key];
      if (delta) { event.preventDefault(); rotate(delta[0], delta[1]); }
    }, events);
    canvas.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      const hit = this.hitAt(e.clientX, e.clientY);
      const pick = hit && this.pick(hit);
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, travel: 0, pick };
      if (pick?.kind === "pendulum") {
        const joint = this.pelvic![pick.part], start = joint.angle.clone();
        this.drag.move = offset => joint.grab(offset, start);
      } else if (pick?.kind === "lobe" && pick.strength > .15) {
        const near = pick.near.displacement(), far = pick.far.displacement();
        this.drag.move = offset => {
          pick.near.hold(near, offset, pick.strength);
          pick.far.hold(far, offset, pick.strength * .28);
        };
      }
      if (this.drag.move) this.drag.origin = this.pointerInBody(e.clientX, e.clientY);
    }, events);
    canvas.addEventListener("pointermove", e => {
      if (this.drag?.id !== e.pointerId) return;
      this.drag.travel += Math.hypot(e.clientX - this.drag.x, e.clientY - this.drag.y);
      if (this.drag.move) {
        this.drag.move(this.pointerInBody(e.clientX, e.clientY).sub(this.drag.origin!));
        this.wake();
      } else rotate((e.clientX - this.drag.x) * .012, (e.clientY - this.drag.y) * .005);
      this.drag.x = e.clientX;
      this.drag.y = e.clientY;
    }, events);
    canvas.addEventListener("pointerup", e => {
      if (this.drag?.id !== e.pointerId) return;
      const tap = this.drag.travel < 5 && this.drag.pick;
      this.endDrag();
      if (tap) this.nudge(tap);
    }, events);
    canvas.addEventListener("lostpointercapture", () => this.endDrag(), events);
    canvas.addEventListener("webglcontextlost", e => {
      e.preventDefault();
      this.stop();
      // Drop cached handles while their old context is still lost. Three
      // uploads these objects again after its context-restored handler runs.
      this.releaseGpuResources();
      this.status("Restoring 3D view…");
    }, events);
    canvas.addEventListener("webglcontextrestored", () => { this.status(""); this.wake(); }, events);
    void loadBody().then(base => {
      if (renderer !== this.renderer) return;
      const model = cloneRig(base);
      model.traverse(node => {
        if (!(node instanceof Mesh)) return;
        // Each canvas owns its GPU buffers and disposal listeners. The
        // immutable vertex arrays and decoded atlas stay shared across views.
        const source = node.geometry;
        const geometry = new BufferGeometry();
        geometry.setIndex(source.index);
        geometry.attributes = { ...source.attributes };
        geometry.morphAttributes = { ...source.morphAttributes };
        geometry.morphTargetsRelative = source.morphTargetsRelative;
        node.geometry = geometry;
        const m = node.material as MeshStandardMaterial;
        if (m.name === "skin") {
          this.skin.map = m.map!.clone();
          this.skin.map.anisotropy = this.map!.anisotropy;
          configureSkin(this.skin, this.pelvicTissues, node.morphTargetDictionary!);
          node.material = this.skin;
          this.pelvic = new PelvicMotion(node as SkinnedMesh);
          this.standing = new StandingRig(node as SkinnedMesh, base.animations);
        } else {
          node.material = m.clone();
          node.material.color.set(m.name === "iris" ? 0x403e34 : 0xdbd7c6);
          node.material.roughness = .42;
        }
        this.meshes.push(node);
      });
      this.body.add(model);
      this.status("");
      this.wake();
    }).catch(error => { if (renderer === this.renderer) this.fail(error); });
  }

  private fail(error: unknown) {
    console.warn("[Pulse Thread 3D] Unable to render body", error);
    this.failed = true;
    this.stop();
    this.renderer?.domElement.remove();
    this.status("3D view unavailable on this device.");
  }

  private wake = () => {
    if (!this.visible || document.hidden || !this.target || this.failed || this.frame) return;
    this.frame = requestAnimationFrame(this.draw);
  };

  private draw = (now: number) => {
    this.frame = 0;
    if (!this.host.isConnected) { releaseBodyView(this.host); return; }
    try {
      if (!this.renderer) this.init();
      if (!this.meshes.length || this.renderer!.getContext().isContextLost()) return;
      const elapsed = this.last ? Math.max(0, (now - this.last) / 1000) : 1 / 60;
      const dt = Math.min(elapsed, 1 / 15);
      this.last = now;
      const target = this.target!, current = this.current!;
      const mix = this.reduced.matches ? 1 : 1 - Math.exp(-dt * 8);
      let moving = false;
      for (const key of ["frame", "chest", "abdomen"] as const) {
        const diff = target[key] - current[key];
        if (Math.abs(diff) < .001 || this.reduced.matches) current[key] = target[key];
        else {
          current[key] += diff * mix;
          moving = true;
          if (key === "chest") {
            for (const lobe of this.lobes) if (lobe.region === "chest") lobe.lift.impulse(-diff * mix * 2);
          } else if (key === "frame") {
            for (const lobe of this.lobes) if (lobe.region === "hip") lobe.lift.impulse(diff * mix * 2);
          }
        }
      }
      this.skin.color.lerp(this.tone, mix);
      const colorDiff = Math.abs(this.skin.color.r - this.tone.r) + Math.abs(this.skin.color.g - this.tone.g) + Math.abs(this.skin.color.b - this.tone.b);
      if (colorDiff < .001) this.skin.color.copy(this.tone);
      else moving = true;
      for (const lobe of this.lobes) {
        if (this.reduced.matches) lobe.reset();
        else moving = lobe.advance(dt, lobe.region === "chest" ? target.mass : 1.08) || moving;
      }
      if (this.reduced.matches || !target.labia) this.labialSpring.reset();
      else moving = this.labialSpring.advance(dt, .85) || moving;
      for (const mesh of this.meshes) {
        const keys = mesh.morphTargetDictionary!, w = mesh.morphTargetInfluences!;
        w[keys.labia] = this.pelvicTissues.x;
        w[keys.phallus] = this.pelvicTissues.y;
        w[keys.combinedPelvis] = Number(target.labia && target.phallus);
        w[keys.frame] = current.frame;
        w[keys.smallChest] = Math.max(0, -current.chest);
        w[keys.fullChest] = Math.max(0, current.chest);
        w[keys.abdomen] = current.abdomen;
        w[keys.labialRecoil] = target.labia && !target.phallus ? this.labialSpring.position : 0;
        w[keys.combinedLabialRecoil] = target.labia && target.phallus ? this.labialSpring.position : 0;
        for (const lobe of this.lobes) lobe.write(mesh);
      }
      const playing = !this.reduced.matches && !this.paused && !this.drag;
      this.standing?.apply(current.frame, target.frame, target.idleSeed!, playing ? elapsed : 0);
      if (playing && this.standing) {
        for (const lobe of this.lobes) {
          const chest = lobe.region === "chest";
          const dv = (chest ? this.standing.chest : this.standing.hips).impulse;
          lobe.sway.impulse(dv.x / .014);
          lobe.lift.impulse(dv.y / .018, dv.z / (chest ? .019 : -.022));
        }
        if (target.phallus && this.pelvic) {
          const dv = this.standing.hips.impulse;
          this.pelvic.shaft.impulse(dv.x/.085, dv.z/.085);
          this.pelvic.sac.impulse(dv.x/.065, dv.z/.065);
        }
      }
      if (this.pelvic) {
        if (this.reduced.matches || !target.phallus) this.pelvic.reset();
        else moving = this.pelvic.advance(dt, target.sacMass) || moving;
      }
      this.body.rotation.y = this.yaw;
      const width = this.stage!.clientWidth, height = this.stage!.clientHeight;
      if (!width || !height) { this.stop(); return; }
      const canvas = this.renderer!.domElement;
      const ratio = this.renderer!.getPixelRatio();
      if (canvas.width !== Math.floor(width * ratio) || canvas.height !== Math.floor(height * ratio)) {
        this.renderer!.setSize(width, height, false);
      }
      const aspect = width / height;
      const pelvic = this.framing === "pelvis";
      const torso = this.framing === "torso";
      const half = pelvic ? Math.max(.145, .19 / aspect) : Math.max(torso ? .48 : .91, .59 / aspect);
      const center = pelvic ? -.055 : torso ? .31 : -.025;
      this.cameraOffset.set(0, 0, 0);
      if ((pelvic || torso) && this.standing) {
        this.standing.pelvisTravel(this.cameraOffset, current.frame).applyQuaternion(this.body.quaternion);
      }
      Object.assign(this.camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half });
      this.camera.position.set(0, center + (pelvic ? -.95 : .16) + this.pitch * (pelvic ? 8 : 3), 3.1).add(this.cameraOffset);
      this.camera.lookAt(this.cameraOffset.x, center + this.cameraOffset.y, .08 + this.cameraOffset.z);
      this.camera.updateProjectionMatrix();
      this.renderer!.render(this.scene, this.camera);
      if (playing || moving) this.wake();
      else this.last = 0;
    } catch (error) { this.fail(error); }
  };

  private endDrag() {
    if (!this.drag) return;
    if (this.drag.move) {
      const pick = this.drag.pick!;
      if (pick.kind === "pendulum") this.pelvic![pick.part].release();
      if (pick.kind === "lobe") { pick.near.release(); pick.far.release(); }
    }
    this.drag = undefined;
    this.wake();
  }

  private resetMotion() {
    this.drag = undefined;
    this.pelvic?.reset();
    this.labialSpring.reset();
    for (const lobe of this.lobes) lobe.reset();
  }

  private stop() {
    cancelAnimationFrame(this.frame);
    this.frame = this.last = 0;
    this.standing?.suspend();
    this.resetMotion();
  }

  private releaseGpuResources() {
    for (const mesh of this.meshes) {
      mesh.geometry.dispose();
      if (mesh instanceof SkinnedMesh) mesh.skeleton.dispose();
      if (mesh.material !== this.skin) (mesh.material as MeshStandardMaterial).dispose();
    }
    this.skin.map?.dispose();
    this.map?.dispose();
    this.skin.dispose();
    for (const resource of [...this.stageGeometry, ...this.stageMaterials]) resource.dispose();
  }

  dispose() {
    this.stop();
    this.observer.disconnect();
    this.resize?.disconnect();
    this.uiEvents?.abort();
    this.canvasEvents?.abort();
    this.reduced.removeEventListener("change", this.onMotionPreference);
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.releaseGpuResources();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer?.domElement.remove();
    this.renderer = undefined;
  }
}

const views = new Map<Element, BodyView>();
export function bindBodyView(host: Element) {
  const root = host.querySelector<HTMLElement>(".pt-body-card");
  if (!root?.querySelector(".pt-body-stage") || !root.querySelector("select option") || !root.querySelector("[data-body-view]")) {
    releaseBodyView(host);
    return;
  }
  let view = views.get(host);
  if (!view) {
    view = new BodyView(host);
    views.set(host, view);
  }
  view.bind(root);
}

export function releaseBodyView(host: Element | null) {
  if (!host) return;
  views.get(host)?.dispose();
  views.delete(host);
}

export function disposeBodyViews() {
  for (const view of views.values()) view.dispose();
  views.clear();
  void baseModel?.then(model => {
    model.traverse(node => {
      if (!(node instanceof Mesh)) return;
      node.geometry.dispose();
      const material = node.material as MeshStandardMaterial;
      material.map?.dispose();
      const bitmap = material.map?.image;
      if (typeof ImageBitmap !== "undefined" && bitmap instanceof ImageBitmap) bitmap.close();
      material.dispose();
    });
  }).catch(() => {});
  baseModel = undefined;
}
