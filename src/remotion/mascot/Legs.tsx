import React from "react";
import { interpolate } from "remotion";
import type { Expression } from "../types";

const PIXEL = 8;

const LEG_COLOR = "#22C55E";
const SHOE_COLOR = "#1E293B";

type LegsProps = {
  expression: Expression;
  frame: number;
};

export const Legs: React.FC<LegsProps> = React.memo(({ expression, frame }) => {
  // Idle leg sway — left and right legs alternate slightly
  const swaySpeed = expression === "excited" ? 10 : 30;
  const swayAmount = expression === "excited" ? 2 : 1;
  const leftOffset = Math.round(
    interpolate(frame % swaySpeed, [0, swaySpeed / 2, swaySpeed], [-swayAmount, swayAmount, -swayAmount], {
      extrapolateRight: "clamp",
    })
  );
  const rightOffset = -leftOffset;

  return (
    <g transform={`translate(0, ${8 * PIXEL})`}>
      {/* Left leg */}
      <rect x={2 * PIXEL + leftOffset} y={0} width={2 * PIXEL} height={2 * PIXEL} fill={LEG_COLOR} />
      {/* Left shoe */}
      <rect x={PIXEL + leftOffset} y={2 * PIXEL} width={3 * PIXEL} height={PIXEL} fill={SHOE_COLOR} />

      {/* Right leg */}
      <rect x={6 * PIXEL + rightOffset} y={0} width={2 * PIXEL} height={2 * PIXEL} fill={LEG_COLOR} />
      {/* Right shoe */}
      <rect x={6 * PIXEL + rightOffset} y={2 * PIXEL} width={3 * PIXEL} height={PIXEL} fill={SHOE_COLOR} />
    </g>
  );
});
Legs.displayName = "Legs";
