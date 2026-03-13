"use client";

import { Player } from "@remotion/player";
import { MascotVideo } from "@/remotion/MascotVideo";
import type { CompositionProps } from "@/remotion/types";

type PlayerWrapperProps = {
  frameData: CompositionProps["frameData"];
  audioSrc: string;
  durationInFrames: number;
};

export const PlayerWrapper: React.FC<PlayerWrapperProps> = ({
  frameData,
  audioSrc,
  durationInFrames,
}) => {
  return (
    <Player
      component={MascotVideo}
      compositionWidth={1080}
      compositionHeight={1080}
      durationInFrames={durationInFrames}
      fps={30}
      controls
      style={{
        width: "100%",
        maxWidth: 600,
        aspectRatio: "1 / 1",
      }}
      inputProps={{
        frameData,
        audioSrc,
      }}
    />
  );
};
