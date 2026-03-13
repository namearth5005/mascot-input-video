import React from "react";
import type { MouthShape } from "../types";

const PIXEL = 8;

type MouthProps = {
  mouthShape: MouthShape;
};

const MOUTH_COLOR = "#1E293B";
const TONGUE_COLOR = "#F87171";

export const Mouth: React.FC<MouthProps> = React.memo(({ mouthShape }) => {
  return (
    <g transform={`translate(${3 * PIXEL}, ${5 * PIXEL})`}>
      {renderMouth(mouthShape)}
    </g>
  );
});
Mouth.displayName = "Mouth";

function renderMouth(shape: MouthShape): React.ReactNode {
  switch (shape) {
    case "closed":
      return (
        <rect x={0} y={0} width={4 * PIXEL} height={PIXEL} fill={MOUTH_COLOR} />
      );

    case "slightly_open":
      return (
        <>
          <rect x={0} y={0} width={4 * PIXEL} height={PIXEL} fill={MOUTH_COLOR} />
          <rect x={PIXEL} y={PIXEL} width={2 * PIXEL} height={PIXEL} fill={MOUTH_COLOR} />
        </>
      );

    case "open":
      return (
        <>
          <rect x={0} y={0} width={4 * PIXEL} height={PIXEL} fill={MOUTH_COLOR} />
          <rect x={0} y={PIXEL} width={4 * PIXEL} height={PIXEL} fill={MOUTH_COLOR} />
          <rect x={PIXEL} y={PIXEL} width={2 * PIXEL} height={PIXEL} fill={TONGUE_COLOR} />
        </>
      );

    case "wide_open":
      return (
        <>
          <rect x={0} y={0} width={4 * PIXEL} height={PIXEL} fill={MOUTH_COLOR} />
          <rect x={0} y={PIXEL} width={4 * PIXEL} height={2 * PIXEL} fill={MOUTH_COLOR} />
          <rect x={PIXEL} y={PIXEL} width={2 * PIXEL} height={PIXEL} fill={TONGUE_COLOR} />
        </>
      );
  }
}
