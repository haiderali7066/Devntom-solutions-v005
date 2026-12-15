"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Download,
  FileDown,
  FolderArchive,
  Grid2x2,
  ImagePlus,
  Layers,
  Maximize2,
  Move,
  Palette,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import {
  DEFAULT_SIZE_CONFIG,
  META_PRESETS,
  buildStoreZipBlob,
  createSampleAdImageDataUrl,
  exportCanvasBlob,
  extractImageColors,
  renderMetaAdCanvas,
  type ExtractedColors,
  type FillMode,
  type ImageExportMime,
  type MetaPresetId,
  type SizeConfig,
} from "./metaCropEngine";

type ConfigMap = Record<MetaPresetId, SizeConfig>;

const INITIAL_CONFIGS: ConfigMap = {
  "feed-square": { ...DEFAULT_SIZE_CONFIG },
  "feed-portrait": { ...DEFAULT_SIZE_CONFIG },
  "story-reels": { ...DEFAULT_SIZE_CONFIG },
  custom: { ...DEFAULT_SIZE_CONFIG },
};

const CUSTOM_QUICK_SIZES: Array<{ label: string; w: number; h: number }> = [
  { label: "1200×628 Link Ad", w: 1200, h: 628 },
  { label: "1920×1080 16:9", w: 1920, h: 1080 },
  { label: "1080×566 Feed", w: 1080, h: 566 },
  { label: "1080×1440 3:4", w: 1080, h: 1440 },
];

const MIME_OPTIONS: Array<{ value: ImageExportMime; label: string; ext: string }> = [
  { value: "image/jpeg", label: "JPG (Small · Fast)", ext: "jpg" },
  { value: "image/png", label: "PNG (Lossless)", ext: "png" },
  { value: "image/webp", label: "WEBP (Sharp)", ext: "webp" },
];

const FILL_OPTIONS: Array<{ id: FillMode; label: string; hint: string }> = [
  { id: "auto-edge", label: "Auto Edge", hint: "Matches border color" },
  { id: "auto-gradient", label: "Auto Gradient", hint: "Top-to-bottom blend" },
  { id: "blur", label: "Soft Blur", hint: "Ambient backdrop" },
  { id: "custom", label: "Custom Color", hint: "Pick palette or hex" },
];

function sanitizeBaseName(name: string): string {
  return (
    name
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "meta-ad"
  );
}

function clampInt(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function clampZoom(z: number): number {
  return Math.max(0.5, Math.min(2.5, Math.round(z * 100) / 100));
}

function clampPan(p: number): number {
  return Math.max(-100, Math.min(100, Math.round(p)));
}

function getCanvasBufferDims(outW: number, outH: number, maxSide: number): { w: number; h: number } {
  const safeW = Math.max(1, outW);
  const safeH = Math.max(1, outH);
  const ratio = safeW / safeH;
  if (ratio >= 1) {
    return { w: maxSide, h: Math.max(80, Math.round(maxSide / ratio)) };
  }
  return { w: Math.max(80, Math.round(maxSide * ratio)), h: maxSide };
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function sleep(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

type PointerPoint = { x: number; y: number };

export default function MetaAdsCropperClient() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const activeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridCanvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const activeObjectUrlRef = useRef<string | null>(null);

  const pointersRef = useRef<Map<number, PointerPoint>>(new Map());
  const singlePanRef = useRef<{
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    boxW: number;
    boxH: number;
  } | null>(null);
  const pinchRef = useRef<{
    startDist: number;
    startMidX: number;
    startMidY: number;
    origZoom: number;
    origPanX: number;
    origPanY: number;
    boxW: number;
    boxH: number;
  } | null>(null);

  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [sourceMeta, setSourceMeta] = useState<{
    name: string;
    width: number;
    height: number;
    isSample: boolean;
  }>({
    name: "studio-sample-ad.png",
    width: 1600,
    height: 900,
    isSample: true,
  });

  const [extractedColors, setExtractedColors] = useState<ExtractedColors>({
    edgeColor: "#0F2942",
    topColor: "#102A43",
    bottomColor: "#0B192C",
    palette: ["#0F2942", "#1E3A5F", "#0EA5E9", "#CBD5E1"],
  });

  const [activeSize, setActiveSize] = useState<MetaPresetId>("feed-portrait");
  const [viewMode, setViewMode] = useState<"single" | "compare-3">("single");
  const [configs, setConfigs] = useState<ConfigMap>(INITIAL_CONFIGS);
  const [customW, setCustomW] = useState<number>(1200);
  const [customH, setCustomH] = useState<number>(628);

  const [fillMode, setFillMode] = useState<FillMode>("auto-edge");
  const [customFillColor, setCustomFillColor] = useState<string>("#0F2942");

  // Safe zones OFF by default as requested
  const [showSafeZones, setShowSafeZones] = useState<boolean>(false);

  const [exportMime, setExportMime] = useState<ImageExportMime>("image/jpeg");
  const [exportQuality, setExportQuality] = useState<number>(0.92);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);

  const loadImageSrc = useCallback((src: string, name: string, isSample: boolean, objectUrlToTrack?: string) => {
    const img = new Image();
    img.onload = () => {
      if (activeObjectUrlRef.current && activeObjectUrlRef.current !== objectUrlToTrack) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
      }
      activeObjectUrlRef.current = objectUrlToTrack ?? null;

      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      const colors = extractImageColors(img, w, h);

      setLoadedImage(img);
      setSourceMeta({ name, width: w, height: h, isSample });
      setExtractedColors(colors);
      setCustomFillColor(colors.edgeColor);
      setConfigs({
        "feed-square": { ...DEFAULT_SIZE_CONFIG },
        "feed-portrait": { ...DEFAULT_SIZE_CONFIG },
        "story-reels": { ...DEFAULT_SIZE_CONFIG },
        custom: { ...DEFAULT_SIZE_CONFIG },
      });
      setStatusNote(
        isSample
          ? "Sample ad ready. Upload your own image anytime."
          : `Loaded ${name} (${w}×${h}px) in browser memory.`
      );
    };
    img.onerror = () => {
      if (objectUrlToTrack) URL.revokeObjectURL(objectUrlToTrack);
      setStatusNote("Could not read that image file. Try a PNG, JPG, or WEBP file.");
    };
    img.src = src;
  }, []);

  const loadSampleImage = useCallback(() => {
    const dataUrl = createSampleAdImageDataUrl();
    if (dataUrl) {
      loadImageSrc(dataUrl, "studio-sample-ad.png", true);
    }
  }, [loadImageSrc]);

  useEffect(() => {
    loadSampleImage();
    return () => {
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
        activeObjectUrlRef.current = null;
      }
    };
  }, [loadSampleImage]);

  const handleFileSelected = useCallback(
    (file: File | undefined | null) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setStatusNote("Please choose a valid image file (PNG, JPG, WEBP, AVIF, or SVG).");
        return;
      }
      const objectUrl = URL.createObjectURL(file);
      loadImageSrc(objectUrl, file.name, false, objectUrl);
    },
    [loadImageSrc]
  );

  const activeDimensions = useMemo(() => {
    if (activeSize === "custom") {
      const w = clampInt(customW, 240, 4096);
      const h = clampInt(customH, 240, 4096);
      return {
        id: "custom" as const,
        name: "Custom Size",
        ratioLabel: `${w}×${h}`,
        width: w,
        height: h,
        placements: "Custom Meta Link Ad, Banner, or Landing Hero",
      };
    }
    return META_PRESETS.find((p) => p.id === activeSize) ?? META_PRESETS[1];
  }, [activeSize, customW, customH]);

  const activeConfig = configs[activeSize];

  const updateActiveConfig = useCallback(
    (patch: Partial<SizeConfig>) => {
      setConfigs((prev) => ({
        ...prev,
        [activeSize]: { ...prev[activeSize], ...patch },
      }));
    },
    [activeSize]
  );

  const applyToAllThree = useCallback(() => {
    const current = configs[activeSize];
    setConfigs((prev) => ({
      "feed-square": { ...current },
      "feed-portrait": { ...current },
      "story-reels": { ...current },
      custom: { ...prev.custom },
    }));
    setStatusNote("Synced current zoom, fit, margin, and corner radius to all 3 Meta sizes.");
  }, [activeSize, configs]);

  const resetActiveSize = useCallback(() => {
    setConfigs((prev) => ({
      ...prev,
      [activeSize]: { ...DEFAULT_SIZE_CONFIG },
    }));
    setStatusNote(`Reset framing for ${activeDimensions.name}.`);
  }, [activeDimensions.name, activeSize]);

  // Keep a crisp preview canvas matching exact output aspect ratio (zero stretching)
  useEffect(() => {
    if (!loadedImage || viewMode !== "single" || !activeCanvasRef.current) return;
    const buf = getCanvasBufferDims(activeDimensions.width, activeDimensions.height, 640);
    renderMetaAdCanvas({
      canvas: activeCanvasRef.current,
      image: loadedImage,
      imgW: sourceMeta.width,
      imgH: sourceMeta.height,
      outW: buf.w,
      outH: buf.h,
      config: activeConfig,
      fillMode,
      customFillColor,
      colors: extractedColors,
    });
  }, [
    loadedImage,
    sourceMeta.width,
    sourceMeta.height,
    viewMode,
    activeDimensions.width,
    activeDimensions.height,
    activeConfig,
    fillMode,
    customFillColor,
    extractedColors,
  ]);

  // Draw "Preview All 3 Sizes" canvases without stretching
  useEffect(() => {
    if (!loadedImage || viewMode !== "compare-3") return;
    for (const preset of META_PRESETS) {
      const el = gridCanvasRefs.current[preset.id];
      if (!el) continue;
      const buf = getCanvasBufferDims(preset.width, preset.height, 420);
      renderMetaAdCanvas({
        canvas: el,
        image: loadedImage,
        imgW: sourceMeta.width,
        imgH: sourceMeta.height,
        outW: buf.w,
        outH: buf.h,
        config: configs[preset.id],
        fillMode,
        customFillColor,
        colors: extractedColors,
      });
    }
  }, [
    loadedImage,
    sourceMeta.width,
    sourceMeta.height,
    viewMode,
    configs,
    fillMode,
    customFillColor,
    extractedColors,
  ]);

  // Multi-touch (1-finger pan + 2-finger pinch-to-zoom)
  const beginSinglePanAnchor = (
    pt: PointerPoint,
    boxW: number,
    boxH: number,
    cfg: SizeConfig
  ) => {
    singlePanRef.current = {
      startX: pt.x,
      startY: pt.y,
      origPanX: cfg.panX,
      origPanY: cfg.panY,
      boxW,
      boxH,
    };
    pinchRef.current = null;
  };

  const beginPinchAnchor = (
    p1: PointerPoint,
    p2: PointerPoint,
    boxW: number,
    boxH: number,
    cfg: SizeConfig
  ) => {
    pinchRef.current = {
      startDist: Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
      startMidX: (p1.x + p2.x) / 2,
      startMidY: (p1.y + p2.y) / 2,
      origZoom: cfg.zoom,
      origPanX: cfg.panX,
      origPanY: cfg.panY,
      boxW,
      boxH,
    };
    singlePanRef.current = null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture rejection
    }

    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setIsInteracting(true);

    const pts = Array.from(pointersRef.current.values());
    if (pts.length === 1) {
      beginSinglePanAnchor(pts[0], rect.width, rect.height, activeConfig);
    } else if (pts.length >= 2) {
      beginPinchAnchor(pts[0], pts[1], rect.width, rect.height, activeConfig);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = Array.from(pointersRef.current.values());

    if (pts.length >= 2 && pinchRef.current) {
      const pinch = pinchRef.current;
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;

      const nextZoom = clampZoom(pinch.origZoom * (dist / pinch.startDist));
      const dxPct = ((midX - pinch.startMidX) / pinch.boxW) * 140;
      const dyPct = ((midY - pinch.startMidY) / pinch.boxH) * 140;

      updateActiveConfig({
        zoom: nextZoom,
        panX: clampPan(pinch.origPanX + dxPct),
        panY: clampPan(pinch.origPanY + dyPct),
      });
      return;
    }

    if (pts.length === 1 && singlePanRef.current) {
      const d = singlePanRef.current;
      const dxPct = ((pts[0].x - d.startX) / d.boxW) * 140;
      const dyPct = ((pts[0].y - d.startY) / d.boxH) * 140;
      updateActiveConfig({
        panX: clampPan(d.origPanX + dxPct),
        panY: clampPan(d.origPanY + dyPct),
      });
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    const pts = Array.from(pointersRef.current.values());

    if (pts.length >= 2) {
      const rect = e.currentTarget.getBoundingClientRect();
      beginPinchAnchor(pts[0], pts[1], Math.max(1, rect.width), Math.max(1, rect.height), activeConfig);
      return;
    }

    if (pts.length === 1) {
      // Smoothly switch back from 2-finger pinch to 1-finger pan without jumping
      const rect = e.currentTarget.getBoundingClientRect();
      beginSinglePanAnchor(pts[0], Math.max(1, rect.width), Math.max(1, rect.height), activeConfig);
      return;
    }

    singlePanRef.current = null;
    pinchRef.current = null;
    setIsInteracting(false);
  };

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.06 : 0.94;
    updateActiveConfig({ zoom: clampZoom(activeConfig.zoom * factor) });
  };

  const renderSingleToBlob = useCallback(
    async (
      outW: number,
      outH: number,
      cfg: SizeConfig,
      mime: ImageExportMime,
      quality: number
    ): Promise<Blob> => {
      if (!loadedImage) throw new Error("No image loaded.");
      const offscreen = document.createElement("canvas");
      try {
        renderMetaAdCanvas({
          canvas: offscreen,
          image: loadedImage,
          imgW: sourceMeta.width,
          imgH: sourceMeta.height,
          outW,
          outH,
          config: cfg,
          fillMode,
          customFillColor,
          colors: extractedColors,
        });
        return await exportCanvasBlob(offscreen, mime, quality);
      } finally {
        offscreen.width = 0;
        offscreen.height = 0;
      }
    },
    [loadedImage, sourceMeta.width, sourceMeta.height, fillMode, customFillColor, extractedColors]
  );

  const selectedExt = MIME_OPTIONS.find((m) => m.value === exportMime)?.ext ?? "jpg";

  // 1) Save only currently selected 1 format/size
  const handleDownloadActive = async () => {
    if (!loadedImage || busyAction) return;
    setBusyAction("single");
    try {
      const blob = await renderSingleToBlob(
        activeDimensions.width,
        activeDimensions.height,
        activeConfig,
        exportMime,
        exportQuality
      );
      const base = sanitizeBaseName(sourceMeta.name);
      const tag =
        activeSize === "custom"
          ? `custom-${activeDimensions.width}x${activeDimensions.height}`
          : `${activeSize}-${activeDimensions.width}x${activeDimensions.height}`;
      const filename = `${base}-${tag}.${selectedExt}`;
      triggerBlobDownload(blob, filename);
      setStatusNote(`Saved ${filename} (${Math.round(blob.size / 1024)} KB).`);
    } catch {
      setStatusNote("Export failed in this browser. Try JPG or PNG format.");
    } finally {
      setBusyAction(null);
    }
  };

  // 2) Save all 3 Meta sizes one by one as standalone image files
  const handleDownloadThreeOneByOne = async () => {
    if (!loadedImage || busyAction) return;
    setBusyAction("individual-3");
    try {
      const base = sanitizeBaseName(sourceMeta.name);
      for (let i = 0; i < META_PRESETS.length; i++) {
        const preset = META_PRESETS[i];
        setStatusNote(`Saving file ${i + 1} of 3 (${preset.shortLabel})...`);
        const blob = await renderSingleToBlob(
          preset.width,
          preset.height,
          configs[preset.id],
          exportMime,
          exportQuality
        );
        const filename = `${base}-${preset.id}-${preset.width}x${preset.height}.${selectedExt}`;
        triggerBlobDownload(blob, filename);
        if (i < META_PRESETS.length - 1) {
          await sleep(280);
        }
      }
      setStatusNote(`Saved all 3 Meta files individually (1:1, 4:5, 9:16).`);
    } catch {
      setStatusNote("Could not save all 3 files. Try the .ZIP bundle or single download.");
    } finally {
      setBusyAction(null);
    }
  };

  // 3) Save all 3 Meta sizes packaged in one .ZIP
  const handleDownloadAllThreeZip = async () => {
    if (!loadedImage || busyAction) return;
    setBusyAction("zip");
    try {
      const base = sanitizeBaseName(sourceMeta.name);
      const entries: Array<{ name: string; bytes: Uint8Array }> = [];
      for (const preset of META_PRESETS) {
        const blob = await renderSingleToBlob(
          preset.width,
          preset.height,
          configs[preset.id],
          exportMime,
          exportQuality
        );
        const buf = new Uint8Array(await blob.arrayBuffer());
        entries.push({
          name: `${base}-${preset.id}-${preset.width}x${preset.height}.${selectedExt}`,
          bytes: buf,
        });
      }
      const zipBlob = buildStoreZipBlob(entries);
      const zipName = `${base}-meta-ads-3-sizes.zip`;
      triggerBlobDownload(zipBlob, zipName);
      setStatusNote(`Saved ${zipName} containing 1:1, 4:5, and 9:16 creatives.`);
    } catch {
      setStatusNote("Could not package ZIP bundle in this browser.");
    } finally {
      setBusyAction(null);
    }
  };

  // True aspect-locked preview box sizing so the image NEVER stretches
  const previewBoxMaxWidth = useMemo(() => {
    const MAX_W = 400;
    const MAX_H = 400;
    const aspect = activeDimensions.width / Math.max(1, activeDimensions.height);
    if (aspect >= 1) return MAX_W;
    return Math.max(150, Math.round(MAX_H * aspect));
  }, [activeDimensions.width, activeDimensions.height]);

  return (
    <div className="space-y-4">
      {/* 1. UPLOAD CARD */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFile(true);
        }}
        onDragLeave={() => setIsDraggingFile(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDraggingFile(false);
          handleFileSelected(e.dataTransfer.files?.[0]);
        }}
        className={`rounded-2xl border p-4 transition sm:p-5 ${
          isDraggingFile
            ? "border-sky-400 bg-sky-500/15"
            : "border-white/12 bg-[#0A1324]/95 shadow-lg shadow-black/20"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
          className="sr-only"
          onChange={(e) => {
            handleFileSelected(e.target.files?.[0]);
            e.target.value = "";
          }}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
              <ImagePlus size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-white sm:text-base">
                {sourceMeta.isSample ? "Upload your ad creative" : sourceMeta.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                <span className="font-mono text-sky-300 tabular-nums">
                  {sourceMeta.width}×{sourceMeta.height}px
                </span>
                <span className="mx-1.5 text-slate-500" aria-hidden="true">·</span>
                <span>In-memory only · Zero site storage</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300 active:scale-[0.99] sm:flex-initial"
            >
              <ImagePlus size={16} aria-hidden="true" />
              Choose Image
            </button>
            <button
              type="button"
              onClick={loadSampleImage}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
            >
              <RefreshCw size={14} aria-hidden="true" />
              Sample
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN STUDIO */}
      <div className="rounded-2xl border border-white/12 bg-[#070E1C] p-3.5 shadow-xl shadow-black/30 sm:p-5">
        {/* SIZE TABS + ALL-3 COMPARE */}
        <div className="flex flex-col gap-2.5 border-b border-white/10 pb-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Meta Ads placement sizes"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          >
            {META_PRESETS.map((preset) => {
              const selected = activeSize === preset.id && viewMode === "single";
              return (
                <button
                  key={preset.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    setActiveSize(preset.id);
                    setViewMode("single");
                  }}
                  className={`flex min-h-[46px] flex-col items-start justify-center rounded-xl border px-3 py-1.5 text-left transition ${
                    selected
                      ? "border-sky-400 bg-sky-500/15 text-white ring-1 ring-sky-400/40"
                      : "border-white/10 bg-[#0C1528] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold">
                    <span className="font-mono text-sky-300">{preset.shortLabel}</span>
                    <span>{preset.name}</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                    {preset.width}×{preset.height}
                  </span>
                </button>
              );
            })}

            <button
              role="tab"
              aria-selected={activeSize === "custom" && viewMode === "single"}
              type="button"
              onClick={() => {
                setActiveSize("custom");
                setViewMode("single");
              }}
              className={`flex min-h-[46px] flex-col items-start justify-center rounded-xl border px-3 py-1.5 text-left transition ${
                activeSize === "custom" && viewMode === "single"
                  ? "border-sky-400 bg-sky-500/15 text-white ring-1 ring-sky-400/40"
                  : "border-white/10 bg-[#0C1528] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-bold">
                <Maximize2 size={12} className="text-sky-300" aria-hidden="true" />
                <span>Custom Size</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                {clampInt(customW, 240, 4096)}×{clampInt(customH, 240, 4096)}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setViewMode(viewMode === "single" ? "compare-3" : "single")}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition lg:w-auto ${
              viewMode === "compare-3"
                ? "border-emerald-400 bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/40"
                : "border-white/15 bg-[#0C1528] text-slate-200 hover:border-white/30"
            }`}
          >
            <Grid2x2 size={15} aria-hidden="true" />
            {viewMode === "compare-3" ? "Back to Single Preview" : "Preview All 3 Together"}
          </button>
        </div>

        {/* RESPONSIVE WORKSPACE:
            Mobile order: Controls (1) -> Preview by Size (2) -> Save & Download (3)
            Desktop layout: Sticky Preview on Left (7 cols) | Controls + Save on Right (5 cols) */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12 lg:items-start">
          {/* CONTROLS PANEL (1st on mobile, top-right on desktop) */}
          <div className="order-1 space-y-3.5 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1">
            {activeSize === "custom" && (
              <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  Custom Dimensions (px)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <label className="block">
                    <span className="text-[11px] text-slate-300">Width (240–4096)</span>
                    <input
                      type="number"
                      min={240}
                      max={4096}
                      value={customW}
                      onChange={(e) => setCustomW(clampInt(Number(e.target.value), 240, 4096))}
                      className="mt-1 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#050A14] px-3 font-mono text-sm text-white tabular-nums focus:border-sky-400 focus:outline-none sm:text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] text-slate-300">Height (240–4096)</span>
                    <input
                      type="number"
                      min={240}
                      max={4096}
                      value={customH}
                      onChange={(e) => setCustomH(clampInt(Number(e.target.value), 240, 4096))}
                      className="mt-1 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#050A14] px-3 font-mono text-sm text-white tabular-nums focus:border-sky-400 focus:outline-none sm:text-xs"
                    />
                  </label>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {CUSTOM_QUICK_SIZES.map((q) => (
                    <button
                      key={q.label}
                      type="button"
                      onClick={() => {
                        setCustomW(q.w);
                        setCustomH(q.h);
                      }}
                      className="min-h-[36px] rounded-lg border border-white/15 bg-[#050A14]/70 px-2.5 text-[11px] font-medium text-slate-200 hover:border-sky-400/60 hover:text-white"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* CROP & FRAMING */}
            <div className="rounded-xl border border-white/10 bg-[#0C1528] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
                  <SlidersHorizontal size={14} className="text-sky-400" aria-hidden="true" />
                  Crop &amp; Zoom ({activeDimensions.ratioLabel})
                </p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateActiveConfig({ panX: 0, panY: 0 })}
                    className="text-[11px] font-semibold text-sky-300 hover:underline"
                  >
                    Center
                  </button>
                  <button
                    type="button"
                    onClick={resetActiveSize}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 hover:text-white"
                  >
                    <RotateCcw size={11} aria-hidden="true" /> Reset
                  </button>
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateActiveConfig({ fitStyle: "contain", zoom: 1, panX: 0, panY: 0 })}
                  className={`min-h-[44px] rounded-xl border px-3 text-xs font-bold transition ${
                    activeConfig.fitStyle === "contain"
                      ? "border-sky-400 bg-sky-500/20 text-white"
                      : "border-white/10 bg-[#060C18] text-slate-300 hover:border-white/25"
                  }`}
                >
                  Fit + Auto-Fill
                </button>
                <button
                  type="button"
                  onClick={() => updateActiveConfig({ fitStyle: "cover", zoom: 1, panX: 0, panY: 0 })}
                  className={`min-h-[44px] rounded-xl border px-3 text-xs font-bold transition ${
                    activeConfig.fitStyle === "cover"
                      ? "border-sky-400 bg-sky-500/20 text-white"
                      : "border-white/10 bg-[#060C18] text-slate-300 hover:border-white/25"
                  }`}
                >
                  Fill Frame (Crop)
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <ZoomIn size={13} className="text-sky-400" aria-hidden="true" />
                      Zoom <span className="text-[11px] text-slate-500 sm:hidden">(or 2-finger pinch)</span>
                    </span>
                    <span className="font-mono text-sky-300 tabular-nums">
                      {Math.round(activeConfig.zoom * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={250}
                    value={Math.round(activeConfig.zoom * 100)}
                    onChange={(e) => updateActiveConfig({ zoom: Number(e.target.value) / 100 })}
                    className="mt-1 h-7 w-full cursor-pointer accent-sky-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Margin</span>
                      <span className="font-mono text-sky-300 tabular-nums">
                        {activeConfig.paddingPct}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={14}
                      value={activeConfig.paddingPct}
                      onChange={(e) => updateActiveConfig({ paddingPct: Number(e.target.value) })}
                      className="mt-1 h-7 w-full cursor-pointer accent-sky-400"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300">Corners</span>
                      <span className="font-mono text-sky-300 tabular-nums">
                        {activeConfig.cornerRadiusPx}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={48}
                      value={activeConfig.cornerRadiusPx}
                      onChange={(e) => updateActiveConfig({ cornerRadiusPx: Number(e.target.value) })}
                      className="mt-1 h-7 w-full cursor-pointer accent-sky-400"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={applyToAllThree}
                className="mt-2.5 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.09]"
              >
                <Layers size={14} className="text-sky-400" aria-hidden="true" />
                Sync framing to all 3 Meta sizes
              </button>
            </div>

            {/* AUTOMATIC MATCHING BACKGROUND FILL */}
            <div className="rounded-xl border border-white/10 bg-[#0C1528] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
                  <Sparkles size={14} className="text-sky-400" aria-hidden="true" />
                  Background Auto-Fill
                </p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                  <span
                    className="inline-block h-3.5 w-3.5 rounded-full border border-white/30"
                    style={{ backgroundColor: extractedColors.edgeColor }}
                  />
                  {extractedColors.edgeColor}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {FILL_OPTIONS.map((opt) => {
                  const selected = fillMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFillMode(opt.id)}
                      className={`flex min-h-[44px] flex-col items-start justify-center rounded-xl border px-3 py-1.5 text-left transition ${
                        selected
                          ? "border-sky-400 bg-sky-500/20 text-white"
                          : "border-white/10 bg-[#060C18] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <span className="text-xs font-bold">{opt.label}</span>
                      <span className="text-[10px] text-slate-400">{opt.hint}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                <div className="flex items-center gap-1.5">
                  <Palette size={13} className="text-slate-400" aria-hidden="true" />
                  <span className="text-[11px] text-slate-400">Palette:</span>
                  {extractedColors.palette.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => {
                        setCustomFillColor(hex);
                        setFillMode("custom");
                      }}
                      title={`Use ${hex}`}
                      aria-label={`Use matched palette color ${hex}`}
                      className={`h-7 w-7 rounded-full border transition hover:scale-110 ${
                        fillMode === "custom" && customFillColor === hex
                          ? "border-white ring-2 ring-sky-400"
                          : "border-white/25"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>

                <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#060C18] px-2.5 py-1.5 font-mono text-[11px] text-slate-200">
                  <input
                    type="color"
                    value={customFillColor}
                    onChange={(e) => {
                      setCustomFillColor(e.target.value.toUpperCase());
                      setFillMode("custom");
                    }}
                    className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span>{fillMode === "custom" ? customFillColor : "Pick Hex"}</span>
                </label>
              </div>
            </div>
          </div>

          {/* PREVIEW BY SIZE (2nd on mobile, sticky left 7 cols on desktop) */}
          <div className="order-2 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-24">
            {viewMode === "compare-3" ? (
              <div className="rounded-xl border border-white/10 bg-[#040914] p-3.5 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-white sm:text-sm">
                      All 3 Meta Sizes Side-by-Side
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Tap any size to fine-tune zoom or crop position
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  {META_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setActiveSize(preset.id);
                        setViewMode("single");
                      }}
                      className="group flex flex-col items-center rounded-xl border border-white/10 bg-[#0B1325] p-3 text-left transition hover:border-sky-400/60"
                    >
                      <div className="flex w-full items-center justify-between gap-2 pb-2">
                        <span className="text-xs font-bold text-white">
                          <span className="font-mono text-sky-300">{preset.shortLabel}</span> {preset.name}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                          {preset.width}×{preset.height}
                        </span>
                      </div>
                      <div className="flex w-full flex-1 items-center justify-center rounded-lg bg-[#050811] p-2">
                        <canvas
                          ref={(el) => {
                            gridCanvasRefs.current[preset.id] = el;
                          }}
                          style={{ aspectRatio: `${preset.width} / ${preset.height}` }}
                          className="block max-h-[210px] w-auto max-w-full rounded shadow-md"
                        />
                      </div>
                      <span className="mt-2 text-[11px] font-semibold text-sky-300 group-hover:underline">
                        Edit {preset.shortLabel} →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-white/10 bg-[#040914] p-3.5 sm:p-4">
                {/* Preview Header */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white sm:text-sm">
                      {activeDimensions.name}{" "}
                      <span className="font-mono text-sky-300 tabular-nums">
                        ({activeDimensions.width}×{activeDimensions.height})
                      </span>
                    </p>
                    <p className="truncate text-[11px] text-slate-400">
                      {activeDimensions.placements}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowSafeZones((v) => !v)}
                    aria-pressed={showSafeZones}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                      showSafeZones
                        ? "border-amber-400/60 bg-amber-500/15 text-amber-200"
                        : "border-white/15 bg-[#0C1528] text-slate-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    <ShieldCheck size={14} aria-hidden="true" />
                    Safe Zones {showSafeZones ? "On" : "Off"}
                  </button>
                </div>

                {/* Aspect-locked stage — guarantees ZERO vertical/horizontal stretching */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-white/5 bg-[#03060E] px-3 py-4 sm:py-6">
                  <div
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerEnd}
                    onPointerCancel={handlePointerEnd}
                    onWheel={handleStageWheel}
                    style={{
                      width: "100%",
                      maxWidth: `${previewBoxMaxWidth}px`,
                      aspectRatio: `${activeDimensions.width} / ${activeDimensions.height}`,
                      touchAction: "none",
                    }}
                    className={`relative overflow-hidden rounded-lg border border-white/20 shadow-2xl select-none ${
                      isInteracting ? "cursor-grabbing ring-2 ring-sky-400/60" : "cursor-grab"
                    }`}
                  >
                    <canvas
                      ref={activeCanvasRef}
                      className="block h-full w-full"
                    />

                    {/* Optional Safe Zone Guides (OFF by default) */}
                    {showSafeZones && activeSize === "story-reels" && (
                      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                        <div className="flex h-[14%] items-end justify-center border-b border-dashed border-amber-300/80 bg-amber-500/20 pb-1">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-100">
                            Top 14% · Profile UI
                          </span>
                        </div>
                        <div className="flex h-[20%] items-start justify-center border-t border-dashed border-amber-300/80 bg-amber-500/20 pt-1">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-100">
                            Bottom 20% · Captions &amp; CTA
                          </span>
                        </div>
                      </div>
                    )}

                    {showSafeZones && activeSize !== "story-reels" && (
                      <div className="pointer-events-none absolute inset-[6%] rounded border border-dashed border-amber-300/55" />
                    )}
                  </div>

                  <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Move size={12} className="text-sky-400" aria-hidden="true" />
                      1 finger to drag &amp; pan
                    </span>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <ZoomIn size={12} className="text-sky-400" aria-hidden="true" />
                      2 fingers to pinch-zoom ({Math.round(activeConfig.zoom * 100)}%)
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* EXPORT / SAVE OPTIONS (3rd on mobile right after preview, bottom-right on desktop) */}
          <div className="order-3 rounded-xl border border-white/10 bg-[#0C1528] p-3.5 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Export &amp; Save
            </p>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className="text-[11px] font-medium text-slate-300">Format</span>
                <select
                  value={exportMime}
                  onChange={(e) => setExportMime(e.target.value as ImageExportMime)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#060C18] px-2.5 text-sm font-medium text-white focus:border-sky-400 focus:outline-none sm:text-xs"
                >
                  {MIME_OPTIONS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-[11px] font-medium text-slate-300">Quality</span>
                <select
                  disabled={exportMime === "image/png"}
                  value={exportQuality}
                  onChange={(e) => setExportQuality(Number(e.target.value))}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-white/15 bg-[#060C18] px-2.5 text-sm font-medium text-white disabled:opacity-50 focus:border-sky-400 focus:outline-none sm:text-xs"
                >
                  <option value={0.85}>85% (Faster Upload)</option>
                  <option value={0.92}>92% (Balanced)</option>
                  <option value={0.98}>98% (Max Detail)</option>
                </select>
              </label>
            </div>

            {/* 3 Explicit Save Actions: 1 Only | 3 Files 1-by-1 | All 3 ZIP */}
            <div className="mt-3 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={!loadedImage || Boolean(busyAction)}
                  onClick={handleDownloadActive}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-sky-400/50 bg-sky-500/20 px-3 text-xs font-bold text-white transition hover:bg-sky-500/30 disabled:opacity-50"
                >
                  <Download size={15} className="shrink-0" aria-hidden="true" />
                  <span>
                    {busyAction === "single"
                      ? "Saving..."
                      : `Only ${activeDimensions.ratioLabel}`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!loadedImage || Boolean(busyAction)}
                  onClick={handleDownloadThreeOneByOne}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-bold text-white transition hover:bg-white/15 disabled:opacity-50"
                >
                  <FileDown size={15} className="shrink-0 text-sky-300" aria-hidden="true" />
                  <span>
                    {busyAction === "individual-3" ? "Saving 3..." : "Save 3 (1 by 1)"}
                  </span>
                </button>
              </div>

              <button
                type="button"
                disabled={!loadedImage || Boolean(busyAction)}
                onClick={handleDownloadAllThreeZip}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:opacity-50"
              >
                <FolderArchive size={17} aria-hidden="true" />
                {busyAction === "zip" ? "Packaging ZIP..." : "Download All 3 Sizes (.ZIP)"}
              </button>
            </div>

            {statusNote && (
              <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-emerald-300">
                <Check size={13} className="shrink-0" aria-hidden="true" />
                <span>{statusNote}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
