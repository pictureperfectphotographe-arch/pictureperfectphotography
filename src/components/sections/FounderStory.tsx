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
      className="w-full bg-[#FAF9F6] pt-9 pb-8 px-6 sm:pt-12 sm:pb-10 sm:px-9 md:pt-14 md:pb-11 md:px-10 xl:pt-16 xl:pb-12 xl:px-12"
    >
      <div className="w-full max-w-[1160px] mx-auto">
        <div
          ref={contentRef}
          className={`${stalemate.className} mx-auto text-center font-normal text-[#650D1B] text-[27px] min-[390px]:text-[29px] sm:text-[34px] md:text-[36px] lg:text-[38px] xl:text-[48px] leading-[1.52] md:leading-[1.5] space-y-[22px] sm:space-y-[24px] md:space-y-[28px] xl:space-y-[32px] tracking-normal lowercase`}
        >
          <p className="max-w-[540px] lg:max-w-[560px] xl:max-w-[640px] mx-auto text-balance">
            hi, i&apos;m srujan, the founder and creative mind behind picture
            perfect photography.
          </p>
          <p className="max-w-[680px] lg:max-w-[720px] xl:max-w-[820px] mx-auto">
            what began as a passion during my school days, with one camera and a
            dream, has grown into a team dedicated to capturing real emotions,
            meaningful moments and memories that live beyond generations.
          </p>
        </div>
      </div>
    </section>
  );
}
