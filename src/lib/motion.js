/** Soft easing curve for entrances */
export const softEase = [0.22, 1, 0.36, 1];

/**
 * @param {number} duration
 * @returns {{ duration: number; ease: number[] }}
 */
export function softTransition(duration = 0.55) {
  return { duration, ease: softEase };
}
