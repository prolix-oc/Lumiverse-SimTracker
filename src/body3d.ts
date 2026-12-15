// Deferred 3D body-viewer entry. Built as a self-contained bundle to
// dist/body3d.js, seeded into Spindle storage by spindle.json, and imported at
// runtime only when a tracker actually renders the 3D body card.
export {
  bindBodyView,
  configureBodyModelLoader,
  disposeBodyViews,
  releaseBodyView,
} from "./pulseBodyView";
