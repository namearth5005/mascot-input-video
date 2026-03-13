"use client";

import React, { useState, useCallback } from "react";
import type { FrameData } from "@/remotion/types";
import { UploadStep } from "@/components/UploadStep";
import { PreviewStep } from "@/components/PreviewStep";
import { ExportStep } from "@/components/ExportStep";

type Step = "upload" | "preview" | "export";

type SessionData = {
  frameData: FrameData[];
  duration: number;
  totalFrames: number;
  audioFilename: string;
};

const STEPS: { key: Step; label: string }[] = [
  { key: "upload", label: "Upload" },
  { key: "preview", label: "Preview" },
  { key: "export", label: "Export" },
];

export default function Home() {
  const [step, setStep] = useState<Step>("upload");
  const [session, setSession] = useState<SessionData | null>(null);

  const handleUploadComplete = useCallback((data: {
    frameData: FrameData[];
    duration: number;
    totalFrames: number;
    audioFilename: string;
  }) => {
    setSession({
      frameData: data.frameData,
      duration: data.duration,
      totalFrames: data.totalFrames,
      audioFilename: data.audioFilename,
    });
    setStep("preview");
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        gap: 32,
        position: "relative",
      }}
    >
      {/* Background grid pattern */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(74, 222, 128, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(74, 222, 128, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          width: "100%",
        }}
      >
        {/* Title */}
        <div style={{ textAlign: "center" }}>
          <h1
            className="pixel-heading glow"
            style={{
              fontSize: 18,
              lineHeight: 1.8,
              marginBottom: 8,
            }}
          >
            MASCOT VIDEO
            <br />
            GENERATOR
          </h1>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              letterSpacing: 1,
            }}
          >
            pixel-art lip sync for tutorials
          </p>
        </div>

        {/* Step indicator */}
        <div
          style={{
            display: "flex",
            gap: 4,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            background: "var(--bg-surface)",
            padding: "8px 16px",
            borderRadius: 4,
            border: "1px solid var(--border)",
          }}
        >
          {STEPS.map((s, i) => (
            <React.Fragment key={s.key}>
              {i > 0 && (
                <span style={{ color: "var(--text-muted)", margin: "0 4px" }}>
                  {"\u203A"}
                </span>
              )}
              <span
                style={{
                  color:
                    step === s.key
                      ? "var(--accent)"
                      : "var(--text-muted)",
                  fontWeight: step === s.key ? 700 : 400,
                }}
              >
                {i + 1}.{s.label}
              </span>
            </React.Fragment>
          ))}
        </div>

        {/* Active step */}
        {step === "upload" && (
          <UploadStep onComplete={handleUploadComplete} />
        )}

        {step === "preview" && session && (
          <PreviewStep
            frameData={session.frameData}
            totalFrames={session.totalFrames}
            duration={session.duration}
            audioFilename={session.audioFilename}
            onExport={() => setStep("export")}
            onBack={() => setStep("upload")}
          />
        )}

        {step === "export" && session && (
          <ExportStep
            frameData={session.frameData}
            totalFrames={session.totalFrames}
            audioFilename={session.audioFilename}
            onBack={() => setStep("preview")}
          />
        )}

        {/* Footer */}
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: 10,
            fontFamily: "var(--font-mono)",
            marginTop: 16,
            opacity: 0.6,
          }}
        >
          open source &middot; no face required
        </p>
      </div>
    </main>
  );
}
