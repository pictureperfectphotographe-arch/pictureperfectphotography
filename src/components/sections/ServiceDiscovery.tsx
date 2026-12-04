"use client";

import React, { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { servicesData, Service } from "@/data/services";

const AUTO_ADVANCE_MS = 3000;
const TRANSITION_MS = 720;
const RESUME_DELAY_MS = 4000;
const MOBILE_MAX_WIDTH = 767;

// Seamless infinite track: 3 identical sets of the 5 services
const MOBILE_CAROUSEL_ITEMS = [...servicesData, ...servicesData, ...servicesData];

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getVisibilitySnapshot() {
  if (typeof document === "undefined") return true;
  return document.visibilityState === "visible";
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

interface ServiceCardProps {
  service: Service;
  className: string;
  sizes: string;
  eager?: boolean;
}

function ServiceCard({ service, className, sizes, eager = false }: ServiceCardProps) {
  return (
    <Link href={`/services/${service.slug}`} className={className}>
      {/* Photograph */}
      <Image
        src={service.image}
        alt={`${service.title} by Picture Perfect Photography`}
        fill
        loading={eager ? "eager" : undefined}
        className={`object-cover ${service.objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
        sizes={sizes}
      />

      {/* Gradient Overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

      {/* Card Content at bottom */}
      <div className="absolute inset-0 p-4 md:p-5 flex flex-col justify-end text-white select-none">
        <span className="text-[10px] md:text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase mb-1">
          {service.number}
        </span>
        <h3 className="font-display font-normal not-italic text-[20px] sm:text-[22px] md:text-[24px] lg:text-[26px] leading-[1.12] tracking-[-0.01em] text-white mb-3 whitespace-pre-line">
          {service.titleDisplay || service.title}
        </h3>
        <div className="flex items-center text-white/80 group-hover:text-white transition-colors">
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default function ServiceDiscovery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isSectionInView, setIsSectionInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const isTouchingRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const isTabVisible = useSyncExternalStore(
    subscribeVisibility,
    getVisibilitySnapshot,
    () => true
  );

  const getStepPx = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return 0;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  const cancelAnimation = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    isAnimatingRef.current = false;
  }, []);

  const setProgrammaticScrollLeft = useCallback((value: number) => {
    const track = trackRef.current;
    if (!track) return;
    isProgrammaticScrollRef.current = true;
    track.scrollLeft = value;
    requestAnimationFrame(() => {
      isProgrammaticScrollRef.current = false;
    });
  }, []);

  const normalizeScrollPosition = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const stepPx = getStepPx();
    if (!stepPx) return;

    const setWidth = stepPx * servicesData.length;
    if (track.scrollLeft < setWidth) {
      setProgrammaticScrollLeft(track.scrollLeft + setWidth);
    } else if (track.scrollLeft >= setWidth * 2) {
      setProgrammaticScrollLeft(track.scrollLeft - setWidth);
    }
  }, [getStepPx, setProgrammaticScrollLeft]);

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, RESUME_DELAY_MS);
  }, []);

  // Initialize mobile track to the middle set so seamless backward/forward looping works immediately
  useEffect(() => {
    const initPosition = () => {
      if (window.innerWidth > MOBILE_MAX_WIDTH) return;
      const track = trackRef.current;
      if (!track) return;
      const stepPx = getStepPx();
      if (!stepPx) return;
      const setWidth = stepPx * servicesData.length;
      if (track.scrollLeft < setWidth * 0.5 || track.scrollLeft >= setWidth * 2.5) {
        setProgrammaticScrollLeft(setWidth);
      }
    };

    initPosition();
    window.addEventListener("resize", initPosition);
    return () => window.removeEventListener("resize", initPosition);
  }, [getStepPx, setProgrammaticScrollLeft]);

  // Only run automatic carousel movement while the section is visible in the viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsSectionInView(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Auto-advance one card right-to-left every 3 seconds on mobile
  useEffect(() => {
    if (!isSectionInView || isPaused || !isTabVisible || prefersReducedMotion) {
      return;
    }

    const animateNextCard = () => {
      if (typeof window === "undefined" || window.innerWidth > MOBILE_MAX_WIDTH) return;
      const track = trackRef.current;
      if (!track || isTouchingRef.current || isAnimatingRef.current) return;

      const stepPx = getStepPx();
      if (!stepPx) return;

      const startLeft = track.scrollLeft;
      const alignedIndex = Math.floor((startLeft + 4) / stepPx);
      const targetLeft = (alignedIndex + 1) * stepPx;
      const delta = targetLeft - startLeft;
      if (delta <= 0) return;

      isAnimatingRef.current = true;
      const startTime = performance.now();

      const stepFrame = (now: number) => {
        if (isTouchingRef.current) {
          isAnimatingRef.current = false;
          rafIdRef.current = null;
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / TRANSITION_MS, 1);
        track.scrollLeft = startLeft + delta * easeOutCubic(progress);

        if (progress < 1) {
          rafIdRef.current = requestAnimationFrame(stepFrame);
        } else {
          normalizeScrollPosition();
          isAnimatingRef.current = false;
          rafIdRef.current = null;
        }
      };

      rafIdRef.current = requestAnimationFrame(stepFrame);
    };

    const interval = setInterval(animateNextCard, AUTO_ADVANCE_MS);
    return () => {
      clearInterval(interval);
      cancelAnimation();
    };
  }, [
    isSectionInView,
    isPaused,
    isTabVisible,
    prefersReducedMotion,
    getStepPx,
    normalizeScrollPosition,
    cancelAnimation,
  ]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      cancelAnimation();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current);
    };
  }, [cancelAnimation]);

  const handleInteractionStart = () => {
    isTouchingRef.current = true;
    cancelAnimation();
    setIsPaused(true);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
  };

  const handleInteractionEnd = () => {
    isTouchingRef.current = false;
    scheduleResume();
  };

  const handleTrackScroll = () => {
    if (isAnimatingRef.current || isProgrammaticScrollRef.current) return;

    // During manual swiping/inertia, keep paused and normalize once scroll settles
    setIsPaused(true);
    scheduleResume();

    const track = trackRef.current;
    if (track) {
      const stepPx = getStepPx();
      if (stepPx) {
        const setWidth = stepPx * servicesData.length;
        if (track.scrollLeft < setWidth * 0.25) {
          setProgrammaticScrollLeft(track.scrollLeft + setWidth);
        } else if (track.scrollLeft > setWidth * 2.25) {
          setProgrammaticScrollLeft(track.scrollLeft - setWidth);
        }
      }
    }

    if (scrollIdleTimerRef.current) {
      clearTimeout(scrollIdleTimerRef.current);
    }
    scrollIdleTimerRef.current = setTimeout(() => {
      if (!isTouchingRef.current && !isAnimatingRef.current) {
        normalizeScrollPosition();
      }
    }, 140);
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#FAF9F6] py-16 md:py-24 border-t border-[#D8D2CA] overflow-x-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-5 md:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-3 mb-8 md:mb-12">
          <span className="text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.22em] text-[#171717] uppercase whitespace-nowrap">
            EXPLORE OUR SERVICES
          </span>
          <Link
            href="/services"
            className="group flex items-center gap-1 text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-[#171717] uppercase hover:text-[#777777] transition-colors whitespace-nowrap"
          >
            <span>VIEW ALL SERVICES</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile (< 768px): Single-row auto-advancing infinite horizontal carousel */}
        <div className="md:hidden -mr-4 sm:-mr-5 overflow-hidden">
          <div
            ref={trackRef}
            onTouchStart={handleInteractionStart}
            onTouchEnd={handleInteractionEnd}
            onTouchCancel={handleInteractionEnd}
            onPointerDown={(e) => {
              if (e.pointerType !== "touch") handleInteractionStart();
            }}
            onPointerUp={(e) => {
              if (e.pointerType !== "touch") handleInteractionEnd();
            }}
            onPointerCancel={(e) => {
              if (e.pointerType !== "touch") handleInteractionEnd();
            }}
            onScroll={handleTrackScroll}
            aria-label="Explore our services carousel"
            className="flex flex-nowrap gap-[10px] pr-4 sm:pr-5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {MOBILE_CAROUSEL_ITEMS.map((service, index) => (
              <ServiceCard
                key={`${service.id}-${index}`}
                service={service}
                eager
                className="group relative block shrink-0 w-[43vw] aspect-[3/5] overflow-hidden bg-neutral-900"
                sizes="44vw"
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop (>= 768px): Unchanged 3-column / 5-column Grid */}
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-4 lg:gap-5 xl:gap-6">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              className="group relative block aspect-[3/5] w-full overflow-hidden bg-neutral-900 transition-transform duration-500 hover:-translate-y-1.5"
              sizes="(max-width: 1024px) 33vw, (max-width: 1600px) 20vw, 320px"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
