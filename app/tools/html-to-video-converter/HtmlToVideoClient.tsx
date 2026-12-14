"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  Check,
  Code2,
  Crop,
  Download,
  FileCode2,
  Film,
  Grid,
  Image as ImageIcon,
  Lock,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Smartphone,
  SlidersHorizontal,
  Square,
  Unlock,
  Upload,
} from "lucide-react";
import { ArrayBufferTarget, Muxer } from "mp4-muxer";

type FormatId = "reels" | "landscape" | "square" | "custom";
type SourceMode = "auto" | "desktop" | "square" | "reels";
type FitMode = "cover" | "contain";
type MotionStyle = "none" | "fade" | "zoom-in" | "slide-up";
type ExportFormat = "mp4" | "webm";
type MobileTab = "preview" | "code" | "crop" | "settings";
type CropDragKind = "move" | "nw" | "ne" | "sw" | "se";

type CropRect = {
  x: number; // 0..100 percentage of source width
  y: number; // 0..100 percentage of source height
  w: number; // 5..100 percentage of source width
  h: number; // 5..100 percentage of source height
};

type TemplatePreset = {
  id: string;
  name: string;
  defaultFormat: FormatId;
  duration: number;
  bg: string;
  html: string;
  css: string;
};

const TEMPLATES: readonly TemplatePreset[] = [
  {
    id: "saas-launch",
    name: "SaaS Launch Hero",
    defaultFormat: "landscape",
    duration: 5,
    bg: "#050E1F",
    html: `<div class="stage">
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="card">
    <p class="eyebrow">DEVNTOM ENGINEERING</p>
    <h1>Ship faster with <span>automated</span> systems.</h1>
    <p class="lead">Turn scattered spreadsheets, bookings, and manual ops into one unified web platform built for scale.</p>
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
  animation: drift 5s ease-in-out infinite alternate;
}
.orb-2 {
  width: 420px; height: 420px;
  background: #00B4FF;
  bottom: -140px; left: -60px;
  animation: drift 5s ease-in-out infinite alternate-reverse;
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
  font-size: clamp(42px, 5.2vw, 74px);
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.03em;
}
h1 span { color: #6EA1FF; }
.lead {
  margin-top: 24px;
  font-size: clamp(19px, 2vw, 26px);
  line-height: 1.5;
  color: #CFE2FF;
  max-width: 780px;
}
.metrics {
  margin-top: 44px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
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
  font-size: clamp(28px, 3vw, 40px);
  color: #ffffff;
}
.m span {
  display: block;
  margin-top: 6px;
  font-size: 15px;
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
    name: "Promo Reel 9:16",
    defaultFormat: "reels",
    duration: 5,
    bg: "#071428",
    html: `<div class="reel">
  <div class="kicker">NEW RELEASE</div>
  <h2>Websites built to <b>convert.</b></h2>
  <p class="sub">Next.js speed + technical SEO + WhatsApp lead funnels engineered for mobile.</p>
  <div class="progress-track">
    <div class="progress-bar"></div>
  </div>
  <div class="cta-box">devntomsolutions.com</div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
.reel {
  width: 100%;
  height: 100%;
  padding: 88px 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  color: #ffffff;
  background: radial-gradient(circle at 80% 20%, #0047AB 0%, #071428 55%, #02050B 100%);
}
.kicker {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #93C5FD;
}
h2 {
  margin-top: 24px;
  font-size: 82px;
  line-height: 1.02;
  font-weight: 300;
  animation: popIn 0.9s cubic-bezier(.16,1,.3,1) both;
}
h2 b { font-weight: 800; color: #6EA1FF; }
.sub {
  margin-top: 28px;
  font-size: 32px;
  line-height: 1.45;
  color: #DCE7FB;
}
.progress-track {
  margin-top: 52px;
  height: 12px;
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
  margin-top: 48px;
  align-self: flex-start;
  padding: 22px 38px;
  border-radius: 14px;
  background: #ffffff;
  color: #0B1F3B;
  font-size: 26px;
  font-weight: 700;
}
@keyframes popIn {
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
}`,
  },
  {
    id: "square-card",
    name: "Square Product Card",
    defaultFormat: "square",
    duration: 5,
    bg: "#F4F8FE",
    html: `<div class="canvas">
  <div class="frame">
    <p class="kicker">SYSTEM ARCHITECTURE</p>
    <blockquote>“Where systems become strategy — engineered to outlast short-term campaigns.”</blockquote>
    <div class="footer">
      <span class="author">Devntom Solutions</span>
      <span aria-hidden="true">·</span>
      <span class="cities">Lahore · Riyadh · London</span>
    </div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
.canvas {
  width: 100%;
  height: 100%;
  padding: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, "Times New Roman", serif;
  background: #F4F8FE;
  color: #0B1F3B;
}
.frame {
  max-width: 920px;
  background: #ffffff;
  border: 1px solid #CBD8EE;
  border-radius: 20px;
  padding: 58px;
  box-shadow: 0 24px 60px rgba(11,31,59,0.08);
  animation: fadeSlide 1s ease both;
}
.kicker {
  font-family: system-ui, sans-serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: #0047AB;
}
blockquote {
  margin-top: 28px;
  font-size: 48px;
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

function evenPx(val: number, min = 240, max = 2560): number {
  const clamped = Math.max(min, Math.min(max, Math.round(val)));
  return clamped % 2 === 0 ? clamped : Math.max(min, clamped - 1);
}

function clampCrop(c: CropRect): CropRect {
  const w = Math.max(10, Math.min(100, c.w));
  const h = Math.max(10, Math.min(100, c.h));
  const x = Math.max(0, Math.min(100 - w, c.x));
  const y = Math.max(0, Math.min(100 - h, c.y));
  return {
    x: Math.round(x * 10) / 10,
    y: Math.round(y * 10) / 10,
    w: Math.round(w * 10) / 10,
    h: Math.round(h * 10) / 10,
  };
}

function fitCropToAspect(
  srcW: number,
  srcH: number,
  targetW: number,
  targetH: number
): CropRect {
  const targetRatio = targetW / Math.max(1, targetH);
  const srcRatio = srcW / Math.max(1, srcH);

  if (Math.abs(targetRatio - srcRatio) < 0.01) {
    return { x: 0, y: 0, w: 100, h: 100 };
  }
  if (srcRatio > targetRatio) {
    // Source is wider than target -> crop left/right cleanly centered
    const wPct = (targetRatio / srcRatio) * 100;
    return clampCrop({ x: (100 - wPct) / 2, y: 0, w: wPct, h: 100 });
  }
  // Source is taller than target -> crop top/bottom centered
  const hPct = (srcRatio / targetRatio) * 100;
  return clampCrop({ x: 0, y: (100 - hPct) / 2, w: 100, h: hPct });
}

function sanitizeXmlMarkup(raw: string): {
  bodyMarkup: string;
  bodyClass: string;
  bodyStyle: string;
  extractedStyles: string;
} {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(raw, "text/html");
    const styles = Array.from(doc.querySelectorAll("style"))
      .map((s) => s.textContent ?? "")
      .join("\n");

    doc.querySelectorAll("script, iframe, object, embed, noscript, style").forEach((n) => n.remove());
    doc.querySelectorAll("*").forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        if (name.startsWith("on")) el.removeAttribute(attr.name);
        if ((name === "href" || name === "src") && /^javascript:/i.test(attr.value.trim())) {
          el.removeAttribute(attr.name);
        }
      }
    });

    const serializer = new XMLSerializer();
    const childrenXhtml = Array.from(doc.body.childNodes)
      .map((node) => {
        try {
          return serializer.serializeToString(node);
        } catch {
          return "";
        }
      })
      .join("");

    return {
      bodyMarkup: childrenXhtml,
      bodyClass: doc.body.getAttribute("class") ?? "",
      bodyStyle: doc.body.getAttribute("style") ?? "",
      extractedStyles: styles,
    };
  } catch {
    return {
      bodyMarkup: raw,
      bodyClass: "",
      bodyStyle: "",
      extractedStyles: "",
    };
  }
}

function escapeXmlAttr(v: string): string {
  return v
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildFrameSvgDataUrl(opts: {
  html: string;
  css: string;
  bodyClass?: string;
  bodyStyle?: string;
  width: number;
  height: number;
  bgColor: string;
  paddingPx: number;
  timeSec: number;
  durationSec: number;
  motion: MotionStyle;
  assetCache?: Map<string, string>;
  stripExternalAssets?: boolean;
}): string {
  const {
    html,
    css,
    bodyClass = "",
    bodyStyle = "",
    width,
    height,
    bgColor,
    paddingPx,
    timeSec,
    durationSec,
    motion,
    assetCache,
    stripExternalAssets = false,
  } = opts;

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

  // Inline cached CORS images or safely neutralize blocked external URLs during fallback pass
  let processedHtml = html;
  let processedCss = css;
  if (assetCache && assetCache.size > 0) {
    assetCache.forEach((dataUrl, remoteUrl) => {
      if (processedHtml.includes(remoteUrl)) {
        processedHtml = processedHtml.split(remoteUrl).join(dataUrl);
      }
      if (processedCss.includes(remoteUrl)) {
        processedCss = processedCss.split(remoteUrl).join(dataUrl);
      }
    });
  }

  if (stripExternalAssets) {
    processedHtml = processedHtml.replace(
      /(<img\b[^>]*?\ssrc=)(["'])https?:\/\/[^"']*\2/gi,
      '$1$2data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7$2'
    );
    processedCss = processedCss
      .replace(/@import\s+url\([^)]+\);?/gi, "")
      .replace(/url\((["']?)https?:\/\/[^)]+\1\)/gi, "none");
  }

  const parsed = sanitizeXmlMarkup(processedHtml);
  const mergedCss = [processedCss, parsed.extractedStyles]
    .filter((s) => s.trim().length > 0)
    .join("\n")
    .replace(/<\/style>/gi, "")
    .replace(/\]\]>/g, "] ]>");

  const scrubCss = `
    html, body {
      margin: 0;
      padding: 0;
      width: ${width}px;
      height: ${height}px;
      overflow: hidden;
      background: ${bgColor};
    }
    body {
      position: relative;
      box-sizing: border-box;
      padding: ${paddingPx}px;
      opacity: ${wrapperOpacity.toFixed(4)};
      transform: ${wrapperTransform || "none"};
      transform-origin: center center;
    }
    body, body *, body *::before, body *::after {
      animation-delay: -${timeSec.toFixed(4)}s !important;
      animation-play-state: paused !important;
    }
  `.replace(/\]\]>/g, "] ]>");

  const mergedBodyStyle = [
    parsed.bodyStyle,
    bodyStyle,
    `--progress:${progress.toFixed(4)};`,
    `--time:${timeSec.toFixed(3)}s;`,
  ]
    .filter(Boolean)
    .join(";");

  const mergedBodyClass = [bodyClass, parsed.bodyClass].filter(Boolean).join(" ");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <foreignObject x="0" y="0" width="${width}" height="${height}">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <meta charset="utf-8" />
        <style>/*<![CDATA[*/\n${mergedCss}\n${scrubCss}\n/*]]>*/</style>
      </head>
      <body${mergedBodyClass ? ` class="${escapeXmlAttr(mergedBodyClass)}"` : ""}${mergedBodyStyle ? ` style="${escapeXmlAttr(mergedBodyStyle)}"` : ""}>
        ${parsed.bodyMarkup}
      </body>
    </html>
  </foreignObject>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function loadSvgImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("SVG rasterization failed"));
    img.src = src;
  });
}

async function renderFrameImageWithFallback(opts: {
  html: string;
  css: string;
  bodyClass: string;
  bodyStyle: string;
  width: number;
  height: number;
  bgColor: string;
  paddingPx: number;
  timeSec: number;
  durationSec: number;
  motion: MotionStyle;
  assetCache: Map<string, string>;
}): Promise<{ img: HTMLImageElement; strippedExternal: boolean }> {
  const primarySvg = buildFrameSvgDataUrl({ ...opts, stripExternalAssets: false });
  try {
    const img = await loadSvgImage(primarySvg);
    return { img, strippedExternal: false };
  } catch {
    const fallbackSvg = buildFrameSvgDataUrl({ ...opts, stripExternalAssets: true });
    const img = await loadSvgImage(fallbackSvg);
    return { img, strippedExternal: true };
  }
}

async function prefetchExternalAssets(
  html: string,
  css: string,
  cache: Map<string, string>
): Promise<void> {
  const urls = new Set<string>();
  const attrRe = /(?:src|href)=["'](https?:\/\/[^"']+)["']/gi;
  const cssUrlRe = /url\(["']?(https?:\/\/[^"')]+)["']?\)/gi;

  for (const m of html.matchAll(attrRe)) urls.add(m[1]);
  for (const m of css.matchAll(cssUrlRe)) urls.add(m[1]);

  await Promise.all(
    Array.from(urls)
      .slice(0, 12)
      .map(async (url) => {
        if (cache.has(url)) return;
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 3500);
          const res = await fetch(url, { mode: "cors", signal: controller.signal });
          clearTimeout(timer);
          if (!res.ok) return;
          const blob = await res.blob();
          if (blob.size > 4_000_000) return;
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : "");
            reader.readAsDataURL(blob);
          });
          if (dataUrl) cache.set(url, dataUrl);
        } catch {
          // Non-CORS URLs gracefully fall back during SVG frame render
        }
      })
  );
}

async function pickWebCodecsConfig(
  width: number,
  height: number,
  fps: number,
  bitrateBps: number
): Promise<{
  encoderConfig: VideoEncoderConfig;
  muxerCodec: "avc" | "vp9" | "av1";
  label: string;
} | null> {
  if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined") {
    return null;
  }

  const pixels = width * height;
  const avcCandidates =
    pixels <= 921_600
      ? ["avc1.4d401f", "avc1.64001f", "avc1.42001f", "avc1.42E01E"]
      : ["avc1.64002a", "avc1.4d402a", "avc1.42002a", "avc1.640032", "avc1.42E01E"];

  for (const codecStr of avcCandidates) {
    for (const hw of ["no-preference", "prefer-hardware"] as const) {
      const cfg: VideoEncoderConfig = {
        codec: codecStr,
        width,
        height,
        bitrate: bitrateBps,
        framerate: fps,
        hardwareAcceleration: hw,
        avc: { format: "avc" },
      };
      try {
        const support = await VideoEncoder.isConfigSupported(cfg);
        if (support.supported && support.config) {
          return { encoderConfig: support.config, muxerCodec: "avc", label: "MP4 (H.264)" };
        }
      } catch {
        // try next
      }
    }
  }

  for (const alt of [
    { codec: "vp09.00.10.08", muxerCodec: "vp9" as const, label: "MP4 (VP9)" },
    { codec: "av01.0.08M.08", muxerCodec: "av1" as const, label: "MP4 (AV1)" },
  ]) {
    const cfg: VideoEncoderConfig = {
      codec: alt.codec,
      width,
      height,
      bitrate: bitrateBps,
      framerate: fps,
    };
    try {
      const support = await VideoEncoder.isConfigSupported(cfg);
      if (support.supported && support.config) {
        return { encoderConfig: support.config, muxerCodec: alt.muxerCodec, label: alt.label };
      }
    } catch {
      // ignore
    }
  }

  return null;
}

function pickMediaRecorderMime(prefer: ExportFormat): { mime: string; ext: string; label: string } {
  if (typeof MediaRecorder === "undefined") {
    return { mime: "", ext: "webm", label: "WebM" };
  }
  const mp4Candidates = [
    { mime: "video/mp4;codecs=avc1.42E01E", ext: "mp4", label: "MP4 (H.264)" },
    { mime: "video/mp4;codecs=avc1", ext: "mp4", label: "MP4 (H.264)" },
    { mime: "video/mp4", ext: "mp4", label: "MP4" },
  ];
  const webmCandidates = [
    { mime: "video/webm;codecs=vp9", ext: "webm", label: "WebM (VP9)" },
    { mime: "video/webm;codecs=vp8", ext: "webm", label: "WebM (VP8)" },
    { mime: "video/webm", ext: "webm", label: "WebM" },
  ];

  const list = prefer === "mp4" ? [...mp4Candidates, ...webmCandidates] : webmCandidates;
  for (const c of list) {
    if (MediaRecorder.isTypeSupported(c.mime)) return c;
  }
  return { mime: "", ext: "webm", label: "WebM" };
}

function drawCroppedFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  srcW: number,
  srcH: number,
  outW: number,
  outH: number,
  crop: CropRect,
  fitMode: FitMode,
  bgColor: string
) {
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, outW, outH);

  const sx = Math.max(0, Math.min(srcW - 2, (crop.x / 100) * srcW));
  const sy = Math.max(0, Math.min(srcH - 2, (crop.y / 100) * srcH));
  const sw = Math.max(2, Math.min(srcW - sx, (crop.w / 100) * srcW));
  const sh = Math.max(2, Math.min(srcH - sy, (crop.h / 100) * srcH));

  if (fitMode === "contain") {
    const scale = Math.min(outW / sw, outH / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (outW - dw) / 2;
    const dy = (outH - dh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  } else {
    // Cover-fill output dimensions preserving source crop aspect without stretching
    const scale = Math.max(outW / sw, outH / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (outW - dw) / 2;
    const dy = (outH - dh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const controlInputCls =
  "mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#060C18] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-400";

export default function HtmlToVideoClient() {
  const [templateId, setTemplateId] = useState<string>(TEMPLATES[0].id);
  const [uploadedName, setUploadedName] = useState<string>("");
  const [editorTab, setEditorTab] = useState<"html" | "css">("html");
  const [mobileTab, setMobileTab] = useState<MobileTab>("preview");
  const [desktopSideTab, setDesktopSideTab] = useState<"code" | "crop" | "settings">("code");

  const [html, setHtml] = useState<string>(TEMPLATES[0].html);
  const [css, setCss] = useState<string>(TEMPLATES[0].css);
  const [bodyClass, setBodyClass] = useState<string>("");
  const [bodyStyle, setBodyStyle] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  // Format & Resolution state
  const [formatId, setFormatId] = useState<FormatId>("landscape");
  const [landscapeQuality, setLandscapeQuality] = useState<"1080p" | "720p">("1080p");
  const [customW, setCustomW] = useState<number>(1080);
  const [customH, setCustomH] = useState<number>(1350);

  // Source Viewport & Interactive Cropper
  const [sourceMode, setSourceMode] = useState<SourceMode>("auto");
  const [crop, setCrop] = useState<CropRect>({ x: 0, y: 0, w: 100, h: 100 });
  const [lockCropAspect, setLockCropAspect] = useState<boolean>(true);
  const [fitMode, setFitMode] = useState<FitMode>("cover");
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);

  // Render settings
  const [fps, setFps] = useState<number>(30);
  const [duration, setDuration] = useState<number>(TEMPLATES[0].duration);
  const [bitrateMbps, setBitrateMbps] = useState<number>(8);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("mp4");
  const [bgColor, setBgColor] = useState<string>(TEMPLATES[0].bg);
  const [paddingPx, setPaddingPx] = useState<number>(0);
  const [motion, setMotion] = useState<MotionStyle>("none");

  // Playback & Export status
  const [currentTime, setCurrentTime] = useState<number>(0.8);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [exportStatus, setExportStatus] = useState<"idle" | "rendering" | "done" | "error">("idle");
  const [progressPct, setProgressPct] = useState<number>(0);
  const [statusNotice, setStatusNotice] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [videoOutput, setVideoOutput] = useState<{
    url: string;
    sizeBytes: number;
    ext: string;
    mimeLabel: string;
    width: number;
    height: number;
    durationSec: number;
    fileName: string;
  } | null>(null);
  const [posterUrl, setPosterUrl] = useState<string>("");

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cropSourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cropStageRef = useRef<HTMLDivElement | null>(null);
  const assetCacheRef = useRef<Map<string, string>>(new Map());
  const cancelRenderRef = useRef<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const dragStateRef = useRef<{
    kind: CropDragKind;
    startX: number;
    startY: number;
    stageW: number;
    stageH: number;
    startCrop: CropRect;
    targetRatio: number | null;
  } | null>(null);

  const outputSize = useMemo(() => {
    if (formatId === "reels") return { width: 1080, height: 1920, label: "Reels (9:16)" };
    if (formatId === "landscape") {
      return landscapeQuality === "720p"
        ? { width: 1280, height: 720, label: "Landscape (16:9 · 720p)" }
        : { width: 1920, height: 1080, label: "Landscape (16:9)" };
    }
    if (formatId === "square") return { width: 1080, height: 1080, label: "Square (1:1)" };
    return {
      width: evenPx(customW, 240, 2560),
      height: evenPx(customH, 240, 2560),
      label: "Custom Crop",
    };
  }, [customH, customW, formatId, landscapeQuality]);

  const sourceSize = useMemo(() => {
    if (sourceMode === "desktop") return { width: 1920, height: 1080, label: "Desktop 1920×1080" };
    if (sourceMode === "square") return { width: 1080, height: 1080, label: "Square 1080×1080" };
    if (sourceMode === "reels") return { width: 1080, height: 1920, label: "Reels 1080×1920" };
    return { width: outputSize.width, height: outputSize.height, label: "Match Output" };
  }, [outputSize.height, outputSize.width, sourceMode]);

  const isCropActive =
    crop.x > 0.2 || crop.y > 0.2 || crop.w < 99.8 || crop.h < 99.8;

  // Clean up object URLs on unmount/replacement
  useEffect(() => {
    return () => {
      if (videoOutput?.url) URL.revokeObjectURL(videoOutput.url);
    };
  }, [videoOutput]);

  const selectFormat = (next: FormatId) => {
    setFormatId(next);
    const target =
      next === "reels"
        ? { w: 1080, h: 1920 }
        : next === "landscape"
          ? landscapeQuality === "720p"
            ? { w: 1280, h: 720 }
            : { w: 1920, h: 1080 }
          : next === "square"
            ? { w: 1080, h: 1080 }
            : { w: evenPx(customW), h: evenPx(customH) };

    if (sourceMode === "auto") {
      setCrop({ x: 0, y: 0, w: 100, h: 100 });
    } else {
      const s =
        sourceMode === "desktop"
          ? { w: 1920, h: 1080 }
          : sourceMode === "square"
            ? { w: 1080, h: 1080 }
            : { w: 1080, h: 1920 };
      setCrop(fitCropToAspect(s.w, s.h, target.w, target.h));
    }
    if (next === "custom") {
      setDesktopSideTab("crop");
    }
  };

  const selectSourceViewport = (nextSource: SourceMode) => {
    setSourceMode(nextSource);
    const s =
      nextSource === "desktop"
        ? { w: 1920, h: 1080 }
        : nextSource === "square"
          ? { w: 1080, h: 1080 }
          : nextSource === "reels"
            ? { w: 1080, h: 1920 }
            : { w: outputSize.width, h: outputSize.height };
    setCrop(fitCropToAspect(s.w, s.h, outputSize.width, outputSize.height));
  };

  const applyTemplate = (id: string) => {
    const t = TEMPLATES.find((x) => x.id === id);
    if (!t) return;
    setTemplateId(t.id);
    setUploadedName("");
    setHtml(t.html);
    setCss(t.css);
    setBodyClass("");
    setBodyStyle("");
    setDuration(t.duration);
    setBgColor(t.bg);
    setCurrentTime(0.6);
    setStatusNotice("");
    setErrorMsg("");
    setSourceMode("auto");
    setCrop({ x: 0, y: 0, w: 100, h: 100 });
    setFormatId(t.defaultFormat);
  };

  const processHtmlFile = useCallback(
    async (file: File) => {
      const text = await file.text();
      if (!text.trim()) return;

      setUploadedName(file.name);
      setStatusNotice("");
      setErrorMsg("");

      try {
        const parsed = new DOMParser().parseFromString(text, "text/html");
        const styleParts = Array.from(parsed.querySelectorAll("style")).map(
          (s) => s.textContent ?? ""
        );

        // Attempt CORS fetch of external stylesheet links
        const linkHrefs = Array.from(parsed.querySelectorAll('link[rel="stylesheet"]'))
          .map((l) => l.getAttribute("href"))
          .filter((h): h is string => Boolean(h && /^https?:\/\//i.test(h)));

        for (const href of linkHrefs.slice(0, 5)) {
          try {
            const res = await fetch(href, { mode: "cors" });
            if (res.ok) styleParts.unshift(await res.text());
          } catch {
            // Skip CORS-blocked stylesheet
          }
        }

        const nextBodyClass = parsed.body?.getAttribute("class") ?? "";
        const nextBodyStyle = parsed.body?.getAttribute("style") ?? "";
        parsed.querySelectorAll("style, script, link[rel='stylesheet']").forEach((el) => el.remove());

        const bodyHtml = parsed.body?.innerHTML?.trim() || text;
        const combinedCss = styleParts.join("\n").trim();

        setHtml(bodyHtml);
        setCss(combinedCss);
        setBodyClass(nextBodyClass);
        setBodyStyle(nextBodyStyle);
        setCurrentTime(0.4);

        // Uploaded full HTML pages usually assume a 1920x1080 desktop layout unless already vertical
        if (/<!doctype|<html/i.test(text) && sourceMode === "auto" && formatId !== "landscape") {
          setSourceMode("desktop");
          setCrop(fitCropToAspect(1920, 1080, outputSize.width, outputSize.height));
        } else {
          setCrop({ x: 0, y: 0, w: 100, h: 100 });
        }

        await prefetchExternalAssets(bodyHtml, combinedCss, assetCacheRef.current);
      } catch {
        setHtml(text);
        setCss("");
        setBodyClass("");
        setBodyStyle("");
      }
    },
    [formatId, outputSize.height, outputSize.width, sourceMode]
  );

  const handleHtmlUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void processHtmlFile(file);
    e.target.value = "";
  };

  const handleFileDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && (/\.html?$/i.test(file.name) || file.type === "text/html")) {
      void processHtmlFile(file);
    }
  };

  // Playback loop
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

  // Rasterize live output preview AND optional crop-source canvas
  useEffect(() => {
    let cancelled = false;
    const outCanvas = previewCanvasRef.current;
    const cropCanvas = cropSourceCanvasRef.current;
    if (!outCanvas && !cropCanvas) return;

    void renderFrameImageWithFallback({
      html,
      css,
      bodyClass,
      bodyStyle,
      width: sourceSize.width,
      height: sourceSize.height,
      bgColor,
      paddingPx,
      timeSec: currentTime,
      durationSec: duration,
      motion,
      assetCache: assetCacheRef.current,
    })
      .then(({ img, strippedExternal }) => {
        if (cancelled) return;
        if (strippedExternal) {
          setStatusNotice(
            "Some external non-CORS images in your HTML could not be embedded and were safely skipped for local MP4 capture."
          );
        }

        if (outCanvas) {
          if (outCanvas.width !== outputSize.width || outCanvas.height !== outputSize.height) {
            outCanvas.width = outputSize.width;
            outCanvas.height = outputSize.height;
          }
          const ctx = outCanvas.getContext("2d");
          if (ctx) {
            drawCroppedFrame(
              ctx,
              img,
              sourceSize.width,
              sourceSize.height,
              outputSize.width,
              outputSize.height,
              crop,
              fitMode,
              bgColor
            );
          }
        }

        if (cropCanvas) {
          if (cropCanvas.width !== sourceSize.width || cropCanvas.height !== sourceSize.height) {
            cropCanvas.width = sourceSize.width;
            cropCanvas.height = sourceSize.height;
          }
          const cctx = cropCanvas.getContext("2d");
          if (cctx) {
            cctx.fillStyle = bgColor;
            cctx.fillRect(0, 0, sourceSize.width, sourceSize.height);
            cctx.drawImage(img, 0, 0, sourceSize.width, sourceSize.height);
          }
        }
      })
      .catch(() => {
        // Ignore transient invalid HTML mid-typing
      });

    return () => {
      cancelled = true;
    };
  }, [
    bgColor,
    bodyClass,
    bodyStyle,
    crop,
    currentTime,
    duration,
    fitMode,
    html,
    css,
    motion,
    outputSize.height,
    outputSize.width,
    paddingPx,
    sourceSize.height,
    sourceSize.width,
  ]);

  // Interactive Pointer Cropper handlers (mouse + touch)
  useEffect(() => {
    const onPointerMove = (ev: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      const dxPct = ((ev.clientX - drag.startX) / Math.max(1, drag.stageW)) * 100;
      const dyPct = ((ev.clientY - drag.startY) / Math.max(1, drag.stageH)) * 100;
      const sc = drag.startCrop;

      if (drag.kind === "move") {
        setCrop(
          clampCrop({
            x: sc.x + dxPct,
            y: sc.y + dyPct,
            w: sc.w,
            h: sc.h,
          })
        );
        return;
      }

      let nextX = sc.x;
      let nextY = sc.y;
      let nextW = sc.w;
      let nextH = sc.h;

      if (drag.kind.includes("e")) {
        nextW = Math.max(12, Math.min(100 - sc.x, sc.w + dxPct));
      }
      if (drag.kind.includes("w")) {
        const clampedDx = Math.max(-sc.x, Math.min(sc.w - 12, dxPct));
        nextX = sc.x + clampedDx;
        nextW = sc.w - clampedDx;
      }
      if (drag.kind.includes("s")) {
        nextH = Math.max(12, Math.min(100 - sc.y, sc.h + dyPct));
      }
      if (drag.kind.includes("n")) {
        const clampedDy = Math.max(-sc.y, Math.min(sc.h - 12, dyPct));
        nextY = sc.y + clampedDy;
        nextH = sc.h - clampedDy;
      }

      if (drag.targetRatio && lockCropAspect) {
        // Keep crop pixels matching output aspect ratio
        const sourceRatio = sourceSize.width / Math.max(1, sourceSize.height);
        const hFromW = (nextW * sourceRatio) / drag.targetRatio;
        if (nextY + hFromW <= 100 && hFromW >= 10) {
          if (drag.kind.includes("n")) {
            nextY = sc.y + (sc.h - hFromW);
          }
          nextH = hFromW;
        } else {
          const wFromH = (nextH * drag.targetRatio) / sourceRatio;
          if (nextX + wFromH <= 100 && wFromH >= 10) {
            if (drag.kind.includes("w")) {
              nextX = sc.x + (sc.w - wFromH);
            }
            nextW = wFromH;
          }
        }
      }

      setCrop(clampCrop({ x: nextX, y: nextY, w: nextW, h: nextH }));
    };

    const onPointerUp = () => {
      dragStateRef.current = null;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [lockCropAspect, sourceSize.height, sourceSize.width]);

  const startCropDrag = (e: ReactPointerEvent<HTMLElement>, kind: CropDragKind) => {
    e.preventDefault();
    e.stopPropagation();
    const box = cropStageRef.current?.getBoundingClientRect();
    if (!box) return;
    dragStateRef.current = {
      kind,
      startX: e.clientX,
      startY: e.clientY,
      stageW: box.width,
      stageH: box.height,
      startCrop: crop,
      targetRatio: outputSize.width / Math.max(1, outputSize.height),
    };
  };

  // Download PNG snapshot of current cropped output frame
  const downloadPoster = async () => {
    const { img } = await renderFrameImageWithFallback({
      html,
      css,
      bodyClass,
      bodyStyle,
      width: sourceSize.width,
      height: sourceSize.height,
      bgColor,
      paddingPx,
      timeSec: currentTime,
      durationSec: duration,
      motion,
      assetCache: assetCacheRef.current,
    });
    const canvas = document.createElement("canvas");
    canvas.width = outputSize.width;
    canvas.height = outputSize.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawCroppedFrame(
      ctx,
      img,
      sourceSize.width,
      sourceSize.height,
      outputSize.width,
      outputSize.height,
      crop,
      fitMode,
      bgColor
    );
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `html-frame-${outputSize.width}x${outputSize.height}.png`;
    a.click();
  };

  // Primary HTML -> MP4 conversion (WebCodecs H.264 + mp4-muxer, with MediaRecorder fallback)
  const startConversion = useCallback(async () => {
    setIsPlaying(false);
    cancelRenderRef.current = false;
    setExportStatus("rendering");
    setProgressPct(0);
    setErrorMsg("");

    try {
      await prefetchExternalAssets(html, css, assetCacheRef.current);

      const width = evenPx(outputSize.width, 240, 2560);
      const height = evenPx(outputSize.height, 240, 2560);
      const totalFrames = Math.max(2, Math.round(duration * fps));
      const bitrateBps = bitrateMbps * 1_000_000;

      const renderCanvas = document.createElement("canvas");
      renderCanvas.width = width;
      renderCanvas.height = height;
      const ctx = renderCanvas.getContext("2d");
      if (!ctx) throw new Error("Unable to initialize 2D rendering canvas.");

      // Render frame 0 for video poster
      const { img: frame0Img, strippedExternal } = await renderFrameImageWithFallback({
        html,
        css,
        bodyClass,
        bodyStyle,
        width: sourceSize.width,
        height: sourceSize.height,
        bgColor,
        paddingPx,
        timeSec: 0,
        durationSec: duration,
        motion,
        assetCache: assetCacheRef.current,
      });

      if (strippedExternal) {
        setStatusNotice(
          "External images without CORS headers were omitted so the browser can safely encode the MP4."
        );
      }

      drawCroppedFrame(
        ctx,
        frame0Img,
        sourceSize.width,
        sourceSize.height,
        width,
        height,
        crop,
        fitMode,
        bgColor
      );
      setPosterUrl(renderCanvas.toDataURL("image/png"));

      const baseSlug = uploadedName
        ? uploadedName.replace(/\.html?$/i, "").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()
        : templateId;

      // Path A: True browser-native MP4 via WebCodecs + mp4-muxer
      const wcConfig = exportFormat === "mp4"
        ? await pickWebCodecsConfig(width, height, fps, bitrateBps)
        : null;

      if (wcConfig) {
        const target = new ArrayBufferTarget();
        const muxer = new Muxer({
          target,
          video: {
            codec: wcConfig.muxerCodec,
            width,
            height,
            frameRate: fps,
          },
          fastStart: "in-memory",
        });

        let encoderFailure: Error | null = null;
        const encoder = new VideoEncoder({
          output: (chunk, meta) => {
            muxer.addVideoChunk(chunk, meta);
          },
          error: (err) => {
            encoderFailure = err instanceof Error ? err : new Error("WebCodecs encoder error.");
          },
        });

        encoder.configure(wcConfig.encoderConfig);

        const frameDurationUs = Math.round(1_000_000 / fps);
        const keyInterval = Math.max(1, Math.round(fps * 2));

        for (let i = 0; i < totalFrames; i++) {
          if (cancelRenderRef.current) {
            try {
              encoder.close();
            } catch {
              // ignore
            }
            setExportStatus("idle");
            setProgressPct(0);
            return;
          }
          if (encoderFailure) throw encoderFailure;

          const tSec = totalFrames > 1 ? (i / (totalFrames - 1)) * duration : 0;
          if (i % 3 === 0 || i === totalFrames - 1) setCurrentTime(tSec);

          const { img } =
            i === 0
              ? { img: frame0Img }
              : await renderFrameImageWithFallback({
                  html,
                  css,
                  bodyClass,
                  bodyStyle,
                  width: sourceSize.width,
                  height: sourceSize.height,
                  bgColor,
                  paddingPx,
                  timeSec: tSec,
                  durationSec: duration,
                  motion,
                  assetCache: assetCacheRef.current,
                });

          drawCroppedFrame(
            ctx,
            img,
            sourceSize.width,
            sourceSize.height,
            width,
            height,
            crop,
            fitMode,
            bgColor
          );

          const frame = new VideoFrame(renderCanvas, {
            timestamp: i * frameDurationUs,
            duration: frameDurationUs,
          });
          encoder.encode(frame, { keyFrame: i % keyInterval === 0 });
          frame.close();

          while (encoder.encodeQueueSize > 8 && !cancelRenderRef.current && !encoderFailure) {
            await new Promise((r) => setTimeout(r, 12));
          }

          setProgressPct(Math.round(((i + 1) / totalFrames) * 96));
        }

        if (encoderFailure) throw encoderFailure;
        await encoder.flush();
        encoder.close();
        muxer.finalize();

        const blob = new Blob([target.buffer], { type: "video/mp4" });
        const url = URL.createObjectURL(blob);
        setProgressPct(100);
        setVideoOutput((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return {
            url,
            sizeBytes: blob.size,
            ext: "mp4",
            mimeLabel: wcConfig.label,
            width,
            height,
            durationSec: duration,
            fileName: `${baseSlug}-${width}x${height}.mp4`,
          };
        });
        setExportStatus("done");
        return;
      }

      // Path B: Fallback via MediaRecorder when WebCodecs isn't supported or WebM requested
      if (typeof MediaRecorder === "undefined") {
        throw new Error(
          "Neither WebCodecs VideoEncoder nor MediaRecorder is available in this browser."
        );
      }

      const chosen = pickMediaRecorderMime(exportFormat);
      const frameIntervalMs = 1000 / fps;
      const stream = renderCanvas.captureStream(fps);
      const recorderOptions: MediaRecorderOptions = { videoBitsPerSecond: bitrateBps };
      if (chosen.mime) recorderOptions.mimeType = chosen.mime;

      const recorder = new MediaRecorder(stream, recorderOptions);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const stopped = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          resolve(new Blob(chunks, { type: chosen.mime || `video/${chosen.ext}` }));
        };
        recorder.onerror = () => reject(new Error("Video encoding error during capture."));
      });

      recorder.start(Math.max(100, Math.round(frameIntervalMs)));

      for (let i = 0; i < totalFrames; i++) {
        if (cancelRenderRef.current) {
          recorder.stop();
          setExportStatus("idle");
          setProgressPct(0);
          return;
        }
        const tSec = totalFrames > 1 ? (i / (totalFrames - 1)) * duration : 0;
        if (i % 3 === 0 || i === totalFrames - 1) setCurrentTime(tSec);

        const { img } =
          i === 0
            ? { img: frame0Img }
            : await renderFrameImageWithFallback({
                html,
                css,
                bodyClass,
                bodyStyle,
                width: sourceSize.width,
                height: sourceSize.height,
                bgColor,
                paddingPx,
                timeSec: tSec,
                durationSec: duration,
                motion,
                assetCache: assetCacheRef.current,
              });

        drawCroppedFrame(
          ctx,
          img,
          sourceSize.width,
          sourceSize.height,
          width,
          height,
          crop,
          fitMode,
          bgColor
        );

        setProgressPct(Math.round(((i + 1) / totalFrames) * 100));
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
          fileName: `${baseSlug}-${width}x${height}.${chosen.ext}`,
        };
      });
      setExportStatus("done");
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "MP4 conversion failed. Check your HTML syntax or remove blocked assets."
      );
      setExportStatus("error");
    }
  }, [
    bgColor,
    bitrateMbps,
    bodyClass,
    bodyStyle,
    crop,
    css,
    duration,
    exportFormat,
    fitMode,
    fps,
    html,
    motion,
    outputSize.height,
    outputSize.width,
    paddingPx,
    sourceSize.height,
    sourceSize.width,
    templateId,
    uploadedName,
  ]);

  const cancelConversion = () => {
    cancelRenderRef.current = true;
  };

  const cropPixelReadout = useMemo(() => {
    const pxW = Math.round((crop.w / 100) * sourceSize.width);
    const pxH = Math.round((crop.h / 100) * sourceSize.height);
    const pxX = Math.round((crop.x / 100) * sourceSize.width);
    const pxY = Math.round((crop.y / 100) * sourceSize.height);
    return { pxW, pxH, pxX, pxY };
  }, [crop, sourceSize.height, sourceSize.width]);

  const codeEditorSection = (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleFileDrop}
      className={`rounded-xl border p-3.5 transition ${
        isDragOver
          ? "border-sky-400 bg-sky-500/10"
          : "border-white/10 bg-[#050912]"
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] p-1">
          <button
            type="button"
            onClick={() => setEditorTab("html")}
            className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 text-xs font-semibold transition ${
              editorTab === "html" ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            <Code2 size={13} aria-hidden="true" />
            HTML
          </button>
          <button
            type="button"
            onClick={() => setEditorTab("css")}
            className={`inline-flex min-h-[36px] items-center whitespace-nowrap shrink-0 rounded-md px-3 text-xs font-semibold transition ${
              editorTab === "css" ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            CSS
          </button>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
        >
          <Upload size={13} aria-hidden="true" />
          Drop / Upload .html
        </button>
      </div>

      {uploadedName && (
        <div className="mb-2.5 flex items-center justify-between gap-2 rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-2 text-xs text-sky-200">
          <span className="flex min-w-0 items-center gap-2 truncate">
            <FileCode2 size={14} className="shrink-0 text-sky-400" aria-hidden="true" />
            <span className="truncate font-mono">{uploadedName}</span>
          </span>
          <button
            type="button"
            onClick={() => applyTemplate(templateId)}
            className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-sky-300 hover:text-white"
          >
            Clear
          </button>
        </div>
      )}

      {editorTab === "html" ? (
        <textarea
          aria-label="HTML markup editor"
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          rows={11}
          spellCheck={false}
          className="w-full resize-y rounded-lg border border-white/10 bg-[#080F1E] p-3 font-mono text-xs leading-relaxed text-sky-100 outline-none focus:border-sky-400"
          placeholder="<div>Paste HTML markup or upload an .html file...</div>"
        />
      ) : (
        <textarea
          aria-label="CSS stylesheet editor"
          value={css}
          onChange={(e) => setCss(e.target.value)}
          rows={11}
          spellCheck={false}
          className="w-full resize-y rounded-lg border border-white/10 bg-[#080F1E] p-3 font-mono text-xs leading-relaxed text-emerald-100 outline-none focus:border-sky-400"
          placeholder=".stage { background: #050E1F; color: #fff; }"
        />
      )}

      <p className="mt-2 font-mono text-[11px] text-slate-400">
        Supports full .html files, @keyframes, and --progress (0 to 1)
      </p>
    </div>
  );

  const cropControlsSection = (
    <div className="rounded-xl border border-white/10 bg-[#050912] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Crop size={14} aria-hidden="true" />
          Frame &amp; Custom Cropping
        </p>
        <span className="font-mono text-[11px] tabular-nums text-slate-400">
          {cropPixelReadout.pxW}×{cropPixelReadout.pxH} px
        </span>
      </div>

      {/* Custom Output Resolution Inputs when Custom Crop is active */}
      {formatId === "custom" && (
        <div className="mt-3.5 grid grid-cols-2 gap-3 border-b border-white/10 pb-3.5">
          <label className="block text-xs text-slate-300">
            Output Width (px)
            <input
              type="number"
              min={240}
              max={2560}
              step={2}
              value={customW}
              onChange={(e) => setCustomW(evenPx(Number(e.target.value) || 240))}
              className={`${controlInputCls} font-mono tabular-nums`}
            />
          </label>
          <label className="block text-xs text-slate-300">
            Output Height (px)
            <input
              type="number"
              min={240}
              max={2560}
              step={2}
              value={customH}
              onChange={(e) => setCustomH(evenPx(Number(e.target.value) || 240))}
              className={`${controlInputCls} font-mono tabular-nums`}
            />
          </label>
        </div>
      )}

      {/* HTML Layout Viewport & Fit Mode */}
      <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs text-slate-300">
          HTML Layout Viewport
          <select
            value={sourceMode}
            onChange={(e) => selectSourceViewport(e.target.value as SourceMode)}
            className={controlInputCls}
          >
            <option value="auto">Match Output ({outputSize.width}×{outputSize.height})</option>
            <option value="desktop">Desktop HTML (1920×1080)</option>
            <option value="square">Square Layout (1080×1080)</option>
            <option value="reels">Vertical Layout (1080×1920)</option>
          </select>
        </label>

        <label className="block text-xs text-slate-300">
          Crop Fit Mode
          <select
            value={fitMode}
            onChange={(e) => setFitMode(e.target.value as FitMode)}
            className={controlInputCls}
          >
            <option value="cover">Fill Output Frame (Cover)</option>
            <option value="contain">Fit Inside Frame (Contain)</option>
          </select>
        </label>
      </div>

      {/* Interactive Crop Box */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-300">
          <span>Drag handles to crop HTML viewport</span>
          <button
            type="button"
            onClick={() => setLockCropAspect((v) => !v)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border px-2.5 text-[11px] font-medium transition ${
              lockCropAspect
                ? "border-sky-400/50 bg-sky-500/15 text-sky-200"
                : "border-white/15 bg-white/[0.04] text-slate-300"
            }`}
          >
            {lockCropAspect ? <Lock size={12} aria-hidden="true" /> : <Unlock size={12} aria-hidden="true" />}
            {lockCropAspect ? "Aspect locked" : "Free crop"}
          </button>
        </div>

        <div className="flex justify-center rounded-lg border border-white/10 bg-[#02050B] p-3">
          <div
            ref={cropStageRef}
            className="relative w-full overflow-hidden rounded border border-white/15 select-none"
            style={{
              aspectRatio: `${sourceSize.width} / ${sourceSize.height}`,
              maxHeight: "230px",
              maxWidth: sourceSize.height > sourceSize.width ? "160px" : "100%",
              touchAction: "none",
            }}
          >
            <canvas
              ref={cropSourceCanvasRef}
              aria-label="Source HTML crop area"
              className="block h-full w-full object-fill"
            />

            {/* Dimmed outside mask */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/45" />

            {/* Interactive Crop Selection Box */}
            <div
              role="presentation"
              onPointerDown={(e) => startCropDrag(e, "move")}
              className="absolute cursor-move border-2 border-sky-400 shadow-[0_0_0_9999px_rgba(2,5,11,0.52)]"
              style={{
                left: `${crop.x}%`,
                top: `${crop.y}%`,
                width: `${crop.w}%`,
                height: `${crop.h}%`,
                touchAction: "none",
              }}
            >
              {/* Rule of thirds hairlines */}
              <div className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-white/25" />
              <div className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-white/25" />
              <div className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-white/25" />
              <div className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-white/25" />

              {/* 44x44px touch corner handles */}
              {(["nw", "ne", "sw", "se"] as const).map((corner) => {
                const posCls =
                  corner === "nw"
                    ? "-left-5 -top-5 cursor-nwse-resize"
                    : corner === "ne"
                      ? "-right-5 -top-5 cursor-nesw-resize"
                      : corner === "sw"
                        ? "-bottom-5 -left-5 cursor-nesw-resize"
                        : "-bottom-5 -right-5 cursor-nwse-resize";
                return (
                  <button
                    key={corner}
                    type="button"
                    aria-label={`Resize ${corner} crop handle`}
                    onPointerDown={(e) => startCropDrag(e, corner)}
                    className={`absolute flex h-11 w-11 items-center justify-center ${posCls}`}
                    style={{ touchAction: "none" }}
                  >
                    <span className="h-3.5 w-3.5 rounded-sm border border-[#050912] bg-sky-400 shadow" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Numeric Crop Sliders */}
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <label className="block text-[11px] text-slate-300">
            <span className="flex justify-between">
              <span>X Offset</span>
              <span className="font-mono tabular-nums">{crop.x.toFixed(0)}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(0, 100 - crop.w)}
              step={1}
              value={crop.x}
              onChange={(e) => setCrop((c) => clampCrop({ ...c, x: Number(e.target.value) }))}
              className="mt-1.5 h-6 w-full accent-[#007BFF]"
            />
          </label>
          <label className="block text-[11px] text-slate-300">
            <span className="flex justify-between">
              <span>Y Offset</span>
              <span className="font-mono tabular-nums">{crop.y.toFixed(0)}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(0, 100 - crop.h)}
              step={1}
              value={crop.y}
              onChange={(e) => setCrop((c) => clampCrop({ ...c, y: Number(e.target.value) }))}
              className="mt-1.5 h-6 w-full accent-[#007BFF]"
            />
          </label>
          <label className="block text-[11px] text-slate-300">
            <span className="flex justify-between">
              <span>Crop Width</span>
              <span className="font-mono tabular-nums">{crop.w.toFixed(0)}%</span>
            </span>
            <input
              type="range"
              min={12}
              max={100}
              step={1}
              value={crop.w}
              onChange={(e) => {
                const nextW = Number(e.target.value);
                setCrop((c) => {
                  if (!lockCropAspect) return clampCrop({ ...c, w: nextW });
                  const ratio = outputSize.width / Math.max(1, outputSize.height);
                  const srcRatio = sourceSize.width / Math.max(1, sourceSize.height);
                  return clampCrop({ ...c, w: nextW, h: (nextW * srcRatio) / ratio });
                });
              }}
              className="mt-1.5 h-6 w-full accent-[#007BFF]"
            />
          </label>
          <label className="block text-[11px] text-slate-300">
            <span className="flex justify-between">
              <span>Crop Height</span>
              <span className="font-mono tabular-nums">{crop.h.toFixed(0)}%</span>
            </span>
            <input
              type="range"
              min={12}
              max={100}
              step={1}
              value={crop.h}
              onChange={(e) => {
                const nextH = Number(e.target.value);
                setCrop((c) => {
                  if (!lockCropAspect) return clampCrop({ ...c, h: nextH });
                  const ratio = outputSize.width / Math.max(1, outputSize.height);
                  const srcRatio = sourceSize.width / Math.max(1, sourceSize.height);
                  return clampCrop({ ...c, h: nextH, w: (nextH * ratio) / srcRatio });
                });
              }}
              className="mt-1.5 h-6 w-full accent-[#007BFF]"
            />
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setCrop(
                fitCropToAspect(
                  sourceSize.width,
                  sourceSize.height,
                  outputSize.width,
                  outputSize.height
                )
              )
            }
            className="min-h-[40px] whitespace-nowrap shrink-0 rounded-md border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-sky-400"
          >
            Center Aspect Crop
          </button>
          <button
            type="button"
            onClick={() => setCrop({ x: 0, y: 0, w: 100, h: 100 })}
            className="min-h-[40px] whitespace-nowrap shrink-0 rounded-md border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-sky-400"
          >
            Reset Full Frame
          </button>
        </div>
      </div>
    </div>
  );

  const exportSettingsSection = (
    <div className="rounded-xl border border-white/10 bg-[#050912] p-4">
      <p className="flex items-center gap-2 text-xs font-semibold text-sky-300">
        <Settings2 size={14} aria-hidden="true" />
        Video &amp; Motion Settings
      </p>

      <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
        <label className="block text-xs text-slate-300">
          Output Format
          <select
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value as ExportFormat)}
            className={controlInputCls}
          >
            <option value="mp4">MP4 (H.264 Universal)</option>
            <option value="webm">WebM (VP9 / VP8)</option>
          </select>
        </label>

        {formatId === "landscape" ? (
          <label className="block text-xs text-slate-300">
            Landscape Resolution
            <select
              value={landscapeQuality}
              onChange={(e) => setLandscapeQuality(e.target.value as "1080p" | "720p")}
              className={controlInputCls}
            >
              <option value="1080p">Full HD 1920×1080</option>
              <option value="720p">HD 1280×720</option>
            </select>
          </label>
        ) : (
          <label className="block text-xs text-slate-300">
            Frame Rate (FPS)
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className={controlInputCls}
            >
              <option value={24}>24 fps (Cinematic)</option>
              <option value={30}>30 fps (Standard)</option>
              <option value={60}>60 fps (Ultra Smooth)</option>
            </select>
          </label>
        )}

        {formatId === "landscape" && (
          <label className="block text-xs text-slate-300">
            Frame Rate (FPS)
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className={controlInputCls}
            >
              <option value={24}>24 fps (Cinematic)</option>
              <option value={30}>30 fps (Standard)</option>
              <option value={60}>60 fps (Ultra Smooth)</option>
            </select>
          </label>
        )}

        <label className="block text-xs text-slate-300">
          Duration (seconds)
          <input
            type="number"
            min={1}
            max={30}
            step={0.5}
            value={duration}
            onChange={(e) => setDuration(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
            className={`${controlInputCls} font-mono tabular-nums`}
          />
        </label>

        <label className="block text-xs text-slate-300">
          Motion Wrapper
          <select
            value={motion}
            onChange={(e) => setMotion(e.target.value as MotionStyle)}
            className={controlInputCls}
          >
            <option value="none">CSS Keyframes Only</option>
            <option value="fade">Fade In &amp; Out</option>
            <option value="zoom-in">Slow Zoom In</option>
            <option value="slide-up">Slide-Up Reveal</option>
          </select>
        </label>

        <label className="block text-xs text-slate-300">
          <span className="flex justify-between">
            <span>Video Bitrate</span>
            <span className="font-mono tabular-nums">{bitrateMbps} Mbps</span>
          </span>
          <input
            type="range"
            min={2}
            max={16}
            step={1}
            value={bitrateMbps}
            onChange={(e) => setBitrateMbps(Number(e.target.value))}
            className="mt-3 h-6 w-full accent-[#007BFF]"
          />
        </label>

        <label className="block text-xs text-slate-300">
          Canvas Backdrop
          <div className="mt-1.5 flex items-center gap-2">
            <input
              type="color"
              aria-label="Canvas background color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-11 w-12 shrink-0 cursor-pointer rounded border border-white/15 bg-transparent"
            />
            <input
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#060C18] px-3 py-2 font-mono text-xs text-white outline-none focus:border-sky-400"
            />
          </div>
        </label>

        <label className="block text-xs text-slate-300">
          <span className="flex justify-between">
            <span>Inner Padding</span>
            <span className="font-mono tabular-nums">{paddingPx}px</span>
          </span>
          <input
            type="range"
            min={0}
            max={80}
            step={4}
            value={paddingPx}
            onChange={(e) => setPaddingPx(Number(e.target.value))}
            className="mt-3 h-6 w-full accent-[#007BFF]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0A1220] p-3.5 shadow-[0_24px_80px_rgba(2,5,11,0.5)] sm:p-6">
      <input
        ref={fileInputRef}
        type="file"
        accept=".html,.htm,text/html"
        onChange={handleHtmlUpload}
        className="hidden"
      />

      {/* Top Studio Bar: Templates + Upload HTML */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => applyTemplate(t.id)}
              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg px-3.5 text-xs font-medium transition ${
                templateId === t.id && !uploadedName
                  ? "bg-[#007BFF] text-white"
                  : "border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/10"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-sky-400/40 bg-sky-500/15 px-4 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/25 sm:flex-initial"
          >
            <Upload size={14} aria-hidden="true" />
            Upload .html file
          </button>
          <button
            type="button"
            onClick={() => applyTemplate(templateId)}
            aria-label="Reset studio to active preset"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-300 transition hover:border-sky-400 hover:text-white"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Format Switcher: 3 Main Sizes (Reels, Landscape, Square) + Custom Crop */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { id: "reels" as const, title: "Reels", dims: "9:16 · 1080×1920", Icon: Smartphone },
          { id: "landscape" as const, title: "Landscape", dims: landscapeQuality === "720p" ? "16:9 · 1280×720" : "16:9 · 1920×1080", Icon: Monitor },
          { id: "square" as const, title: "Square", dims: "1:1 · 1080×1080", Icon: Square },
          { id: "custom" as const, title: "Custom Crop", dims: `${evenPx(customW)}×${evenPx(customH)}`, Icon: Crop },
        ].map(({ id, title, dims, Icon }) => {
          const active = formatId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => selectFormat(id)}
              className={`flex min-h-[52px] items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                active
                  ? "border-sky-400 bg-[#007BFF]/20 text-white"
                  : "border-white/10 bg-[#050912] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <Icon
                size={16}
                className={`shrink-0 ${active ? "text-sky-400" : "text-slate-400"}`}
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold">{title}</span>
                <span className="block truncate font-mono text-[11px] tabular-nums text-slate-400">
                  {dims}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile-First Section Tabs (< lg only) */}
      <div className="mt-4 grid grid-cols-4 gap-1 rounded-xl border border-white/10 bg-[#050912] p-1 lg:hidden">
        {[
          { id: "preview" as const, label: "Preview", Icon: Play },
          { id: "code" as const, label: "HTML", Icon: Code2 },
          { id: "crop" as const, label: "Crop", Icon: Crop },
          { id: "settings" as const, label: "Settings", Icon: SlidersHorizontal },
        ].map(({ id, label, Icon }) => {
          const active = mobileTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setMobileTab(id)}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-lg px-2 text-[11px] font-medium transition ${
                active ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              <Icon size={16} aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Responsive Workbench */}
      <div className="mt-4 grid gap-5 lg:grid-cols-12">
        {/* LEFT COLUMN (Desktop tabbed panel, Mobile displays selected tab when not Preview) */}
        <div
          className={`flex flex-col gap-4 lg:col-span-5 ${
            mobileTab === "preview" ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Desktop Panel Tabs */}
          <div className="hidden grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#050912] p-1 lg:grid">
            {[
              { id: "code" as const, label: "HTML & CSS", Icon: Code2 },
              { id: "crop" as const, label: "Custom Crop", Icon: Crop },
              { id: "settings" as const, label: "Settings", Icon: Settings2 },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDesktopSideTab(id)}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 text-xs font-semibold transition ${
                  desktopSideTab === id
                    ? "bg-[#007BFF] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Icon size={14} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          {/* Mobile shows matching tab; Desktop shows matching desktopSideTab */}
          <div className={`${mobileTab === "code" ? "block" : "hidden"} ${desktopSideTab === "code" ? "lg:block" : "lg:hidden"}`}>
            {codeEditorSection}
          </div>
          <div className={`${mobileTab === "crop" ? "block" : "hidden"} ${desktopSideTab === "crop" ? "lg:block" : "lg:hidden"}`}>
            {cropControlsSection}
          </div>
          <div className={`${mobileTab === "settings" ? "block" : "hidden"} ${desktopSideTab === "settings" ? "lg:block" : "lg:hidden"}`}>
            {exportSettingsSection}
          </div>
        </div>

        {/* RIGHT COLUMN: Live Preview Stage, Timeline Scrubber, Convert Action & MP4 Output */}
        <div
          className={`flex flex-col gap-4 lg:col-span-7 ${
            mobileTab === "preview" ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* Preview Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="font-semibold text-white">{outputSize.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {outputSize.width}×{outputSize.height}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{fps} fps</span>
              {isCropActive && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-sky-300">Cropped</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSafeGrid((v) => !v)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 text-xs font-medium transition ${
                  showSafeGrid
                    ? "border-sky-400 bg-sky-500/20 text-sky-200"
                    : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-white"
                }`}
              >
                <Grid size={13} aria-hidden="true" />
                Guides
              </button>
              <button
                type="button"
                onClick={downloadPoster}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
              >
                <ImageIcon size={13} aria-hidden="true" />
                PNG
              </button>
            </div>
          </div>

          {/* Live Stage Viewport */}
          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#04070E] p-3 sm:min-h-[360px] sm:p-5">
            <div
              className="relative w-full overflow-hidden rounded-lg shadow-2xl"
              style={{
                aspectRatio: `${outputSize.width} / ${outputSize.height}`,
                maxHeight: "420px",
                maxWidth:
                  outputSize.height > outputSize.width
                    ? "250px"
                    : outputSize.height === outputSize.width
                      ? "380px"
                      : "100%",
              }}
            >
              <canvas
                ref={previewCanvasRef}
                aria-label="Live HTML to MP4 frame preview"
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

          {/* Timeline Scrubber */}
          <div className="rounded-xl border border-white/10 bg-[#050912] p-3.5 sm:p-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={exportStatus === "rendering"}
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#0B1F3B] transition hover:bg-sky-300 disabled:opacity-50"
                aria-label={isPlaying ? "Pause timeline preview" : "Play timeline preview"}
              >
                {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              </button>

              <div className="min-w-0 flex-1">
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
                  className="h-7 w-full accent-[#007BFF]"
                />
              </div>

              <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-slate-200">
                {currentTime.toFixed(2)}s / {duration.toFixed(2)}s
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Thumb-Reachable Convert Action & Video Result Bar */}
      <div className="mt-5 rounded-xl border border-white/10 bg-[#050912] p-4">
        {exportStatus === "rendering" ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-sky-300">
                  Encoding {exportFormat.toUpperCase()} locally ({outputSize.width}×{outputSize.height})
                </span>
                <span className="font-mono tabular-nums text-white">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#007BFF] transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={cancelConversion}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-rose-400/50 bg-rose-500/15 px-5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25"
            >
              <Square size={12} aria-hidden="true" />
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs tabular-nums text-slate-400">
              {outputSize.width}×{outputSize.height} · {Math.round(duration * fps)} frames · {fps} fps · {bitrateMbps} Mbps · {exportFormat.toUpperCase()}
            </p>
            <button
              type="button"
              onClick={startConversion}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#007BFF] px-6 text-sm font-semibold text-white transition hover:bg-[#0062D1] active:scale-[0.99] sm:w-auto"
            >
              <Film size={16} aria-hidden="true" />
              Convert HTML to {exportFormat.toUpperCase()}
            </button>
          </div>
        )}

        {statusNotice && (
          <p className="mt-3 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
            {statusNotice}
          </p>
        )}

        {exportStatus === "error" && errorMsg && (
          <p role="alert" className="mt-3 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Rendered MP4 Output Card */}
      {videoOutput && exportStatus === "done" && (
        <div className="mt-4 rounded-xl border border-emerald-400/35 bg-[#041825] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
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
            className="mt-3 max-h-[340px] w-full rounded-lg bg-black"
          />

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <a
              href={videoOutput.url}
              download={videoOutput.fileName}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#10B981] px-6 text-xs font-bold text-[#02050B] transition hover:bg-[#34D399]"
            >
              <Download size={14} aria-hidden="true" />
              Download .{videoOutput.ext.toUpperCase()} Video
            </a>
            <button
              type="button"
              onClick={startConversion}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-white/20 px-5 text-xs font-medium text-white transition hover:bg-white/10"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Re-render
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
