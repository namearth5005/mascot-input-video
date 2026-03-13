import type { Expression } from "@/remotion/types";

const SILENCE_THRESHOLD = 0.05;
const EXCITED_THRESHOLD = 0.5;
const SURPRISE_DELTA = 0.4;
const MIN_STATE_DURATION = 10;
const IDLE_SILENCE_FRAMES = 30;
const THINKING_MIN_FRAMES = 15;
const THINKING_MAX_FRAMES = 45;
const EXCITED_SUSTAIN_FRAMES = 15;
const HYSTERESIS_FRAMES = 5;

export function computeExpressions(
  amplitudes: number[],
): Expression[] {
  const expressions: Expression[] = [];
  let currentExpression: Expression = "idle";
  let framesInCurrentState = 0;
  let candidatePersistence = 0;
  let lastCandidate: Expression = "idle";
  let silenceFrames = 0;
  let highEnergyFrames = 0;
  let wasTalking = false;

  for (let i = 0; i < amplitudes.length; i++) {
    const amp = amplitudes[i];
    const prevAmp = i > 0 ? amplitudes[i - 1] : 0;
    const delta = amp - prevAmp;

    let candidateExpression: Expression = currentExpression;

    // Detect surprise: sudden amplitude spike
    if (delta > SURPRISE_DELTA && framesInCurrentState >= MIN_STATE_DURATION) {
      candidateExpression = "surprised";
      silenceFrames = 0;
      highEnergyFrames = 0;
    }
    // Detect silence-based states
    else if (amp < SILENCE_THRESHOLD) {
      silenceFrames++;
      highEnergyFrames = 0;

      if (wasTalking && silenceFrames >= THINKING_MIN_FRAMES && silenceFrames < THINKING_MAX_FRAMES) {
        candidateExpression = "thinking";
      } else if (silenceFrames >= IDLE_SILENCE_FRAMES) {
        candidateExpression = "idle";
      }
    }
    // Detect active speech
    else {
      silenceFrames = 0;

      if (amp > EXCITED_THRESHOLD) {
        highEnergyFrames++;
        if (highEnergyFrames >= EXCITED_SUSTAIN_FRAMES) {
          candidateExpression = "excited";
        }
      } else {
        highEnergyFrames = Math.max(0, highEnergyFrames - 1);
        candidateExpression = "talking";
      }

      wasTalking = true;
    }

    // Apply hysteresis: only switch if candidate persists for HYSTERESIS_FRAMES
    if (candidateExpression !== currentExpression) {
      if (candidateExpression === lastCandidate) {
        candidatePersistence++;
      } else {
        candidatePersistence = 1;
        lastCandidate = candidateExpression;
      }

      if (candidatePersistence >= HYSTERESIS_FRAMES) {
        currentExpression = candidateExpression;
        framesInCurrentState = 0;
        candidatePersistence = 0;
      }
    } else {
      candidatePersistence = 0;
    }

    framesInCurrentState++;
    expressions.push(currentExpression);
  }

  // Apply minimum state duration (post-processing pass)
  return enforceMinDuration(expressions, MIN_STATE_DURATION);
}

function enforceMinDuration(
  expressions: Expression[],
  minDuration: number
): Expression[] {
  const result = [...expressions];
  let runStart = 0;

  for (let i = 1; i <= result.length; i++) {
    if (i === result.length || result[i] !== result[runStart]) {
      const runLength = i - runStart;

      if (runLength < minDuration && runStart > 0) {
        const prevExpression = result[runStart - 1];
        for (let j = runStart; j < i; j++) {
          result[j] = prevExpression;
        }
      }

      runStart = i;
    }
  }

  return result;
}
