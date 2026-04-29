"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Overlay } from "@/components/Overlay";

const FRAME_COUNT = 192;

function frameSrc(index: number) {
  const frame = String(index).padStart(3, "0");
  return `/sequence/frame_${frame}_delay-0.041s.png`;
}

function drawImageCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvas: HTMLCanvasElement
) {
  const { width, height } = canvas;
  const imageWidth = image.naturalWidth || image.width;
  const imageHeight = image.naturalHeight || image.height;
  const scale = Math.max(width / imageWidth, height / imageHeight);
  const drawWidth = imageWidth * scale;
  const drawHeight = imageHeight * scale;
  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;

  context.clearRect(0, 0, width, height);
  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export function ScrollyCanvas() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(0);

  const frameSources = useMemo(
    () => Array.from({ length: FRAME_COUNT }, (_, index) => frameSrc(index)),
    []
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const image = imagesRef.current[index];

    if (!canvas || !image || !image.complete) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    drawImageCover(context, image, canvas);
  }, []);

  const scheduleRender = useCallback(
    (index: number) => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        renderFrame(index);
        rafRef.current = null;
      });
    },
    [renderFrame]
  );

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const images = new Array<HTMLImageElement>(FRAME_COUNT);
    imagesRef.current = images;

    frameSources.forEach((src, index) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        if (cancelled) {
          return;
        }

        loadedCount += 1;
        setLoaded(Math.round((loadedCount / FRAME_COUNT) * 100));

        if (index === frameRef.current || index === 0) {
          scheduleRender(frameRef.current);
        }
      };
      image.src = src;
      images[index] = image;
    });

    return () => {
      cancelled = true;
    };
  }, [frameSources, scheduleRender]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      scheduleRender(frameRef.current);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("orientationchange", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", resize);
    };
  }, [scheduleRender]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const frame = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.round(latest * (FRAME_COUNT - 1)))
    );

    if (frame !== frameRef.current) {
      frameRef.current = frame;
      scheduleRender(frame);
    }
  });

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-ink">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        <canvas
          ref={canvasRef}
          aria-label="Cinematic portfolio animation"
          className="h-full w-full bg-ink"
        />

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(18,18,18,0.56),rgba(18,18,18,0)_32%,rgba(18,18,18,0)_68%,rgba(18,18,18,0.52))]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0.64),rgba(18,18,18,0)_28%,rgba(18,18,18,0)_68%,rgba(18,18,18,0.72))]" />

        <Overlay progress={scrollYProgress} />

        <motion.div
          className="absolute bottom-0 left-0 z-20 h-px w-full origin-left bg-[#84ffd4]"
          initial={{ scaleX: 0 }}
          style={{ scaleX: scrollYProgress }}
        />

        <motion.div
          className="pointer-events-none absolute bottom-5 left-5 z-20 h-px w-28 overflow-hidden bg-white/12 sm:left-8 lg:left-12"
          animate={{ opacity: loaded < 100 ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="h-full w-full origin-left bg-white/70"
            animate={{ scaleX: loaded / 100 }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
