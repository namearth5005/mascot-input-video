"use client";

import React, { useState, useCallback } from "react";
import type { FrameData } from "@/remotion/types";

type ExportStepProps = {
  frameData: FrameData[];
  totalFrames: number;
  audioFilename: string;
  onBack: () => void;
};

type ExportState = "idle" | "rendering" | "done" | "error";

export const ExportStep: React.FC<ExportStepProps> = ({
  frameData,
  totalFrames,
  audioFilename,
  onBack,
}) => {
  const [state, setState] = useState<ExportState>("idle");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startExport = useCallback(async () => {
    setState("rendering");
    setError(null);

    // Revoke previous blob URL to prevent memory leak
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    try {
      const res = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frameData, audioFilename, totalFrames }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Render failed (${res.status})`);
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
      setState("error");
    }
  }, [frameData, audioFilename, totalFrames]);

  return (
    <div style={{ width: "100%", maxWidth: 480, textAlign: "center" }}>
      {state === "idle" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            alignItems: "center",
          }}
        >
          {/* Render config panel */}
          <div
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 24,
              width: "100%",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              textAlign: "left",
            }}
          >
            <div
              className="pixel-heading"
              style={{ fontSize: 9, marginBottom: 16 }}
            >
              RENDER CONFIG
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                ["Format", "WebM (VP8 + alpha)"],
                ["Resolution", "1080 \u00D7 1080"],
                ["Frames", String(totalFrames)],
                ["FPS", "30"],
                ["Background", "Transparent"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ color: "var(--text-muted)" }}>{label}</span>
                  <span style={{ color: "var(--text-primary)" }}>{value}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 16,
                padding: "8px 12px",
                background: "rgba(251, 191, 36, 0.08)",
                border: "1px solid rgba(251, 191, 36, 0.2)",
                borderRadius: 4,
                color: "var(--warning)",
                fontSize: 11,
              }}
            >
              Rendering takes 1-5 min depending on duration
            </div>
          </div>

          <button
            onClick={startExport}
            style={{
              padding: "12px 32px",
              background: "var(--accent)",
              border: "none",
              borderRadius: 4,
              color: "var(--bg-deep)",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
              boxShadow: "0 0 16px var(--accent-glow)",
            }}
          >
            Start Render
          </button>
        </div>
      )}

      {state === "rendering" && (
        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "48px 32px",
          }}
        >
          <div
            className="pixel-heading glow"
            style={{ fontSize: 11, marginBottom: 20, lineHeight: 1.8 }}
          >
            RENDERING...
          </div>

          {/* Indeterminate progress bar — static gradient, no CSS animation */}
          <div
            style={{
              height: 4,
              background: "var(--bg-elevated)",
              borderRadius: 2,
              overflow: "hidden",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                height: "100%",
                width: "60%",
                background: "var(--accent)",
                borderRadius: 2,
                boxShadow: "0 0 8px var(--accent-glow)",
              }}
            />
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>
            Bundling + rendering {totalFrames} frames
            <br />
            <span style={{ color: "var(--text-muted)", fontSize: 11 }}>
              do not close this tab
            </span>
          </p>
        </div>
      )}

      {state === "done" && downloadUrl && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            alignItems: "center",
          }}
        >
          <div
            className="pixel-heading glow"
            style={{ fontSize: 12, lineHeight: 1.8 }}
          >
            RENDER COMPLETE
          </div>
          <a
            href={downloadUrl}
            download="mascot-video.webm"
            style={{
              padding: "14px 36px",
              background: "var(--accent)",
              border: "none",
              borderRadius: 4,
              color: "var(--bg-deep)",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
              textDecoration: "none",
              display: "inline-block",
              boxShadow: "0 0 20px var(--accent-glow)",
            }}
          >
            Download WebM
          </a>
          <p style={{ color: "var(--text-muted)", fontSize: 11 }}>
            Tip: WebM with alpha works in Chrome, Firefox, OBS, DaVinci Resolve
          </p>
        </div>
      )}

      {state === "error" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: "center",
          }}
        >
          <div
            className="pixel-heading"
            style={{ fontSize: 11, color: "var(--error)", lineHeight: 1.8 }}
          >
            RENDER FAILED
          </div>
          <div
            style={{
              padding: "10px 16px",
              background: "rgba(248, 113, 113, 0.1)",
              border: "1px solid rgba(248, 113, 113, 0.3)",
              borderRadius: 4,
              color: "var(--error)",
              fontSize: 12,
              maxWidth: "100%",
              wordBreak: "break-word",
            }}
          >
            {error}
          </div>
          <button
            onClick={startExport}
            style={{
              padding: "10px 24px",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              color: "var(--text-primary)",
              fontSize: 12,
              fontFamily: "var(--font-mono)",
            }}
          >
            Retry
          </button>
        </div>
      )}

      <div style={{ marginTop: 28 }}>
        <button
          onClick={onBack}
          disabled={state === "rendering"}
          style={{
            padding: "10px 20px",
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: 4,
            color:
              state === "rendering"
                ? "var(--text-muted)"
                : "var(--text-secondary)",
            cursor: state === "rendering" ? "not-allowed" : "pointer",
            fontSize: 12,
            fontFamily: "var(--font-mono)",
            opacity: state === "rendering" ? 0.4 : 1,
          }}
        >
          &larr; Back to Preview
        </button>
      </div>
    </div>
  );
};
