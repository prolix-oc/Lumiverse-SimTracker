// Kept free of three.js imports so the frontend entry bundle can compute the
// idle seed without pulling the 3D renderer graph into every page load.
export function standingSeed(messageId: string | null, name: string) {
  let hash = 2166136261;
  const key = JSON.stringify([messageId, name]);
  for (let i = 0; i < key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
  return hash >>> 0;
}
