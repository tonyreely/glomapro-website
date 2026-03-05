"use client";
import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import type { PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type FocusRailItem = {
  id: string | number;
  title: string;
  description?: string;
  imageSrc: string;
  videoSrc?: string;
  href?: string;
  meta?: string;
};

interface FocusRailProps {
  items: FocusRailItem[];
  initialIndex?: number;
  loop?: boolean;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

function wrap(min: number, max: number, v: number) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

const BASE_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
  mass: 1,
};

/** Card that can play a video or show an image placeholder */
function RailCard({
  item,
  isCenter,
}: {
  item: FocusRailItem;
  isCenter: boolean;
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (!videoRef.current) return;
    if (isCenter) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isCenter]);

  if (item.videoSrc) {
    return (
      <video
        ref={videoRef}
        src={item.videoSrc}
        preload="auto"
        muted
        loop
        playsInline
        className="h-full w-full rounded-2xl object-cover pointer-events-none"
      />
    );
  }

  // Placeholder reel card (9:16)
  return (
    <div className="h-full w-full rounded-2xl bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col items-center justify-center pointer-events-none relative overflow-hidden">
      <img
        src={item.imageSrc}
        alt={item.title}
        className="h-full w-full rounded-2xl object-cover absolute inset-0"
      />
      {/* Play icon overlay for placeholder */}
      <div className="relative z-10 w-14 h-14 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
        <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
          <path d="M0 0L18 11L0 22V0Z" fill="#0050ff" />
        </svg>
      </div>
      <span className="relative z-10 mt-3 text-xs font-semibold text-white/90 uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
        Reel
      </span>
    </div>
  );
}

export function FocusRail({
  items,
  initialIndex = 0,
  loop = true,
  autoPlay = false,
  interval = 4000,
  className,
}: FocusRailProps) {
  const [active, setActive] = React.useState(initialIndex);
  const [isHovering, setIsHovering] = React.useState(false);
  const lastWheelTime = React.useRef<number>(0);
  const count = items.length;
  const activeIndex = wrap(0, count, active);
  const activeItem = items[activeIndex];

  const handlePrev = React.useCallback(() => {
    if (!loop && active === 0) return;
    setActive((p) => p - 1);
  }, [loop, active]);

  const handleNext = React.useCallback(() => {
    if (!loop && active === count - 1) return;
    setActive((p) => p + 1);
  }, [loop, active, count]);

  const onWheel = React.useCallback(
    (e: React.WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime.current < 400) return;
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 20) {
        if (delta > 0) handleNext();
        else handlePrev();
        lastWheelTime.current = now;
      }
    },
    [handleNext, handlePrev]
  );

  React.useEffect(() => {
    if (!autoPlay || isHovering) return;
    const timer = setInterval(() => handleNext(), interval);
    return () => clearInterval(timer);
  }, [autoPlay, isHovering, handleNext, interval]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") handlePrev();
    if (e.key === "ArrowRight") handleNext();
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) =>
    Math.abs(offset) * velocity;

  const onDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    { offset, velocity }: PanInfo
  ) => {
    const swipe = swipePower(offset.x, velocity.x);
    if (swipe < -swipeConfidenceThreshold) handleNext();
    else if (swipe > swipeConfidenceThreshold) handlePrev();
  };

  const visibleIndices = [-2, -1, 0, 1, 2];

  return (
    <div
      className={cn(
        "group relative flex h-[600px] w-full flex-col bg-white text-gray-900 outline-none select-none overflow-x-clip",
        className
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
    >
      {/* Main Stage */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-4 md:px-8">
        {/* DRAGGABLE RAIL CONTAINER — taller for 9:16 */}
        <motion.div
          className="relative mx-auto flex h-[420px] w-full max-w-6xl items-center justify-center cursor-grab active:cursor-grabbing"
          style={{ perspective: 1200 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
        >
          {/* Blue glow behind center card only */}
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`glow-${activeItem.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[380px] pointer-events-none z-0 rounded-[50px] blur-[50px] scale-110"
              style={{ backgroundColor: activeIndex % 2 === 0 ? '#0050ff' : '#00deff' }}
            />
          </AnimatePresence>
          {visibleIndices.map((offset) => {
            const absIndex = active + offset;
            const index = wrap(0, count, absIndex);
            const item = items[index];

            if (!loop && (absIndex < 0 || absIndex >= count)) return null;

            const isCenter = offset === 0;
            const dist = Math.abs(offset);

            const xOffset = offset * 280;
            const zOffset = -dist * 180;
            const scale = isCenter ? 1 : 0.82;
            const rotateY = offset * -18;
            const opacity = isCenter ? 1 : Math.max(0.15, 1 - dist * 0.45);
            const blur = isCenter ? 0 : dist * 5;
            const brightness = isCenter ? 1 : 0.6;

            return (
              <motion.div
                key={absIndex}
                className={cn(
                  "absolute w-[220px] md:w-[240px] rounded-2xl shadow-2xl transition-shadow duration-300 overflow-hidden",
                  isCenter
                    ? "z-20 shadow-primary/20 ring-2 ring-primary/20"
                    : "z-10 shadow-gray-300/50"
                )}
                style={{
                  aspectRatio: "9/16",
                  transformStyle: "preserve-3d",
                }}
                initial={false}
                animate={{
                  x: xOffset,
                  z: zOffset,
                  scale: scale,
                  rotateY: rotateY,
                  opacity: opacity,
                  filter: `blur(${blur}px) brightness(${brightness})`,
                }}
                transition={BASE_SPRING}
                onClick={() => {
                  if (offset !== 0) setActive((p) => p + offset);
                }}
              >
                <RailCard item={item} isCenter={isCenter} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Info & Controls — centered below video */}
        <div className="mx-auto mt-10 flex w-full flex-col items-center gap-3 pointer-events-auto">
          <div className="flex flex-col items-center text-center h-16 justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                <h2 className="text-4xl font-bold tracking-tight md:text-5xl text-primary font-[family-name:var(--font-heading)]">
                  {activeItem.title}
                </h2>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white p-1 ring-1 ring-gray-200 shadow-sm backdrop-blur-md">
            <button
              onClick={handlePrev}
              className="rounded-full p-3 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 active:scale-95"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[40px] text-center text-xs font-mono text-gray-400">
              {activeIndex + 1} / {count}
            </span>
            <button
              onClick={handleNext}
              className="rounded-full p-3 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 active:scale-95"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
