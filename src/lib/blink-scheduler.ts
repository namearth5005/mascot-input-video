import { random } from "remotion";

const BLINK_DURATION = 6;
const BLINK_INTERVAL_MIN = 90;
const BLINK_INTERVAL_MAX = 210;

export type BlinkSchedule = {
  blinkFrames: number[];
  isBlinking: (frame: number) => boolean;
};

export function createBlinkSchedule(
  totalFrames: number,
  seed: string = "mascot"
): BlinkSchedule {
  const blinkFrames: number[] = [];
  let nextBlink = 0;

  for (let i = 0; nextBlink < totalFrames; i++) {
    const interval =
      BLINK_INTERVAL_MIN +
      random(`${seed}-blink-interval-${i}`) *
        (BLINK_INTERVAL_MAX - BLINK_INTERVAL_MIN);
    nextBlink += Math.round(interval);

    if (nextBlink < totalFrames) {
      blinkFrames.push(nextBlink);
    }
  }

  function isBlinking(frame: number): boolean {
    for (const blinkFrame of blinkFrames) {
      if (frame >= blinkFrame && frame < blinkFrame + BLINK_DURATION) {
        return true;
      }
      if (blinkFrame > frame) {
        break;
      }
    }
    return false;
  }

  return { blinkFrames, isBlinking };
}
