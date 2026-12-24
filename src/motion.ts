/** Motion constants shared by the whole site: one signature curve, three durations. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN = [0.5, 0, 0.75, 0] as const;
export const QUICK = 0.25;
export const STANDARD = 0.6;
export const SLOW = 1.1;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
