"use client";

import React, { useState, useCallback, useRef } from "react";
import type { FrameData } from "@/remotion/types";
import { useAudioAnalysis } from "@/hooks/useAudioAnalysis";

type UploadStepProps = {
  onComplete: (data: {
    frameData: FrameData[];
    duration: number;
    totalFrames: number;
    audioFilename: string;
    audioFile: File;
  }) => void;
};

export const UploadStep: React.FC<UploadStepProps> = ({ onComplete }) => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [audioFilename, setAudioFilename] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const analysis = useAudioAnalysis(audioFile);

  React.useEffect(() => {
    if (analysis.frameData && audioFilename && !analysis.isAnalyzing) {
      onComplete({
        frameData: analysis.frameData,
        duration: analysis.duration,
        totalFrames: analysis.totalFrames,
        audioFilename,
        audioFile: audioFile!,
      });
    }
  }, [analysis.frameData, analysis.isAnalyzing, analysis.duration, analysis.totalFrames, audioFilename, audioFile, onComplete]);

  const handleFile = useCallback(async (file: File) => {
    setUploadError(null);
    setAudioFile(file);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("audio", file);

      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setAudioFilename(data.filename);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
      setAudioFile(null);
    } finally {
      setUploading(false);
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const isProcessing = uploading || analysis.isAnalyzing;
  const error = uploadError || analysis.error;

  return (
    <div style={{ width: "100%", maxWidth: 480, textAlign: "center" }}>
      <div
        onDrop={onDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onClick={() => !isProcessing && inputRef.current?.click()}
        style={{
          border: `2px dashed ${dragOver ? "var(--accent)" : "var(--border)"}`,
          borderRadius: 8,
          padding: "56px 32px",
          cursor: isProcessing ? "wait" : "pointer",
          background: dragOver ? "var(--accent-dim)" : "var(--bg-surface)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="audio/*"
          onChange={onFileSelect}
          style={{ display: "none" }}
        />

        {isProcessing ? (
          <div>
            <div
              className="pixel-heading"
              style={{ fontSize: 11, marginBottom: 16, lineHeight: 1.8 }}
            >
              {uploading ? "UPLOADING..." : "ANALYZING..."}
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>
              {uploading
                ? "saving audio file"
                : "extracting amplitude data for lip sync"}
            </p>
            {/* Progress bar */}
            <div
              style={{
                marginTop: 20,
                height: 4,
                background: "var(--bg-elevated)",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: uploading ? "40%" : "70%",
                  background: "var(--accent)",
                  boxShadow: "0 0 8px var(--accent-glow)",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        ) : (
          <div>
            {/* ASCII art icon */}
            <pre
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                lineHeight: 1.2,
                color: dragOver ? "var(--accent)" : "var(--text-muted)",
                marginBottom: 20,
                userSelect: "none",
              }}
            >
              {`  .--.
 /    \\
| (.)(.) |
|  \\__/  |
 \\____/
  |  |
  |__|`}
            </pre>
            <div
              className="pixel-heading"
              style={{ fontSize: 10, marginBottom: 12, lineHeight: 1.8 }}
            >
              DROP AUDIO FILE
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 12 }}>
              or click to browse &middot; MP3, WAV, OGG, M4A
            </p>
          </div>
        )}
      </div>

      {error && (
        <div
          style={{
            marginTop: 16,
            padding: "10px 16px",
            background: "rgba(248, 113, 113, 0.1)",
            border: "1px solid rgba(248, 113, 113, 0.3)",
            borderRadius: 4,
            color: "var(--error)",
            fontSize: 12,
          }}
        >
          {error}
        </div>
      )}

      {audioFile && !isProcessing && !error && (
        <p style={{ color: "var(--text-secondary)", marginTop: 16, fontSize: 12 }}>
          {audioFile.name} &middot; {(audioFile.size / 1024 / 1024).toFixed(1)} MB
        </p>
      )}
    </div>
  );
};
