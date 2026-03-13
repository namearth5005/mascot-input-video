# Mascot Video Generator

Open-source tool that generates animated pixel-art mascot videos from narration audio. Built for dev/tech tutorial creators who want an on-screen presenter without showing their face.

Upload your audio → preview the lip-synced mascot → export a transparent WebM to overlay on screen recordings.

## Features

- **Amplitude-based lip sync** — 4 mouth shapes matched to speech volume, frame-perfect
- **Auto-detected expressions** — idle, talking, thinking, excited, surprised (driven by audio energy)
- **Deterministic blinking** — natural random intervals, reproducible across renders
- **Transparent export** — WebM with alpha channel (VP8 + yuva420p) for video editor overlays
- **Live preview** — Remotion Player with real-time playback before export
- **Pixel-art aesthetic** — SVG-based component mascot, crisp at any scale

## Quick Start

```bash
git clone https://github.com/namearth5005/mascot-input-video.git
cd mascot-input-video
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

```
Audio file → Web Audio API → amplitude per frame → FrameData[] → Remotion render → WebM
```

1. **Upload** — drag-drop an audio file (MP3, WAV, OGG, M4A, up to 50MB)
2. **Preview** — watch the mascot animate in sync with your narration
3. **Export** — render a transparent WebM video for overlaying in your editor

## Tech Stack

- **[Next.js](https://nextjs.org/)** — app shell and API routes
- **[Remotion](https://remotion.dev/)** — frame-by-frame video rendering in React
- **Web Audio API** — client-side audio amplitude extraction via `OfflineAudioContext`

## Project Structure

```
src/
├── app/                  # Next.js pages and API routes
│   ├── api/upload/       # Audio file upload endpoint
│   └── api/render/       # Server-side Remotion render endpoint
├── components/           # UI components (UploadStep, PreviewStep, ExportStep)
├── remotion/             # Remotion composition and mascot components
│   └── mascot/           # Body, Eyes, Mouth, Legs (SVG pixel art)
├── lib/                  # Audio analysis pipeline
│   ├── audio-analysis    # RMS amplitude extraction
│   ├── expression-engine # Threshold state machine for expressions
│   ├── mouth-shape-mapper# Amplitude → mouth shape mapping
│   └── blink-scheduler   # Deterministic random blink timing
└── hooks/                # useAudioAnalysis React hook
```

## Audio Analysis Pipeline

The mascot's behavior is driven entirely by pre-computed audio data:

- **Amplitude extraction** — RMS energy calculated per frame window (sample_rate / fps samples)
- **Mouth shapes** — 4 levels mapped by amplitude thresholds: closed, slightly open, open, wide open
- **Expressions** — state machine with hysteresis: silence → idle/thinking, speech → talking, high energy → excited, sudden spike → surprised
- **Smoothing** — 3-frame moving average prevents jitter; minimum 10-frame state duration prevents flicker

## Export Format

- **Codec**: VP8
- **Container**: WebM
- **Resolution**: 1080×1080
- **FPS**: 30
- **Transparency**: Alpha channel via `yuva420p` pixel format + PNG intermediate frames

Compatible with: Chrome, Firefox, OBS, DaVinci Resolve, Premiere Pro, After Effects.

Note: Safari does not support WebM with alpha.

## Remotion Studio

For direct composition editing and preview:

```bash
npm run remotion:studio
```

## Contributing

The mascot is component-based — each body part (Body, Eyes, Mouth, Legs) is a separate React component rendered as SVG. To add new expressions or mascot variants, create new components following the existing pattern.

Key constraints for contributors:
- All animation must use `useCurrentFrame()` + `interpolate()`/`spring()` — no CSS animations
- All randomness must use `random(seed)` from Remotion — no `Math.random()`
- Pixel art positions must be integers to avoid sub-pixel rendering artifacts

## License

MIT
