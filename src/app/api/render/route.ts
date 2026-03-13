import { NextRequest, NextResponse } from "next/server";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs/promises";
import crypto from "crypto";

export const maxDuration = 300; // 5 minute timeout


export async function POST(request: NextRequest) {
  const outputId = crypto.randomUUID();
  const outputPath = path.join("/tmp", `render-${outputId}.webm`);

  try {
    const body = await request.json();
    const { frameData, audioFilename, totalFrames } = body;

    if (!frameData || !totalFrames) {
      return NextResponse.json(
        { error: "Missing frameData or totalFrames" },
        { status: 400 }
      );
    }

    // Bundle the Remotion project
    const bundleLocation = await bundle({
      entryPoint: path.join(process.cwd(), "src", "remotion", "index.ts"),
      onProgress: (progress: number) => {
        console.log(`Bundling: ${(progress * 100).toFixed(0)}%`);
      },
    });

    const inputProps = {
      frameData,
      audioSrc: audioFilename ? `uploads/${audioFilename}` : "",
    };

    // Select the composition
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: "MascotVideo",
      inputProps,
    });

    // Override duration from our analysis
    composition.durationInFrames = totalFrames;

    // Render with transparency
    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "vp8",
      outputLocation: outputPath,
      inputProps,
      imageFormat: "png",
      pixelFormat: "yuva420p",
      onProgress: ({ progress }: { progress: number }) => {
        console.log(`Rendering: ${(progress * 100).toFixed(0)}%`);
      },
    });

    // Read the rendered file and return it
    const fileBuffer = await fs.readFile(outputPath);

    // Cleanup
    await fs.unlink(outputPath).catch(() => {});

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "video/webm",
        "Content-Disposition": `attachment; filename="mascot-video.webm"`,
        "Content-Length": String(fileBuffer.length),
      },
    });
  } catch (err) {
    console.error("Render error:", err);

    // Cleanup on error
    await fs.unlink(outputPath).catch(() => {});

    return NextResponse.json(
      {
        error: "Render failed",
        details: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
