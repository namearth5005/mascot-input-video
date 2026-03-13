import React from "react";
import type { Expression } from "../types";

const PIXEL = 8;

type EyesProps = {
  expression: Expression;
  isBlinking: boolean;
};

const EYE_COLOR = "#FFFFFF";
const PUPIL_COLOR = "#1E293B";

export const Eyes: React.FC<EyesProps> = React.memo(({ expression, isBlinking }) => {
  const eyeHeight = isBlinking ? 1 : getEyeHeight(expression);
  const pupilOffsetY = expression === "thinking" ? -PIXEL : 0;
  const eyeScale = expression === "surprised" ? 1.3 : expression === "excited" ? 1.15 : 1;

  return (
    <g>
      {/* Left eye */}
      <g transform={`translate(${3 * PIXEL}, ${3 * PIXEL}) scale(${eyeScale}) translate(${-3 * PIXEL}, ${-3 * PIXEL}) translate(${2 * PIXEL}, ${2 * PIXEL})`}>
        {/* Eye white */}
        <rect x={0} y={0} width={2 * PIXEL} height={eyeHeight * PIXEL} fill={EYE_COLOR} />
        {/* Pupil */}
        {!isBlinking && (
          <rect
            x={0}
            y={Math.max(0, (eyeHeight - 1) * PIXEL + pupilOffsetY)}
            width={PIXEL}
            height={PIXEL}
            fill={PUPIL_COLOR}
          />
        )}
      </g>

      {/* Right eye */}
      <g transform={`translate(${7 * PIXEL}, ${3 * PIXEL}) scale(${eyeScale}) translate(${-7 * PIXEL}, ${-3 * PIXEL}) translate(${6 * PIXEL}, ${2 * PIXEL})`}>
        {/* Eye white */}
        <rect x={0} y={0} width={2 * PIXEL} height={eyeHeight * PIXEL} fill={EYE_COLOR} />
        {/* Pupil */}
        {!isBlinking && (
          <rect
            x={PIXEL}
            y={Math.max(0, (eyeHeight - 1) * PIXEL + pupilOffsetY)}
            width={PIXEL}
            height={PIXEL}
            fill={PUPIL_COLOR}
          />
        )}
      </g>
    </g>
  );
});
Eyes.displayName = "Eyes";

function getEyeHeight(expression: Expression): number {
  switch (expression) {
    case "surprised":
      return 3;
    case "excited":
      return 3;
    case "thinking":
      return 2;
    case "idle":
    case "talking":
    default:
      return 2;
  }
}
