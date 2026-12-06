"use client";

import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 1110;
const PRELOAD_CONCURRENCY = 12;

function getFrameSrc(index: number): string {
  return `/frames/ezgif-frame (${index + 1}).jpg`;
}

function buildLoadOrder(total: number): number[] {
  const seen = new Uint8Array(total);
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen[idx]) {
      seen[idx] = 1;
      order.push(idx);
    }
  };

  push(0);
  for (const stride of [32, 8, 2, 1]) {
    for (let i = 0; i < total; i += stride) {
      push(i);
    }
  }
  return order;
}

export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded = new Uint8Array(TOTAL_FRAMES);

    let lastDrawnIndex = -1;
    let rafId = 0;
    let cancelled = false;

    const updateCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnIndex = -1;
    };

    const findNearestLoaded = (target: number): number => {
      if (loaded[target]) return target;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (target - offset >= 0 && loaded[target - offset]) return target - offset;
        if (target + offset < TOTAL_FRAMES && loaded[target + offset]) return target + offset;
      }
      return -1;
    };

    const drawFrame = (frameIndex: number) => {
      const resolvedIndex = findNearestLoaded(frameIndex);
      if (resolvedIndex === -1) return;

      const img = images[resolvedIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.max(vw / img.naturalWidth, vh / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (vw - drawW) * 0.5;
      const dy = (vh - drawH) * 0.5;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      lastDrawnIndex = resolvedIndex;
    };

    const tick = () => {
      if (cancelled) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0;

      const desiredIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(progress * (TOTAL_FRAMES - 1)))
      );

      if (desiredIndex !== lastDrawnIndex) {
        drawFrame(desiredIndex);
      }

      rafId = requestAnimationFrame(tick);
    };

    const loadQueue = buildLoadOrder(TOTAL_FRAMES);
    let queueCursor = 0;

    const loadNext = () => {
      if (cancelled || queueCursor >= loadQueue.length) return;
      const idx = loadQueue[queueCursor++];
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        loaded[idx] = 1;
        if (idx === 0 && lastDrawnIndex === -1) {
          drawFrame(0);
        }
        loadNext();
      };
      img.onerror = () => {
        if (cancelled) return;
        loadNext();
      };
      img.src = getFrameSrc(idx);
      images[idx] = img;
    };

    updateCanvasSize();

    for (let i = 0; i < PRELOAD_CONCURRENCY; i++) {
      loadNext();
    }

    const handleResize = () => {
      updateCanvasSize();
    };

    window.addEventListener("resize", handleResize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    >
      <canvas ref={canvasRef} className="block w-screen h-screen" />
      <div className="absolute inset-0 bg-olive-500/60 mix-blend-color" />
      <div className="absolute inset-0 bg-olive-700/25 mix-blend-multiply" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(18,21,13,0.42) 0%, rgba(26,31,19,0.6) 45%, rgba(18,21,13,0.86) 100%)",
        }}
      />
    </div>
  );
}
