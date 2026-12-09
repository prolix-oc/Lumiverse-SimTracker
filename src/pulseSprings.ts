// Pulse Thread's translational tissue presets, in seconds-based spring units.
export const CHEST_SPRING = { stiffness: 98, damping: 2.55, strainStiff: 0.48, waveGain: .96, waveStiff: 186, waveDamp: 3.3 };
export const HIP_SPRING = { stiffness: 94, damping: 2.48, strainStiff: 0.46, waveGain: 1.02, waveStiff: 178, waveDamp: 3.2 };

export function springMassScales(mass: number) {
  return { stiffness: mass ** -0.72, damping: mass ** -0.34 };
}

export function strainStiffness(k: number, gain: number, normalizedRadiusSquared: number): number {
  return k * (1 + gain * Math.min(2, normalizedRadiusSquared));
}

// Angular tissue support complements the length-dependent gravitational torque.
export const SHAFT_SWING = { rotStiffness: 138, rotDamping: 3.2 };
export const SAC_SWING = { rotStiffness: 82, rotDamping: 2.6 };
export const LABIAL_SPRING = { stiffness: 162, damping: 4.4, strainStiff: .80 };

export class TissueSpring {
  position = 0;
  speed = 0;
  recoil = 0;
  private recoilSpeed = 0;
  private target?: number;
  private depthTarget = 0;

  constructor(private preset: typeof LABIAL_SPRING, private wave?: typeof CHEST_SPRING) {}

  impulse(speed: number, depth = 0) {
    this.speed = Math.max(-8, Math.min(8, this.speed + speed));
    this.recoilSpeed = Math.max(-8, Math.min(8, this.recoilSpeed + depth));
  }

  hold(position: number, depth = 0) {
    this.target = Math.max(-1, Math.min(1, position));
    this.depthTarget = Math.max(-1, Math.min(1, depth));
  }

  release() { this.target = undefined; this.depthTarget = 0; }

  advance(dt: number, mass: number) {
    const scale = springMassScales(mass);
    const steps = Math.max(1, Math.ceil(dt * 120));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const k = strainStiffness(this.preset.stiffness * scale.stiffness, this.preset.strainStiff, this.position ** 2);
      const acceleration = this.target === undefined
        ? -k * this.position - this.speed * this.preset.damping * scale.damping * 2.4
        : 950 * (this.target - this.position) - 50 * this.speed;
      this.speed += acceleration * h;
      this.position = Math.max(-1, Math.min(1, this.position + this.speed * h));
      if (this.wave) {
        const restoring = this.wave.waveStiff * scale.stiffness * this.recoil;
        const damping = 2.3 * this.wave.waveDamp * scale.damping * this.recoilSpeed;
        const depthAcceleration = this.target === undefined
          ? -restoring - damping - this.wave.waveGain * .5 * acceleration
          : 950 * (this.depthTarget - this.recoil) - 50 * this.recoilSpeed;
        this.recoilSpeed += depthAcceleration * h;
        this.recoil = Math.max(-1, Math.min(1, this.recoil + this.recoilSpeed * h));
      }
    }
    if (Math.max(Math.abs(this.position - (this.target ?? 0)), Math.abs(this.recoil - this.depthTarget)) < .001 &&
        Math.max(Math.abs(this.speed), Math.abs(this.recoilSpeed)) < .012) {
      this.position = this.target ?? 0;
      this.recoil = this.depthTarget;
      this.speed = this.recoilSpeed = 0;
      return false;
    }
    return true;
  }

  reset() {
    this.release();
    this.position = this.speed = this.recoil = this.recoilSpeed = 0;
  }
}
