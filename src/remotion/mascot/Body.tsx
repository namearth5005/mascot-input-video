import React from "react";
import type { Expression } from "../types";

const PIXEL = 8;

const BODY_COLOR = "#4ADE80";
const BODY_DARK = "#22C55E";
const BODY_LIGHT = "#86EFAC";

type BodyProps = {
  expression: Expression;
};

export const Body: React.FC<BodyProps> = React.memo(({ expression }) => {
  const bodyScale = expression === "excited" ? 1.05 : 1;

  return (
    <g transform={`translate(${5 * PIXEL}, ${4 * PIXEL}) scale(${bodyScale}) translate(${-5 * PIXEL}, ${-4 * PIXEL})`}>
      {/* Main body - 10x8 pixel block */}
      <rect x={0} y={0} width={10 * PIXEL} height={8 * PIXEL} fill={BODY_COLOR} />

      {/* Top highlight row */}
      <rect x={PIXEL} y={0} width={8 * PIXEL} height={PIXEL} fill={BODY_LIGHT} />

      {/* Left shadow column */}
      <rect x={0} y={PIXEL} width={PIXEL} height={6 * PIXEL} fill={BODY_DARK} />

      {/* Bottom shadow row */}
      <rect x={0} y={7 * PIXEL} width={10 * PIXEL} height={PIXEL} fill={BODY_DARK} />

      {/* Right shadow column */}
      <rect x={9 * PIXEL} y={PIXEL} width={PIXEL} height={6 * PIXEL} fill={BODY_DARK} />

      {/* Inner highlight for depth */}
      <rect x={2 * PIXEL} y={PIXEL} width={6 * PIXEL} height={PIXEL} fill={BODY_LIGHT} />
    </g>
  );
});
Body.displayName = "Body";
