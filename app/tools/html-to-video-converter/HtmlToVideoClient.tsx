"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  Check,
  Code2,
  Download,
  Film,
  Grid,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Square,
  Upload,
} from "lucide-react";

type ResolutionPreset = {
  id: string;
  label: string;
  aspect: string;
  width: number;
  height: number;
};

const RESOLUTIONS: readonly ResolutionPreset[] = [
  { id: "1080p", label: "Full HD (16:9)", aspect: "16:9", width: 1920, height: 1080 },
  { id: "720p", label: "HD (16:9)", aspect: "16:9", width: 1280, height: 720 },
  { id: "reels", label: "Reels / Shorts (9:16)", aspect: "9:16", width: 1080, height: 1920 },
  { id: "square", label: "Square Social (1:1)", aspect: "1:1", width: 1080, height: 1080 },
  { id: "portrait", label: "Feed Portrait (4:5)", aspect: "4:5", width: 1080, height: 1350 },
];

type MotionStyle = "none" | "fade" | "zoom-in" | "slide-up";

type TemplatePreset = {
  id: string;
  name: string;
  duration: number;
  bg: string;
  html: string;
  css: string;
};

const TEMPLATES: readonly TemplatePreset[] = [
  {
    id: "saas-launch",
    name: "SaaS Launch Hero",
    duration: 6,
    bg: "#050E1F",
    html: `<div class="stage">
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="card">
    <p class="eyebrow">DEVNTOM ENGINEERING</p>
    <h1>Ship faster with <span>automated</span> systems.</h1>
    <p class="lead">Convert spreadsheets, manual bookings, and scattered tools into one unified web platform built for scale.</p>
    <div class="metrics">
      <div class="m"><strong>3.4x</strong><span>Lead Conversion</span></div>
      <div class="m"><strong>42 hrs</strong><span>Saved Weekly</span></div>
      <div class="m"><strong>99.9%</strong><span>Uptime SLA</span></div>
    </div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
.stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 64px;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  color: #ffffff;
  background: linear-gradient(135deg, #02050B 0%, #0B1F3B 52%, #0047AB 100%);
  overflow: hidden;
}
.orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(80px);
  opacity: 0.55;
}
.orb-1 {
  width: 520px; height: 520px;
  background: #2F7BFF;
  top: -120px; right: -80px;
  animation: drift 6s ease-in-out infinite alternate;
}
.orb-2 {
  width: 420px; height: 420px;
  background: #00B4FF;
  bottom: -140px; left: -60px;
  animation: drift 6s ease-in-out infinite alternate-reverse;
}
.card {
  position: relative;
  max-width: 960px;
  width: 100%;
  animation: rise 1.1s cubic-bezier(.16,1,.3,1) both;
}
.eyebrow {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: #93C5FD;
  margin-bottom: 22px;
}
h1 {
  font-size: 74px;
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.03em;
}
h1 span { color: #6EA1FF; }
.lead {
  margin-top: 24px;
  font-size: 26px;
  line-height: 1.5;
  color: #CFE2FF;
  max-width: 780px;
}
.metrics {
  margin-top: 46px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.m {
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.16);
  border-radius: 14px;
  padding: 24px;
}
.m strong {
  display: block;
  font-size: 40px;
  color: #ffffff;
}
.m span {
  display: block;
  margin-top: 6px;
  font-size: 16px;
  color: #93C5FD;
}
@keyframes rise {
  from { opacity: 0; transform: translateY(36px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes drift {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(-40px, 28px) scale(1.12); }
}`,
  },
  {
    id: "social-reel",
    name: "Vertical Promo Reel",
    duration: 5,
    bg: "#071428",
    html: `<div class="reel">
  <div class="badge">NEW RELEASE</div>
  <h2>Websites built to <b>convert.</b></h2>
  <p class="sub">Next.js speed + technical SEO + WhatsApp lead funnels.</p>
  <div class="progress-track">
    <div class="progress-bar"></div>
  </div>
  <div class="cta-box">devntomsolutions.com</div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
.reel {
  width: 100%;
  height: 100%;
  padding: 80px 56px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  color: #ffffff;
  background: radial-gradient(circle at 80% 20%, #0047AB 0%, #071428 55%, #02050B 100%);
}
.badge {
  align-self: flex-start;
  padding: 10px 20px;
  border-radius: 999px;
  background: rgba(47,123,255,0.22);
  border: 1px solid rgba(110,161,255,0.45);
  color: #93C5FD;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.18em;
}
h2 {
  margin-top: 30px;
  font-size: 72px;
  line-height: 1.02;
  font-weight: 300;
  animation: popIn 0.9s cubic-bezier(.16,1,.3,1) both;
}
h2 b { font-weight: 800; color: #6EA1FF; }
.sub {
  margin-top: 24px;
  font-size: 28px;
  line-height: 1.45;
  color: #DCE7FB;
}
.progress-track {
  margin-top: 48px;
  height: 10px;
  width: 100%;
  border-radius: 999px;
  background: rgba(255,255,255,0.12);
  overflow: hidden;
}
.progress-bar {
  height: 100%;
  width: calc(var(--progress, 0.5) * 100%);
  background: linear-gradient(90deg, #2F7BFF, #34D399);
}
.cta-box {
  margin-top: 44px;
  align-self: flex-start;
  padding: 20px 36px;
  border-radius: 999px;
  background: #ffffff;
  color: #0B1F3B;
  font-size: 24px;
  font-weight: 700;
}
@keyframes popIn {
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
}`,
  },
  {
    id: "editorial-quote",
    name: "Minimal Light Editorial",
    duration: 5,
    bg: "#F4F8FE",
    html: `<div class="canvas">
  <div class="frame">
    <p class="kicker">SYSTEM ARCHITECTURE</p>
    <blockquote>“Where systems become strategy — engineered to outlast short-term campaigns.”</blockquote>
    <div class="footer">
      <span class="author">Devntom Solutions</span>
      <span class="dot">•</span>
      <span class="cities">Lahore · Riyadh · London</span>
    </div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
.canvas {
  width: 100%;
  height: 100%;
  padding: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, "Times New Roman", serif;
  background: #F4F8FE;
  color: #0B1F3B;
}
.frame {
  max-width: 980px;
  background: #ffffff;
  border: 1px solid #CBD8EE;
  border-radius: 20px;
  padding: 64px;
  box-shadow: 0 30px 70px rgba(11,31,59,0.08);
  animation: fadeSlide 1s ease both;
}
.kicker {
  font-family: system-ui, sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #0047AB;
}
blockquote {
  margin-top: 28px;
  font-size: 52px;
  line-height: 1.24;
  color: #0B1F3B;
}
.footer {
  margin-top: 40px;
  font-family: system-ui, sans-serif;
  font-size: 20px;
  color: #3B4A63;
  display: flex;
  gap: 12px;
  align-items: center;
}
.author { font-weight: 700; color: #0B1F3B; }
@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`,
  },
];

type CodecChoice = "auto" | "vp9" | "vp8" | "mp4";

function pickMimeType(choice: CodecChoice): { mime: string; ext: string; label: string } {
  if (typeof MediaRecorder === "undefined") {
    return { mime: "video/webm", ext: "webm", label: "WebM" };
  }
  const candidates: Record<CodecChoice, { mime: string; ext: string; label: string }[]> = {
    mp4: [
      { mime: "video/mp4;codecs=avc1", ext: "mp4", label: "MP4 (H.264)" },
      { mime: "video/mp4", ext: "mp4", label: "MP4" },
      { mime: "video/webm;codecs=vp9", ext: "webm", label: "WebM (VP9 fallback)" },
    ],
    vp9: [
      { mime: "video/webm;codecs=vp9", ext: "webm", label: "WebM (VP9)" },
      { mime: "video/webm", ext: "webm", label: "WebM" },
    ],
    vp8: [
      { mime: "video/webm;codecs=vp8", ext: "webm", label: "WebM (VP8)" },
      { mime: "video/webm", ext: "webm", label: "WebM" },
    ],
    auto: [
      { mime: "video/webm;codecs=vp9", ext: "webm", label: "WebM (VP9)" },
      { mime: "video/webm;codecs=vp8", ext: "webm", label: "WebM (VP8)" },
      { mime: "video/mp4;codecs=avc1", ext: "mp4", label: "MP4 (H.264)" },
      { mime: "video/webm", ext: "webm", label: "WebM" },
    ],
  };

  for (const c of candidates[choice]) {
    if (MediaRecorder.isTypeSupported(c.mime)) return c;
  }
  return { mime: "", ext: "webm", label: "WebM (Default)" };
}

/**
 * Serializes user HTML + CSS into strict XHTML inside an SVG <foreignObject>
 * so <canvas> can rasterize deterministic frames at any timeline time t.
 */
function buildFrameSvgDataUrl(opts: {
  html: string;
  css: string;
  width: number;
  height: number;
  bgColor: string;
  paddingPx: number;
  timeSec: number;
  durationSec: number;
  motion: MotionStyle;
}): string {
  const { html, css, width, height, bgColor, paddingPx, timeSec, durationSec, motion } = opts;
  const progress = durationSec > 0 ? Math.max(0, Math.min(1, timeSec / durationSec)) : 0;

  let wrapperTransform = "";
  let wrapperOpacity = 1;
  const easeOut = 1 - Math.pow(1 - Math.min(1, progress * 3), 3);

  if (motion === "fade") {
    const fadeOut = progress > 0.85 ? (1 - progress) / 0.15 : 1;
    wrapperOpacity = Math.max(0, Math.min(1, easeOut * fadeOut));
  } else if (motion === "zoom-in") {
    const scale = 1 + progress * 0.08;
    wrapperTransform = `scale(${scale.toFixed(4)})`;
    wrapperOpacity = Math.min(1, easeOut);
  } else if (motion === "slide-up") {
    const dy = (1 - easeOut) * 44;
    wrapperTransform = `translateY(${dy.toFixed(1)}px)`;
    wrapperOpacity = easeOut;
  }

  // Normalize arbitrary HTML into valid XHTML via DOMParser + XMLSerializer
  const docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8" /></head><body><div id="__devntom_stage" style="--progress:${progress.toFixed(4)};--time:${timeSec.toFixed(3)}s;">${html}</div></body></html>`;
  let serializedStage = "";
  try {
    const parsed = new DOMParser().parseFromString(docHtml, "text/html");
    const stageEl = parsed.getElementById("__devntom_stage");
    serializedStage = stageEl ? new XMLSerializer().serializeToString(stageEl) : `<div>${html}</div>`;
  } catch {
    serializedStage = `<div>${html}</div>`;
  }

  const scrubCss = `
    html, body { margin: 0; padding: 0; width: ${width}px; height: ${height}px; overflow: hidden; background: ${bgColor}; }
    #__devntom_root {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      padding: ${paddingPx}px;
      opacity: ${wrapperOpacity.toFixed(4)};
      transform: ${wrapperTransform || "none"};
      transform-origin: center center;
    }
    #__devntom_stage { width: 100%; height: 100%; }
    #__devntom_stage * {
      animation-delay: -${timeSec.toFixed(3)}s !important;
      animation-play-state: paused !important;
    }
  `;

  const safeUserCss = css.replace(/<\/style>/gi, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <foreignObject x="0" y="0" width="${width}" height="${height}">
    <div xmlns="http://www.w3.org/1999/xhtml" id="__devntom_root">
      <style>${scrubCss}\n${safeUserCss}</style>
      ${serializedStage}
    </div>
  </foreignObject>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function loadSvgImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Frame render failed — check for external un-CORS'd image tags or invalid SVG."));
    img.src = src;
  });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const inputCls =
  "mt-1 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-400";

export default function HtmlToVideoClient() {
  const [templateId, setTemplateId] = useState<string>(TEMPLATES[0].id);
  const [editorTab, setEditorTab] = useState<"html" | "css">("html");
  const [html, setHtml] = useState<string>(TEMPLATES[0].html);
  const [css, setCss] = useState<string>(TEMPLATES[0].css);

  // Studio Settings
  const [resId, setResId] = useState<string>("1080p");
  const [fps, setFps] = useState<number>(30);
  const [duration, setDuration] = useState<number>(TEMPLATES[0].duration);
  const [bitrateMbps, setBitrateMbps] = useState<number>(6);
  const [codec, setCodec] = useState<CodecChoice>("auto");
  const [bgColor, setBgColor] = useState<string>(TEMPLATES[0].bg);
  const [paddingPx, setPaddingPx] = useState<number>(0);
  const [motion, setMotion] = useState<MotionStyle>("none");
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);

  // Playback preview state
  const [currentTime, setCurrentTime] = useState<number>(0.8);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Export / Recording state
  const [exportStatus, setExportStatus] = useState<"idle" | "rendering" | "done" | "error">("idle");
  const [progressPct, setProgressPct] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [videoOutput, setVideoOutput] = useState<{
    url: string;
    sizeBytes: number;
    ext: string;
    mimeLabel: string;
    width: number;
    height: number;
    durationSec: number;
  } | null>(null);
  const [posterUrl, setPosterUrl] = useState<string>("");

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cancelRenderRef = useRef<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeResolution = useMemo(
    () => RESOLUTIONS.find((r) => r.id === resId) ?? RESOLUTIONS[0],
    [resId]
  );

  // Clean up object URLs on replacement/unmount
  useEffect(() => {
    return () => {
      if (videoOutput?.url) URL.revokeObjectURL(videoOutput.url);
    };
  }, [videoOutput]);

  // Apply template
  const applyTemplate = (id: string) => {
    const t = TEMPLATES.find((x) => x.id === id);
    if (!t) return;
    setTemplateId(t.id);
    setHtml(t.html);
    setCss(t.css);
    setDuration(t.duration);
    setBgColor(t.bg);
    setCurrentTime(0.6);
    if (t.id === "social-reel") setResId("reels");
    else if (resId === "reels") setResId("1080p");
  };

  // Upload local .html file
  const handleHtmlUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      if (!text.trim()) return;
      try {
        const parsed = new DOMParser().parseFromString(text, "text/html");
        const styleTags = [...parsed.querySelectorAll("style")].map((s) => s.textContent ?? "").join("\n");
        parsed.querySelectorAll("style, script").forEach((el) => el.remove());
        const bodyHtml = parsed.body?.innerHTML?.trim() || text;
        setHtml(bodyHtml);
        if (styleTags.trim()) setCss(styleTags.trim());
        setCurrentTime(0.4);
      } catch {
        setHtml(text);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // Preview playback loop (requestAnimationFrame)
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        return next >= duration ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, duration]);

  // Live canvas preview rasterizer (debounced cleanly for code edits, instant for scrubbing)
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    let cancelled = false;

    const scalePreview = Math.min(1, 960 / Math.max(activeResolution.width, activeResolution.height));
    const pw = Math.max(320, Math.round(activeResolution.width * scalePreview));
    const ph = Math.max(320, Math.round(activeResolution.height * scalePreview));

    if (canvas.width !== activeResolution.width || canvas.height !== activeResolution.height) {
      canvas.width = activeResolution.width;
      canvas.height = activeResolution.height;
    }
    // Render full target coordinate system so percentage/pixel layouts preview identically to export
    const svgUrl = buildFrameSvgDataUrl({
      html,
      css,
      width: activeResolution.width,
      height: activeResolution.height,
      bgColor,
      paddingPx,
      timeSec: currentTime,
      durationSec: duration,
      motion,
    });

    loadSvgImage(svgUrl)
      .then((img) => {
        if (cancelled) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        void pw;
        void ph;
      })
      .catch(() => {
        // Ignore transient invalid HTML mid-typing
      });

    return () => {
      cancelled = true;
    };
  }, [html, css, activeResolution, bgColor, paddingPx, currentTime, duration, motion]);

  // Download PNG snapshot of current preview frame
  const downloadPoster = async () => {
    const svgUrl = buildFrameSvgDataUrl({
      html,
      css,
      width: activeResolution.width,
      height: activeResolution.height,
      bgColor,
      paddingPx,
      timeSec: currentTime,
      durationSec: duration,
      motion,
    });
    const canvas = document.createElement("canvas");
    canvas.width = activeResolution.width;
    canvas.height = activeResolution.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = await loadSvgImage(svgUrl);
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `html-frame-${activeResolution.width}x${activeResolution.height}.png`;
    a.click();
  };

  // Full HTML -> Video Conversion via Canvas + MediaRecorder
  const startConversion = useCallback(async () => {
    if (typeof MediaRecorder === "undefined") {
      setErrorMsg("Your browser does not support MediaRecorder video encoding. Please use modern Chrome, Edge, or Firefox.");
      setExportStatus("error");
      return;
    }

    setIsPlaying(false);
    cancelRenderRef.current = false;
    setExportStatus("rendering");
    setProgressPct(0);
    setErrorMsg("");

    try {
      const { width, height } = activeResolution;
      const totalFrames = Math.max(1, Math.round(duration * fps));
      const frameIntervalMs = 1000 / fps;
      const chosen = pickMimeType(codec);

      const renderCanvas = document.createElement("canvas");
      renderCanvas.width = width;
      renderCanvas.height = height;
      const ctx = renderCanvas.getContext("2d");
      if (!ctx) throw new Error("Unable to initialize 2D rendering context.");

      const stream = renderCanvas.captureStream(fps);
      const recorderOptions: MediaRecorderOptions = {
        videoBitsPerSecond: bitrateMbps * 1_000_000,
      };
      if (chosen.mime) recorderOptions.mimeType = chosen.mime;

      const recorder = new MediaRecorder(stream, recorderOptions);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const stopped = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          resolve(new Blob(chunks, { type: chosen.mime || "video/webm" }));
        };
        recorder.onerror = () => reject(new Error("Video encoding error during MediaRecorder capture."));
      });

      // Render frame 0 before starting recorder so video starts cleanly
      const frame0Url = buildFrameSvgDataUrl({
        html,
        css,
        width,
        height,
        bgColor,
        paddingPx,
        timeSec: 0,
        durationSec: duration,
        motion,
      });
      const frame0Img = await loadSvgImage(frame0Url);
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(frame0Img, 0, 0, width, height);
      setPosterUrl(renderCanvas.toDataURL("image/png"));

      recorder.start(Math.max(100, Math.round(frameIntervalMs)));

      for (let i = 0; i < totalFrames; i++) {
        if (cancelRenderRef.current) {
          recorder.stop();
          setExportStatus("idle");
          setProgressPct(0);
          return;
        }
        const tSec = (i / Math.max(1, totalFrames - 1)) * duration;
        setCurrentTime(tSec);

        const svgUrl = buildFrameSvgDataUrl({
          html,
          css,
          width,
          height,
          bgColor,
          paddingPx,
          timeSec: tSec,
          durationSec: duration,
          motion,
        });
        const img = await loadSvgImage(svgUrl);
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        setProgressPct(Math.round(((i + 1) / totalFrames) * 100));

        // Pace MediaRecorder capture cleanly so output duration matches requested seconds
        await new Promise((r) => setTimeout(r, frameIntervalMs));
      }

      recorder.stop();
      const blob = await stopped;
      const url = URL.createObjectURL(blob);

      setVideoOutput((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          url,
          sizeBytes: blob.size,
          ext: chosen.ext,
          mimeLabel: chosen.label,
          width,
          height,
          durationSec: duration,
        };
      });
      setExportStatus("done");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Conversion failed. Remove external non-CORS images or check HTML markup."
      );
      setExportStatus("error");
    }
  }, [activeResolution, bitrateMbps, bgColor, codec, css, duration, fps, html, motion, paddingPx]);

  const cancelConversion = () => {
    cancelRenderRef.current = true;
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#07152B] p-4 shadow-[0_24px_80px_rgba(2,5,11,0.45)] sm:p-6">
      {/* Studio Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 whitespace-nowrap shrink-0">
            <Sparkles size={14} aria-hidden="true" />
            Presets
          </span>
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => applyTemplate(t.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                templateId === t.id
                  ? "bg-[#007BFF] text-white"
                  : "border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/10"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".html,.htm,text/html"
            onChange={handleHtmlUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
          >
            <Upload size={13} aria-hidden="true" />
            Upload .html
          </button>
          <button
            type="button"
            onClick={() => applyTemplate(templateId)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Main 12-Col Studio Split */}
      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* LEFT: Code Editor + Render Settings */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Code Editor */}
          <div className="rounded-xl border border-white/10 bg-[#02050B]/85 p-3.5">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] p-1">
                <button
                  type="button"
                  onClick={() => setEditorTab("html")}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-xs font-semibold transition ${
                    editorTab === "html" ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Code2 size={13} aria-hidden="true" />
                  HTML
                </button>
                <button
                  type="button"
                  onClick={() => setEditorTab("css")}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1 text-xs font-semibold transition ${
                    editorTab === "css" ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  CSS
                </button>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-slate-400">
                Supports @keyframes &amp; --progress
              </span>
            </div>

            {editorTab === "html" ? (
              <textarea
                aria-label="HTML markup editor"
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                rows={10}
                spellCheck={false}
                className="w-full resize-y rounded-lg border border-white/10 bg-[#050E1F] p-3 font-mono text-xs leading-relaxed text-sky-100 outline-none focus:border-sky-400"
                placeholder="<div>Write your HTML markup here...</div>"
              />
            ) : (
              <textarea
                aria-label="CSS stylesheet editor"
                value={css}
                onChange={(e) => setCss(e.target.value)}
                rows={10}
                spellCheck={false}
                className="w-full resize-y rounded-lg border border-white/10 bg-[#050E1F] p-3 font-mono text-xs leading-relaxed text-emerald-100 outline-none focus:border-sky-400"
                placeholder=".stage { background: #050E1F; color: #fff; }"
              />
            )}
          </div>

          {/* Video Render Settings */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
              <Settings2 size={14} aria-hidden="true" />
              Export &amp; Motion Settings
            </p>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              <label className="block text-xs text-slate-300">
                Resolution &amp; Aspect
                <select
                  value={resId}
                  onChange={(e) => setResId(e.target.value)}
                  className={inputCls}
                >
                  {RESOLUTIONS.map((r) => (
                    <option key={r.id} value={r.id} className="bg-[#0B1F3B] text-white">
                      {r.label} — {r.width}×{r.height}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs text-slate-300">
                Format / Codec
                <select
                  value={codec}
                  onChange={(e) => setCodec(e.target.value as CodecChoice)}
                  className={inputCls}
                >
                  <option value="auto" className="bg-[#0B1F3B] text-white">Auto Best (VP9 / H.264)</option>
                  <option value="vp9" className="bg-[#0B1F3B] text-white">WebM (VP9 High Quality)</option>
                  <option value="vp8" className="bg-[#0B1F3B] text-white">WebM (VP8 Wide Support)</option>
                  <option value="mp4" className="bg-[#0B1F3B] text-white">MP4 (Safari / Native)</option>
                </select>
              </label>

              <label className="block text-xs text-slate-300">
                Frame Rate (FPS)
                <select
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                  className={inputCls}
                >
                  <option value={24} className="bg-[#0B1F3B] text-white">24 fps (Cinematic)</option>
                  <option value={30} className="bg-[#0B1F3B] text-white">30 fps (Standard)</option>
                  <option value={60} className="bg-[#0B1F3B] text-white">60 fps (Ultra Smooth)</option>
                </select>
              </label>

              <label className="block text-xs text-slate-300">
                Duration (seconds)
                <input
                  type="number"
                  min={1}
                  max={30}
                  step={0.5}
                  value={duration}
                  onChange={(e) => setDuration(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                  className={`${inputCls} tabular-nums`}
                />
              </label>

              <label className="block text-xs text-slate-300">
                Studio Motion Wrapper
                <select
                  value={motion}
                  onChange={(e) => setMotion(e.target.value as MotionStyle)}
                  className={inputCls}
                >
                  <option value="none" className="bg-[#0B1F3B] text-white">None (Use CSS animations only)</option>
                  <option value="fade" className="bg-[#0B1F3B] text-white">Fade In + Fade Out</option>
                  <option value="zoom-in" className="bg-[#0B1F3B] text-white">Subtle Ken Burns Zoom</option>
                  <option value="slide-up" className="bg-[#0B1F3B] text-white">Smooth Slide-Up Reveal</option>
                </select>
              </label>

              <label className="block text-xs text-slate-300">
                Bitrate ({bitrateMbps} Mbps)
                <input
                  type="range"
                  min={2}
                  max={14}
                  step={1}
                  value={bitrateMbps}
                  onChange={(e) => setBitrateMbps(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#007BFF]"
                />
              </label>

              <label className="block text-xs text-slate-300">
                Canvas Backdrop
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="color"
                    aria-label="Canvas background color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded border border-white/15 bg-transparent"
                  />
                  <input
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 font-mono text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
              </label>

              <label className="block text-xs text-slate-300">
                Stage Padding ({paddingPx}px)
                <input
                  type="range"
                  min={0}
                  max={80}
                  step={4}
                  value={paddingPx}
                  onChange={(e) => setPaddingPx(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#007BFF]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT: Live Preview Stage, Timeline & Export Result */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {/* Preview Header & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-semibold text-white">{activeResolution.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {activeResolution.width}×{activeResolution.height}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{fps} fps</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSafeGrid((v) => !v)}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                  showSafeGrid
                    ? "border-sky-400 bg-sky-500/20 text-sky-200"
                    : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-white"
                }`}
              >
                <Grid size={13} aria-hidden="true" />
                Safe guides
              </button>
              <button
                type="button"
                onClick={downloadPoster}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
              >
                <ImageIcon size={13} aria-hidden="true" />
                Save frame PNG
              </button>
            </div>
          </div>

          {/* Live Canvas Viewport */}
          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#02050B] p-4">
            <div
              className="relative max-h-[430px] w-full overflow-hidden rounded-lg shadow-2xl"
              style={{
                aspectRatio: `${activeResolution.width} / ${activeResolution.height}`,
                maxWidth:
                  activeResolution.height > activeResolution.width ? "280px" : "100%",
              }}
            >
              <canvas
                ref={previewCanvasRef}
                aria-label="Live HTML to video frame preview"
                className="block h-full w-full object-contain"
              />
              {showSafeGrid && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8%] border border-dashed border-sky-400/70"
                >
                  <div className="absolute inset-x-0 top-1/2 h-px bg-sky-400/30" />
                  <div className="absolute inset-y-0 left-1/2 w-px bg-sky-400/30" />
                </div>
              )}
            </div>
          </div>

          {/* Timeline Scrubber & Render Trigger */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={exportStatus === "rendering"}
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0B1F3B] transition hover:bg-sky-300 disabled:opacity-50"
                aria-label={isPlaying ? "Pause timeline preview" : "Play timeline preview"}
              >
                {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>

              <div className="min-w-[160px] flex-1">
                <input
                  type="range"
                  aria-label="Timeline scrubber"
                  min={0}
                  max={duration}
                  step={0.04}
                  value={currentTime}
                  disabled={exportStatus === "rendering"}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentTime(Number(e.target.value));
                  }}
                  className="w-full accent-[#007BFF]"
                />
              </div>

              <span className="font-mono text-xs tabular-nums text-slate-200 whitespace-nowrap shrink-0">
                {currentTime.toFixed(2)}s / {duration.toFixed(2)}s
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              {exportStatus === "rendering" ? (
                <div className="flex w-full flex-wrap items-center gap-4">
                  <div className="min-w-[180px] flex-1">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-sky-300">Encoding video frames locally...</span>
                      <span className="font-mono tabular-nums text-white">{progressPct}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#007BFF] transition-all duration-150"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={cancelConversion}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-rose-400/50 bg-rose-500/15 px-4 py-2 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25"
                  >
                    <Square size={12} aria-hidden="true" />
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-xs text-slate-400">
                    Renders locally via Canvas + MediaRecorder ({Math.round(duration * fps)} frames at {bitrateMbps} Mbps).
                  </p>
                  <button
                    type="button"
                    onClick={startConversion}
                    className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#007BFF] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0052CC]"
                  >
                    <Film size={16} aria-hidden="true" />
                    Convert HTML to Video
                  </button>
                </>
              )}
            </div>

            {exportStatus === "error" && errorMsg && (
              <p role="alert" className="mt-3 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Rendered Video Output Card */}
          {videoOutput && exportStatus === "done" && (
            <div className="rounded-xl border border-emerald-400/35 bg-[#041825] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  <Check size={16} aria-hidden="true" />
                  Video ready — {videoOutput.mimeLabel}
                </div>
                <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-slate-300">
                  <span>{videoOutput.width}×{videoOutput.height}</span>
                  <span aria-hidden="true">·</span>
                  <span>{videoOutput.durationSec}s</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatBytes(videoOutput.sizeBytes)}</span>
                </div>
              </div>

              <video
                src={videoOutput.url}
                poster={posterUrl || undefined}
                controls
                playsInline
                loop
                className="mt-3 max-h-[300px] w-full rounded-lg bg-black"
              />

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={videoOutput.url}
                  download={`devntom-html-video-${videoOutput.width}x${videoOutput.height}.${videoOutput.ext}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#10B981] px-5 py-2.5 text-xs font-bold text-[#02050B] transition hover:bg-[#34D399]"
                >
                  <Download size={14} aria-hidden="true" />
                  Download .{videoOutput.ext.toUpperCase()} Video
                </a>
                <button
                  type="button"
                  onClick={startConversion}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  Re-render
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
