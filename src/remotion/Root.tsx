import { Composition } from "remotion";
import { MascotVideo } from "./MascotVideo";
import type { CompositionProps, FrameData } from "./types";

const generateMockFrameData = (totalFrames: number): FrameData[] => {
  const data: FrameData[] = [];
  for (let i = 0; i < totalFrames; i++) {
    const section = Math.floor(i / 60) % 5;
    let expression: FrameData["expression"];
    let mouthShape: FrameData["mouthShape"];
    let amplitude: number;

    switch (section) {
      case 0:
        expression = "idle";
        mouthShape = "closed";
        amplitude = 0;
        break;
      case 1:
        expression = "talking";
        mouthShape = ["closed", "slightly_open", "open", "wide_open"][i % 4] as FrameData["mouthShape"];
        amplitude = 0.3 + (i % 4) * 0.2;
        break;
      case 2:
        expression = "thinking";
        mouthShape = "closed";
        amplitude = 0.01;
        break;
      case 3:
        expression = "excited";
        mouthShape = "wide_open";
        amplitude = 0.8;
        break;
      case 4:
        expression = "surprised";
        mouthShape = "open";
        amplitude = 0.9;
        break;
      default:
        expression = "idle";
        mouthShape = "closed";
        amplitude = 0;
    }

    data.push({ frame: i, amplitude, mouthShape, expression });
  }
  return data;
};

const FPS = 30;
const DURATION_SECONDS = 10;
const TOTAL_FRAMES = FPS * DURATION_SECONDS;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MascotVideo"
      component={MascotVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1080}
      defaultProps={{
        frameData: generateMockFrameData(TOTAL_FRAMES),
        audioSrc: "",
      } satisfies CompositionProps}
    />
  );
};
