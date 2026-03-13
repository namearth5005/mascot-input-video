import React, { useMemo } from "react";
import { interpolate, useVideoConfig } from "remotion";
import { Body } from "./Body";
import { Eyes } from "./Eyes";
import { Mouth } from "./Mouth";
import { Legs } from "./Legs";
import { createBlinkSchedule } from "@/lib/blink-scheduler";
import type { Expression, MouthShape } from "../types";

const PIXEL = 8;
const MASCOT_WIDTH = 10 * PIXEL;
const MASCOT_HEIGHT = 11 * PIXEL;
const SCALE = 6;

type MascotProps = {
  expression: Expression;
  mouthShape: MouthShape;
  frame: number;
};

export const Mascot: React.FC<MascotProps> = ({
  expression,
  mouthShape,
  frame,
}) => {
  const { durationInFrames } = useVideoConfig();
  const blinkSchedule = useMemo(
    () => createBlinkSchedule(durationInFrames),
    [durationInFrames]
  );
  const isBlinking = blinkSchedule.isBlinking(frame);

  // Breathing animation — subtle vertical bob
  const breathCycle = 60;
  const breathOffset = interpolate(
    frame % breathCycle,
    [0, breathCycle / 2, breathCycle],
    [0, -3, 0],
    { extrapolateRight: "clamp" }
  );

  // Excited bounce — faster, bigger
  const bounceOffset =
    expression === "excited"
      ? interpolate(frame % 15, [0, 7, 15], [0, -8, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  // Surprised jump
  const surpriseOffset =
    expression === "surprised"
      ? interpolate(frame % 30, [0, 5, 15, 30], [0, -12, -12, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  const totalYOffset = Math.round(breathOffset + bounceOffset + surpriseOffset);

  return (
    <div
      style={{
        width: MASCOT_WIDTH * SCALE,
        height: MASCOT_HEIGHT * SCALE,
        imageRendering: "pixelated",
        transform: `translateY(${totalYOffset * SCALE}px)`,
      }}
    >
      <svg
        width={MASCOT_WIDTH * SCALE}
        height={MASCOT_HEIGHT * SCALE}
        viewBox={`0 0 ${MASCOT_WIDTH} ${MASCOT_HEIGHT}`}
        shapeRendering="crispEdges"
      >
        <Body expression={expression} />
        <Eyes expression={expression} isBlinking={isBlinking} />
        <Mouth mouthShape={mouthShape} />
        <Legs expression={expression} frame={frame} />
      </svg>
    </div>
  );
};
