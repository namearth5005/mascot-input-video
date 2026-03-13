import { AbsoluteFill, Audio, getRemotionEnvironment, staticFile, useCurrentFrame } from "remotion";
import { Mascot } from "./mascot/Mascot";
import type { CompositionProps } from "./types";

export const MascotVideo: React.FC<CompositionProps> = ({
  frameData,
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const currentFrameData = frameData[frame] ?? frameData[frameData.length - 1];

  // In the Player (browser preview), use plain URL served by Next.js.
  // During rendering, use staticFile() which resolves from the bundle.
  const env = getRemotionEnvironment();
  const resolvedAudioSrc = audioSrc
    ? env.isRendering
      ? staticFile(audioSrc)
      : `/${audioSrc}`
    : null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {resolvedAudioSrc ? <Audio src={resolvedAudioSrc} /> : null}
      <Mascot
        expression={currentFrameData?.expression ?? "idle"}
        mouthShape={currentFrameData?.mouthShape ?? "closed"}
        frame={frame}
      />
    </AbsoluteFill>
  );
};
