export type MotionStyle = "none" | "fade" | "zoom-in" | "slide-up";
export type FitMode = "cover" | "contain";
export type ExportFormat = "mp4" | "webm";

export type CropRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type ParsedHtmlBundle = {
  html: string;
  css: string;
  js: string;
  headTags: string;
  bodyClass: string;
  bodyStyle: string;
};

export type CollectedPcmAudio = {
  sampleRate: number;
  left: Float32Array;
  right: Float32Array;
  hasAudioSignal: boolean;
};

const TRANSPARENT_PIXEL =
  "data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function evenPx(val: number, min = 240, max = 2560): number {
  const clamped = Math.max(min, Math.min(max, Math.round(val)));
  return clamped % 2 === 0 ? clamped : Math.max(min, clamped - 1);
}

export function clampCrop(c: CropRect): CropRect {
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

export function fitCropToAspect(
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
    const wPct = (targetRatio / srcRatio) * 100;
    return clampCrop({ x: (100 - wPct) / 2, y: 0, w: wPct, h: 100 });
  }
  const hPct = (srcRatio / targetRatio) * 100;
  return clampCrop({ x: 0, y: (100 - hPct) / 2, w: 100, h: hPct });
}

export function detectHtmlAudioPotential(
  html: string,
  js: string,
  headTags: string
): boolean {
  const combined = `${html}\n${js}\n${headTags}`;
  return /<\s*(audio|video)\b|AudioContext|webkitAudioContext|new\s+Audio\b|createOscillator|createBufferSource|createMediaElementSource|Howl\b|Tone\.|\.play\s*\(/i.test(
    combined
  );
}

/**
 * Unthrottled scheduler powered by a tiny inline Web Worker so video conversion
 * keeps running smoothly even when the user switches to another browser tab.
 */
export function createBackgroundScheduler() {
  let worker: Worker | null = null;
  let workerUrl: string | null = null;
  let nextId = 1;
  const pending = new Map<number, () => void>();

  if (typeof Worker !== "undefined") {
    try {
      const code =
        "self.onmessage=function(e){var id=e.data.id,ms=e.data.ms;if(ms<=0){self.postMessage(id);}else{setTimeout(function(){self.postMessage(id);},ms);}};";
      const blob = new Blob([code], { type: "application/javascript" });
      workerUrl = URL.createObjectURL(blob);
      worker = new Worker(workerUrl);
      worker.onmessage = (ev: MessageEvent<number>) => {
        const cb = pending.get(ev.data);
        if (cb) {
          pending.delete(ev.data);
          cb();
        }
      };
    } catch {
      worker = null;
    }
  }

  const wait = (ms = 0): Promise<void> =>
    new Promise((resolve) => {
      if (worker) {
        const id = nextId++;
        pending.set(id, resolve);
        worker.postMessage({ id, ms: Math.max(0, ms) });
      } else if (ms <= 0 && typeof MessageChannel !== "undefined") {
        const ch = new MessageChannel();
        ch.port1.onmessage = () => {
          ch.port1.close();
          ch.port2.close();
          resolve();
        };
        ch.port2.postMessage(null);
      } else {
        setTimeout(resolve, Math.max(0, ms));
      }
    });

  const dispose = () => {
    if (worker) {
      worker.terminate();
      worker = null;
    }
    if (workerUrl) {
      URL.revokeObjectURL(workerUrl);
      workerUrl = null;
    }
    for (const resolve of pending.values()) resolve();
    pending.clear();
  };

  return { wait, dispose };
}

/**
 * Starts a silent AudioContext keep-alive during active conversion so Chromium
 * and Safari exempt the open tab from aggressive background throttling/freezing.
 */
export function startSilentKeepAlive(): () => void {
  if (typeof window === "undefined") return () => {};
  const NativeAC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!NativeAC) return () => {};

  let ctx: AudioContext | null = null;
  let osc: OscillatorNode | null = null;
  let gain: GainNode | null = null;

  try {
    ctx = new NativeAC();
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }
    osc = ctx.createOscillator();
    gain = ctx.createGain();
    osc.frequency.value = 1;
    gain.gain.value = 0.00001; // -100 dB, completely inaudible
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
  } catch {
    return () => {};
  }

  return () => {
    try {
      osc?.stop();
      osc?.disconnect();
    } catch {
      // ignore
    }
    try {
      gain?.disconnect();
    } catch {
      // ignore
    }
    try {
      void ctx?.close().catch(() => {});
    } catch {
      // ignore
    }
  };
}

/**
 * Extracts body HTML, inline CSS, inline JS, external <head> links/CDNs,
 * and body attributes from an uploaded .html document.
 */
export function parseUploadedHtmlDocument(rawHtml: string): ParsedHtmlBundle {
  const trimmed = rawHtml.trim();
  if (!trimmed) {
    return { html: "", css: "", js: "", headTags: "", bodyClass: "", bodyStyle: "" };
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, "text/html");

    const cssParts: string[] = [];
    const jsParts: string[] = [];
    const headParts: string[] = [];

    doc.head?.querySelectorAll("link, meta, script[src]").forEach((el) => {
      if (el.tagName === "META" && el.hasAttribute("charset")) return;
      headParts.push(el.outerHTML);
    });

    doc.querySelectorAll("style").forEach((styleEl) => {
      if (styleEl.textContent?.trim()) cssParts.push(styleEl.textContent.trim());
      styleEl.remove();
    });

    doc.querySelectorAll("script").forEach((scriptEl) => {
      const src = scriptEl.getAttribute("src");
      const type = (scriptEl.getAttribute("type") || "").toLowerCase();
      if (src) {
        if (!scriptEl.closest("head")) headParts.push(scriptEl.outerHTML);
      } else if (
        (!type || type === "text/javascript" || type === "application/javascript" || type === "module") &&
        scriptEl.textContent?.trim()
      ) {
        jsParts.push(scriptEl.textContent.trim());
      }
      scriptEl.remove();
    });

    const bodyClass = doc.body?.getAttribute("class") ?? "";
    const bodyStyle = doc.body?.getAttribute("style") ?? "";
    const bodyHtml = doc.body?.innerHTML?.trim() || trimmed;

    return {
      html: bodyHtml,
      css: cssParts.join("\n\n"),
      js: jsParts.join("\n\n"),
      headTags: headParts.join("\n"),
      bodyClass,
      bodyStyle,
    };
  } catch {
    return {
      html: trimmed,
      css: "",
      js: "",
      headTags: "",
      bodyClass: "",
      bodyStyle: "",
    };
  }
}

function escapeAttr(v: string): string {
  return v.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function escapeScriptClose(code: string): string {
  return code.replace(/<\/script>/gi, "<\\/script>");
}

function motionStyleTag(
  width: number,
  height: number,
  bgColor: string,
  paddingPx: number,
  motion: MotionStyle,
  durationSec: number
): string {
  const dur = Math.max(0.5, durationSec);
  let motionRule = "";
  if (motion === "fade") {
    motionRule = `animation: __devntomMotionFade ${dur}s ease both;`;
  } else if (motion === "zoom-in") {
    motionRule = `animation: __devntomMotionZoom ${dur}s linear both; transform-origin: center center;`;
  } else if (motion === "slide-up") {
    motionRule = `animation: __devntomMotionSlide ${Math.min(1.4, dur)}s cubic-bezier(0.16, 1, 0.3, 1) both;`;
  }

  return `<style id="__devntom_stage_styles">
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: ${width}px !important;
      height: ${height}px !important;
      overflow: hidden !important;
      background-color: ${bgColor};
    }
    body {
      position: relative;
      box-sizing: border-box !important;
      padding: ${paddingPx}px !important;
      ${motionRule}
    }
    @keyframes __devntomMotionFade {
      0% { opacity: 0; }
      18% { opacity: 1; }
      85% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes __devntomMotionZoom {
      0% { opacity: 0.15; transform: scale(1); }
      15% { opacity: 1; }
      100% { opacity: 1; transform: scale(1.08); }
    }
    @keyframes __devntomMotionSlide {
      0% { opacity: 0; transform: translateY(44px); }
      100% { opacity: 1; transform: translateY(0); }
    }
  </style>`;
}

/**
 * Builds live interactive preview HTML running user HTML + CSS + JS + CDN dependencies,
 * plus live mute/unmute routing for Web Audio (AudioContext) and <audio>/<video> SFX.
 */
export function buildLivePreviewSrcDoc(opts: {
  html: string;
  css: string;
  js: string;
  headTags: string;
  bodyClass: string;
  bodyStyle: string;
  width: number;
  height: number;
  bgColor: string;
  paddingPx: number;
  durationSec: number;
  motion: MotionStyle;
  audioEnabled: boolean;
  initialPlaying?: boolean;
  playbackRate?: number;
  loop?: boolean;
}): string {
  const safeCss = opts.css.replace(/<\/style>/gi, "");
  const safeJs = escapeScriptClose(opts.js);
  const stageStyles = motionStyleTag(
    opts.width,
    opts.height,
    opts.bgColor,
    opts.paddingPx,
    opts.motion,
    opts.durationSec
  );
  const startPlaying = opts.initialPlaying !== false;
  const startRate = typeof opts.playbackRate === "number" && opts.playbackRate > 0 ? opts.playbackRate : 1;
  const startLoop = opts.loop !== false;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=${opts.width}, initial-scale=1" />
  ${opts.headTags}
  <style>${safeCss}</style>
  ${stageStyles}
  <script>
    (function() {
      var origGC = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(t, attrs) {
        if (t === "webgl" || t === "webgl2" || t === "experimental-webgl") {
          return origGC.call(this, t, Object.assign({}, attrs || {}, { preserveDrawingBuffer: true }));
        }
        return origGC.call(this, t, attrs);
      };

      window.__devntomAudioEnabled = ${opts.audioEnabled ? "true" : "false"};
      var mediaRegistry = new Set();
      var masterGains = [];
      var activeContexts = [];

      var NativeAC = window.AudioContext || window.webkitAudioContext;
      if (NativeAC) {
        var origConnect = AudioNode.prototype.connect;
        AudioNode.prototype.connect = function(target) {
          if (target && this && !this.__devntomMaster && target === this.context.destination) {
            var mg = this.context.__devntomMasterGain;
            if (mg) {
              var args = Array.prototype.slice.call(arguments);
              args[0] = mg;
              return origConnect.apply(this, args);
            }
          }
          return origConnect.apply(this, arguments);
        };

        var WrappedAC = function() {
          var ctx = arguments.length ? new NativeAC(arguments[0]) : new NativeAC();
          try {
            var mg = ctx.createGain();
            mg.gain.value = window.__devntomAudioEnabled ? 1 : 0;
            mg.__devntomMaster = true;
            origConnect.call(mg, ctx.destination);
            ctx.__devntomMasterGain = mg;
            masterGains.push(mg);
            activeContexts.push(ctx);
          } catch (e) {}
          return ctx;
        };
        WrappedAC.prototype = NativeAC.prototype;
        window.AudioContext = WrappedAC;
        if (window.webkitAudioContext) window.webkitAudioContext = WrappedAC;
      }

      var NativeAudio = window.Audio;
      if (NativeAudio) {
        window.Audio = function(src) {
          var a = src !== undefined ? new NativeAudio(src) : new NativeAudio();
          a.muted = !window.__devntomAudioEnabled;
          mediaRegistry.add(a);
          return a;
        };
        window.Audio.prototype = NativeAudio.prototype;
      }

      window.__devntomSyncPreviewAudio = function(enabled) {
        window.__devntomAudioEnabled = !!enabled;
        masterGains.forEach(function(g) {
          try { g.gain.value = enabled ? 1 : 0; } catch (e) {}
        });
        if (enabled) {
          activeContexts.forEach(function(ctx) {
            try { if (ctx.state === "suspended") ctx.resume(); } catch (e) {}
          });
        }
        document.querySelectorAll("audio, video").forEach(function(el) {
          el.muted = !enabled;
          mediaRegistry.add(el);
        });
        mediaRegistry.forEach(function(el) {
          try { el.muted = !enabled; } catch (e) {}
        });
      };

      var durationSec = ${Math.max(0.5, opts.durationSec)};
      var durationMs = durationSec * 1000;
      var baseEpoch = Date.now();
      var previewMs = 0;
      var isPlaying = ${startPlaying ? "true" : "false"};
      var playbackRate = ${startRate};
      var loopEnabled = ${startLoop ? "true" : "false"};

      var nativePerfNow = window.performance.now.bind(window.performance);
      var nativeRAF = window.requestAnimationFrame.bind(window);

      var nextRafId = 1;
      var nextTimerId = 1;
      var rafQueue = [];
      var timers = [];
      var lastHostTick = nativePerfNow();
      var lastNotifyTick = 0;

      window.performance.now = function() {
        return previewMs;
      };
      Date.now = function() {
        return baseEpoch + previewMs;
      };
      window.requestAnimationFrame = function(cb) {
        var id = nextRafId++;
        rafQueue.push({ id: id, cb: cb });
        return id;
      };
      window.cancelAnimationFrame = function(id) {
        rafQueue = rafQueue.filter(function(item) { return item.id !== id; });
      };
      window.setTimeout = function(fn, delay) {
        var args = Array.prototype.slice.call(arguments, 2);
        var id = nextTimerId++;
        var ms = Math.max(0, Number(delay) || 0);
        timers.push({ id: id, fn: fn, args: args, due: previewMs + ms, interval: null });
        return id;
      };
      window.clearTimeout = function(id) {
        timers = timers.filter(function(t) { return t.id !== id; });
      };
      window.setInterval = function(fn, delay) {
        var args = Array.prototype.slice.call(arguments, 2);
        var id = nextTimerId++;
        var ms = Math.max(4, Number(delay) || 16);
        timers.push({ id: id, fn: fn, args: args, due: previewMs + ms, interval: ms });
        return id;
      };
      window.clearInterval = function(id) {
        timers = timers.filter(function(t) { return t.id !== id; });
      };

      function syncDomAndVars(ms, syncAnimations, playState) {
        var tSec = ms / 1000;
        var p = durationSec > 0 ? Math.max(0, Math.min(1, tSec / durationSec)) : 0;
        window.__VIDEO_DURATION__ = durationSec;
        window.__VIDEO_TIME__ = tSec;
        window.__VIDEO_PROGRESS__ = p;
        if (document.documentElement) {
          document.documentElement.style.setProperty("--progress", p.toFixed(4));
          document.documentElement.style.setProperty("--time", tSec.toFixed(3) + "s");
        }
        if (document.body) {
          document.body.style.setProperty("--progress", p.toFixed(4));
          document.body.style.setProperty("--time", tSec.toFixed(3) + "s");
        }
        if (syncAnimations) {
          try {
            document.getAnimations({ subtree: true }).forEach(function(a) {
              try {
                a.playbackRate = playbackRate;
                a.currentTime = ms;
                if (playState) a.play();
                else a.pause();
              } catch (e) {}
            });
          } catch (e) {}
          document.querySelectorAll("video, audio").forEach(function(v) {
            try {
              v.muted = !window.__devntomAudioEnabled;
              v.playbackRate = playbackRate;
              if (Number.isFinite(v.duration) && v.duration > 0) {
                v.currentTime = Math.min(v.duration, tSec % Math.max(0.01, v.duration));
              } else {
                v.currentTime = tSec;
              }
              if (playState) v.play().catch(function() {});
              else v.pause();
            } catch (e) {}
          });
        }
      }

      function runTickSlice(targetMs, flushDueTimers) {
        previewMs = targetMs;
        if (flushDueTimers) {
          var safety = 0;
          while (safety++ < 150) {
            timers.sort(function(a, b) { return a.due - b.due; });
            var next = timers[0];
            if (!next || next.due > previewMs) break;
            timers.shift();
            if (next.interval !== null) {
              timers.push({
                id: next.id,
                fn: next.fn,
                args: next.args,
                due: next.due + next.interval,
                interval: next.interval
              });
            }
            try {
              if (typeof next.fn === "function") next.fn.apply(window, next.args);
            } catch (err) {
              console.error(err);
            }
          }
        }
        var batch = rafQueue.slice();
        rafQueue = [];
        for (var i = 0; i < batch.length; i++) {
          try {
            batch[i].cb(previewMs);
          } catch (err) {
            console.error(err);
          }
        }
      }

      function notifyParent(force) {
        var nowHost = nativePerfNow();
        if (!force && nowHost - lastNotifyTick < 40) return;
        lastNotifyTick = nowHost;
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage(
              { type: "__devntom_preview_state", timeSec: previewMs / 1000, isPlaying: isPlaying },
              "*"
            );
          }
        } catch (e) {}
      }

      function driverTick(nowHost) {
        var dt = Math.min(100, Math.max(0, nowHost - lastHostTick));
        lastHostTick = nowHost;

        if (isPlaying) {
          var nextMs = previewMs + dt * playbackRate;
          if (nextMs >= durationMs) {
            if (loopEnabled) {
              nextMs = nextMs % durationMs;
              runTickSlice(nextMs, false);
              syncDomAndVars(nextMs, true, true);
              notifyParent(true);
            } else {
              nextMs = durationMs;
              isPlaying = false;
              runTickSlice(nextMs, true);
              syncDomAndVars(nextMs, true, false);
              notifyParent(true);
            }
          } else {
            runTickSlice(nextMs, true);
            syncDomAndVars(nextMs, false, true);
            notifyParent(false);
          }
        }
        nativeRAF(driverTick);
      }

      syncDomAndVars(0, false, isPlaying);
      nativeRAF(driverTick);

      window.__devntomPreviewControl = {
        seek: function(tSec, shouldPlay) {
          var targetMs = Math.max(0, Math.min(durationMs, (Number(tSec) || 0) * 1000));
          var nextPlay = typeof shouldPlay === "boolean" ? shouldPlay : isPlaying;
          isPlaying = nextPlay;
          lastHostTick = nativePerfNow();

          if (targetMs > previewMs) {
            var step = 16.6667;
            var guard = 0;
            while (previewMs + step < targetMs && guard++ < 600) {
              runTickSlice(previewMs + step, true);
            }
          }
          runTickSlice(targetMs, targetMs >= previewMs);
          syncDomAndVars(targetMs, true, isPlaying);
          try {
            window.dispatchEvent(new CustomEvent("devntom:seek", { detail: { timeSec: targetMs / 1000, progress: window.__VIDEO_PROGRESS__ } }));
          } catch (e) {}
          notifyParent(true);
        },
        play: function(fromSec) {
          var startMs = typeof fromSec === "number"
            ? Math.max(0, Math.min(durationMs, fromSec * 1000))
            : previewMs;
          if (startMs >= durationMs - 20) startMs = 0;
          isPlaying = true;
          lastHostTick = nativePerfNow();
          activeContexts.forEach(function(ctx) {
            try { if (ctx.state === "suspended") ctx.resume(); } catch (e) {}
          });
          runTickSlice(startMs, startMs >= previewMs);
          syncDomAndVars(startMs, true, true);
          notifyParent(true);
        },
        pause: function() {
          isPlaying = false;
          lastHostTick = nativePerfNow();
          syncDomAndVars(previewMs, true, false);
          notifyParent(true);
        },
        setConfig: function(cfg) {
          if (cfg && typeof cfg.playbackRate === "number" && cfg.playbackRate > 0) {
            playbackRate = cfg.playbackRate;
            syncDomAndVars(previewMs, true, isPlaying);
          }
          if (cfg && typeof cfg.loop === "boolean") {
            loopEnabled = cfg.loop;
          }
          if (cfg && typeof cfg.durationSec === "number" && cfg.durationSec >= 0.5) {
            durationSec = cfg.durationSec;
            durationMs = durationSec * 1000;
            if (previewMs > durationMs) previewMs = durationMs;
            syncDomAndVars(previewMs, false, isPlaying);
          }
        },
        setProgressVars: function(tSec) {
          syncDomAndVars((Number(tSec) || 0) * 1000, false, isPlaying);
        },
        setAudioEnabled: function(enabled) {
          if (window.__devntomSyncPreviewAudio) window.__devntomSyncPreviewAudio(enabled);
        }
      };

      document.addEventListener("DOMContentLoaded", function() {
        window.__devntomSyncPreviewAudio(window.__devntomAudioEnabled);
        syncDomAndVars(previewMs, true, isPlaying);
      });

      window.addEventListener("message", function(ev) {
        if (!ev.data || typeof ev.data !== "object") return;
        if (ev.data.type === "__devntom_seek") window.__devntomPreviewControl.seek(ev.data.timeSec, ev.data.shouldPlay);
        if (ev.data.type === "__devntom_play") window.__devntomPreviewControl.play(ev.data.fromSec);
        if (ev.data.type === "__devntom_pause") window.__devntomPreviewControl.pause();
        if (ev.data.type === "__devntom_config") window.__devntomPreviewControl.setConfig(ev.data);
        if (ev.data.type === "__devntom_vars") window.__devntomPreviewControl.setProgressVars(ev.data.timeSec);
        if (ev.data.type === "__devntom_audio") window.__devntomPreviewControl.setAudioEnabled(!!ev.data.enabled);
      });
    })();
  </script>
</head>
<body${opts.bodyClass ? ` class="${escapeAttr(opts.bodyClass)}"` : ""}${opts.bodyStyle ? ` style="${escapeAttr(opts.bodyStyle)}"` : ""}>
  ${opts.html}
  ${safeJs ? `<script>\ntry {\n${safeJs}\n} catch (err) { console.error("HTML studio script error:", err); }\n</script>` : ""}
</body>
</html>`;
}

function utf8ToBase64(str: string): string {
  if (typeof window === "undefined") return "";
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return window.btoa(bin);
}

/**
 * Builds export sandbox document:
 * - "virtual": synchronous virtual clock stepping (turbo offline render, works in background tabs)
 * - "realtime-audio": captures Web Audio API SFX + <audio>/<video>/new Audio into live PCM blocks + MediaStream
 */
export function buildExportSandboxSrcDoc(opts: {
  html: string;
  css: string;
  js: string;
  headTags: string;
  bodyClass: string;
  bodyStyle: string;
  width: number;
  height: number;
  bgColor: string;
  paddingPx: number;
  durationSec: number;
  motion: MotionStyle;
  mode?: "virtual" | "realtime-audio";
}): string {
  const mode = opts.mode ?? "virtual";
  const safeCss = opts.css.replace(/<\/style>/gi, "");
  const safeJs = escapeScriptClose(opts.js);
  const stageStyles = motionStyleTag(
    opts.width,
    opts.height,
    opts.bgColor,
    opts.paddingPx,
    opts.motion,
    opts.durationSec
  );
  const encodedJs = utf8ToBase64(safeJs);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=${opts.width}, initial-scale=1" />
  ${opts.headTags}
  <style>${safeCss}</style>
  ${stageStyles}
  <script>
    (function() {
      var origGC = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(t, attrs) {
        if (t === "webgl" || t === "webgl2" || t === "experimental-webgl") {
          return origGC.call(this, t, Object.assign({}, attrs || {}, { preserveDrawingBuffer: true }));
        }
        return origGC.call(this, t, attrs);
      };
    })();
  </script>
</head>
<body${opts.bodyClass ? ` class="${escapeAttr(opts.bodyClass)}"` : ""}${opts.bodyStyle ? ` style="${escapeAttr(opts.bodyStyle)}"` : ""}>
  ${opts.html}
  <script>
    (function() {
      var mode = "${mode}";
      var durationSec = ${Math.max(0.5, opts.durationSec)};
      var baseEpoch = Date.now();
      var virtualMs = 0;
      var active = false;
      var booted = false;
      var nextRafId = 1;
      var nextTimerId = 1;
      var rafCallbacks = [];
      var timers = [];

      var nativePerfNow = window.performance.now.bind(window.performance);
      var nativeDateNow = Date.now.bind(Date);
      var nativeSetTimeout = window.setTimeout.bind(window);
      var nativeClearTimeout = window.clearTimeout.bind(window);
      var nativeSetInterval = window.setInterval.bind(window);
      var nativeClearInterval = window.clearInterval.bind(window);
      var nativeRAF = window.requestAnimationFrame.bind(window);
      var nativeCAF = window.cancelAnimationFrame.bind(window);

      function syncTimelineState(ms, forcePause) {
        var tSec = ms / 1000;
        var p = durationSec > 0 ? Math.max(0, Math.min(1, tSec / durationSec)) : 0;
        window.__VIDEO_DURATION__ = durationSec;
        window.__VIDEO_TIME__ = tSec;
        window.__VIDEO_PROGRESS__ = p;
        if (document.documentElement) {
          document.documentElement.style.setProperty("--progress", p.toFixed(4));
          document.documentElement.style.setProperty("--time", tSec.toFixed(3) + "s");
        }
        if (document.body) {
          document.body.style.setProperty("--progress", p.toFixed(4));
          document.body.style.setProperty("--time", tSec.toFixed(3) + "s");
        }
        if (forcePause) {
          try {
            document.getAnimations({ subtree: true }).forEach(function(a) {
              a.pause();
              a.currentTime = ms;
            });
          } catch (e) {}
          document.querySelectorAll("video").forEach(function(v) {
            try {
              v.pause();
              if (Number.isFinite(v.duration)) v.currentTime = Math.min(v.duration, tSec);
            } catch (e) {}
          });
        }
      }

      // ---- Audio capture mixer for realtime-audio mode ----
      var sharedCtx = null;
      var mixerGain = null;
      var mediaStreamDest = null;
      var scriptCollector = null;
      var audioBlockHandler = null;
      var audioFrameOffset = 0;
      var leftChunks = [];
      var rightChunks = [];
      var hasAudioSignal = false;
      var hookedMedia = new WeakSet();
      var nativeConnect = typeof AudioNode !== "undefined" ? AudioNode.prototype.connect : null;

      function ensureRealtimeAudioPipeline() {
        if (sharedCtx) return sharedCtx;
        var NativeAC = window.AudioContext || window.webkitAudioContext;
        if (!NativeAC) return null;
        try {
          sharedCtx = new NativeAC({ sampleRate: 48000 });
        } catch (e) {
          try { sharedCtx = new NativeAC(); } catch (err) { return null; }
        }
        try {
          if (sharedCtx.state === "suspended") sharedCtx.resume();
          mixerGain = sharedCtx.createGain();
          mixerGain.gain.value = 1;
          mixerGain.__devntomMixer = true;

          mediaStreamDest = sharedCtx.createMediaStreamDestination();
          nativeConnect.call(mixerGain, mediaStreamDest);

          if (typeof sharedCtx.createScriptProcessor === "function") {
            scriptCollector = sharedCtx.createScriptProcessor(4096, 2, 2);
            scriptCollector.__devntomMixer = true;
            var silentGain = sharedCtx.createGain();
            silentGain.gain.value = 0;
            silentGain.__devntomMixer = true;

            scriptCollector.onaudioprocess = function(ev) {
              var inL = ev.inputBuffer.getChannelData(0);
              var inR = ev.inputBuffer.numberOfChannels > 1 ? ev.inputBuffer.getChannelData(1) : inL;
              var copyL = new Float32Array(inL.length);
              var copyR = new Float32Array(inR.length);
              copyL.set(inL);
              copyR.set(inR);
              if (!hasAudioSignal) {
                for (var k = 0; k < copyL.length; k += 8) {
                  if (Math.abs(copyL[k]) > 0.0002 || Math.abs(copyR[k]) > 0.0002) {
                    hasAudioSignal = true;
                    break;
                  }
                }
              }
              if (audioBlockHandler) {
                audioBlockHandler(copyL, copyR, sharedCtx ? sharedCtx.sampleRate : 48000, audioFrameOffset);
                audioFrameOffset += copyL.length;
              } else {
                leftChunks.push(copyL);
                rightChunks.push(copyR);
              }
            };

            nativeConnect.call(mixerGain, scriptCollector);
            nativeConnect.call(scriptCollector, silentGain);
            nativeConnect.call(silentGain, sharedCtx.destination);
          }
        } catch (err) {
          console.error("Audio capture setup error:", err);
        }
        return sharedCtx;
      }

      function attachMediaElementToMixer(el) {
        if (!el || hookedMedia.has(el)) return;
        var ctx = ensureRealtimeAudioPipeline();
        if (!ctx || !mixerGain) return;
        hookedMedia.add(el);
        try {
          if (!el.crossOrigin) el.crossOrigin = "anonymous";
        } catch (e) {}
        try {
          el.muted = false;
          el.volume = 1;
          var srcNode = ctx.createMediaElementSource(el);
          nativeConnect.call(srcNode, mixerGain);
          hasAudioSignal = true;
        } catch (e) {}
      }

      function installRealtimeAudioHooks() {
        var ctx = ensureRealtimeAudioPipeline();
        var NativeAC = window.AudioContext || window.webkitAudioContext;
        if (NativeAC && nativeConnect && ctx && mixerGain) {
          AudioNode.prototype.connect = function(target) {
            if (target && this && !this.__devntomMixer && target === ctx.destination) {
              var args = Array.prototype.slice.call(arguments);
              args[0] = mixerGain;
              hasAudioSignal = true;
              return nativeConnect.apply(this, args);
            }
            return nativeConnect.apply(this, arguments);
          };

          var ProxiedAC = function() {
            var c = ensureRealtimeAudioPipeline();
            if (c && c.state === "suspended") {
              try { c.resume(); } catch (e) {}
            }
            return c;
          };
          ProxiedAC.prototype = NativeAC.prototype;
          if (ctx) {
            try { ctx.close = function() { return Promise.resolve(); }; } catch (e) {}
          }
          window.AudioContext = ProxiedAC;
          if (window.webkitAudioContext) window.webkitAudioContext = ProxiedAC;
        }

        var NativeAudio = window.Audio;
        if (NativeAudio) {
          window.Audio = function(src) {
            var a = src !== undefined ? new NativeAudio() : new NativeAudio();
            try { a.crossOrigin = "anonymous"; } catch (e) {}
            if (src !== undefined) a.src = src;
            attachMediaElementToMixer(a);
            return a;
          };
          window.Audio.prototype = NativeAudio.prototype;
        }

        document.querySelectorAll("audio, video").forEach(function(el) {
          attachMediaElementToMixer(el);
        });

        try {
          var obs = new MutationObserver(function(muts) {
            muts.forEach(function(m) {
              m.addedNodes.forEach(function(n) {
                if (n && n.nodeType === 1) {
                  if (n.tagName === "AUDIO" || n.tagName === "VIDEO") attachMediaElementToMixer(n);
                  if (n.querySelectorAll) {
                    n.querySelectorAll("audio, video").forEach(attachMediaElementToMixer);
                  }
                }
              });
            });
          });
          if (document.body) obs.observe(document.body, { childList: true, subtree: true });
        } catch (e) {}
      }

      function installVirtualClock() {
        if (active) return;
        active = true;
        virtualMs = 0;

        window.performance.now = function() { return virtualMs; };
        Date.now = function() { return baseEpoch + virtualMs; };
        window.requestAnimationFrame = function(cb) {
          var id = nextRafId++;
          rafCallbacks.push({ id: id, cb: cb });
          return id;
        };
        window.cancelAnimationFrame = function(id) {
          rafCallbacks = rafCallbacks.filter(function(item) { return item.id !== id; });
        };
        window.setTimeout = function(fn, delay) {
          var args = Array.prototype.slice.call(arguments, 2);
          var id = nextTimerId++;
          var ms = Math.max(0, Number(delay) || 0);
          timers.push({ id: id, fn: fn, args: args, due: virtualMs + ms, interval: null });
          return id;
        };
        window.clearTimeout = function(id) {
          timers = timers.filter(function(t) { return t.id !== id; });
        };
        window.setInterval = function(fn, delay) {
          var args = Array.prototype.slice.call(arguments, 2);
          var id = nextTimerId++;
          var ms = Math.max(4, Number(delay) || 16);
          timers.push({ id: id, fn: fn, args: args, due: virtualMs + ms, interval: ms });
          return id;
        };
        window.clearInterval = function(id) {
          timers = timers.filter(function(t) { return t.id !== id; });
        };
      }

      function runTickSlice(targetSliceMs) {
        virtualMs = targetSliceMs;

        var safety = 0;
        while (safety++ < 250) {
          timers.sort(function(a, b) { return a.due - b.due; });
          var next = timers[0];
          if (!next || next.due > virtualMs) break;
          timers.shift();
          if (next.interval !== null) {
            timers.push({
              id: next.id,
              fn: next.fn,
              args: next.args,
              due: next.due + next.interval,
              interval: next.interval
            });
          }
          try {
            if (typeof next.fn === "function") next.fn.apply(window, next.args);
          } catch (err) {
            console.error(err);
          }
        }

        var batch = rafCallbacks.slice();
        rafCallbacks = [];
        for (var i = 0; i < batch.length; i++) {
          try {
            batch[i].cb(virtualMs);
          } catch (err) {
            console.error(err);
          }
        }
      }

      window.__devntomExportBridge = {
        bootReady: false,
        mode: mode,
        getSampleRate: function() {
          return sharedCtx ? sharedCtx.sampleRate : 48000;
        },
        setAudioBlockHandler: function(fn) {
          audioBlockHandler = fn;
          if (fn && leftChunks.length > 0) {
            var sr = sharedCtx ? sharedCtx.sampleRate : 48000;
            for (var i = 0; i < leftChunks.length; i++) {
              fn(leftChunks[i], rightChunks[i] || leftChunks[i], sr, audioFrameOffset);
              audioFrameOffset += leftChunks[i].length;
            }
            leftChunks = [];
            rightChunks = [];
          }
        },
        getAudioStream: function() {
          return mediaStreamDest ? mediaStreamDest.stream : null;
        },
        stopAudio: function() {
          audioBlockHandler = null;
          leftChunks = [];
          rightChunks = [];
          try {
            if (scriptCollector) scriptCollector.disconnect();
            if (mixerGain) mixerGain.disconnect();
          } catch (e) {}
          document.querySelectorAll("audio, video").forEach(function(el) {
            try { el.pause(); } catch (e) {}
          });
          try {
            if (sharedCtx && sharedCtx.state !== "closed") sharedCtx.close();
          } catch (e) {}
        },
        collectPcm: function(targetSec) {
          var sr = sharedCtx ? sharedCtx.sampleRate : 48000;
          var targetLen = Math.max(1, Math.round((targetSec || durationSec) * sr));
          var left = new Float32Array(targetLen);
          var right = new Float32Array(targetLen);
          var offset = 0;
          for (var c = 0; c < leftChunks.length && offset < targetLen; c++) {
            var lc = leftChunks[c];
            var rc = rightChunks[c] || lc;
            var take = Math.min(lc.length, targetLen - offset);
            left.set(lc.subarray(0, take), offset);
            right.set(rc.subarray(0, take), offset);
            offset += take;
          }
          leftChunks = [];
          rightChunks = [];
          try {
            if (scriptCollector) scriptCollector.disconnect();
            if (mixerGain) mixerGain.disconnect();
          } catch (e) {}
          document.querySelectorAll("audio, video").forEach(function(el) {
            try { el.pause(); } catch (e) {}
          });
          return {
            sampleRate: sr,
            left: left,
            right: right,
            hasAudioSignal: hasAudioSignal
          };
        },
        // Synchronous virtual frame step (zero nativeRAF blocking -> runs fast & even in background tabs)
        stepTo: function(targetMs) {
          if (mode === "realtime-audio") {
            syncTimelineState(targetMs, false);
            return;
          }
          if (!active) installVirtualClock();
          if (targetMs > virtualMs) {
            var step = 16.6667;
            while (virtualMs + step < targetMs) {
              runTickSlice(virtualMs + step);
            }
            runTickSlice(targetMs);
          } else {
            runTickSlice(targetMs);
          }
          syncTimelineState(targetMs, true);
          try {
            window.dispatchEvent(new CustomEvent("devntom:seek", { detail: { timeSec: targetMs / 1000, progress: window.__VIDEO_PROGRESS__ } }));
          } catch (e) {}
        },
        restore: function() {
          if (mode === "virtual") {
            window.performance.now = nativePerfNow;
            Date.now = nativeDateNow;
            window.setTimeout = nativeSetTimeout;
            window.clearTimeout = nativeClearTimeout;
            window.setInterval = nativeSetInterval;
            window.clearInterval = nativeClearInterval;
            window.requestAnimationFrame = nativeRAF;
            window.cancelAnimationFrame = nativeCAF;
          }
        }
      };

      window.addEventListener("load", function() {
        if (booted) return;
        booted = true;
        if (mode === "realtime-audio") {
          installRealtimeAudioHooks();
        } else {
          installVirtualClock();
          document.querySelectorAll("audio, video").forEach(function(el) {
            try { el.muted = true; } catch (e) {}
          });
        }
        syncTimelineState(0, mode === "virtual");

        var encoded = "${encodedJs}";
        if (encoded) {
          try {
            var bin = window.atob(encoded);
            var bytes = new Uint8Array(bin.length);
            for (var b = 0; b < bin.length; b++) bytes[b] = bin.charCodeAt(b);
            var decoded = new TextDecoder().decode(bytes);
            var s = document.createElement("script");
            s.textContent = decoded;
            document.body.appendChild(s);
          } catch (err) {
            console.error("Failed executing user HTML script:", err);
          }
        }
        try {
          document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
          window.dispatchEvent(new Event("load"));
        } catch (e) {}

        if (mode === "realtime-audio") {
          document.querySelectorAll("audio, video").forEach(function(el) {
            try {
              attachMediaElementToMixer(el);
              if (el.autoplay) el.play().catch(function() {});
            } catch (e) {}
          });
        } else {
          runTickSlice(0);
          syncTimelineState(0, true);
        }
        window.__devntomExportBridge.bootReady = true;
      });
    })();
  </script>
</body>
</html>`;
}

export type CaptureEngineKind =
  | "canvas-direct"
  | "canvas-hybrid"
  | "modern-screenshot"
  | "html2canvas-pro";

export type FrameCapturer = {
  engine: CaptureEngineKind;
  capture: () => Promise<HTMLCanvasElement>;
  dispose: () => void;
};

type CanvasFastCheckOpts = {
  js?: string;
  css?: string;
  motion?: MotionStyle;
};

function hasVisibleNonCanvasContent(rootEl: HTMLElement): boolean {
  const walker = rootEl.ownerDocument.createTreeWalker(rootEl, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.textContent && node.textContent.trim().length > 0) {
        const parent = node.parentElement;
        if (parent && parent.tagName !== "SCRIPT" && parent.tagName !== "STYLE") {
          return true;
        }
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      const tag = el.tagName;
      if (tag !== "CANVAS" && tag !== "SCRIPT" && tag !== "STYLE") {
        if (tag === "IMG" || tag === "SVG" || tag === "VIDEO" || tag === "IFRAME") return true;
        const win = el.ownerDocument.defaultView;
        if (win) {
          const cs = win.getComputedStyle(el);
          if (cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity) > 0) {
            const hasBg =
              (cs.backgroundImage && cs.backgroundImage !== "none") ||
              (cs.backgroundColor &&
                cs.backgroundColor !== "rgba(0, 0, 0, 0)" &&
                cs.backgroundColor !== "transparent" &&
                el !== rootEl);
            const hasBorder =
              (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none") ||
              (parseFloat(cs.borderLeftWidth) > 0 && cs.borderLeftStyle !== "none");
            if (hasBg || hasBorder) return true;
          }
        }
      }
    }
    node = walker.nextNode();
  }
  return false;
}

function canUseStaticOverlayWithLiveCanvas(
  doc: Document,
  sourceWidth: number,
  sourceHeight: number,
  opts?: CanvasFastCheckOpts
): { canvasEl: HTMLCanvasElement; pureCanvas: boolean } | null {
  const rootEl = doc.body || doc.documentElement;
  if (!rootEl) return null;
  const canvases = Array.from(rootEl.querySelectorAll("canvas"));
  if (canvases.length !== 1) return null;

  const canvasEl = canvases[0];
  const rect = canvasEl.getBoundingClientRect();
  if (rect.width < sourceWidth * 0.9 || rect.height < sourceHeight * 0.9) return null;

  const pureCanvas = !hasVisibleNonCanvasContent(rootEl);
  if (pureCanvas) {
    return { canvasEl, pureCanvas: true };
  }

  // Hybrid fast path is safe ONLY when overlay has zero added motion, zero running CSS/Web animations,
  // and user JS doesn't mutate non-canvas DOM nodes or CSS vars.
  if (opts?.motion && opts.motion !== "none") return null;
  try {
    if (doc.getAnimations().length > 0) return null;
  } catch {
    return null;
  }

  const combinedCode = `${opts?.css || ""}\n${opts?.js || ""}`;
  const mutatesDomOrCss =
    /@keyframes|transition\s*:|--progress|--time|innerHTML|textContent|innerText|appendChild|insertBefore|removeChild|classList|className|\.style\.|setAttribute|gsap|anime\(/i.test(
      combinedCode
    );
  if (mutatesDomOrCss) return null;

  return { canvasEl, pureCanvas: false };
}

export async function createLiveIframeCapturer(
  doc: Document,
  sourceWidth: number,
  sourceHeight: number,
  bgColor: string,
  fastCheckOpts?: CanvasFastCheckOpts
): Promise<FrameCapturer> {
  const rootEl = doc.body || doc.documentElement;
  const fastCheck = canUseStaticOverlayWithLiveCanvas(doc, sourceWidth, sourceHeight, fastCheckOpts);

  // Reusable composite canvas (eliminates per-frame canvas allocations)
  const fastCanvas = document.createElement("canvas");
  fastCanvas.width = sourceWidth;
  fastCanvas.height = sourceHeight;
  const fastCtx = fastCanvas.getContext("2d");

  // 1) Pure <canvas> scene -> ultra-fast direct pixel blit (< 0.5 ms per frame)
  if (fastCheck?.pureCanvas && fastCtx) {
    return {
      engine: "canvas-direct",
      capture: async () => {
        fastCtx.fillStyle = bgColor;
        fastCtx.fillRect(0, 0, sourceWidth, sourceHeight);
        fastCtx.drawImage(fastCheck.canvasEl, 0, 0, sourceWidth, sourceHeight);
        return fastCanvas;
      },
      dispose: () => {
        fastCanvas.width = 0;
        fastCanvas.height = 0;
      },
    };
  }

  // Lazy-load modern-screenshot only when DOM rasterization is needed
  const { createContext, destroyContext, domToCanvas } = await import("modern-screenshot");
  type MSContext = Awaited<ReturnType<typeof createContext<HTMLElement>>>;

  // 2) Live <canvas> + static HTML/CSS overlay -> capture overlay ONCE, then composite in < 1ms/frame!
  if (fastCheck && !fastCheck.pureCanvas && fastCtx) {
    try {
      const canvasEl = fastCheck.canvasEl;
      const htmlEl = doc.documentElement;
      const bodyEl = doc.body;
      const prevVis = canvasEl.style.visibility;
      const prevHtmlBg = htmlEl?.style.getPropertyValue("background") ?? "";
      const prevHtmlBgPrio = htmlEl?.style.getPropertyPriority("background") ?? "";
      const prevBodyBg = bodyEl?.style.getPropertyValue("background") ?? "";
      const prevBodyBgPrio = bodyEl?.style.getPropertyPriority("background") ?? "";

      canvasEl.style.visibility = "hidden";
      htmlEl?.style.setProperty("background", "transparent", "important");
      bodyEl?.style.setProperty("background", "transparent", "important");

      const overlayCanvas = await domToCanvas(rootEl, {
        width: sourceWidth,
        height: sourceHeight,
        scale: 1,
        backgroundColor: null as unknown as string,
        timeout: 8000,
        fetch: { placeholderImage: TRANSPARENT_PIXEL },
        font: { preferredFormat: "woff2" },
      });

      canvasEl.style.visibility = prevVis;
      if (htmlEl) {
        if (prevHtmlBg) htmlEl.style.setProperty("background", prevHtmlBg, prevHtmlBgPrio);
        else htmlEl.style.removeProperty("background");
      }
      if (bodyEl) {
        if (prevBodyBg) bodyEl.style.setProperty("background", prevBodyBg, prevBodyBgPrio);
        else bodyEl.style.removeProperty("background");
      }

      // Verify pixel data is readable & non-tainted
      overlayCanvas.getContext("2d")?.getImageData(0, 0, 1, 1);

      return {
        engine: "canvas-hybrid",
        capture: async () => {
          fastCtx.fillStyle = bgColor;
          fastCtx.fillRect(0, 0, sourceWidth, sourceHeight);
          fastCtx.drawImage(canvasEl, 0, 0, sourceWidth, sourceHeight);
          fastCtx.drawImage(overlayCanvas, 0, 0, sourceWidth, sourceHeight);
          return fastCanvas;
        },
        dispose: () => {
          overlayCanvas.width = 0;
          overlayCanvas.height = 0;
          fastCanvas.width = 0;
          fastCanvas.height = 0;
        },
      };
    } catch {
      // Fall through cleanly to full DOM capture if hybrid snapshot hits any cross-origin/DOM quirk
    }
  }

  let msContext: MSContext | null = null;
  let activeEngine: CaptureEngineKind = "modern-screenshot";

  try {
    msContext = await createContext(rootEl, {
      width: sourceWidth,
      height: sourceHeight,
      scale: 1,
      backgroundColor: bgColor,
      autoDestruct: false,
      timeout: 8000,
      fetch: {
        placeholderImage: TRANSPARENT_PIXEL,
      },
      font: {
        preferredFormat: "woff2",
      },
    });
  } catch {
    activeEngine = "html2canvas-pro";
  }

  let testedFirstFrame = false;

  const captureViaHtml2Canvas = async (): Promise<HTMLCanvasElement> => {
    const { default: html2canvas } = await import("html2canvas-pro");
    return html2canvas(rootEl, {
      width: sourceWidth,
      height: sourceHeight,
      windowWidth: sourceWidth,
      windowHeight: sourceHeight,
      scale: 1,
      backgroundColor: bgColor,
      useCORS: true,
      allowTaint: false,
      logging: false,
      normalizeDom: false,
      imageTimeout: 6000,
    });
  };

  return {
    get engine() {
      return activeEngine;
    },
    capture: async () => {
      if (activeEngine === "modern-screenshot" && msContext) {
        try {
          const shot = await domToCanvas(msContext);
          if (!testedFirstFrame) {
            testedFirstFrame = true;
            const checkCtx = shot.getContext("2d");
            if (checkCtx) {
              checkCtx.getImageData(0, 0, 1, 1);
            }
          }
          return shot;
        } catch {
          activeEngine = "html2canvas-pro";
          if (msContext) {
            try {
              destroyContext(msContext);
            } catch {
              // ignore
            }
            msContext = null;
          }
          return captureViaHtml2Canvas();
        }
      }
      return captureViaHtml2Canvas();
    },
    dispose: () => {
      if (msContext) {
        try {
          destroyContext(msContext);
        } catch {
          // ignore
        }
        msContext = null;
      }
      fastCanvas.width = 0;
      fastCanvas.height = 0;
    },
  };
}

/**
 * Creates a paged memory target for mp4-muxer's StreamTarget so 5-minute exports
 * never reallocate or double-copy a single giant ArrayBuffer in RAM.
 */
export async function createPagedMp4Stream() {
  const { Muxer, StreamTarget } = await import("mp4-muxer");
  const PAGE_SIZE = 4 * 1024 * 1024; // 4 MiB pages
  const pages: Uint8Array[] = [];
  let maxLength = 0;

  const writeChunk = (data: Uint8Array, position: number) => {
    let remaining = data.byteLength;
    let srcOffset = 0;
    let cursor = position;

    while (remaining > 0) {
      const pageIndex = Math.floor(cursor / PAGE_SIZE);
      const pageOffset = cursor % PAGE_SIZE;
      while (pages.length <= pageIndex) {
        pages.push(new Uint8Array(PAGE_SIZE));
      }
      const page = pages[pageIndex];
      const writable = Math.min(remaining, PAGE_SIZE - pageOffset);
      page.set(data.subarray(srcOffset, srcOffset + writable), pageOffset);
      cursor += writable;
      srcOffset += writable;
      remaining -= writable;
    }

    if (position + data.byteLength > maxLength) {
      maxLength = position + data.byteLength;
    }
  };

  const target = new StreamTarget({
    onData: writeChunk,
    chunked: false,
  });

  const toBlob = (): Blob => {
    if (maxLength === 0) return new Blob([], { type: "video/mp4" });
    const parts: BlobPart[] = [];
    let left = maxLength;
    for (let i = 0; i < pages.length && left > 0; i++) {
      const take = Math.min(PAGE_SIZE, left);
      const slice = take === PAGE_SIZE ? pages[i] : pages[i].subarray(0, take);
      parts.push(slice as unknown as BlobPart);
      left -= take;
    }
    const blob = new Blob(parts, { type: "video/mp4" });
    pages.length = 0;
    return blob;
  };

  return { Muxer, target, toBlob };
}

export async function pickWebCodecsConfig(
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

  // Prefer hardware acceleration first for significantly faster encoding on 1-5 minute renders
  for (const hw of ["prefer-hardware", "no-preference"] as const) {
    for (const codecStr of avcCandidates) {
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

export async function pickWebCodecsAudioConfig(sampleRate: number): Promise<{
  encoderConfig: AudioEncoderConfig;
  muxerCodec: "aac" | "opus";
} | null> {
  if (typeof AudioEncoder === "undefined" || typeof AudioData === "undefined") {
    return null;
  }

  const candidates: Array<{ codec: string; muxerCodec: "aac" | "opus"; bitrate: number }> = [
    { codec: "mp4a.40.2", muxerCodec: "aac", bitrate: 128_000 },
    { codec: "opus", muxerCodec: "opus", bitrate: 128_000 },
  ];

  for (const c of candidates) {
    const cfg: AudioEncoderConfig = {
      codec: c.codec,
      sampleRate,
      numberOfChannels: 2,
      bitrate: c.bitrate,
    };
    try {
      const support = await AudioEncoder.isConfigSupported(cfg);
      if (support.supported && support.config) {
        return { encoderConfig: support.config, muxerCodec: c.muxerCodec };
      }
    } catch {
      // try next
    }
  }
  return null;
}

export function pickMediaRecorderMime(prefer: ExportFormat): {
  mime: string;
  ext: string;
  label: string;
} {
  if (typeof MediaRecorder === "undefined") {
    return { mime: "", ext: "webm", label: "WebM" };
  }
  const mp4Candidates = [
    { mime: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4", label: "MP4 (H.264 + AAC)" },
    { mime: "video/mp4;codecs=avc1.42E01E", ext: "mp4", label: "MP4 (H.264)" },
    { mime: "video/mp4;codecs=avc1", ext: "mp4", label: "MP4 (H.264)" },
    { mime: "video/mp4", ext: "mp4", label: "MP4" },
  ];
  const webmCandidates = [
    { mime: "video/webm;codecs=vp9,opus", ext: "webm", label: "WebM (VP9 + Opus)" },
    { mime: "video/webm;codecs=vp8,opus", ext: "webm", label: "WebM (VP8 + Opus)" },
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

export function drawCroppedCanvas(
  ctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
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
    ctx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
  } else {
    const scale = Math.max(outW / sw, outH / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (outW - dw) / 2;
    const dy = (outH - dh) / 2;
    ctx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
  }
}
