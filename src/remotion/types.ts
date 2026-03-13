export type MouthShape = 'closed' | 'slightly_open' | 'open' | 'wide_open';

export type Expression = 'idle' | 'talking' | 'thinking' | 'excited' | 'surprised';

export type FrameData = {
  frame: number;
  amplitude: number;
  mouthShape: MouthShape;
  expression: Expression;
};

export type CompositionProps = {
  frameData: FrameData[];
  audioSrc: string;
};
