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
  Code2,
  Crop,
  Download,
  FileCode2,
  Film,
  Grid,
  HardDrive,
  Image as ImageIcon,
  Lock,
  Monitor,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipBack,
  SlidersHorizontal,
  Smartphone,
  Square,
  Trash2,
  Unlock,
  Upload,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ArrayBufferTarget, Muxer } from "mp4-muxer";
import {
  buildExportSandboxSrcDoc,
  buildLivePreviewSrcDoc,
  clampCrop,
  createLiveIframeCapturer,
  detectHtmlAudioPotential,
  drawCroppedCanvas,
  evenPx,
  fitCropToAspect,
  parseUploadedHtmlDocument,
  pickMediaRecorderMime,
  pickWebCodecsAudioConfig,
  pickWebCodecsConfig,
  type CollectedPcmAudio,
  type CropRect,
  type ExportFormat,
  type FitMode,
  type MotionStyle,
} from "./htmlVideoEngine";
import {
  clearAllDeviceExports,
  clearWorkspaceDraft,
  deleteDeviceExport,
  listDeviceExports,
  loadWorkspaceDraft,
  saveExportToDevice,
  saveWorkspaceDraft,
  type StoredDeviceVideo,
} from "./localVideoStore";

type FormatId = "reels" | "landscape" | "square" | "custom";
type SourceMode = "auto" | "desktop" | "square" | "reels";
type MobileTab = "preview" | "setup" | "crop" | "code";
type DesktopSideTab = "setup" | "crop" | "code";
type CodeTab = "html" | "css" | "js" | "head";
type CropDragKind = "move" | "nw" | "ne" | "sw" | "se";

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

type DeviceVideoView = StoredDeviceVideo & {
  objectUrl: string;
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

function formatRelativeTime(ts: number): string {
  const diffSec = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(ts).toLocaleDateString();
}

const controlInputCls =
  "mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#060C18] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-400";

export default function HtmlToVideoClient() {
  const [uploadedName, setUploadedName] = useState<string>("");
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
  const [landscapeQuality, setLandscapeQuality] = useState<"1080p" | "720p">("1080p");
  const [customW, setCustomW] = useState<number>(1080);
  const [customH, setCustomH] = useState<number>(1350);

  // Source Viewport & Cropper
  const [sourceMode, setSourceMode] = useState<SourceMode>("auto");
  const [crop, setCrop] = useState<CropRect>({ x: 0, y: 0, w: 100, h: 100 });
  const [lockCropAspect, setLockCropAspect] = useState<boolean>(true);
  const [fitMode, setFitMode] = useState<FitMode>("cover");
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);

  // Video & Audio Export Settings
  const [fps, setFps] = useState<number>(30);
  const [duration, setDuration] = useState<number>(CANVAS_ORBIT_TEMPLATE.duration);
  const [bitrateMbps, setBitrateMbps] = useState<number>(8);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("mp4");
  const [bgColor, setBgColor] = useState<string>(CANVAS_ORBIT_TEMPLATE.bg);
  const [paddingPx, setPaddingPx] = useState<number>(0);
  const [motion, setMotion] = useState<MotionStyle>("none");
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  // Local device persistence state
  const [draftHydrated, setDraftHydrated] = useState<boolean>(false);
  const [lastSavedText, setLastSavedText] = useState<string>("Saved on this device");
  const [savedVideos, setSavedVideos] = useState<DeviceVideoView[]>([]);

  // Playback & Export State
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [loopPlayback, setLoopPlayback] = useState<boolean>(true);
  const [previewNonce, setPreviewNonce] = useState<number>(0);
  const [exportStatus, setExportStatus] = useState<"idle" | "rendering" | "done" | "error">("idle");
  const [progressPct, setProgressPct] = useState<number>(0);
  const [engineBadge, setEngineBadge] = useState<string>("");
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

  const [previewBounds, setPreviewBounds] = useState<{ w: number; h: number }>({ w: 560, h: 380 });
  const [cropBounds, setCropBounds] = useState<{ w: number; h: number }>({ w: 320, h: 220 });

  const previewOuterRef = useRef<HTMLDivElement | null>(null);
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);
  const cropOuterRef = useRef<HTMLDivElement | null>(null);
  const cropStageRef = useRef<HTMLDivElement | null>(null);
  const cancelRenderRef = useRef<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const savedUrlsRef = useRef<string[]>([]);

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

  const htmlHasAudio = useMemo(
    () => detectHtmlAudioPotential(html, js, headTags),
    [headTags, html, js]
  );

  // Exact fitted preview stage pixel box so Reels (9:16), 16:9, 1:1 never distort on mobile or desktop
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

  const refreshDeviceLibrary = useCallback(async () => {
    const rows = await listDeviceExports();
    for (const u of savedUrlsRef.current) {
      URL.revokeObjectURL(u);
    }
    const nextViews: DeviceVideoView[] = rows.map((row) => ({
      ...row,
      objectUrl: URL.createObjectURL(row.videoBlob),
    }));
    savedUrlsRef.current = nextViews.map((v) => v.objectUrl);
    setSavedVideos(nextViews);
  }, []);

  // Hydrate saved draft (localStorage v2) + local rendered library (IndexedDB) asynchronously on client mount
  useEffect(() => {
    let active = true;
    const initLocalDeviceData = async () => {
      const draft = loadWorkspaceDraft();
      const rows = await listDeviceExports();
      if (!active) return;

      if (draft) {
        setUploadedName(draft.uploadedName);
        setHtml(draft.html);
        setCss(draft.css);
        setJs(draft.js);
        setHeadTags(draft.headTags);
        setBodyClass(draft.bodyClass);
        setBodyStyle(draft.bodyStyle);
        setFormatId(draft.formatId);
        setLandscapeQuality(draft.landscapeQuality);
        setCustomW(draft.customW);
        setCustomH(draft.customH);
        setSourceMode(draft.sourceMode);
        setCrop(draft.crop);
        setLockCropAspect(draft.lockCropAspect);
        setFitMode(draft.fitMode);
        setFps(draft.fps);
        setDuration(draft.duration);
        setBitrateMbps(draft.bitrateMbps);
        setExportFormat(draft.exportFormat);
        setBgColor(draft.bgColor);
        setPaddingPx(draft.paddingPx);
        setMotion(draft.motion);
        if (typeof draft.audioEnabled === "boolean") {
          setAudioEnabled(draft.audioEnabled);
        }
        setLastSavedText(`Restored local draft · ${formatRelativeTime(draft.savedAt)}`);
        setPreviewNonce((n) => n + 1);
      }

      const views: DeviceVideoView[] = rows.map((row) => ({
        ...row,
        objectUrl: URL.createObjectURL(row.videoBlob),
      }));
      savedUrlsRef.current = views.map((v) => v.objectUrl);
      setSavedVideos(views);
      setDraftHydrated(true);
    };

    void initLocalDeviceData();
    return () => {
      active = false;
      for (const u of savedUrlsRef.current) {
        URL.revokeObjectURL(u);
      }
      savedUrlsRef.current = [];
    };
  }, []);

  // Auto-save workspace draft locally whenever inputs change
  useEffect(() => {
    if (!draftHydrated) return;
    const id = setTimeout(() => {
      const ok = saveWorkspaceDraft({
        version: 1,
        savedAt: Date.now(),
        templateId: CANVAS_ORBIT_TEMPLATE.id,
        uploadedName,
        html,
        css,
        js,
        headTags,
        bodyClass,
        bodyStyle,
        formatId,
        landscapeQuality,
        customW,
        customH,
        sourceMode,
        crop,
        lockCropAspect,
        fitMode,
        fps,
        duration,
        bitrateMbps,
        exportFormat,
        bgColor,
        paddingPx,
        motion,
        audioEnabled,
      });
      if (ok) {
        setLastSavedText("Auto-saved on this device");
      }
    }, 350);
    return () => clearTimeout(id);
  }, [
    audioEnabled,
    bgColor,
    bitrateMbps,
    bodyClass,
    bodyStyle,
    crop,
    css,
    customH,
    customW,
    draftHydrated,
    duration,
    exportFormat,
    fitMode,
    formatId,
    fps,
    headTags,
    html,
    js,
    landscapeQuality,
    lockCropAspect,
    motion,
    paddingPx,
    sourceMode,
    uploadedName,
  ]);

  // Debounced live srcDoc for preview iframe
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
    return () => {
      if (videoOutput?.url && !savedUrlsRef.current.includes(videoOutput.url)) {
        URL.revokeObjectURL(videoOutput.url);
      }
    };
  }, [videoOutput]);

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
            h: Math.min(height, window.innerWidth < 640 ? 340 : 420),
          });
        } else if (entry.target === cOuter) {
          setCropBounds({ w: width, h: Math.min(height, 220) });
        }
      }
    });

    if (pOuter) ro.observe(pOuter);
    if (cOuter) ro.observe(cOuter);
    return () => ro.disconnect();
  }, [mobileTab, desktopSideTab, formatId, sourceMode]);

  // Listen to unified preview clock state from preview iframe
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

  // Push playback rate, loop mode & duration updates live without reloading preview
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
      bgColor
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

  const finalizeAndPersistExport = useCallback(
    async (
      blob: Blob,
      ext: string,
      mimeLabel: string,
      width: number,
      height: number,
      posterDataUrl: string,
      fileName: string
    ) => {
      const url = URL.createObjectURL(blob);
      setProgressPct(100);
      setVideoOutput((prev) => {
        if (prev?.url && !savedUrlsRef.current.includes(prev.url)) {
          URL.revokeObjectURL(prev.url);
        }
        return {
          url,
          sizeBytes: blob.size,
          ext,
          mimeLabel,
          width,
          height,
          durationSec: duration,
          fileName,
        };
      });
      setExportStatus("done");

      const displayTitle = uploadedName
        ? uploadedName.replace(/\.html?$/i, "")
        : CANVAS_ORBIT_TEMPLATE.name;

      await saveExportToDevice({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: Date.now(),
        fileName,
        title: displayTitle,
        width,
        height,
        durationSec: duration,
        fps,
        ext,
        mimeLabel,
        sizeBytes: blob.size,
        videoBlob: blob,
        posterDataUrl,
        projectSnapshot: {
          html,
          css,
          js,
          headTags,
          bodyClass,
          bodyStyle,
          bgColor,
          duration,
          formatId,
          crop,
          audioEnabled,
        },
      });
      await refreshDeviceLibrary();
    },
    [
      audioEnabled,
      bgColor,
      bodyClass,
      bodyStyle,
      crop,
      css,
      duration,
      formatId,
      fps,
      headTags,
      html,
      js,
      refreshDeviceLibrary,
      uploadedName,
    ]
  );

  // Full Live HTML + CSS + JS + Audio SFX -> MP4 / WebM Conversion
  const startConversion = useCallback(async () => {
    setIsPlaying(false);
    cancelRenderRef.current = false;
    setExportStatus("rendering");
    setProgressPct(0);
    setErrorMsg("");
    setEngineBadge("");

    let exportIframe: HTMLIFrameElement | null = null;
    let capturer: Awaited<ReturnType<typeof createLiveIframeCapturer>> | null = null;

    try {
      const outW = evenPx(outputSize.width, 240, 2560);
      const outH = evenPx(outputSize.height, 240, 2560);
      const srcW = sourceSize.width;
      const srcH = sourceSize.height;
      const totalFrames = Math.max(2, Math.round(duration * fps));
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
              getAudioStream: () => MediaStream | null;
              collectPcm: (sec: number) => CollectedPcmAudio;
              stepTo: (ms: number) => Promise<void>;
            };
          })
        | null;
      const iframeDoc = exportIframe.contentDocument;
      if (!iframeWin || !iframeDoc) {
        throw new Error("Unable to access HTML sandbox document for rendering.");
      }

      for (let w = 0; w < 40; w++) {
        if (iframeWin.__devntomExportBridge?.bootReady) break;
        await new Promise((r) => setTimeout(r, 50));
      }

      if (iframeDoc.fonts?.ready) {
        await Promise.race([
          iframeDoc.fonts.ready,
          new Promise((r) => setTimeout(r, 2500)),
        ]);
      }
      await new Promise((r) => setTimeout(r, 90));

      const renderCanvas = document.createElement("canvas");
      renderCanvas.width = outW;
      renderCanvas.height = outH;
      const ctx = renderCanvas.getContext("2d");
      if (!ctx) throw new Error("Unable to initialize 2D output canvas.");

      capturer = await createLiveIframeCapturer(iframeDoc, srcW, srcH, bgColor);

      await iframeWin.__devntomExportBridge?.stepTo(0);
      const frame0Shot = await capturer.capture();
      setEngineBadge(
        useRealtimeAudio ? `${capturer.engine} + Audio` : capturer.engine
      );

      drawCroppedCanvas(ctx, frame0Shot, srcW, srcH, outW, outH, crop, fitMode, bgColor);
      const frame0Poster = renderCanvas.toDataURL("image/png");
      setPosterUrl(frame0Poster);

      const baseSlug = uploadedName
        ? uploadedName.replace(/\.html?$/i, "").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase()
        : CANVAS_ORBIT_TEMPLATE.id;

      const wcConfig =
        exportFormat === "mp4"
          ? await pickWebCodecsConfig(outW, outH, fps, bitrateBps)
          : null;

      if (wcConfig) {
        const videoChunks: Array<{ chunk: EncodedVideoChunk; meta?: EncodedVideoChunkMetadata }> = [];
        let encoderFailure: Error | null = null;
        const encoder = new VideoEncoder({
          output: (chunk, meta) => {
            videoChunks.push({ chunk, meta });
          },
          error: (err) => {
            encoderFailure = err instanceof Error ? err : new Error("VideoEncoder failed.");
          },
        });

        encoder.configure(wcConfig.encoderConfig);

        const frameDurationUs = Math.round(1_000_000 / fps);
        const keyInterval = Math.max(1, Math.round(fps * 2));
        const realStartMs = performance.now();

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

          if (useRealtimeAudio) {
            const waitMs = realStartMs + tSec * 1000 - performance.now();
            if (waitMs > 4) {
              await new Promise((r) => setTimeout(r, waitMs));
            }
          }

          if (i % 3 === 0 || i === totalFrames - 1) setCurrentTime(tSec);

          let shotCanvas = frame0Shot;
          if (i > 0) {
            await iframeWin.__devntomExportBridge?.stepTo(tSec * 1000);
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
            await new Promise((r) => setTimeout(r, 10));
          }

          setProgressPct(Math.round(((i + 1) / totalFrames) * 90));
        }

        if (encoderFailure) throw encoderFailure;
        await encoder.flush();
        encoder.close();

        // Collect captured SFX/HTML audio if realtime-audio mode ran
        let audioChunks: Array<{ chunk: EncodedAudioChunk; meta?: EncodedAudioChunkMetadata }> = [];
        let audioMuxConfig: { codec: "aac" | "opus"; numberOfChannels: number; sampleRate: number } | undefined;
        let finalMimeLabel = wcConfig.label;

        if (useRealtimeAudio && iframeWin.__devntomExportBridge) {
          const pcm = iframeWin.__devntomExportBridge.collectPcm(duration);
          if (pcm.hasAudioSignal && pcm.left.length > 0) {
            const audioCfg = await pickWebCodecsAudioConfig(pcm.sampleRate);
            if (audioCfg) {
              const collectedAudio: Array<{ chunk: EncodedAudioChunk; meta?: EncodedAudioChunkMetadata }> = [];
              let audioFail: Error | null = null;
              const audioEncoder = new AudioEncoder({
                output: (chunk, meta) => {
                  collectedAudio.push({ chunk, meta });
                },
                error: (err) => {
                  audioFail = err instanceof Error ? err : new Error("AudioEncoder failed.");
                },
              });
              audioEncoder.configure(audioCfg.encoderConfig);

              const blockSize = 1024;
              for (let off = 0; off < pcm.left.length; off += blockSize) {
                if (audioFail) break;
                const count = Math.min(blockSize, pcm.left.length - off);
                const planar = new Float32Array(count * 2);
                planar.set(pcm.left.subarray(off, off + count), 0);
                planar.set(pcm.right.subarray(off, off + count), count);
                const audioData = new AudioData({
                  format: "f32-planar",
                  sampleRate: pcm.sampleRate,
                  numberOfFrames: count,
                  numberOfChannels: 2,
                  timestamp: Math.round((off / pcm.sampleRate) * 1_000_000),
                  data: planar,
                });
                audioEncoder.encode(audioData);
                audioData.close();
              }

              await audioEncoder.flush();
              audioEncoder.close();
              if (!audioFail && collectedAudio.length > 0) {
                audioChunks = collectedAudio;
                audioMuxConfig = {
                  codec: audioCfg.muxerCodec,
                  numberOfChannels: 2,
                  sampleRate: pcm.sampleRate,
                };
                finalMimeLabel = `MP4 (H.264 + ${audioCfg.muxerCodec.toUpperCase()})`;
              }
            }
          }
        }

        const target = new ArrayBufferTarget();
        const muxer = new Muxer({
          target,
          video: {
            codec: wcConfig.muxerCodec,
            width: outW,
            height: outH,
            frameRate: fps,
          },
          audio: audioMuxConfig,
          fastStart: "in-memory",
        });

        for (const vc of videoChunks) {
          muxer.addVideoChunk(vc.chunk, vc.meta);
        }
        for (const ac of audioChunks) {
          muxer.addAudioChunk(ac.chunk, ac.meta);
        }
        muxer.finalize();

        const blob = new Blob([target.buffer], { type: "video/mp4" });
        await finalizeAndPersistExport(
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
          setExportStatus("idle");
          setProgressPct(0);
          return;
        }
        const tSec = totalFrames > 1 ? (i / (totalFrames - 1)) * duration : 0;
        const waitMs = recStartMs + tSec * 1000 - performance.now();
        if (waitMs > 4) {
          await new Promise((r) => setTimeout(r, waitMs));
        }

        if (i % 3 === 0 || i === totalFrames - 1) setCurrentTime(tSec);

        let shotCanvas = frame0Shot;
        if (i > 0) {
          await iframeWin.__devntomExportBridge?.stepTo(tSec * 1000);
          shotCanvas = await capturer.capture();
        }
        drawCroppedCanvas(ctx, shotCanvas, srcW, srcH, outW, outH, crop, fitMode, bgColor);

        setProgressPct(Math.round(((i + 1) / totalFrames) * 95));
      }

      recorder.stop();
      const blob = await stopped;
      await finalizeAndPersistExport(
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
          : "Conversion failed. Check HTML/CSS/JS syntax or try a shorter duration."
      );
      setExportStatus("error");
    } finally {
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
    finalizeAndPersistExport,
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
    sourceSize.height,
    sourceSize.width,
    uploadedName,
  ]);

  const restoreProjectSnapshot = (item: DeviceVideoView) => {
    const snap = item.projectSnapshot;
    setUploadedName(item.title);
    setHtml(snap.html);
    setCss(snap.css);
    setJs(snap.js);
    setHeadTags(snap.headTags);
    setBodyClass(snap.bodyClass);
    setBodyStyle(snap.bodyStyle);
    setBgColor(snap.bgColor);
    setDuration(snap.duration);
    setFormatId(snap.formatId);
    setCrop(snap.crop);
    if (typeof snap.audioEnabled === "boolean") {
      setAudioEnabled(snap.audioEnabled);
    }
    setCurrentTime(0);
    setIsPlaying(true);
    setPreviewNonce((n) => n + 1);
    setMobileTab("preview");
  };

  const playStoredVideo = (item: DeviceVideoView) => {
    setPosterUrl(item.posterDataUrl);
    setVideoOutput({
      url: item.objectUrl,
      sizeBytes: item.sizeBytes,
      ext: item.ext,
      mimeLabel: item.mimeLabel,
      width: item.width,
      height: item.height,
      durationSec: item.durationSec,
      fileName: item.fileName,
    });
    setExportStatus("done");
  };

  const removeStoredVideo = async (id: string) => {
    await deleteDeviceExport(id);
    await refreshDeviceLibrary();
  };

  const clearAllLocalStorageAndLibrary = async () => {
    clearWorkspaceDraft();
    await clearAllDeviceExports();
    await refreshDeviceLibrary();
    setLastSavedText("Cleared local device storage");
  };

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

  const totalStoredBytes = useMemo(
    () => savedVideos.reduce((acc, v) => acc + v.sizeBytes, 0),
    [savedVideos]
  );

  // Panel 1: Simple Quick Setup
  const setupPanelSection = (
    <div className="rounded-xl border border-white/10 bg-[#050912] p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <p className="text-xs font-semibold text-sky-300">Video &amp; Audio Controls</p>
        <button
          type="button"
          onClick={() => {
            setDesktopSideTab("code");
            setMobileTab("code");
          }}
          className="text-xs font-medium text-sky-400 underline underline-offset-4 hover:text-white"
        >
          Edit HTML / CSS / JS
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Audio On / Off for HTML SFX & Web Audio */}
        <div className="rounded-lg border border-white/10 bg-[#080F1E] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-white">HTML Audio &amp; SFX</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {htmlHasAudio
                  ? "Audio elements / Web Audio detected in HTML"
                  : "Captures <audio>, <video> & Web Audio SFX if added"}
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-white/15 bg-[#050912] p-0.5">
              <button
                type="button"
                onClick={() => toggleAudio(true)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-semibold transition ${
                  audioEnabled ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <Volume2 size={13} aria-hidden="true" />
                On
              </button>
              <button
                type="button"
                onClick={() => toggleAudio(false)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-semibold transition ${
                  !audioEnabled ? "bg-slate-700 text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                <VolumeX size={13} aria-hidden="true" />
                Off
              </button>
            </div>
          </div>
        </div>

        {/* Easy Duration Buttons */}
        <div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Video Duration</span>
            <span className="font-mono tabular-nums text-white">{duration} seconds</span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {[3, 5, 10, 15].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setDuration(sec)}
                className={`min-h-[42px] rounded-lg border font-mono text-xs font-semibold tabular-nums transition ${
                  duration === sec
                    ? "border-sky-400 bg-[#007BFF]/20 text-white"
                    : "border-white/15 bg-[#060C18] text-slate-300 hover:border-white/30"
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs text-slate-300">
            Custom Seconds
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

          {formatId === "landscape" && (
            <label className="block text-xs text-slate-300">
              Landscape Resolution
              <select
                value={landscapeQuality}
                onChange={(e) => setLandscapeQuality(e.target.value as "1080p" | "720p")}
                className={controlInputCls}
              >
                <option value="1080p">Full HD (1920×1080)</option>
                <option value="720p">HD Ready (1280×720)</option>
              </select>
            </label>
          )}

          <label className="block text-xs text-slate-300">
            Smoothness (FPS)
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className={controlInputCls}
            >
              <option value={24}>24 fps (Film Look)</option>
              <option value={30}>30 fps (Standard Social)</option>
              <option value={60}>60 fps (Ultra Smooth)</option>
            </select>
          </label>

          <label className="block text-xs text-slate-300">
            Added Motion
            <select
              value={motion}
              onChange={(e) => setMotion(e.target.value as MotionStyle)}
              className={controlInputCls}
            >
              <option value="none">None (Use HTML animations)</option>
              <option value="fade">Gentle Fade In / Out</option>
              <option value="zoom-in">Slow Camera Zoom</option>
              <option value="slide-up">Smooth Slide-Up</option>
            </select>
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
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-3 sm:grid-cols-2">
          <label className="block text-xs text-slate-300">
            <span className="flex justify-between">
              <span>Video Quality</span>
              <span className="font-mono tabular-nums">{bitrateMbps} Mbps</span>
            </span>
            <input
              type="range"
              min={2}
              max={16}
              step={1}
              value={bitrateMbps}
              onChange={(e) => setBitrateMbps(Number(e.target.value))}
              className="mt-2.5 h-6 w-full accent-[#007BFF]"
            />
          </label>

          <label className="block text-xs text-slate-300">
            <span className="flex justify-between">
              <span>Frame Margin</span>
              <span className="font-mono tabular-nums">{paddingPx}px</span>
            </span>
            <input
              type="range"
              min={0}
              max={80}
              step={4}
              value={paddingPx}
              onChange={(e) => setPaddingPx(Number(e.target.value))}
              className="mt-2.5 h-6 w-full accent-[#007BFF]"
            />
          </label>
        </div>
      </div>
    </div>
  );

  // Panel 2: Interactive Cropper
  const cropControlsSection = (
    <div className="rounded-xl border border-white/10 bg-[#050912] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold text-sky-300">
          <Crop size={14} aria-hidden="true" />
          Frame &amp; Custom Cropping
        </p>
        <span className="font-mono text-[11px] tabular-nums text-slate-400">
          {Math.round((crop.w / 100) * sourceSize.width)}×{Math.round((crop.h / 100) * sourceSize.height)} px
        </span>
      </div>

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

      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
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

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-300">
          <span>Drag corners to frame crop region</span>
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

        <div
          ref={cropOuterRef}
          className="flex min-h-[180px] items-center justify-center rounded-lg border border-white/10 bg-[#02050B] p-2.5 sm:p-3"
        >
          <div
            ref={cropStageRef}
            className="relative overflow-hidden rounded border border-white/15 select-none"
            style={{
              width: `${fittedCropBox.w}px`,
              height: `${fittedCropBox.h}px`,
              touchAction: "none",
              backgroundColor: bgColor,
            }}
          >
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

  // Panel 3: HTML / CSS / JS / Head Code Editor
  const codeEditorSection = (
    <div className="rounded-xl border border-white/10 bg-[#050912] p-3 sm:p-3.5">
      <div className="mb-3 grid grid-cols-4 gap-1 rounded-lg bg-white/[0.06] p-1 sm:inline-flex">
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
            className={`inline-flex min-h-[38px] items-center justify-center gap-1 whitespace-nowrap rounded-md px-2 text-xs font-semibold transition sm:px-3 ${
              codeTab === id ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            {id === "html" && <Code2 size={12} className="hidden sm:inline" aria-hidden="true" />}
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
          className="w-full resize-y rounded-lg border border-white/10 bg-[#080F1E] p-3 font-mono text-xs leading-relaxed text-sky-100 outline-none focus:border-sky-400"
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
          className="w-full resize-y rounded-lg border border-white/10 bg-[#080F1E] p-3 font-mono text-xs leading-relaxed text-emerald-100 outline-none focus:border-sky-400"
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
          className="w-full resize-y rounded-lg border border-white/10 bg-[#080F1E] p-3 font-mono text-xs leading-relaxed text-amber-100 outline-none focus:border-sky-400"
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
          className="w-full resize-y rounded-lg border border-white/10 bg-[#080F1E] p-3 font-mono text-xs leading-relaxed text-slate-200 outline-none focus:border-sky-400"
          placeholder='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?..." />'
        />
      )}

      <p className="mt-2 font-mono text-[11px] text-slate-400">
        Supports HTML, CSS, JS, Canvas, &lt;audio&gt;, and Web Audio SFX · Auto-saved locally
      </p>
    </div>
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleFileDrop}
      className={`overflow-x-hidden rounded-xl border bg-[#0A1220] p-3 shadow-[0_24px_80px_rgba(2,5,11,0.5)] transition sm:rounded-2xl sm:p-5 lg:p-6 ${
        isDragOver ? "border-sky-400 ring-2 ring-sky-400/30" : "border-white/10"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".html,.htm,text/html"
        onChange={handleHtmlUpload}
        className="hidden"
      />

      {/* Step 1: Compact Mobile-Friendly Upload Bar + Single Starter Template */}
      <div className="rounded-xl border border-dashed border-sky-400/35 bg-[#050912] p-3 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 sm:items-center sm:gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/15 text-sky-400 sm:h-11 sm:w-11 sm:rounded-xl">
              <FileCode2 size={18} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white sm:text-sm">
                {uploadedName ? `Loaded: ${uploadedName}` : "Drop any .html file here (supports CSS, JS & SFX)"}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-400 sm:text-xs">
                <span className="inline-flex items-center gap-1">
                  <HardDrive size={11} className="text-emerald-400" aria-hidden="true" />
                  {lastSavedText}
                </span>
                <span aria-hidden="true">·</span>
                <span>Starter: {CANVAS_ORBIT_TEMPLATE.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#007BFF] px-4 text-xs font-semibold text-white transition hover:bg-[#0062D1] sm:flex-initial"
            >
              <Upload size={14} aria-hidden="true" />
              Choose .html File
            </button>
            <button
              type="button"
              onClick={resetStarterTemplate}
              title="Reset to Canvas Orbit Grid"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Canvas Orbit Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 2: Output Size Presets (Reels selected by default) */}
      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:grid-cols-4">
        {[
          { id: "reels" as const, title: "Reels", dims: "9:16 · 1080×1920", Icon: Smartphone },
          {
            id: "landscape" as const,
            title: "Landscape",
            dims: landscapeQuality === "720p" ? "16:9 · 1280×720" : "16:9 · 1920×1080",
            Icon: Monitor,
          },
          { id: "square" as const, title: "Square", dims: "1:1 · 1080×1080", Icon: Square },
          { id: "custom" as const, title: "Custom Crop", dims: `${evenPx(customW)}×${evenPx(customH)}`, Icon: Crop },
        ].map(({ id, title, dims, Icon }) => {
          const active = formatId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => selectFormat(id)}
              className={`flex min-h-[48px] items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition sm:min-h-[52px] sm:gap-2.5 sm:px-3 ${
                active
                  ? "border-sky-400 bg-[#007BFF]/20 text-white"
                  : "border-white/10 bg-[#050912] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <Icon
                size={15}
                className={`shrink-0 ${active ? "text-sky-400" : "text-slate-400"}`}
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold">{title}</span>
                <span className="block truncate font-mono text-[10px] tabular-nums text-slate-400 sm:text-[11px]">
                  {dims}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Section Switcher (< lg) */}
      <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl border border-white/10 bg-[#050912] p-1 lg:hidden">
        {[
          { id: "preview" as const, label: "Preview", Icon: Play },
          { id: "setup" as const, label: "Setup", Icon: SlidersHorizontal },
          { id: "crop" as const, label: "Crop", Icon: Crop },
          { id: "code" as const, label: "Code", Icon: Code2 },
        ].map(({ id, label, Icon }) => {
          const active = mobileTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setMobileTab(id)}
              className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 text-[11px] font-medium transition ${
                active ? "bg-[#007BFF] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              <Icon size={15} aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Responsive Workbench */}
      <div className="mt-3 grid gap-4 sm:mt-4 sm:gap-5 lg:grid-cols-12">
        {/* LEFT: Setup / Crop / Code */}
        <div
          className={`flex flex-col gap-4 lg:col-span-5 ${
            mobileTab === "preview" ? "hidden lg:flex" : "flex"
          }`}
        >
          <div className="hidden grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#050912] p-1 lg:grid">
            {[
              { id: "setup" as const, label: "Quick Setup", Icon: SlidersHorizontal },
              { id: "crop" as const, label: "Custom Crop", Icon: Crop },
              { id: "code" as const, label: "HTML / CSS / JS", Icon: Code2 },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setDesktopSideTab(id)}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2 text-xs font-semibold transition ${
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

        {/* RIGHT: Live Interactive Preview Stage + Timeline */}
        <div
          className={`flex flex-col gap-3 sm:gap-4 lg:col-span-7 ${
            mobileTab === "preview" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-300 sm:gap-2 sm:text-xs">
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

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => toggleAudio()}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2.5 text-xs font-medium transition sm:min-h-[40px] sm:px-3 ${
                  audioEnabled
                    ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                    : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-white"
                }`}
              >
                {audioEnabled ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
                {audioEnabled ? "Audio On" : "Audio Off"}
              </button>
              <button
                type="button"
                onClick={() => setShowSafeGrid((v) => !v)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-2.5 text-xs font-medium transition sm:min-h-[40px] sm:px-3 ${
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
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400 hover:text-white sm:min-h-[40px] sm:px-3"
              >
                <ImageIcon size={13} aria-hidden="true" />
                PNG
              </button>
            </div>
          </div>

          <div
            ref={previewOuterRef}
            className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#04070E] p-2.5 sm:min-h-[360px] sm:p-5"
          >
            <div
              className="relative overflow-hidden rounded-lg shadow-2xl"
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

          {/* Controllable Player Transport Deck */}
          <div className="rounded-xl border border-white/10 bg-[#050912] p-3 sm:p-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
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
                  className="h-7 w-full cursor-pointer accent-[#007BFF]"
                />
              </div>

              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-[11px] tabular-nums text-slate-200 sm:text-xs">
                <span>
                  {currentTime.toFixed(2)}s / {duration.toFixed(2)}s
                </span>
                <span className="hidden text-slate-500 sm:inline" aria-hidden="true">·</span>
                <span className="hidden text-slate-400 sm:inline">
                  F {Math.min(Math.round(duration * fps), Math.round(currentTime * fps))}/{Math.round(duration * fps)}
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={jumpToStart}
                  title="Jump to start (0.00s)"
                  aria-label="Jump to start"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                >
                  <SkipBack size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={() => stepFrame(-1)}
                  title="Step back 1 frame (Left Arrow)"
                  aria-label="Step backward 1 frame"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={togglePlay}
                  title={isPlaying ? "Pause preview (Space)" : "Play preview (Space)"}
                  className="inline-flex h-10 min-w-[92px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3.5 text-xs font-bold text-[#0B1F3B] transition hover:bg-sky-300 disabled:opacity-50"
                  aria-label={isPlaying ? "Pause preview" : "Play preview"}
                >
                  {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                  {isPlaying ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={() => stepFrame(1)}
                  title="Step forward 1 frame (Right Arrow)"
                  aria-label="Step forward 1 frame"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={restartPreview}
                  title="Restart preview from beginning"
                  aria-label="Restart preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={cyclePlaybackRate}
                  title="Cycle preview playback speed"
                  className="inline-flex h-10 min-w-[54px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-2.5 font-mono text-xs font-semibold tabular-nums text-slate-200 transition hover:border-sky-400 hover:text-white disabled:opacity-50"
                >
                  {playbackRate}×
                </button>
                <button
                  type="button"
                  disabled={exportStatus === "rendering"}
                  onClick={() => setLoopPlayback((v) => !v)}
                  title={loopPlayback ? "Loop enabled" : "Stop at end"}
                  className={`inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition disabled:opacity-50 ${
                    loopPlayback
                      ? "border-sky-400/50 bg-sky-500/15 text-sky-200"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-white"
                  }`}
                >
                  <Repeat size={13} aria-hidden="true" />
                  <span>{loopPlayback ? "Loop On" : "Loop Off"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Export Action Bar */}
      <div className="mt-4 rounded-xl border border-white/10 bg-[#050912] p-3.5 sm:mt-5 sm:p-4">
        {exportStatus === "rendering" ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-medium text-sky-300">
                  Creating {exportFormat.toUpperCase()} ({outputSize.width}×{outputSize.height})
                  {engineBadge ? ` · ${engineBadge}` : ""}
                </span>
                <span className="shrink-0 font-mono tabular-nums text-white">{progressPct}%</span>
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
              onClick={() => {
                cancelRenderRef.current = true;
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-rose-400/50 bg-rose-500/15 px-5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/25"
            >
              <Square size={12} aria-hidden="true" />
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] tabular-nums text-slate-400 sm:text-xs">
              {outputSize.width}×{outputSize.height} · {duration}s · {fps} fps ·{" "}
              {audioEnabled ? "Audio On" : "Audio Off"} · {exportFormat.toUpperCase()}
            </p>
            <button
              type="button"
              onClick={startConversion}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#007BFF] px-6 text-sm font-semibold text-white transition hover:bg-[#0062D1] active:scale-[0.99] sm:w-auto"
            >
              <Film size={16} aria-hidden="true" />
              Create {exportFormat.toUpperCase()} Video
            </button>
          </div>
        )}

        {exportStatus === "error" && errorMsg && (
          <p role="alert" className="mt-3 rounded-lg border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs text-rose-200">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Rendered Output Card */}
      {videoOutput && exportStatus === "done" && (
        <div className="mt-4 rounded-xl border border-emerald-400/35 bg-[#041825] p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 sm:text-sm">
              <Check size={16} aria-hidden="true" />
              Saved on this device — {videoOutput.mimeLabel}
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-slate-300 sm:text-xs">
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
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#10B981] px-6 text-xs font-bold text-[#02050B] transition hover:bg-[#34D399]"
            >
              <Download size={14} aria-hidden="true" />
              Download .{videoOutput.ext.toUpperCase()} Video
            </a>
            <button
              type="button"
              onClick={startConversion}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-white/20 px-5 text-xs font-medium text-white transition hover:bg-white/10"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Re-render
            </button>
          </div>
        </div>
      )}

      {/* Local Device Saved Library (IndexedDB) */}
      <div className="mt-4 rounded-xl border border-white/10 bg-[#050912] p-3.5 sm:mt-5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xs font-semibold text-white sm:text-sm">
              <HardDrive size={15} className="text-sky-400" aria-hidden="true" />
              Saved on this device
            </h2>
            <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">
              {savedVideos.length > 0
                ? `${savedVideos.length} rendered video${savedVideos.length === 1 ? "" : "s"} · ${formatBytes(totalStoredBytes)} stored locally in browser IndexedDB`
                : "Your exported MP4 renders and HTML edits stay saved privately in your browser between visits."}
            </p>
          </div>

          {(savedVideos.length > 0 || uploadedName) && (
            <button
              type="button"
              onClick={() => void clearAllLocalStorageAndLibrary()}
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-white/15 bg-white/[0.04] px-3 text-xs font-medium text-slate-300 transition hover:border-rose-400/50 hover:text-rose-200"
            >
              <Trash2 size={13} aria-hidden="true" />
              Clear device data
            </button>
          )}
        </div>

        {savedVideos.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedVideos.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#0A1220] p-3"
              >
                <div className="flex items-start gap-3">
                  {item.posterDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.posterDataUrl}
                      alt={`${item.title} frame`}
                      className="h-14 w-16 shrink-0 rounded-md border border-white/10 bg-black object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-md border border-white/10 bg-black text-slate-500">
                      <Film size={18} aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-white">{item.title}</p>
                    <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                      {item.width}×{item.height} · {item.durationSec}s · {formatBytes(item.sizeBytes)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {formatRelativeTime(item.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5">
                  <button
                    type="button"
                    onClick={() => playStoredVideo(item)}
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-md border border-white/15 bg-white/[0.04] px-2.5 text-[11px] font-medium text-white hover:border-sky-400"
                  >
                    <Play size={11} aria-hidden="true" />
                    Preview
                  </button>
                  <a
                    href={item.objectUrl}
                    download={item.fileName}
                    className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-md bg-emerald-500/20 px-2.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/30"
                  >
                    <Download size={11} aria-hidden="true" />
                    .{item.ext.toUpperCase()}
                  </a>
                  <button
                    type="button"
                    onClick={() => restoreProjectSnapshot(item)}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-white/15 px-2.5 text-[11px] font-medium text-slate-300 hover:text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.title}`}
                    onClick={() => void removeStoredVideo(item.id)}
                    className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-md border border-white/10 text-slate-400 hover:border-rose-400/40 hover:text-rose-300"
                  >
                    <Trash2 size={12} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
