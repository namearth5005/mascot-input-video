const NOISE_FLOOR = 0.001;

export type AudioAnalysisResult = {
  amplitudes: number[];
  duration: number;
  sampleRate: number;
  totalFrames: number;
};

export async function analyzeAudio(
  audioBuffer: ArrayBuffer,
  fps: number = 30
): Promise<AudioAnalysisResult> {
  const audioCtx = new OfflineAudioContext(1, 1, 44100);
  const decoded = await audioCtx.decodeAudioData(audioBuffer.slice(0));

  const sampleRate = decoded.sampleRate;
  const duration = decoded.duration;
  const totalFrames = Math.ceil(duration * fps);
  const samplesPerFrame = Math.floor(sampleRate / fps);

  // Mix down to mono by averaging all channels
  const monoData = new Float32Array(decoded.length);
  const numChannels = decoded.numberOfChannels;
  for (let ch = 0; ch < numChannels; ch++) {
    const channelData = decoded.getChannelData(ch);
    for (let i = 0; i < decoded.length; i++) {
      monoData[i] += channelData[i] / numChannels;
    }
  }

  // Calculate RMS amplitude for each frame window
  const rawAmplitudes: number[] = [];
  let maxAmplitude = 0;

  for (let frame = 0; frame < totalFrames; frame++) {
    const startSample = frame * samplesPerFrame;
    const endSample = Math.min(startSample + samplesPerFrame, monoData.length);

    let sumOfSquares = 0;
    let count = 0;

    for (let i = startSample; i < endSample; i++) {
      sumOfSquares += monoData[i] * monoData[i];
      count++;
    }

    const rms = count > 0 ? Math.sqrt(sumOfSquares / count) : 0;
    rawAmplitudes.push(rms);

    if (rms > maxAmplitude) {
      maxAmplitude = rms;
    }
  }

  // Normalize to 0-1 range
  const amplitudes = rawAmplitudes.map((amp) => {
    if (maxAmplitude < NOISE_FLOOR) return 0;
    return Math.min(1, amp / maxAmplitude);
  });

  return { amplitudes, duration, sampleRate, totalFrames };
}
