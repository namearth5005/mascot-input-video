import type { FrameData } from "@/remotion/types";
import { smoothAmplitudes, amplitudeToMouthShape } from "./mouth-shape-mapper";
import { computeExpressions } from "./expression-engine";

export function generateFrameData(
  amplitudes: number[],
  fps: number
): FrameData[] {
  const smoothed = smoothAmplitudes(amplitudes, 3);
  const expressions = computeExpressions(smoothed);

  return smoothed.map((amplitude, i) => ({
    frame: i,
    amplitude,
    mouthShape: amplitudeToMouthShape(amplitude),
    expression: expressions[i],
  }));
}
