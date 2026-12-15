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
  ChevronLeft,
  ChevronRight,
  Clock,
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
  Repeat,
  RotateCcw,
  ShieldCheck,
  SkipBack,
  SlidersHorizontal,
  Smartphone,
  Square,
  Trash2,
  Unlock,
  Upload,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import {
  buildExportSandboxSrcDoc,
  buildLivePreviewSrcDoc,
  clampCrop,
  createBackgroundScheduler,
  createLiveIframeCapturer,
  createPagedMp4Stream,
  detectHtmlAudioPotential,
  drawCroppedCanvas,
  evenPx,
  fitCropToAspect,
  parseUploadedHtmlDocument,
  pickMediaRecorderMime,
  pickWebCodecsAudioConfig,
  pickWebCodecsConfig,
  startSilentKeepAlive,
  type CropRect,
  type ExportFormat,
  type FitMode,
  type MotionStyle,
} from "./htmlVideoEngine";
import { purgeLegacyToolStorage } from "./localVideoStore";

type FormatId = "reels" | "landscape" | "square" | "custom";
type QualityPreset = "1080p" | "720p";
type SourceMode = "auto" | "desktop" | "square" | "reels";
type MobileTab = "preview" | "setup" | "crop" | "code";
type DesktopSideTab = "setup" | "crop" | "code";
type CodeTab = "html" | "css" | "js" | "head";
type CropDragKind = "move" | "nw" | "ne" | "sw" | "se";

const MAX_DURATION_SEC = 300; // 5 minutes

type TemplatePreset = {
  id: string;
  name: string;
  defaultFormat: FormatId;
  duration: number;
  bg: string;
  html: string;
  css: string;
  js: string;
  headTags: string;
};

const CANVAS_ORBIT_TEMPLATE: TemplatePreset = {
  id: "canvas-particles",
  name: "Canvas Orbit Grid",
  defaultFormat: "reels",
  duration: 5,
  bg: "#040814",
  headTags: "",
  html: `<canvas id="bg"></canvas>
<div class="overlay">
  <p class="tag">GENERATIVE CANVAS + JS</p>
  <h2>Connected Systems</h2>
  <p class="desc">Full HTML5 Canvas physics, JavaScript motion loops, and HTML audio SFX export cleanly to MP4.</p>
</div>`,
  css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, -apple-system, sans-serif; color: #fff; background: #040814; }
#bg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.overlay {
  position: relative;
  z-index: 2;
  height: 100%;
  padding: clamp(44px, 7vw, 84px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(180deg, rgba(4,8,20,0.05) 36%, rgba(4,8,20,0.9) 100%);
}
.tag { font-size: clamp(13px, 1.5vw, 18px); font-weight: 700; letter-spacing: 0.22em; color: #38BDF8; }
h2 { margin-top: 16px; font-size: clamp(44px, 6.4vw, 76px); line-height: 1.04; font-weight: 800; letter-spacing: -0.03em; }
.desc { margin-top: 18px; font-size: clamp(20px, 2.5vw, 28px); line-height: 1.45; color: #CBD5E1; max-width: 820px; }`,
  js: `const c = document.getElementById("bg");
const ctx = c.getContext("2d");
const w = (c.width = window.innerWidth || 1080);
const h = (c.height = window.innerHeight || 1920);
const minDim = Math.min(w, h);

const nodes = Array.from({ length: 24 }, (_, i) => ({
  angle: (i / 24) * Math.PI * 2,
  radius: minDim * 0.16 + (i % 4) * (minDim * 0.068),
  speed: 0.65 + (i % 3) * 0.35,
  size: Math.max(4, minDim * 0.005) + (i % 3) * 3
}));

const t0 = performance.now();
function loop(now) {
  const sec = (now - t0) / 1000;
  ctx.fillStyle = "#040814";
  ctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.4;
  const pts = nodes.map((n) => ({
    x: cx + Math.cos(n.angle + sec * n.speed) * n.radius,
    y: cy + Math.sin(n.angle + sec * n.speed) * (n.radius * 0.78),
    r: n.size
  }));

  ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
  ctx.lineWidth = 2;
  const linkThreshold = minDim * 0.24;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (dist < linkThreshold) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }

  for (const p of pts) {
    ctx.fillStyle = "#60A5FA";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${rem.toString().padStart(2, "0")}`;
}

function formatPreciseClock(sec: number): string {
  const safe = Math.max(0, sec);
  const mins = Math.floor(safe / 60);
  const rem = safe - mins * 60;
  const whole = Math.floor(rem);
  const tenths = Math.floor((rem - whole) * 10);
  return `${mins}:${whole.toString().padStart(2, "0")}.${tenths}`;
}

const DURATION_CHIPS = [
  { sec: 5, label: "5s" },
  { sec: 15, label: "15s" },
  { sec: 30, label: "30s" },
  { sec: 60, label: "1m" },
  { sec: 180, label: "3m" },
  { sec: 300, label: "5m" },
];

const controlInputCls =
  "mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700/70 bg-[#0A1324] px-3 py-2 text-sm sm:text-xs text-white placeholder-slate-400 outline-none transition focus:border-sky-400";

export default function HtmlToVideoClient() {
  const [uploadedName, setUploadedName] = useState<string>("");
  const [uploadedBytes, setUploadedBytes] = useState<number>(0);
  const [codeTab, setCodeTab] = useState<CodeTab>("html");
  const [mobileTab, setMobileTab] = useState<MobileTab>("preview");
  const [desktopSideTab, setDesktopSideTab] = useState<DesktopSideTab>("setup");

  const [html, setHtml] = useState<string>(CANVAS_ORBIT_TEMPLATE.html);
  const [css, setCss] = useState<string>(CANVAS_ORBIT_TEMPLATE.css);
  const [js, setJs] = useState<string>(CANVAS_ORBIT_TEMPLATE.js);
  const [headTags, setHeadTags] = useState<string>(CANVAS_ORBIT_TEMPLATE.headTags);
  const [bodyClass, setBodyClass] = useState<string>("");
  const [bodyStyle, setBodyStyle] = useState<string>("");
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  // Format & Resolution (Reels 9:16 default)
  const [formatId, setFormatId] = useState<FormatId>("reels");
  const [qualityPreset, setQualityPreset] = useState<QualityPreset>("1080p");
  const [customW, setCustomW] = useState<number>(1080);
  const [customH, setCustomH] = useState<number>(1350);

  // Source Viewport & Cropper
  const [sourceMode, setSourceMode] = useState<SourceMode>("auto");
  const [crop, setCrop] = useState<CropRect>({ x: 0, y: 0, w: 100, h: 100 });
  const [lockCropAspect, setLockCropAspect] = useState<boolean>(true);
  const [fitMode, setFitMode] = useState<FitMode>("cover");
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);

  // Video & Audio Export Settings (up to 5 minutes / 300s)
  const [fps, setFps] = useState<number>(30);
  const [duration, setDuration] = useState<number>(CANVAS_ORBIT_TEMPLATE.duration);
  const [bitrateMbps, setBitrateMbps] = useState<number>(6);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("mp4");
  const [bgColor, setBgColor] = useState<string>(CANVAS_ORBIT_TEMPLATE.bg);
  const [paddingPx, setPaddingPx] = useState<number>(0);
  const [motion, setMotion] = useState<MotionStyle>("none");
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  // Playback & Export State
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [loopPlayback, setLoopPlayback] = useState<boolean>(true);
  const [previewNonce, setPreviewNonce] = useState<number>(0);
  const [exportStatus, setExportStatus] = useState<"idle" | "rendering" | "done" | "error">("idle");
  const [progressPct, setProgressPct] = useState<number>(0);
  const [progressFrame, setProgressFrame] = useState<{ current: number; total: number }>({ current: 0, total: 0 });
  const [etaText, setEtaText] = useState<string>("");
  const [engineBadge, setEngineBadge] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [videoOutput, setVideoOutput] = useState<{
    url: string;
    blob: Blob;
    sizeBytes: number;
    ext: string;
    mimeLabel: string;
    width: number;
    height: number;
    durationSec: number;
    fileName: string;
  } | null>(null);
  const [posterUrl, setPosterUrl] = useState<string>("");

  const [previewBounds, setPreviewBounds] = useState<{ w: number; h: number }>({ w: 560, h: 360 });
  const [cropBounds, setCropBounds] = useState<{ w: number; h: number }>({ w: 320, h: 220 });

  const previewOuterRef = useRef<HTMLDivElement | null>(null);
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);
  const cropOuterRef = useRef<HTMLDivElement | null>(null);
  const cropStageRef = useRef<HTMLDivElement | null>(null);
  const cancelRenderRef = useRef<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoUrlRef = useRef<string>("");

  const dragStateRef = useRef<{
    kind: CropDragKind;
    startX: number;
    startY: number;
    stageW: number;
    stageH: number;
    startCrop: CropRect;
    targetRatio: number | null;
  } | null>(null);

  // Clean up any legacy IndexedDB/localStorage data so website storage stays untouched
  useEffect(() => {
    purgeLegacyToolStorage();
    return () => {
      if (videoUrlRef.current) {
        URL.revokeObjectURL(videoUrlRef.current);
        videoUrlRef.current = "";
      }
    };
  }, []);

  const outputSize = useMemo(() => {
    const hd720 = qualityPreset === "720p";
    if (formatId === "reels") {
      return hd720
        ? { width: 720, height: 1280, label: "Reels (720p Fast)" }
        : { width: 1080, height: 1920, label: "Reels (9:16)" };
    }
    if (formatId === "landscape") {
      return hd720
        ? { width: 1280, height: 720, label: "Landscape (720p Fast)" }
        : { width: 1920, height: 1080, label: "Landscape (16:9)" };
    }
    if (formatId === "square") {
      return hd720
        ? { width: 720, height: 720, label: "Square (720p Fast)" }
        : { width: 1080, height: 1080, label: "Square (1:1)" };
    }
    return {
      width: evenPx(customW, 240, 2560),
      height: evenPx(customH, 240, 2560),
      label: "Custom Crop",
    };
  }, [customH, customW, formatId, qualityPreset]);

  const sourceSize = useMemo(() => {
    if (sourceMode === "desktop") return { width: 1920, height: 1080, label: "Desktop 1920×1080" };
    if (sourceMode === "square") return { width: 1080, height: 1080, label: "Square 1080×1080" };
    if (sourceMode === "reels") return { width: 1080, height: 1920, label: "Reels 1080×1920" };
    return { width: outputSize.width, height: outputSize.height, label: "Match Output" };
  }, [outputSize.height, outputSize.width, sourceMode]);

  const isCropActive = crop.x > 0.2 || crop.y > 0.2 || crop.w < 99.8 || crop.h < 99.8;

  const htmlHasAudio = useMemo(
    () => detectHtmlAudioPotential(html, js, headTags),
    [headTags, html, js]
  );

  const cropActiveInUi = mobileTab === "crop" || desktopSideTab === "crop";

  const fittedPreviewBox = useMemo(() => {
    const maxW = Math.max(160, previewBounds.w);
    const maxH = Math.max(180, previewBounds.h);
    const ratio = outputSize.width / Math.max(1, outputSize.height);
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    return { w: Math.round(w), h: Math.round(h) };
  }, [outputSize.height, outputSize.width, previewBounds.h, previewBounds.w]);

  const fittedCropBox = useMemo(() => {
    const maxW = Math.max(140, cropBounds.w);
    const maxH = Math.max(140, cropBounds.h);
    const ratio = sourceSize.width / Math.max(1, sourceSize.height);
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    return { w: Math.round(w), h: Math.round(h) };
  }, [cropBounds.h, cropBounds.w, sourceSize.height, sourceSize.width]);

  const [debouncedCode, setDebouncedCode] = useState({
    html,
    css,
    js,
    headTags,
    bodyClass,
    bodyStyle,
    bgColor,
    paddingPx,
    duration,
    motion,
    srcW: sourceSize.width,
    srcH: sourceSize.height,
    audioEnabled,
  });

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedCode({
        html,
        css,
        js,
        headTags,
        bodyClass,
        bodyStyle,
        bgColor,
        paddingPx,
        duration,
        motion,
        srcW: sourceSize.width,
        srcH: sourceSize.height,
        audioEnabled,
      });
    }, 180);
    return () => clearTimeout(id);
  }, [
    audioEnabled,
    bgColor,
    bodyClass,
    bodyStyle,
    css,
    duration,
    headTags,
    html,
    js,
    motion,
    paddingPx,
    sourceSize.height,
    sourceSize.width,
  ]);

  const previewSrcDoc = useMemo(() => {
    return buildLivePreviewSrcDoc({
      html: debouncedCode.html,
      css: debouncedCode.css,
      js: debouncedCode.js,
      headTags: debouncedCode.headTags,
      bodyClass: debouncedCode.bodyClass,
      bodyStyle: debouncedCode.bodyStyle,
      width: debouncedCode.srcW,
      height: debouncedCode.srcH,
      bgColor: debouncedCode.bgColor,
      paddingPx: debouncedCode.paddingPx,
      durationSec: debouncedCode.duration,
      motion: debouncedCode.motion,
      audioEnabled: debouncedCode.audioEnabled,
    });
  }, [debouncedCode]);

  useEffect(() => {
    const pOuter = previewOuterRef.current;
    const cOuter = cropOuterRef.current;
    if (typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width <= 0 || height <= 0) continue;
        if (entry.target === pOuter) {
          setPreviewBounds({
            w: width,
            h: Math.min(height, window.innerWidth < 640 ? 330 : 410),
          });
        } else if (entry.target === cOuter) {
          setCropBounds({ w: width, h: Math.min(height, 220) });
        }
      }
    });

    if (pOuter) ro.observe(pOuter);
    if (cOuter) ro.observe(cOuter);
    return () => ro.disconnect();
  }, [mobileTab, desktopSideTab, formatId, sourceMode, qualityPreset]);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (!ev.data || typeof ev.data !== "object") return;
      if (
        previewIframeRef.current?.contentWindow &&
        ev.source !== previewIframeRef.current.contentWindow
      ) {
        return;
      }
      if (ev.data.type === "__devntom_preview_state") {
        if (typeof ev.data.timeSec === "number") {
          setCurrentTime(ev.data.timeSec);
        }
        if (typeof ev.data.isPlaying === "boolean") {
          setIsPlaying(ev.data.isPlaying);
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    previewIframeRef.current?.contentWindow?.postMessage(
      {
        type: "__devntom_config",
        playbackRate,
        loop: loopPlayback,
        durationSec: duration,
      },
      "*"
    );
  }, [duration, loopPlayback, playbackRate]);

  useEffect(() => {
    const onPointerMove = (ev: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      const dxPct = ((ev.clientX - drag.startX) / Math.max(1, drag.stageW)) * 100;
      const dyPct = ((ev.clientY - drag.startY) / Math.max(1, drag.stageH)) * 100;
      const sc = drag.startCrop;

      if (drag.kind === "move") {
        setCrop(clampCrop({ x: sc.x + dxPct, y: sc.y + dyPct, w: sc.w, h: sc.h }));
        return;
      }

      let nextX = sc.x;
      let nextY = sc.y;
      let nextW = sc.w;
      let nextH = sc.h;

      if (drag.kind.includes("e")) nextW = Math.max(12, Math.min(100 - sc.x, sc.w + dxPct));
      if (drag.kind.includes("w")) {
        const clampedDx = Math.max(-sc.x, Math.min(sc.w - 12, dxPct));
        nextX = sc.x + clampedDx;
        nextW = sc.w - clampedDx;
      }
      if (drag.kind.includes("s")) nextH = Math.max(12, Math.min(100 - sc.y, sc.h + dyPct));
      if (drag.kind.includes("n")) {
        const clampedDy = Math.max(-sc.y, Math.min(sc.h - 12, dyPct));
        nextY = sc.y + clampedDy;
        nextH = sc.h - clampedDy;
      }

      if (drag.targetRatio && lockCropAspect) {
        const sourceRatio = sourceSize.width / Math.max(1, sourceSize.height);
        const hFromW = (nextW * sourceRatio) / drag.targetRatio;
        if (nextY + hFromW <= 100 && hFromW >= 10) {
          if (drag.kind.includes("n")) nextY = sc.y + (sc.h - hFromW);
          nextH = hFromW;
        } else {
          const wFromH = (nextH * drag.targetRatio) / sourceRatio;
          if (nextX + wFromH <= 100 && wFromH >= 10) {
            if (drag.kind.includes("w")) nextX = sc.x + (sc.w - wFromH);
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

  const selectFormat = (next: FormatId) => {
    setFormatId(next);
    const hd720 = qualityPreset === "720p";
    const target =
      next === "reels"
        ? hd720 ? { w: 720, h: 1280 } : { w: 1080, h: 1920 }
        : next === "landscape"
          ? hd720 ? { w: 1280, h: 720 } : { w: 1920, h: 1080 }
          : next === "square"
            ? hd720 ? { w: 720, h: 720 } : { w: 1080, h: 1080 }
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
      setMobileTab("crop");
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

  const resetStarterTemplate = () => {
    setUploadedName("");
    setUploadedBytes(0);
    setHtml(CANVAS_ORBIT_TEMPLATE.html);
    setCss(CANVAS_ORBIT_TEMPLATE.css);
    setJs(CANVAS_ORBIT_TEMPLATE.js);
    setHeadTags(CANVAS_ORBIT_TEMPLATE.headTags);
    setBodyClass("");
    setBodyStyle("");
    setDuration(CANVAS_ORBIT_TEMPLATE.duration);
    setBgColor(CANVAS_ORBIT_TEMPLATE.bg);
    setCurrentTime(0);
    setIsPlaying(true);
    setPreviewNonce((n) => n + 1);
    setErrorMsg("");
    setSourceMode("auto");
    setCrop({ x: 0, y: 0, w: 100, h: 100 });
    setFormatId("reels");
  };

  const processHtmlFile = useCallback(
    async (file: File) => {
      const raw = await file.text();
      if (!raw.trim()) return;

      const bundle = parseUploadedHtmlDocument(raw);
      setUploadedName(file.name);
      setUploadedBytes(file.size);
      setHtml(bundle.html);
      setCss(bundle.css);
      setJs(bundle.js);
      setHeadTags(bundle.headTags);
      setBodyClass(bundle.bodyClass);
      setBodyStyle(bundle.bodyStyle);
      setCurrentTime(0);
      setIsPlaying(true);
      setPreviewNonce((n) => n + 1);
      setErrorMsg("");
      setMobileTab("preview");

      if (/<!doctype|<html/i.test(raw) && sourceMode === "auto" && formatId !== "landscape") {
        setSourceMode("desktop");
        setCrop(fitCropToAspect(1920, 1080, outputSize.width, outputSize.height));
      } else {
        setCrop({ x: 0, y: 0, w: 100, h: 100 });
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

  const toggleAudio = (explicit?: boolean) => {
    const next = typeof explicit === "boolean" ? explicit : !audioEnabled;
    setAudioEnabled(next);
    previewIframeRef.current?.contentWindow?.postMessage(
      { type: "__devntom_audio", enabled: next },
      "*"
    );
  };

  const togglePlay = useCallback(() => {
    if (exportStatus === "rendering") return;
    if (isPlaying) {
      setIsPlaying(false);
      previewIframeRef.current?.contentWindow?.postMessage(
        { type: "__devntom_pause" },
        "*"
      );
    } else {
      const resumeAt = currentTime >= duration - 0.04 ? 0 : currentTime;
      setCurrentTime(resumeAt);
      setIsPlaying(true);
      previewIframeRef.current?.contentWindow?.postMessage(
        { type: "__devntom_play", fromSec: resumeAt },
        "*"
      );
    }
  }, [currentTime, duration, exportStatus, isPlaying]);

  const seekPreview = useCallback(
    (targetSec: number, shouldPlay?: boolean) => {
      const clamped = Math.max(0, Math.min(duration, targetSec));
      const nextPlay = typeof shouldPlay === "boolean" ? shouldPlay : false;
      setIsPlaying(nextPlay);
      setCurrentTime(clamped);
      previewIframeRef.current?.contentWindow?.postMessage(
        { type: "__devntom_seek", timeSec: clamped, shouldPlay: nextPlay },
        "*"
      );
    },
    [duration]
  );

  const stepFrame = useCallback(
    (deltaFrames: number) => {
      if (exportStatus === "rendering") return;
      const frameStepSec = 1 / Math.max(1, fps);
      seekPreview(currentTime + deltaFrames * frameStepSec, false);
    },
    [currentTime, exportStatus, fps, seekPreview]
  );

  const jumpToStart = () => {
    if (exportStatus === "rendering") return;
    seekPreview(0, isPlaying);
  };

  const restartPreview = () => {
    setCurrentTime(0);
    setIsPlaying(true);
    setPreviewNonce((n) => n + 1);
  };

  const cyclePlaybackRate = () => {
    const rates = [0.5, 1, 1.5, 2];
    const idx = rates.indexOf(playbackRate);
    setPlaybackRate(rates[(idx + 1) % rates.length]);
  };

  const handlePreviewIframeLoad = () => {
    const win = previewIframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      {
        type: "__devntom_config",
        playbackRate,
        loop: loopPlayback,
        durationSec: duration,
      },
      "*"
    );
    win.postMessage({ type: "__devntom_audio", enabled: audioEnabled }, "*");
    if (!isPlaying) {
      win.postMessage(
        { type: "__devntom_seek", timeSec: currentTime, shouldPlay: false },
        "*"
      );
    }
  };

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const target = ev.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        target?.isContentEditable
      ) {
        return;
      }
      if (ev.code === "Space") {
        ev.preventDefault();
        togglePlay();
      } else if (ev.code === "ArrowLeft") {
        ev.preventDefault();
        stepFrame(-1);
      } else if (ev.code === "ArrowRight") {
        ev.preventDefault();
        stepFrame(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepFrame, togglePlay]);

  const downloadPoster = async () => {
    const doc = previewIframeRef.current?.contentDocument;
    if (!doc) return;
    const capturer = await createLiveIframeCapturer(
      doc,
      sourceSize.width,
      sourceSize.height,
      bgColor,
      { js, css, motion }
    );
    try {
      const shot = await capturer.capture();
      const canvas = document.createElement("canvas");
      canvas.width = outputSize.width;
      canvas.height = outputSize.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      drawCroppedCanvas(
        ctx,
        shot,
        sourceSize.width,
        sourceSize.height,
        outputSize.width,
        outputSize.height,
        crop,
        fitMode,
        bgColor
      );
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = `html-frame-${outputSize.width}x${outputSize.height}.png`;
      a.click();
    } finally {
      capturer.dispose();
    }
  };

  const clearRenderedOutput = () => {
    if (videoUrlRef.current) {
      URL.revokeObjectURL(videoUrlRef.current);
      videoUrlRef.current = "";
    }
    setVideoOutput(null);
    setPosterUrl("");
    setExportStatus("idle");
    setProgressPct(0);
  };

  const presentExportResult = useCallback(
    (
      blob: Blob,
      ext: string,
      mimeLabel: string,
      width: number,
      height: number,
      posterDataUrl: string,
      fileName: string
    ) => {
      if (videoUrlRef.current) {
        URL.revokeObjectURL(videoUrlRef.current);
      }
      const url = URL.createObjectURL(blob);
      videoUrlRef.current = url;
      setProgressPct(100);
      setVideoOutput({
        url,
        blob,
        sizeBytes: blob.size,
        ext,
        mimeLabel,
        width,
        height,
        durationSec: duration,
        fileName,
      });
      setPosterUrl(posterDataUrl);
      setExportStatus("done");
    },
    [duration]
  );

  // Full Live HTML + CSS + JS + Audio SFX -> MP4 / WebM Conversion
  // Works even when tab is open in background; uses zero website storage.
  const startConversion = useCallback(async () => {
    setIsPlaying(false);
    cancelRenderRef.current = false;
    setExportStatus("rendering");
    setProgressPct(0);
    setEtaText("");
    setErrorMsg("");
    setEngineBadge("");

    const originalDocTitle = typeof document !== "undefined" ? document.title : "";
    const scheduler = createBackgroundScheduler();
    const stopKeepAlive = startSilentKeepAlive();
    let wakeLock: { release?: () => Promise<void> } | null = null;
    try {
      const nav = navigator as unknown as { wakeLock?: { request: (t: "screen") => Promise<{ release?: () => Promise<void> }> } };
      if (nav.wakeLock) {
        wakeLock = await nav.wakeLock.request("screen").catch(() => null);
      }
    } catch {
      wakeLock = null;
    }

    let exportIframe: HTMLIFrameElement | null = null;
    let capturer: Awaited<ReturnType<typeof createLiveIframeCapturer>> | null = null;

    try {
      const outW = evenPx(outputSize.width, 240, 2560);
      const outH = evenPx(outputSize.height, 240, 2560);
      const srcW = sourceSize.width;
      const srcH = sourceSize.height;
      const totalFrames = Math.max(2, Math.round(duration * fps));
      setProgressFrame({ current: 0, total: totalFrames });
      const bitrateBps = bitrateMbps * 1_000_000;
      const useRealtimeAudio = audioEnabled && htmlHasAudio;

      exportIframe = document.createElement("iframe");
      exportIframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
      exportIframe.setAttribute("aria-hidden", "true");
      Object.assign(exportIframe.style, {
        position: "fixed",
        left: "0",
        top: "0",
        width: `${srcW}px`,
        height: `${srcH}px`,
        border: "0",
        opacity: "0.001",
        pointerEvents: "none",
        zIndex: "-9999",
      });

      const exportDocHtml = buildExportSandboxSrcDoc({
        html,
        css,
        js,
        headTags,
        bodyClass,
        bodyStyle,
        width: srcW,
        height: srcH,
        bgColor,
        paddingPx,
        durationSec: duration,
        motion,
        mode: useRealtimeAudio ? "realtime-audio" : "virtual",
      });

      const loadDone = new Promise<void>((resolve, reject) => {
        if (!exportIframe) return reject(new Error("Iframe mount failed"));
        const timer = setTimeout(() => resolve(), 6000);
        exportIframe.onload = () => {
          clearTimeout(timer);
          resolve();
        };
      });

      exportIframe.srcdoc = exportDocHtml;
      document.body.appendChild(exportIframe);
      await loadDone;

      const iframeWin = exportIframe.contentWindow as
        | (Window & {
            __devntomExportBridge?: {
              bootReady: boolean;
              mode: "virtual" | "realtime-audio";
              getSampleRate: () => number;
              setAudioBlockHandler: (
                fn: ((left: Float32Array, right: Float32Array, sr: number, offset: number) => void) | null
              ) => void;
              getAudioStream: () => MediaStream | null;
              stopAudio: () => void;
              stepTo: (ms: number) => void;
            };
          })
        | null;
      const iframeDoc = exportIframe.contentDocument;
      if (!iframeWin || !iframeDoc) {
        throw new Error("Unable to access HTML sandbox document for rendering.");
      }

      for (let w = 0; w < 40; w++) {
        if (iframeWin.__devntomExportBridge?.bootReady) break;
        await scheduler.wait(50);
      }

      if (iframeDoc.fonts?.ready) {
        await Promise.race([iframeDoc.fonts.ready, scheduler.wait(2500)]);
      }
      await scheduler.wait(60);

      const renderCanvas = document.createElement("canvas");
      renderCanvas.width = outW;
      renderCanvas.height = outH;
      const ctx = renderCanvas.getContext("2d", { alpha: false });
      if (!ctx) throw new Error("Unable to initialize 2D output canvas.");

      iframeWin.__devntomExportBridge?.stepTo(0);
      capturer = await createLiveIframeCapturer(iframeDoc, srcW, srcH, bgColor, {
        js,
        css,
        motion,
      });

      const engineNameMap: Record<string, string> = {
        "canvas-direct": "Turbo Canvas",
        "canvas-hybrid": "Turbo Canvas+DOM",
        "modern-screenshot": "DOM Engine",
        "html2canvas-pro": "Fallback DOM",
      };
      const readableEngine = engineNameMap[capturer.engine] || capturer.engine;
      setEngineBadge(useRealtimeAudio ? `${readableEngine} + Audio` : readableEngine);

      const frame0Shot = await capturer.capture();
      drawCroppedCanvas(ctx, frame0Shot, srcW, srcH, outW, outH, crop, fitMode, bgColor);
      const frame0Poster = renderCanvas.toDataURL("image/jpeg", 0.8);
      setPosterUrl(frame0Poster);

      const baseSlug = uploadedName
        ? uploadedName.replace(/\.html?$/i, "").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()
        : CANVAS_ORBIT_TEMPLATE.id;

      const wcConfig =
        exportFormat === "mp4"
          ? await pickWebCodecsConfig(outW, outH, fps, bitrateBps)
          : null;

      if (wcConfig) {
        const { Muxer, target, toBlob } = await createPagedMp4Stream();
        const sampleRate = iframeWin.__devntomExportBridge?.getSampleRate() || 48000;
        const audioCfg = useRealtimeAudio ? await pickWebCodecsAudioConfig(sampleRate) : null;

        let encoderFailure: Error | null = null;
        let audioEncoder: AudioEncoder | null = null;
        let encodedAudioSamples = 0;

        const muxer = new Muxer({
          target,
          video: {
            codec: wcConfig.muxerCodec,
            width: outW,
            height: outH,
            frameRate: fps,
          },
          audio: audioCfg
            ? {
                codec: audioCfg.muxerCodec,
                numberOfChannels: 2,
                sampleRate,
              }
            : undefined,
          fastStart: useRealtimeAudio || totalFrames > 1800 ? false : "in-memory",
        });

        const encoder = new VideoEncoder({
          output: (chunk, meta) => {
            muxer.addVideoChunk(chunk, meta);
          },
          error: (err) => {
            encoderFailure = err instanceof Error ? err : new Error("VideoEncoder failed.");
          },
        });
        encoder.configure(wcConfig.encoderConfig);

        if (audioCfg && iframeWin.__devntomExportBridge) {
          audioEncoder = new AudioEncoder({
            output: (chunk, meta) => {
              muxer.addAudioChunk(chunk, meta);
            },
            error: () => {
              // keep video export alive even if audio encoder hits glitch
            },
          });
          audioEncoder.configure(audioCfg.encoderConfig);

          iframeWin.__devntomExportBridge.setAudioBlockHandler((left, right, sr, offset) => {
            if (!audioEncoder || audioEncoder.state !== "configured") return;
            const blockSize = 1024;
            for (let off = 0; off < left.length; off += blockSize) {
              const count = Math.min(blockSize, left.length - off);
              const planar = new Float32Array(count * 2);
              planar.set(left.subarray(off, off + count), 0);
              planar.set(right.subarray(off, off + count), count);
              const audioData = new AudioData({
                format: "f32-planar",
                sampleRate: sr,
                numberOfFrames: count,
                numberOfChannels: 2,
                timestamp: Math.round(((offset + off) / sr) * 1_000_000),
                data: planar,
              });
              audioEncoder.encode(audioData);
              audioData.close();
              encodedAudioSamples += count;
            }
          });
        }

        const frameDurationUs = Math.round(1_000_000 / fps);
        const keyInterval = Math.max(1, Math.round(fps * 2));
        const realStartMs = performance.now();
        let lastUiUpdateMs = realStartMs;

        for (let i = 0; i < totalFrames; i++) {
          if (cancelRenderRef.current) {
            try {
              encoder.close();
              audioEncoder?.close();
            } catch {
              // ignore
            }
            iframeWin.__devntomExportBridge?.stopAudio();
            setExportStatus("idle");
            setProgressPct(0);
            return;
          }
          if (encoderFailure) throw encoderFailure;

          const tSec = totalFrames > 1 ? (i / (totalFrames - 1)) * duration : 0;

          if (useRealtimeAudio) {
            const waitMs = realStartMs + tSec * 1000 - performance.now();
            if (waitMs > 4) {
              await scheduler.wait(waitMs);
            }
          }

          let shotCanvas = frame0Shot;
          if (i > 0) {
            iframeWin.__devntomExportBridge?.stepTo(tSec * 1000);
            shotCanvas = await capturer.capture();
          }

          drawCroppedCanvas(ctx, shotCanvas, srcW, srcH, outW, outH, crop, fitMode, bgColor);

          const frame = new VideoFrame(renderCanvas, {
            timestamp: i * frameDurationUs,
            duration: frameDurationUs,
          });
          encoder.encode(frame, { keyFrame: i % keyInterval === 0 });
          frame.close();

          while (encoder.encodeQueueSize > 8 && !cancelRenderRef.current && !encoderFailure) {
            await scheduler.wait(6);
          }

          const nowMs = performance.now();
          if (nowMs - lastUiUpdateMs > 120 || i === totalFrames - 1) {
            lastUiUpdateMs = nowMs;
            const pct = Math.min(97, Math.round(((i + 1) / totalFrames) * 97));
            setProgressPct(pct);
            setProgressFrame({ current: i + 1, total: totalFrames });
            if (i > 5) {
              const elapsedSec = (nowMs - realStartMs) / 1000;
              const estTotalSec = (elapsedSec / (i + 1)) * totalFrames;
              const remSec = Math.max(0, Math.round(estTotalSec - elapsedSec));
              setEtaText(remSec > 0 ? `~${formatClock(remSec)} left` : "Finalizing...");
            }
            if (typeof document !== "undefined") {
              document.title = `[${pct}%] Creating MP4 · Devntom`;
            }
            // Yield via unthrottled Worker tick so Cancel button & tab remain responsive
            await scheduler.wait(0);
          } else if (i % 6 === 0 && typeof document !== "undefined" && document.hidden) {
            await scheduler.wait(0);
          }
        }

        if (encoderFailure) throw encoderFailure;
        setEtaText("Saving MP4...");
        await encoder.flush();
        encoder.close();

        if (audioEncoder && iframeWin.__devntomExportBridge) {
          iframeWin.__devntomExportBridge.stopAudio();
          if (encodedAudioSamples === 0) {
            const silent = new Float32Array(1024 * 2);
            const ad = new AudioData({
              format: "f32-planar",
              sampleRate,
              numberOfFrames: 1024,
              numberOfChannels: 2,
              timestamp: 0,
              data: silent,
            });
            audioEncoder.encode(ad);
            ad.close();
          }
          await audioEncoder.flush();
          audioEncoder.close();
        }

        muxer.finalize();
        const blob = toBlob();
        const finalMimeLabel = audioCfg
          ? `MP4 (H.264 + ${audioCfg.muxerCodec.toUpperCase()})`
          : wcConfig.label;

        presentExportResult(
          blob,
          "mp4",
          finalMimeLabel,
          outW,
          outH,
          frame0Poster,
          `${baseSlug}-${outW}x${outH}.mp4`
        );
        return;
      }

      if (typeof MediaRecorder === "undefined") {
        throw new Error("Your browser does not support WebCodecs or MediaRecorder encoding.");
      }

      const chosen = pickMediaRecorderMime(exportFormat);
      const frameIntervalMs = 1000 / fps;
      const canvasStream = renderCanvas.captureStream(fps);
      const audioStream = useRealtimeAudio ? iframeWin.__devntomExportBridge?.getAudioStream() : null;
      const combinedStream = new MediaStream([
        ...canvasStream.getVideoTracks(),
        ...(audioStream ? audioStream.getAudioTracks() : []),
      ]);

      const recorderOptions: MediaRecorderOptions = { videoBitsPerSecond: bitrateBps };
      if (chosen.mime) recorderOptions.mimeType = chosen.mime;

      const recorder = new MediaRecorder(combinedStream, recorderOptions);
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const stopped = new Promise<Blob>((resolve, reject) => {
        recorder.onstop = () => {
          resolve(new Blob(chunks, { type: chosen.mime || `video/${chosen.ext}` }));
        };
        recorder.onerror = () => reject(new Error("MediaRecorder video capture error."));
      });

      recorder.start(Math.max(100, Math.round(frameIntervalMs)));
      const recStartMs = performance.now();

      for (let i = 0; i < totalFrames; i++) {
        if (cancelRenderRef.current) {
          recorder.stop();
          iframeWin.__devntomExportBridge?.stopAudio();
          setExportStatus("idle");
          setProgressPct(0);
          return;
        }
        const tSec = totalFrames > 1 ? (i / (totalFrames - 1)) * duration : 0;
        const waitMs = recStartMs + tSec * 1000 - performance.now();
        if (waitMs > 4) {
          await scheduler.wait(waitMs);
        } else if (i % 2 === 0) {
          await scheduler.wait(0);
        }

        let shotCanvas = frame0Shot;
        if (i > 0) {
          iframeWin.__devntomExportBridge?.stepTo(tSec * 1000);
          shotCanvas = await capturer.capture();
        }
        drawCroppedCanvas(ctx, shotCanvas, srcW, srcH, outW, outH, crop, fitMode, bgColor);

        if (i % 5 === 0 || i === totalFrames - 1) {
          const pct = Math.min(98, Math.round(((i + 1) / totalFrames) * 98));
          setProgressPct(pct);
          setProgressFrame({ current: i + 1, total: totalFrames });
          const remSec = Math.max(0, Math.round(duration - tSec));
          setEtaText(remSec > 0 ? `~${formatClock(remSec)} left` : "Finalizing...");
          if (typeof document !== "undefined") {
            document.title = `[${pct}%] Recording · Devntom`;
          }
        }
      }

      recorder.stop();
      iframeWin.__devntomExportBridge?.stopAudio();
      const blob = await stopped;
      presentExportResult(
        blob,
        chosen.ext,
        audioStream ? `${chosen.label} + Audio` : chosen.label,
        outW,
        outH,
        frame0Poster,
        `${baseSlug}-${outW}x${outH}.${chosen.ext}`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Conversion failed. Check HTML/CSS/JS syntax or try 720p Fast mode."
      );
      setExportStatus("error");
    } finally {
      scheduler.dispose();
      stopKeepAlive();
      try {
        await wakeLock?.release?.();
      } catch {
        // ignore
      }
      if (typeof document !== "undefined" && originalDocTitle) {
        document.title = originalDocTitle;
      }
      try {
        capturer?.dispose();
      } catch {
        // ignore
      }
      if (exportIframe && exportIframe.parentNode) {
        exportIframe.parentNode.removeChild(exportIframe);
      }
    }
  }, [
    audioEnabled,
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
    headTags,
    html,
    htmlHasAudio,
    js,
    motion,
    outputSize.height,
    outputSize.width,
    paddingPx,
    presentExportResult,
    sourceSize.height,
    sourceSize.width,
    uploadedName,
  ]);

  const previewTransformStyle = useMemo(() => {
    const boxW = Math.max(100, fittedPreviewBox.w);
    const boxH = Math.max(100, fittedPreviewBox.h);
    const srcW = sourceSize.width;
    const srcH = sourceSize.height;

    const sx = (crop.x / 100) * srcW;
    const sy = (crop.y / 100) * srcH;
    const sw = Math.max(2, (crop.w / 100) * srcW);
    const sh = Math.max(2, (crop.h / 100) * srcH);

    const scale =
      fitMode === "contain"
        ? Math.min(boxW / sw, boxH / sh)
        : Math.max(boxW / sw, boxH / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (boxW - dw) / 2;
    const dy = (boxH - dh) / 2;

    return {
      width: `${srcW}px`,
      height: `${srcH}px`,
      transformOrigin: "top left",
      transform: `translate(${(dx - sx * scale).toFixed(2)}px, ${(dy - sy * scale).toFixed(2)}px) scale(${scale.toFixed(6)})`,
    };
  }, [crop, fitMode, fittedPreviewBox.h, fittedPreviewBox.w, sourceSize.height, sourceSize.width]);

  const cropMirrorScale = useMemo(() => {
    return Math.min(
      fittedCropBox.w / Math.max(1, sourceSize.width),
      fittedCropBox.h / Math.max(1, sourceSize.height)
    );
  }, [fittedCropBox.h, fittedCropBox.w, sourceSize.height, sourceSize.width]);

  const estimatedSizeMb = useMemo(() => {
    return Math.max(0.2, (bitrateMbps * duration) / 8).toFixed(1);
  }, [bitrateMbps, duration]);

  // Panel 1: Simple App Settings (up to 5 minutes)
  const setupPanelSection = (
    <div className="rounded-2xl border border-slate-700/50 bg-[#0B1426] p-4">
      <div className="flex items-center justify-between gap-2 border-b border-slate-700/50 pb-3">
        <p className="text-sm font-bold text-white">Video &amp; Audio Controls</p>
        <button
          type="button"
          onClick={() => {
            setDesktopSideTab("code");
            setMobileTab("code");
          }}
          className="text-xs font-semibold text-sky-400 underline underline-offset-4 hover:text-sky-300"
        >
          Edit HTML / CSS / JS
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Audio On / Off for HTML SFX & Web Audio */}
        <div className="rounded-xl border border-slate-700/50 bg-[#101C34] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-white">HTML Audio &amp; SFX</p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                {htmlHasAudio
                  ? "Audio detected — records at 1× playback speed"
                  : "No audio in scene — runs in Turbo fast mode"}
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-700 bg-[#091120] p-1">
              <button
                type="button"
                onClick={() => toggleAudio(true)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-semibold transition ${
                  audioEnabled ? "bg-emerald-500 text-[#03150E]" : "text-slate-300 hover:text-white"
                }`}
              >
                <Volume2 size={14} aria-hidden="true" />
                On
              </button>
              <button
                type="button"
                onClick={() => toggleAudio(false)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-semibold transition ${
                  !audioEnabled ? "bg-slate-600 text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <VolumeX size={14} aria-hidden="true" />
                Off
              </button>
            </div>
          </div>
        </div>

        {/* Duration up to 5 Minutes (300s) */}
        <div className="rounded-xl border border-slate-700/50 bg-[#101C34] p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Clock size={14} className="text-sky-400" aria-hidden="true" />
              Video Length (up to 5 min)
            </span>
            <span className="font-mono font-semibold tabular-nums text-sky-300">
              {formatClock(duration)} ({duration}s)
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {DURATION_CHIPS.map((chip) => {
              const active = duration === chip.sec;
              return (
                <button
                  key={chip.sec}
                  type="button"
                  onClick={() => setDuration(chip.sec)}
                  className={`min-h-[40px] rounded-xl border font-mono text-xs font-bold tabular-nums transition ${
                    active
                      ? "border-sky-400 bg-sky-500/25 text-white"
                      : "border-slate-700 bg-[#0A1324] text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-3">
            <input
              type="range"
              aria-label="Duration slider in seconds"
              min={1}
              max={MAX_DURATION_SEC}
              step={1}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="h-7 flex-1 cursor-pointer accent-sky-400"
            />
            <input
              type="number"
              aria-label="Exact duration in seconds"
              min={1}
              max={MAX_DURATION_SEC}
              step={1}
              value={duration}
              onChange={(e) =>
                setDuration(Math.max(1, Math.min(MAX_DURATION_SEC, Math.round(Number(e.target.value) || 1))))
              }
              className="min-h-[42px] w-20 shrink-0 rounded-xl border border-slate-700 bg-[#0A1324] px-2.5 text-center font-mono text-sm sm:text-xs font-semibold tabular-nums text-white outline-none focus:border-sky-400"
            />
          </div>
        </div>

        {/* Resolution & Speed Mode */}
        {formatId !== "custom" && (
          <div>
            <p className="text-xs font-semibold text-slate-200">Quality &amp; Render Speed</p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setQualityPreset("720p")}
                className={`min-h-[46px] rounded-xl border px-3 py-2 text-left transition ${
                  qualityPreset === "720p"
                    ? "border-sky-400 bg-sky-500/20 text-white"
                    : "border-slate-700/70 bg-[#0A1324] text-slate-300 hover:border-slate-500"
                }`}
              >
                <span className="block text-xs font-bold">720p Fast</span>
                <span className="block text-[11px] text-slate-300">2× quicker for 1–5m</span>
              </button>
              <button
                type="button"
                onClick={() => setQualityPreset("1080p")}
                className={`min-h-[46px] rounded-xl border px-3 py-2 text-left transition ${
                  qualityPreset === "1080p"
                    ? "border-sky-400 bg-sky-500/20 text-white"
                    : "border-slate-700/70 bg-[#0A1324] text-slate-300 hover:border-slate-500"
                }`}
              >
                <span className="block text-xs font-bold">1080p Full HD</span>
                <span className="block text-[11px] text-slate-300">Sharpest detail</span>
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-medium text-slate-200">
            Video Format
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value as ExportFormat)}
              className={controlInputCls}
            >
              <option value="mp4">MP4 (H.264 · Recommended)</option>
              <option value="webm">WebM (VP9 / VP8)</option>
            </select>
          </label>

          <label className="block text-xs font-medium text-slate-200">
            Smoothness (FPS)
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className={controlInputCls}
            >
              <option value={24}>24 fps (Fastest · Film)</option>
              <option value={30}>30 fps (Standard Social)</option>
              <option value={60}>60 fps (Ultra Smooth)</option>
            </select>
          </label>

          <label className="block text-xs font-medium text-slate-200">
            Added Camera Motion
            <select
              value={motion}
              onChange={(e) => setMotion(e.target.value as MotionStyle)}
              className={controlInputCls}
            >
              <option value="none">None (Keep HTML animations)</option>
              <option value="fade">Gentle Fade In / Out</option>
              <option value="zoom-in">Slow Camera Zoom</option>
              <option value="slide-up">Smooth Slide-Up</option>
            </select>
          </label>

          <label className="block text-xs font-medium text-slate-200">
            Canvas Backdrop
            <div className="mt-1.5 flex items-center gap-2">
              <input
                type="color"
                aria-label="Canvas background color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="h-11 w-12 shrink-0 cursor-pointer rounded-xl border border-slate-700 bg-transparent"
              />
              <input
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-slate-700/70 bg-[#0A1324] px-3 py-2 font-mono text-sm sm:text-xs text-white outline-none focus:border-sky-400"
              />
            </div>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-slate-700/50 pt-3 sm:grid-cols-2">
          <label className="block text-xs text-slate-200">
            <span className="flex justify-between">
              <span>Bitrate</span>
              <span className="font-mono tabular-nums text-sky-300">
                {bitrateMbps} Mbps (~{estimatedSizeMb} MB)
              </span>
            </span>
            <input
              type="range"
              min={2}
              max={16}
              step={1}
              value={bitrateMbps}
              onChange={(e) => setBitrateMbps(Number(e.target.value))}
              className="mt-2 h-7 w-full cursor-pointer accent-sky-400"
            />
          </label>

          <label className="block text-xs text-slate-200">
            <span className="flex justify-between">
              <span>Outer Margin</span>
              <span className="font-mono tabular-nums text-sky-300">{paddingPx}px</span>
            </span>
            <input
              type="range"
              min={0}
              max={80}
              step={4}
              value={paddingPx}
              onChange={(e) => setPaddingPx(Number(e.target.value))}
              className="mt-2 h-7 w-full cursor-pointer accent-sky-400"
            />
          </label>
        </div>
      </div>
    </div>
  );

  // Panel 2: Interactive Cropper (mirror iframe only rendered when Crop tab is visible)
  const cropControlsSection = (
    <div className="rounded-2xl border border-slate-700/50 bg-[#0B1426] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-bold text-white">
          <Crop size={15} className="text-sky-400" aria-hidden="true" />
          Frame &amp; Custom Cropping
        </p>
        <span className="font-mono text-[11px] tabular-nums text-slate-300">
          {Math.round((crop.w / 100) * sourceSize.width)}×{Math.round((crop.h / 100) * sourceSize.height)} px
        </span>
      </div>

      {formatId === "custom" && (
        <div className="mt-3.5 grid grid-cols-2 gap-3 border-b border-slate-700/50 pb-3.5">
          <label className="block text-xs text-slate-200">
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
          <label className="block text-xs text-slate-200">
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

      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-xs font-medium text-slate-200">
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

        <label className="block text-xs font-medium text-slate-200">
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

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-300">
          <span>Drag corners to frame region</span>
          <button
            type="button"
            onClick={() => setLockCropAspect((v) => !v)}
            className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border px-3 text-xs font-semibold transition ${
              lockCropAspect
                ? "border-sky-400/60 bg-sky-500/20 text-sky-200"
                : "border-slate-700 bg-[#101C34] text-slate-300"
            }`}
          >
            {lockCropAspect ? <Lock size={12} aria-hidden="true" /> : <Unlock size={12} aria-hidden="true" />}
            {lockCropAspect ? "Aspect locked" : "Free crop"}
          </button>
        </div>

        <div
          ref={cropOuterRef}
          className="flex min-h-[180px] items-center justify-center rounded-xl border border-slate-700/60 bg-[#040812] p-3"
        >
          <div
            ref={cropStageRef}
            className="relative overflow-hidden rounded-lg border border-slate-700 select-none"
            style={{
              width: `${fittedCropBox.w}px`,
              height: `${fittedCropBox.h}px`,
              touchAction: "none",
              backgroundColor: bgColor,
            }}
          >
            {cropActiveInUi && (
              <iframe
                key={`crop-${previewNonce}`}
                title="HTML crop area preview"
                sandbox="allow-scripts allow-same-origin"
                srcDoc={previewSrcDoc}
                className="pointer-events-none block border-0"
                style={{
                  width: `${sourceSize.width}px`,
                  height: `${sourceSize.height}px`,
                  transformOrigin: "top left",
                  transform: `scale(${cropMirrorScale.toFixed(6)})`,
                }}
              />
            )}

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/45" />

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
              <div className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-white/25" />
              <div className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-white/25" />
              <div className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-white/25" />
              <div className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-white/25" />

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
              className="mt-1.5 h-6 w-full accent-sky-400"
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
              className="mt-1.5 h-6 w-full accent-sky-400"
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
              className="mt-1.5 h-6 w-full accent-sky-400"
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
              className="mt-1.5 h-6 w-full accent-sky-400"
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
            className="min-h-[42px] whitespace-nowrap shrink-0 rounded-xl border border-slate-700 bg-[#101C34] px-3.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400"
          >
            Center Aspect Crop
          </button>
          <button
            type="button"
            onClick={() => setCrop({ x: 0, y: 0, w: 100, h: 100 })}
            className="min-h-[42px] whitespace-nowrap shrink-0 rounded-xl border border-slate-700 bg-[#101C34] px-3.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400"
          >
            Reset Full Frame
          </button>
        </div>
      </div>
    </div>
  );

  // Panel 3: Code Editor
  const codeEditorSection = (
    <div className="rounded-2xl border border-slate-700/50 bg-[#0B1426] p-3.5 sm:p-4">
      <div className="mb-3 grid grid-cols-4 gap-1 rounded-xl bg-[#070D19] p-1 sm:inline-flex">
        {(
          [
            ["html", "HTML"],
            ["css", "CSS"],
            ["js", "JS"],
            ["head", "Head"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setCodeTab(id)}
            className={`inline-flex min-h-[40px] items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 text-xs font-bold transition sm:px-3 ${
              codeTab === id ? "bg-[#0284C7] text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            {id === "html" && <Code2 size={13} className="hidden sm:inline" aria-hidden="true" />}
            {label}
          </button>
        ))}
      </div>

      {codeTab === "html" && (
        <textarea
          aria-label="HTML markup editor"
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          rows={10}
          spellCheck={false}
          className="w-full resize-y rounded-xl border border-slate-700/70 bg-[#070E1C] p-3 font-mono text-sm sm:text-xs leading-relaxed text-sky-100 outline-none focus:border-sky-400"
          placeholder="<div>Paste HTML markup or drop a complete .html file...</div>"
        />
      )}

      {codeTab === "css" && (
        <textarea
          aria-label="CSS stylesheet editor"
          value={css}
          onChange={(e) => setCss(e.target.value)}
          rows={10}
          spellCheck={false}
          className="w-full resize-y rounded-xl border border-slate-700/70 bg-[#070E1C] p-3 font-mono text-sm sm:text-xs leading-relaxed text-emerald-100 outline-none focus:border-sky-400"
          placeholder=".stage { background: #050E1F; color: #fff; }"
        />
      )}

      {codeTab === "js" && (
        <textarea
          aria-label="JavaScript animation and audio SFX editor"
          value={js}
          onChange={(e) => setJs(e.target.value)}
          rows={10}
          spellCheck={false}
          className="w-full resize-y rounded-xl border border-slate-700/70 bg-[#070E1C] p-3 font-mono text-sm sm:text-xs leading-relaxed text-amber-100 outline-none focus:border-sky-400"
          placeholder="// JavaScript requestAnimationFrame, Canvas 2D/WebGL, AudioContext SFX..."
        />
      )}

      {codeTab === "head" && (
        <textarea
          aria-label="Head links and CDN scripts"
          value={headTags}
          onChange={(e) => setHeadTags(e.target.value)}
          rows={10}
          spellCheck={false}
          className="w-full resize-y rounded-xl border border-slate-700/70 bg-[#070E1C] p-3 font-mono text-sm sm:text-xs leading-relaxed text-slate-200 outline-none focus:border-sky-400"
          placeholder='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?..." />'
        />
      )}

      <p className="mt-2 text-[11px] text-slate-400">
        Supports HTML, CSS, JS, Canvas, &lt;audio&gt;, and Web Audio SFX · Stays strictly in active memory
      </p>
    </div>
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <input
        ref={fileInputRef}
        type="file"
        accept=".html,.htm,text/html"
        onChange={handleHtmlUpload}
        className="hidden"
      />

      {/* SEPARATE UPLOAD SPACE — Elevated clean dropzone separated from studio controls */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleFileDrop}
        className={`rounded-2xl border p-3.5 transition sm:rounded-3xl sm:p-5 ${
          isDragOver
            ? "border-sky-400 bg-[#102446] ring-2 ring-sky-400/35"
            : "border-sky-400/25 bg-[#0C182F]"
        }`}
      >
        <div className="flex flex-col gap-3.5 rounded-xl border-2 border-dashed border-sky-400/35 bg-[#071123] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-4">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-400">
              <FileCode2 size={22} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-white sm:text-base">
                {uploadedName
                  ? `Loaded: ${uploadedName}${uploadedBytes ? ` (${formatBytes(uploadedBytes)})` : ""}`
                  : "Upload your .html file"}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-300">
                <span>CSS, JavaScript, Canvas &amp; SFX ready</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <ShieldCheck size={12} aria-hidden="true" />
                  Zero website storage used
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0284C7] px-5 text-xs font-bold text-white shadow-md shadow-sky-950/50 transition hover:bg-[#0EA5E9] active:scale-[0.99] sm:flex-initial sm:text-sm"
            >
              <Upload size={15} aria-hidden="true" />
              {uploadedName ? "Change File" : "Choose .html"}
            </button>
            <button
              type="button"
              onClick={resetStarterTemplate}
              title="Load Canvas Orbit Grid demo"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-600/80 bg-[#101D36] px-3.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400 hover:text-white"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Canvas Orbit Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN STUDIO WORKBENCH (App-like mobile layout & clean cool-slate color hierarchy) */}
      <div className="overflow-x-hidden rounded-2xl border border-slate-700/60 bg-[#0E172A] p-3.5 shadow-[0_24px_80px_rgba(2,5,11,0.55)] sm:rounded-3xl sm:p-5 lg:p-6">
        {/* Ratio Cards (Reels selected by default) */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
          {[
            {
              id: "reels" as const,
              title: "Reels",
              dims: qualityPreset === "720p" ? "9:16 · 720×1280" : "9:16 · 1080×1920",
              Icon: Smartphone,
            },
            {
              id: "landscape" as const,
              title: "Landscape",
              dims: qualityPreset === "720p" ? "16:9 · 1280×720" : "16:9 · 1920×1080",
              Icon: Monitor,
            },
            {
              id: "square" as const,
              title: "Square",
              dims: qualityPreset === "720p" ? "1:1 · 720×720" : "1:1 · 1080×1080",
              Icon: Square,
            },
            {
              id: "custom" as const,
              title: "Custom",
              dims: `${evenPx(customW)}×${evenPx(customH)}`,
              Icon: Crop,
            },
          ].map(({ id, title, dims, Icon }) => {
            const active = formatId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => selectFormat(id)}
                className={`flex min-h-[52px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition active:scale-[0.99] ${
                  active
                    ? "border-sky-400 bg-sky-500/20 text-white shadow-sm"
                    : "border-slate-700/60 bg-[#091120] text-slate-300 hover:border-slate-500 hover:text-white"
                }`}
              >
                <Icon
                  size={16}
                  className={`shrink-0 ${active ? "text-sky-300" : "text-slate-400"}`}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold sm:text-sm">{title}</span>
                  <span className="block truncate font-mono text-[10px] tabular-nums text-slate-300 sm:text-[11px]">
                    {dims}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile App Navigation Bar (< lg) */}
        <div className="mt-3 grid grid-cols-4 gap-1.5 rounded-2xl border border-slate-700/60 bg-[#091120] p-1.5 lg:hidden">
          {[
            { id: "preview" as const, label: "Preview", Icon: Play },
            { id: "setup" as const, label: "Settings", Icon: SlidersHorizontal },
            { id: "crop" as const, label: "Crop", Icon: Crop },
            { id: "code" as const, label: "Code", Icon: Code2 },
          ].map(({ id, label, Icon }) => {
            const active = mobileTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMobileTab(id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-bold transition ${
                  active ? "bg-[#0284C7] text-white shadow" : "text-slate-300 hover:text-white"
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Responsive Workbench */}
        <div className="mt-3.5 grid gap-4 sm:mt-4 sm:gap-5 lg:grid-cols-12">
          {/* LEFT: Settings / Crop / Code */}
          <div
            className={`flex flex-col gap-4 lg:col-span-5 ${
              mobileTab === "preview" ? "hidden lg:flex" : "flex"
            }`}
          >
            <div className="hidden grid-cols-3 gap-1 rounded-2xl border border-slate-700/60 bg-[#091120] p-1 lg:grid">
              {[
                { id: "setup" as const, label: "Settings", Icon: SlidersHorizontal },
                { id: "crop" as const, label: "Crop", Icon: Crop },
                { id: "code" as const, label: "Code", Icon: Code2 },
              ].map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDesktopSideTab(id)}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-2 text-xs font-bold transition ${
                    desktopSideTab === id
                      ? "bg-[#0284C7] text-white shadow"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>

            <div className={`${mobileTab === "setup" ? "block" : "hidden"} ${desktopSideTab === "setup" ? "lg:block" : "lg:hidden"}`}>
              {setupPanelSection}
            </div>
            <div className={`${mobileTab === "crop" ? "block" : "hidden"} ${desktopSideTab === "crop" ? "lg:block" : "lg:hidden"}`}>
              {cropControlsSection}
            </div>
            <div className={`${mobileTab === "code" ? "block" : "hidden"} ${desktopSideTab === "code" ? "lg:block" : "lg:hidden"}`}>
              {codeEditorSection}
            </div>
          </div>

          {/* RIGHT: Live Preview Cinema Stage + App Transport */}
          <div
            className={`flex flex-col gap-3 sm:gap-4 lg:col-span-7 ${
              mobileTab === "preview" ? "flex" : "hidden lg:flex"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
                <span className="font-bold text-white">{outputSize.label}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {outputSize.width}×{outputSize.height}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{fps} fps</span>
                {isCropActive && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-sky-300">Cropped</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleAudio()}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border px-3 text-xs font-semibold transition ${
                    audioEnabled
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                      : "border-slate-700 bg-[#091120] text-slate-300 hover:text-white"
                  }`}
                >
                  {audioEnabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
                  {audioEnabled ? "Audio On" : "Audio Off"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSafeGrid((v) => !v)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border px-3 text-xs font-semibold transition ${
                    showSafeGrid
                      ? "border-sky-400 bg-sky-500/20 text-sky-200"
                      : "border-slate-700 bg-[#091120] text-slate-300 hover:text-white"
                  }`}
                >
                  <Grid size={14} aria-hidden="true" />
                  Guides
                </button>
                <button
                  type="button"
                  onClick={downloadPoster}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-slate-700 bg-[#091120] px-3 text-xs font-semibold text-slate-200 transition hover:border-sky-400 hover:text-white"
                >
                  <ImageIcon size={14} aria-hidden="true" />
                  PNG
                </button>
              </div>
            </div>

            <div
              ref={previewOuterRef}
              className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-2xl border border-slate-700/60 bg-[#03060D] p-3 sm:min-h-[350px] sm:p-5"
            >
              <div
                className="relative overflow-hidden rounded-xl shadow-2xl"
                style={{
                  backgroundColor: bgColor,
                  width: `${fittedPreviewBox.w}px`,
                  height: `${fittedPreviewBox.h}px`,
                }}
              >
                <iframe
                  key={`preview-${previewNonce}`}
                  ref={previewIframeRef}
                  onLoad={handlePreviewIframeLoad}
                  title="Live HTML, CSS, JS & Audio Preview"
                  sandbox="allow-scripts allow-same-origin"
                  srcDoc={previewSrcDoc}
                  className="block border-0"
                  style={previewTransformStyle}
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

            {/* Controllable App Player Transport */}
            <div className="rounded-2xl border border-slate-700/50 bg-[#091120] p-3 sm:p-4">
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <input
                    type="range"
                    aria-label="Timeline scrubber"
                    min={0}
                    max={duration}
                    step={1 / Math.max(1, fps)}
                    value={Math.min(duration, Math.max(0, currentTime))}
                    disabled={exportStatus === "rendering"}
                    onChange={(e) => seekPreview(Number(e.target.value), false)}
                    className="h-7 w-full cursor-pointer accent-sky-400"
                  />
                </div>

                <div className="shrink-0 whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-200">
                  {formatPreciseClock(currentTime)} / {formatClock(duration)}
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-2.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={jumpToStart}
                    title="Jump to start"
                    aria-label="Jump to start"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#101C34] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                  >
                    <SkipBack size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={() => stepFrame(-1)}
                    title="Step back 1 frame"
                    aria-label="Step backward 1 frame"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#101C34] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                  >
                    <ChevronLeft size={17} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={togglePlay}
                    className="inline-flex h-11 min-w-[96px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 text-xs font-extrabold text-[#091120] shadow transition hover:bg-sky-300 disabled:opacity-50"
                    aria-label={isPlaying ? "Pause preview" : "Play preview"}
                  >
                    {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                    {isPlaying ? "Pause" : "Play"}
                  </button>
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={() => stepFrame(1)}
                    title="Step forward 1 frame"
                    aria-label="Step forward 1 frame"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#101C34] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                  >
                    <ChevronRight size={17} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={restartPreview}
                    title="Restart preview"
                    aria-label="Restart preview"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-[#101C34] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={cyclePlaybackRate}
                    title="Cycle playback speed"
                    className="inline-flex h-11 min-w-[54px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-slate-700 bg-[#101C34] px-2.5 font-mono text-xs font-bold tabular-nums text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                  >
                    {playbackRate}×
                  </button>
                  <button
                    type="button"
                    disabled={exportStatus === "rendering"}
                    onClick={() => setLoopPlayback((v) => !v)}
                    className={`inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 text-xs font-semibold transition disabled:opacity-50 ${
                      loopPlayback
                        ? "border-sky-400/50 bg-sky-500/20 text-sky-200"
                        : "border-slate-700 bg-[#101C34] text-slate-300 hover:text-white"
                    }`}
                  >
                    <Repeat size={13} aria-hidden="true" />
                    <span>{loopPlayback ? "Loop" : "Once"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Export Action Bar */}
        <div className="mt-4 rounded-2xl border border-slate-700/60 bg-[#091120] p-4 sm:mt-5">
          {exportStatus === "rendering" ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="truncate font-bold text-sky-300">
                    Converting {exportFormat.toUpperCase()} ({outputSize.width}×{outputSize.height})
                    {engineBadge ? ` · ${engineBadge}` : ""}
                  </span>
                  <span className="shrink-0 font-mono font-bold tabular-nums text-white">
                    {progressPct}% · Frame {progressFrame.current}/{progressFrame.total}
                    {etaText ? ` · ${etaText}` : ""}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-sky-400 transition-all duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-slate-300">
                  Running in active tab memory — keeps converting even if you switch tabs while this page stays open.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  cancelRenderRef.current = true;
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-rose-400/50 bg-rose-500/15 px-5 text-xs font-bold text-rose-200 transition hover:bg-rose-500/25"
              >
                <Square size={12} aria-hidden="true" />
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold tabular-nums text-white">
                  {outputSize.width}×{outputSize.height} · {formatClock(duration)} · {fps} fps ·{" "}
                  {audioEnabled ? "Audio On" : "Audio Off"} · {exportFormat.toUpperCase()}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300">
                  <Zap size={12} className="text-sky-400" aria-hidden="true" />
                  <span>
                    {audioEnabled && htmlHasAudio
                      ? "Live Audio Capture (1× speed · works in background tab)"
                      : "Turbo Fast Engine (works in background tab · ~" + estimatedSizeMb + " MB)"}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={startConversion}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0284C7] px-6 text-sm font-bold text-white shadow-lg shadow-sky-950/60 transition hover:bg-[#0EA5E9] active:scale-[0.99] sm:w-auto"
              >
                <Film size={17} aria-hidden="true" />
                Create {exportFormat.toUpperCase()} Video
              </button>
            </div>
          )}

          {exportStatus === "error" && errorMsg && (
            <p role="alert" className="mt-3 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
              {errorMsg}
            </p>
          )}
        </div>

        {/* Ready Video Result Card (Ephemeral RAM only — direct device download) */}
        {videoOutput && exportStatus === "done" && (
          <div className="mt-4 rounded-2xl border border-emerald-400/40 bg-[#051C19] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 sm:text-sm">
                <Check size={16} aria-hidden="true" />
                Ready to download — {videoOutput.mimeLabel}
              </div>
              <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-slate-200">
                <span>{videoOutput.width}×{videoOutput.height}</span>
                <span aria-hidden="true">·</span>
                <span>{formatClock(videoOutput.durationSec)}</span>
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
              className="mt-3 max-h-[340px] w-full rounded-xl bg-black"
            />

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <a
                href={videoOutput.url}
                download={videoOutput.fileName}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#10B981] px-6 text-sm font-extrabold text-[#03150E] transition hover:bg-[#34D399]"
              >
                <Download size={16} aria-hidden="true" />
                Download .{videoOutput.ext.toUpperCase()} Video
              </a>
              <button
                type="button"
                onClick={startConversion}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-white/20 px-5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Re-render
              </button>
              <button
                type="button"
                onClick={clearRenderedOutput}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-white/15 px-4 text-xs font-medium text-slate-300 transition hover:border-rose-400/50 hover:text-rose-200 sm:ml-auto"
              >
                <Trash2 size={14} aria-hidden="true" />
                Clear Video
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
