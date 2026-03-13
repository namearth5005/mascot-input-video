import type { MouthShape } from "@/remotion/types";

const THRESHOLDS = {
  closed: 0.05,
  slightly_open: 0.25,
  open: 0.6,
};

export function amplitudeToMouthShape(amplitude: number): MouthShape {
  if (amplitude < THRESHOLDS.closed) return "closed";
  if (amplitude < THRESHOLDS.slightly_open) return "slightly_open";
  if (amplitude < THRESHOLDS.open) return "open";
  return "wide_open";
}

export function smoothAmplitudes(
  amplitudes: number[],
  windowSize: number = 3
): number[] {
  const smoothed: number[] = [];
  const half = Math.floor(windowSize / 2);

  for (let i = 0; i < amplitudes.length; i++) {
    let sum = 0;
    let count = 0;

    for (let j = i - half; j <= i + half; j++) {
      if (j >= 0 && j < amplitudes.length) {
        sum += amplitudes[j];
        count++;
      }
    }

    smoothed.push(sum / count);
  }

  return smoothed;
}
