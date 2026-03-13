"use client";

import { useState, useEffect } from "react";
import type { FrameData } from "@/remotion/types";
import { analyzeAudio } from "@/lib/audio-analysis";
import { generateFrameData } from "@/lib/frame-data-generator";

const FPS = 30;

type AudioAnalysisState = {
  frameData: FrameData[] | null;
  duration: number;
  totalFrames: number;
  isAnalyzing: boolean;
  error: string | null;
};

export function useAudioAnalysis(audioFile: File | null): AudioAnalysisState {
  const [state, setState] = useState<AudioAnalysisState>({
    frameData: null,
    duration: 0,
    totalFrames: 0,
    isAnalyzing: false,
    error: null,
  });

  useEffect(() => {
    if (!audioFile) {
      setState({
        frameData: null,
        duration: 0,
        totalFrames: 0,
        isAnalyzing: false,
        error: null,
      });
      return;
    }

    let cancelled = false;

    async function analyze() {
      setState((prev) => ({ ...prev, isAnalyzing: true, error: null }));

      try {
        const arrayBuffer = await audioFile!.arrayBuffer();

        if (cancelled) return;

        const result = await analyzeAudio(arrayBuffer, FPS);

        if (cancelled) return;

        const frameData = generateFrameData(result.amplitudes, FPS);

        setState({
          frameData,
          duration: result.duration,
          totalFrames: result.totalFrames,
          isAnalyzing: false,
          error: null,
        });
      } catch (err) {
        if (cancelled) return;
        setState((prev) => ({
          ...prev,
          isAnalyzing: false,
          error: err instanceof Error ? err.message : "Audio analysis failed",
        }));
      }
    }

    analyze();

    return () => {
      cancelled = true;
    };
  }, [audioFile]);

  return state;
}
