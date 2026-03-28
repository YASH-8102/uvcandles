"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";

function ChevronLeft({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function useSwipe(onLeft: () => void, onRight: () => void) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontal = useRef<boolean | null>(null);
  const elRef = useRef<HTMLDivElement | null>(null);

  const refCallback = useCallback((node: HTMLDivElement | null) => {
    if (elRef.current) {
      elRef.current.removeEventListener("touchmove", handleTouchMove as EventListener);
    }
    elRef.current = node;
    if (node) {
      node.addEventListener("touchmove", handleTouchMove as EventListener, { passive: false });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleTouchMove(e: TouchEvent) {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (isHorizontal.current === null) {
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        isHorizontal.current = Math.abs(dx) > Math.abs(dy);
      }
    }

    if (isHorizontal.current) {
      e.preventDefault();
    }
  }

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isHorizontal.current = null;
  }, []);

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (isHorizontal.current && Math.abs(diff) > 40) {
      if (diff < 0) onLeft();
      else onRight();
    }
    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontal.current = null;
  }, [onLeft, onRight]);

  return { ref: refCallback, onTouchStart, onTouchEnd };
}

export function CardGallery({
  images,
  emoji,
  gradient,
  alt,
}: {
  images: string[];
  emoji: string;
  gradient: string;
  alt: string;
}) {
  const [index, setIndex] = useState(0);
  const hasMultiple = images.length > 1;

  const goNext = useCallback(() => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }, [images.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const swipe = useSwipe(goNext, goPrev);

  const prev = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    goPrev();
  }, [goPrev]);

  const next = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    goNext();
  }, [goNext]);

  if (images.length === 0) {
    return (
      <div className={`flex aspect-square items-center justify-center bg-gradient-to-br ${gradient}`}>
        <span className="text-7xl">{emoji}</span>
      </div>
    );
  }

  return (
    <div
      ref={hasMultiple ? swipe.ref : undefined}
      className={`group/gallery relative aspect-square overflow-hidden select-none bg-gradient-to-br ${gradient}`}
      onTouchStart={hasMultiple ? swipe.onTouchStart : undefined}
      onTouchEnd={hasMultiple ? swipe.onTouchEnd : undefined}
    >
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-300 ${i === index ? "z-[1] opacity-100" : "z-0 opacity-0 pointer-events-none"}`}
        >
          <Image
            src={src}
            alt={`${alt} - ${i + 1}`}
            fill
            draggable={false}
            className="object-cover pointer-events-none"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
      ))}

      {hasMultiple && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-charcoal opacity-0 shadow-sm backdrop-blur-sm transition-all hover:bg-white group-hover/gallery:opacity-100"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-charcoal opacity-0 shadow-sm backdrop-blur-sm transition-all hover:bg-white group-hover/gallery:opacity-100"
            aria-label="Next image"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-4 bg-white" : "w-1.5 bg-white/60"
                }`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function DetailGallery({
  images,
  emoji,
  gradient,
  alt,
}: {
  images: string[];
  emoji: string;
  gradient: string;
  alt: string;
}) {
  const [index, setIndex] = useState(0);
  const hasMultiple = images.length > 1;

  const goNext = useCallback(() => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  }, [images.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const swipe = useSwipe(goNext, goPrev);

  if (images.length === 0) {
    return (
      <div className={`flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br ${gradient}`}>
        <span className="text-[120px]">{emoji}</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        ref={hasMultiple ? swipe.ref : undefined}
        className={`group relative aspect-square overflow-hidden rounded-3xl select-none bg-gradient-to-br ${gradient}`}
        onTouchStart={hasMultiple ? swipe.onTouchStart : undefined}
        onTouchEnd={hasMultiple ? swipe.onTouchEnd : undefined}
      >
        {images.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-300 ${i === index ? "z-[1] opacity-100" : "z-0 opacity-0 pointer-events-none"}`}
          >
            <Image
              src={src}
              alt={`${alt} - ${i + 1}`}
              fill
              draggable={false}
              className="object-cover pointer-events-none"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={i === 0}
            />
          </div>
        ))}

        {hasMultiple && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-charcoal opacity-0 shadow-md backdrop-blur-sm transition-all hover:bg-white group-hover:opacity-100 sm:left-4 sm:h-11 sm:w-11"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-charcoal opacity-0 shadow-md backdrop-blur-sm transition-all hover:bg-white group-hover:opacity-100 sm:right-4 sm:h-11 sm:w-11"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="absolute bottom-4 right-4 z-10 rounded-full bg-charcoal/60 px-3 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {hasMultiple && (
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              className={`relative aspect-square w-16 overflow-hidden rounded-xl border-2 transition-all sm:w-20 ${
                i === index
                  ? "border-amber-gold shadow-md shadow-amber-gold/20"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${alt} thumbnail ${i + 1}`}
                fill
                draggable={false}
                className="object-cover pointer-events-none"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
