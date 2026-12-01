"use client";

import React from "react";

const steps = [
  {
    number: "01",
    title: "CONNECT",
    description: "Tell us your story, your dreams and the moments you hold dear.",
  },
  {
    number: "02",
    title: "CURATE",
    description: "Together, we envision a celebration that is beautifully yours.",
  },
  {
    number: "03",
    title: "CREATE",
    description: "We capture the laughter, the love and everything in between.",
  },
  {
    number: "04",
    title: "CHERISH",
    description: "Relive the moments that made your day unforgettable.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="w-full bg-[#FAF9F6] py-6 md:py-24 border-t border-[#D8D2CA]">
      <div className="max-w-[1480px] mx-auto px-5 md:px-12">
        {/* Section Header */}
        <div className="mb-5 md:mb-20">
          <span className="block text-[10px] md:text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase mb-1.5 md:mb-2">
            OUR PROCESS
          </span>
          <h2 className="font-display text-[30px] md:text-[68px] leading-[0.92] text-[#171717] uppercase tracking-[-0.015em]">
            FOUR STEPS TO{" "}
            <span className="font-editorial text-[32px] md:text-[72px] lowercase font-normal italic tracking-normal text-[#171717]">
              forever.
            </span>
          </h2>
        </div>

        {/* Timeline Graphic & Steps */}
        <div className="relative">
          {/* Subtle Connecting Wave Line across tablet & desktop */}
          <div className="hidden md:block absolute top-[6px] left-[5%] right-[5%] h-[1px] bg-[#D8D2CA] z-0">
            <svg
              className="absolute -top-3 left-0 w-full h-7 overflow-visible pointer-events-none"
              preserveAspectRatio="none"
              viewBox="0 0 1000 20"
            >
              <path
                d="M 0 10 Q 250 -4 500 10 T 1000 10"
                fill="none"
                stroke="#D8D2CA"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          {/* Mobile (< 768px): Compact 2x2 grid | Tablet & Desktop (>= 768px): 4-column horizontal timeline */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-5 md:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className={`flex flex-col items-start md:pt-2 ${
                  idx >= 2 ? "pt-4 border-t border-[#D8D2CA] md:border-t-0" : ""
                }`}
              >
                {/* Tablet & Desktop Step Indicator Dot */}
                <div className="hidden md:block w-3 h-3 rounded-full bg-[#171717] ring-4 ring-white mb-6" />

                {/* Step Number (with small inline dot on mobile) */}
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className="md:hidden w-1.5 h-1.5 rounded-full bg-[#171717] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] md:text-[11px] font-semibold tracking-[0.2em] text-[#777777] uppercase font-body leading-none">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-[19px] md:text-[26px] tracking-tight uppercase text-[#171717] mb-1.5 md:mb-2">
                  {step.title}
                </h3>
                <p className="text-[12.5px] md:text-[14px] text-[#777777] font-body leading-[1.5] md:leading-relaxed max-w-[260px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
