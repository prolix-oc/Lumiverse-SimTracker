export type { BodyState } from "./pulseBodyTypes";

export interface Body3dModule {
  bindBodyView(host: Element): void;
  releaseBodyView(host: Element | null): void;
  disposeBodyViews(): void;
  configureBodyModelLoader(loader: () => Promise<Uint8Array>): void;
}

export type Body3dModuleLoader = () => Promise<Body3dModule>;
export type BodyModelLoader = () => Promise<Uint8Array>;

let moduleLoader: Body3dModuleLoader | null = null;
let modelLoader: BodyModelLoader | null = null;
let modulePromise: Promise<Body3dModule> | null = null;
let loadedModule: Body3dModule | null = null;
let active = false;

export function configureBody3d(options: {
  moduleLoader: Body3dModuleLoader;
  modelLoader: BodyModelLoader;
}): void {
  moduleLoader = options.moduleLoader;
  modelLoader = options.modelLoader;
  modulePromise = null;
  loadedModule = null;
  active = true;
}

function hasBodyCard(host: Element): boolean {
  const root = host.querySelector<HTMLElement>(".pt-body-card");
  return Boolean(
    root?.querySelector(".pt-body-stage")
      && root.querySelector("select option")
      && root.querySelector("[data-body-view]"),
  );
}

function loadModule(): Promise<Body3dModule> {
  if (loadedModule) return Promise.resolve(loadedModule);
  if (!moduleLoader) return Promise.reject(new Error("3D module loader is not configured"));
  if (!modulePromise) {
    const loader = moduleLoader;
    modulePromise = loader().then((mod) => {
      if (!active) {
        try { mod.disposeBodyViews(); } catch { /* ignore */ }
        throw new Error("SimTracker frontend was disposed before 3D module loaded");
      }
      if (modelLoader) mod.configureBodyModelLoader(modelLoader);
      loadedModule = mod;
      return mod;
    }).catch((error) => {
      modulePromise = null;
      throw error;
    });
  }
  return modulePromise;
}

export function bindBodyView(host: Element): void {
  if (!hasBodyCard(host)) {
    loadedModule?.releaseBodyView(host);
    return;
  }
  if (!moduleLoader || !modelLoader) return;
  const target = host;
  void loadModule().then((mod) => {
    if (!active || !target.isConnected) return;
    mod.bindBodyView(target);
  }).catch((error) => {
    const root = target.querySelector<HTMLElement>(".pt-body-card");
    const status = root?.querySelector<HTMLElement>('[role="status"]');
    if (status) status.textContent = "3D view unavailable";
    console.warn("[SimTracker] Failed to load 3D body view", error);
  });
}

export function releaseBodyView(host: Element | null): void {
  if (!host) return;
  loadedModule?.releaseBodyView(host);
}

export function disposeBodyViews(): void {
  active = false;
  try { loadedModule?.disposeBodyViews(); } catch { /* ignore */ }
  loadedModule = null;
  modulePromise = null;
}

export function resetBody3d(): void {
  disposeBodyViews();
  moduleLoader = null;
  modelLoader = null;
}
