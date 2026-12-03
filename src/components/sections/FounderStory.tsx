"use client";

import React, { useEffect, useRef } from "react";
import { stalemate } from "@/app/fonts";

export default function FounderStory() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof el.animate !== "function") return;

    let hasAnimated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            el.animate(
              [
                { opacity: 0, transform: "translateY(8px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 700,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "both",
              }
            );
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Founder story"
      className="w-full bg-[#FAF9F6] py-8 px-6 sm:px-9 md:py-12 md:px-10 xl:px-12"
    >
      <div className="w-full max-w-[1000px] mx-auto">
        <div
          ref={contentRef}
          className={`${stalemate.className} mx-auto text-center font-normal text-[#650D1B] text-[32px] min-[390px]:text-[34px] sm:text-[38px] md:text-[42px] lg:text-[44px] xl:text-[46px] leading-[1.3] space-y-[18px] md:space-y-[24px] tracking-normal`}
        >
          <p className="text-balance">
            Hi, I&apos;m Srujan, the founder and creative mind behind Picture
            Perfect Photography.
          </p>
          <p className="text-balance">
            What began as a passion during my school days, with one camera and a
            dream, has grown into a team dedicated to capturing real emotions,
            meaningful moments and memories that live beyond generations.
          </p>
        </div>
      </div>
    </section>
  );
}
