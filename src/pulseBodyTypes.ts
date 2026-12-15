export type BodySkinTexture = "natural" | "smooth" | "freckled";

export interface BodyState {
  labia: boolean;
  phallus: boolean;
  frame: number;
  chest: number;
  abdomen: number;
  mass: number;
  sacMass: number;
  idleSeed?: number;
  skin: string;
  texture: BodySkinTexture;
}
