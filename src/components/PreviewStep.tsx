"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { FrameData } from "@/remotion/types";

const PlayerWrapper = dynamic(
  () => import("@/components/PlayerWrapper").then((mod) => mod.PlayerWrapper),
  { ssr: false }
);

type PreviewStepProps = {
  frameData: FrameData[];
  totalFrames: number;
  duration: number;
  audioFilename: string;
  onExport: () => void;
  onBack: () => void;
};

export const PreviewStep: React.FC<PreviewStepProps> = ({
  frameData,
  totalFrames,
  duration,
  audioFilename,
  onExport,
  onBack,
}) => {
  return (
    <div style={{ width: "100%", maxWidth: 620, textAlign: "center" }}>
      {/* Stats bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 16,
          marginBottom: 20,
          fontSize: 11,
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
        }}
      >
        <span>{duration.toFixed(1)}s</span>
        <span style={{ color: "var(--border)" }}>&middot;</span>
        <span>{totalFrames} frames</span>
        <span style={{ color: "var(--border)" }}>&middot;</span>
        <span>30fps</span>
        <span style={{ color: "var(--border)" }}>&middot;</span>
        <span>1080&times;1080</span>
      </div>

      {/* Player with CRT border effect */}
      <div
        style={{
          position: "relative",
          borderRadius: 8,
          overflow: "hidden",
          border: "1px solid var(--border)",
          boxShadow: `
            0 0 20px rgba(74, 222, 128, 0.05),
            inset 0 0 40px rgba(0, 0, 0, 0.2)
          `,
        }}
      >
        {/* Checkerboard transparency indicator */}
        <div
          className="checkerboard"
          style={{ borderRadius: 8, overflow: "hidden" }}
        >
          <PlayerWrapper
            frameData={frameData}
            audioSrc={`uploads/${audioFilename}`}
            durationInFrames={totalFrames}
          />
        </div>

        {/* Corner brackets — CRT frame effect */}
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            width: 16,
            height: 16,
            borderTop: "2px solid var(--accent)",
            borderLeft: "2px solid var(--accent)",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 16,
            height: 16,
            borderTop: "2px solid var(--accent)",
            borderRight: "2px solid var(--accent)",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 8,
            left: 8,
            width: 16,
            height: 16,
            borderBottom: "2px solid var(--accent)",
            borderLeft: "2px solid var(--accent)",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 8,
            right: 8,
            width: 16,
            height: 16,
            borderBottom: "2px solid var(--accent)",
            borderRight: "2px solid var(--accent)",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Action buttons */}
      <div
        style={{
          display: "flex",
          gap: 12,
          justifyContent: "center",
          marginTop: 24,
        }}
      >
        <button
          onClick={onBack}
          style={{
            padding: "10px 20px",
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: 4,
            color: "var(--text-secondary)",
            fontSize: 12,
          }}
        >
          &larr; Back
        </button>
        <button
          onClick={onExport}
          style={{
            padding: "10px 24px",
            background: "var(--accent)",
            border: "none",
            borderRadius: 4,
            color: "var(--bg-deep)",
            fontSize: 12,
            fontWeight: 700,
            boxShadow: "0 0 12px var(--accent-glow)",
          }}
        >
          Export WebM &rarr;
        </button>
      </div>
    </div>
  );
};
