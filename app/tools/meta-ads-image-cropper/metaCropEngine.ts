export type MetaPresetId = "feed-square" | "feed-portrait" | "story-reels" | "custom";
export type FillMode = "auto-edge" | "auto-gradient" | "blur" | "custom";
export type FitStyle = "contain" | "cover";
export type ImageExportMime = "image/jpeg" | "image/png" | "image/webp";

export type SizeConfig = {
  zoom: number; // 0.5 .. 2.5
  panX: number; // -100 .. 100 (%)
  panY: number; // -100 .. 100 (%)
  fitStyle: FitStyle;
  paddingPct: number; // 0 .. 14 (% of min dimension)
  cornerRadiusPx: number; // 0 .. 48
};

export type ExtractedColors = {
  edgeColor: string;
  topColor: string;
  bottomColor: string;
  palette: string[];
};

export const META_PRESETS: Array<{
  id: Exclude<MetaPresetId, "custom">;
  name: string;
  shortLabel: string;
  ratioLabel: string;
  width: number;
  height: number;
  placements: string;
  safeNote: string;
}> = [
  {
    id: "feed-square",
    name: "Feed Square",
    shortLabel: "1:1",
    ratioLabel: "1:1",
    width: 1080,
    height: 1080,
    placements: "Instagram & Facebook Feed, Carousel, Marketplace",
    safeNote: "Full frame visible in feed",
  },
  {
    id: "feed-portrait",
    name: "Feed Portrait",
    shortLabel: "4:5",
    ratioLabel: "4:5",
    width: 1080,
    height: 1350,
    placements: "Mobile Instagram & Facebook Feed (25% taller reach)",
    safeNote: "Best mobile feed screen share",
  },
  {
    id: "story-reels",
    name: "Stories & Reels",
    shortLabel: "9:16",
    ratioLabel: "9:16",
    width: 1080,
    height: 1920,
    placements: "IG Reels, IG Stories, FB Stories & Reels",
    safeNote: "Keep text clear of top 14% & bottom 20%",
  },
];

export const DEFAULT_SIZE_CONFIG: SizeConfig = {
  zoom: 1,
  panX: 0,
  panY: 0,
  fitStyle: "contain",
  paddingPct: 0,
  cornerRadiusPx: 0,
};

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function colorDist(a: [number, number, number], b: [number, number, number]): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

/**
 * Extracts border-matched solid color, top-to-bottom edge gradient colors,
 * and dominant palette swatches from an uploaded image in < 2ms.
 */
export function extractImageColors(source: CanvasImageSource, srcW: number, srcH: number): ExtractedColors {
  const sampleSize = 48;
  const c = document.createElement("canvas");
  c.width = sampleSize;
  c.height = sampleSize;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx || srcW <= 0 || srcH <= 0) {
    return {
      edgeColor: "#0F172A",
      topColor: "#0F172A",
      bottomColor: "#1E293B",
      palette: ["#0F172A", "#1E293B", "#0284C7", "#F8FAFC"],
    };
  }

  ctx.drawImage(source, 0, 0, sampleSize, sampleSize);
  const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);

  let topR = 0, topG = 0, topB = 0, topN = 0;
  let botR = 0, botG = 0, botB = 0, botN = 0;
  let edgeR = 0, edgeG = 0, edgeB = 0, edgeN = 0;

  const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();

  for (let y = 0; y < sampleSize; y++) {
    for (let x = 0; x < sampleSize; x++) {
      const idx = (y * sampleSize + x) * 4;
      const a = data[idx + 3];
      if (a < 32) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const isTop = y < 4;
      const isBot = y >= sampleSize - 4;
      const isEdge = isTop || isBot || x < 4 || x >= sampleSize - 4;

      if (isTop) {
        topR += r;
        topG += g;
        topB += b;
        topN++;
      }
      if (isBot) {
        botR += r;
        botG += g;
        botB += b;
        botN++;
      }
      if (isEdge) {
        edgeR += r;
        edgeG += g;
        edgeB += b;
        edgeN++;
      }

      // Quantize to 24-step buckets to find clean dominant swatches
      const qr = Math.round(r / 24) * 24;
      const qg = Math.round(g / 24) * 24;
      const qb = Math.round(b / 24) * 24;
      const key = `${qr},${qg},${qb}`;
      const existing = buckets.get(key);
      if (existing) {
        existing.r += r;
        existing.g += g;
        existing.b += b;
        existing.count++;
      } else {
        buckets.set(key, { r, g, b, count: 1 });
      }
    }
  }

  const topColor = topN > 0 ? rgbToHex(topR / topN, topG / topN, topB / topN) : "#0F172A";
  const bottomColor = botN > 0 ? rgbToHex(botR / botN, botG / botN, botB / botN) : topColor;
  const edgeColor = edgeN > 0 ? rgbToHex(edgeR / edgeN, edgeG / edgeN, edgeB / edgeN) : topColor;

  const sortedBuckets = Array.from(buckets.values()).sort((a, b) => b.count - a.count);
  const pickedRgb: Array<[number, number, number]> = [];
  for (const b of sortedBuckets) {
    const avg: [number, number, number] = [b.r / b.count, b.g / b.count, b.b / b.count];
    if (pickedRgb.every((p) => colorDist(p, avg) >= 42)) {
      pickedRgb.push(avg);
      if (pickedRgb.length >= 4) break;
    }
  }

  const palette = pickedRgb.map(([r, g, b]) => rgbToHex(r, g, b));
  if (palette.length === 0) palette.push(edgeColor);

  c.width = 0;
  c.height = 0;
  return { edgeColor, topColor, bottomColor, palette };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function renderMetaAdCanvas(opts: {
  canvas: HTMLCanvasElement;
  image: CanvasImageSource;
  imgW: number;
  imgH: number;
  outW: number;
  outH: number;
  config: SizeConfig;
  fillMode: FillMode;
  customFillColor: string;
  colors: ExtractedColors;
}) {
  const { canvas, image, imgW, imgH, outW, outH, config, fillMode, customFillColor, colors } = opts;
  if (canvas.width !== outW) canvas.width = outW;
  if (canvas.height !== outH) canvas.height = outH;

  const ctx = canvas.getContext("2d");
  if (!ctx || imgW <= 0 || imgH <= 0) return;

  ctx.save();
  ctx.clearRect(0, 0, outW, outH);

  // 1) Render Automatic Matching / Smart Background Fill
  if (fillMode === "auto-gradient") {
    const grad = ctx.createLinearGradient(0, 0, 0, outH);
    grad.addColorStop(0, colors.topColor);
    grad.addColorStop(1, colors.bottomColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, outW, outH);
  } else if (fillMode === "blur") {
    ctx.fillStyle = colors.edgeColor;
    ctx.fillRect(0, 0, outW, outH);
    const blurScale = Math.max(outW / imgW, outH / imgH) * 1.12;
    const bw = imgW * blurScale;
    const bh = imgH * blurScale;
    const bx = (outW - bw) / 2;
    const by = (outH - bh) / 2;
    ctx.save();
    ctx.filter = `blur(${Math.max(12, Math.round(Math.min(outW, outH) * 0.032))}px) brightness(0.88)`;
    ctx.drawImage(image, bx, by, bw, bh);
    ctx.restore();
  } else if (fillMode === "custom") {
    ctx.fillStyle = customFillColor || "#0F172A";
    ctx.fillRect(0, 0, outW, outH);
  } else {
    ctx.fillStyle = colors.edgeColor;
    ctx.fillRect(0, 0, outW, outH);
  }

  // 2) Compute Inner Frame Area (respecting padding %)
  const padPx = Math.round((Math.min(outW, outH) * Math.max(0, config.paddingPct)) / 100);
  const frameX = padPx;
  const frameY = padPx;
  const frameW = Math.max(40, outW - padPx * 2);
  const frameH = Math.max(40, outH - padPx * 2);

  if (config.cornerRadiusPx > 0 || padPx > 0) {
    const scaleRad = (config.cornerRadiusPx * Math.min(outW, outH)) / 1080;
    drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, scaleRad);
    ctx.clip();
  }

  // 3) Fit / Fill + Zoom + Pan Positioning
  const baseScale =
    config.fitStyle === "cover"
      ? Math.max(frameW / imgW, frameH / imgH)
      : Math.min(frameW / imgW, frameH / imgH);
  const finalScale = baseScale * Math.max(0.4, Math.min(3, config.zoom));

  const drawW = imgW * finalScale;
  const drawH = imgH * finalScale;

  // Map pan (-100..100%) gracefully across available slack or half frame
  const slackX = Math.max(Math.abs(drawW - frameW) / 2, frameW * 0.25);
  const slackY = Math.max(Math.abs(drawH - frameH) / 2, frameH * 0.25);

  const drawX = frameX + (frameW - drawW) / 2 + (config.panX / 100) * slackX;
  const drawY = frameY + (frameH - drawH) / 2 + (config.panY / 100) * slackY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, drawX, drawY, drawW, drawH);

  ctx.restore();
}

export async function exportCanvasBlob(
  canvas: HTMLCanvasElement,
  mime: ImageExportMime,
  quality = 0.92
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Browser failed to encode image blob."));
      },
      mime,
      mime === "image/png" ? undefined : quality
    );
  });
}

/**
 * Generates a clean, crisp 1600x900 landscape sample ad image purely in memory
 * so visitors can test 1:1, 4:5, 9:16, Custom & Auto-Fill immediately without external URLs.
 */
export function createSampleAdImageDataUrl(): string {
  const c = document.createElement("canvas");
  c.width = 1600;
  c.height = 900;
  const ctx = c.getContext("2d");
  if (!ctx) return "";

  const bg = ctx.createLinearGradient(0, 0, 1600, 900);
  bg.addColorStop(0, "#102A43");
  bg.addColorStop(0.55, "#1E3A5F");
  bg.addColorStop(1, "#0B192C");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1600, 900);

  // Warm ambient spotlight behind product card
  const glow = ctx.createRadialGradient(1120, 440, 40, 1120, 440, 460);
  glow.addColorStop(0, "rgba(56, 189, 248, 0.36)");
  glow.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(600, 0, 1000, 900);

  // Subtle editorial headline block on left
  ctx.fillStyle = "#38BDF8";
  ctx.font = "700 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("SUMMER COLLECTION · 2026", 110, 250);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 78px system-ui, -apple-system, sans-serif";
  ctx.fillText("Minimal Studio", 110, 355);
  ctx.fillText("Audio Monitor", 110, 445);

  ctx.fillStyle = "#CBD5E1";
  ctx.font = "400 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("Acoustic clarity engineered for modern desks.", 110, 520);

  // Clean CTA chip
  drawRoundedRectPath(ctx, 110, 585, 290, 74, 16);
  ctx.fillStyle = "#0EA5E9";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("Shop Now — 20% Off", 140, 631);

  // Product speaker silhouette on right
  drawRoundedRectPath(ctx, 970, 170, 420, 560, 42);
  ctx.fillStyle = "#0F172A";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
  ctx.stroke();

  // Tweeter + Woofer cones
  ctx.beginPath();
  ctx.arc(1180, 315, 58, 0, Math.PI * 2);
  ctx.fillStyle = "#1E293B";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#38BDF8";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(1180, 540, 128, 0, Math.PI * 2);
  ctx.fillStyle = "#1E293B";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#475569";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(1180, 540, 48, 0, Math.PI * 2);
  ctx.fillStyle = "#0284C7";
  ctx.fill();

  const out = c.toDataURL("image/png");
  c.width = 0;
  c.height = 0;
  return out;
}

// ---- Zero-Dependency Standard PKZIP (STORE) Builder for Instant Multi-Size Bundle ----
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function buildStoreZipBlob(entries: Array<{ name: string; bytes: Uint8Array }>): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const data = entry.bytes;
    const sum = crc32(data);

    // Local file header (30 bytes + filename)
    const lfh = new Uint8Array(30 + nameBytes.length);
    const lView = new DataView(lfh.buffer);
    lView.setUint32(0, 0x04034b50, true); // local header signature
    lView.setUint16(4, 20, true); // version needed
    lView.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lView.setUint16(8, 0, true); // compression 0 = STORE
    lView.setUint16(10, 0, true);
    lView.setUint16(12, 0, true);
    lView.setUint32(14, sum, true);
    lView.setUint32(18, data.length, true);
    lView.setUint32(22, data.length, true);
    lView.setUint16(26, nameBytes.length, true);
    lView.setUint16(28, 0, true);
    lfh.set(nameBytes, 30);

    localParts.push(lfh, data);

    // Central directory header (46 bytes + filename)
    const cdh = new Uint8Array(46 + nameBytes.length);
    const cView = new DataView(cdh.buffer);
    cView.setUint32(0, 0x02014b50, true);
    cView.setUint16(4, 20, true);
    cView.setUint16(6, 20, true);
    cView.setUint16(8, 0x0800, true);
    cView.setUint16(10, 0, true);
    cView.setUint16(12, 0, true);
    cView.setUint16(14, 0, true);
    cView.setUint32(16, sum, true);
    cView.setUint32(20, data.length, true);
    cView.setUint32(24, data.length, true);
    cView.setUint16(28, nameBytes.length, true);
    cView.setUint16(30, 0, true);
    cView.setUint16(32, 0, true);
    cView.setUint16(34, 0, true);
    cView.setUint16(36, 0, true);
    cView.setUint32(38, 0, true);
    cView.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);

    centralParts.push(cdh);
    offset += lfh.length + data.length;
  }

  let centralSize = 0;
  for (const cp of centralParts) centralSize += cp.length;

  const eocd = new Uint8Array(22);
  const eView = new DataView(eocd.buffer);
  eView.setUint32(0, 0x06054b50, true);
  eView.setUint16(4, 0, true);
  eView.setUint16(6, 0, true);
  eView.setUint16(8, entries.length, true);
  eView.setUint16(10, entries.length, true);
  eView.setUint32(12, centralSize, true);
  eView.setUint32(16, offset, true);
  eView.setUint16(20, 0, true);

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => u as unknown as BlobPart),
    ...centralParts.map((u) => u as unknown as BlobPart),
    eocd as unknown as BlobPart,
  ];
  return new Blob(blobParts, { type: "application/zip" });
}
