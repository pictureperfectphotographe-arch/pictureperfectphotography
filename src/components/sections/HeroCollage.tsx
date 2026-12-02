import React from "react";
import { getImageProps } from "next/image";
import { italiana, montserrat } from "@/app/fonts";

export default function HeroCollage() {
  const commonImageProps = {
    alt: "Picture Perfect Photography - Wedding couple celebration portrait",
    fill: true,
    sizes: "100vw",
    quality: 90,
  };

  const {
    props: { srcSet: desktopSrcSet, src: desktopSrc },
  } = getImageProps({
    ...commonImageProps,
    alt: "Picture Perfect Photography - Wedding couple holding hands under blue sky",
    src: "/images/hero/wedding-hero-sru08831.jpg",
  });

  const {
    props: { srcSet: mobileWebpSrcSet, src: mobileWebpSrc },
  } = getImageProps({
    ...commonImageProps,
    src: "/images/hero/hero-mobile.webp",
  });

  const {
    props: { srcSet: mobileJpgSrcSet, style: mobileImgStyle, ...mobileImgRest },
  } = getImageProps({
    ...commonImageProps,
    src: "/images/hero/hero-mobile.jpg",
  });

  return (
    <section className="relative w-full h-[100svh] min-h-[620px] sm:min-h-[680px] md:min-h-[720px] overflow-hidden flex flex-col justify-between select-none">
      {/* Art-Directed Hero Photograph: Dedicated portrait on mobile (<768px), landscape on tablet/desktop (>=768px) */}
      <picture className="absolute inset-0">
        <source
          media="(min-width: 768px)"
          srcSet={desktopSrcSet ?? desktopSrc}
        />
        <source
          media="(max-width: 767px)"
          type="image/webp"
          srcSet={mobileWebpSrcSet ?? mobileWebpSrc}
        />
        <source
          media="(max-width: 767px)"
          srcSet={mobileJpgSrcSet ?? mobileImgRest.src}
        />
        <img
          {...mobileImgRest}
          style={mobileImgStyle}
          alt="Picture Perfect Photography - Wedding couple celebration"
          fetchPriority="high"
          decoding="async"
          className="object-cover object-[48%_center] md:object-[center_82%] motion-safe:transition-opacity motion-safe:duration-700"
        />
      </picture>

      {/* Mobile Subtle Bottom-Only Gradient for Brand Title Readability */}
      <div
        className="md:hidden absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Desktop Editorial Vignette Overlay (unchanged) */}
      <div
        className="hidden md:block absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 via-35% to-black/45 pointer-events-none"
        aria-hidden="true"
      />

      {/* Mobile Top Zone: SINCE 2021 aligned directly below the PP logo */}
      <div className="md:hidden relative z-10 w-full px-6 pt-[66px]">
        <p
          className={`${montserrat.className} font-normal text-[9.5px] tracking-[2px] uppercase text-white/95 leading-none`}
        >
          SINCE 2021
        </p>
      </div>

      {/* Mobile Bottom Zone: Bottom-Centered Brand Typography */}
      <div className="md:hidden relative z-10 w-full px-5 pb-[calc(env(safe-area-inset-bottom,0px)+46px)] text-center">
        <p
          className={`${italiana.className} font-normal text-[30px] min-[390px]:text-[33px] min-[414px]:text-[35px] min-[430px]:text-[36px] tracking-[0.04em] leading-none text-white whitespace-nowrap uppercase`}
        >
          PICTURE PERFECT
        </p>
        <p
          className={`${montserrat.className} font-light text-[10.5px] min-[390px]:text-[11px] min-[414px]:text-[11.5px] tracking-[5px] pl-[5px] leading-none text-white uppercase mt-[11px]`}
        >
          PHOTOGRAPHY
        </p>
      </div>

      {/* Desktop Top Zone: Header clearance & Top Corner Metadata (unchanged) */}
      <div className="hidden md:block relative z-10 w-full px-5 sm:px-8 lg:px-12 pt-[88px] sm:pt-[96px] md:pt-[104px]">
        <div className="w-full flex items-start justify-between text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase text-white/95 drop-shadow-sm leading-tight">
          {/* Top Left Metadata */}
          <div>
            <p>WEDDINGS</p>
            <p>CELEBRATIONS</p>
            <p className="text-white/75">LIFE EVENTS</p>
          </div>

          {/* Top Right Metadata */}
          <div className="text-right">
            <p>SINCE 2021</p>
          </div>
        </div>
      </div>

      {/* Desktop Center Zone: Lower-Centered Sky Wordmark (unchanged) */}
      <div className="hidden md:block relative z-10 w-full px-5 sm:px-8 lg:px-12 text-center my-auto py-2 sm:py-4">
        <h1 className="font-display text-[56px] sm:text-[72px] md:text-[88px] lg:text-[98px] xl:text-[108px] leading-[0.88] tracking-[-0.02em] text-white drop-shadow-md">
          PICTURE
          <br />
          PERFECT
        </h1>
        <p className="font-editorial italic font-normal text-[36px] sm:text-[46px] md:text-[56px] lg:text-[64px] text-white -mt-2 sm:-mt-2.5 md:-mt-3.5 tracking-tight drop-shadow-md">
          Photography
        </p>
      </div>

      {/* Desktop Bottom Zone: Bottom Corner Metadata (unchanged) */}
      <div className="hidden md:flex relative z-10 w-full px-5 sm:px-8 lg:px-12 pb-8 sm:pb-9 md:pb-10 items-end justify-between text-[10px] md:text-[11px] font-semibold tracking-[0.2em] uppercase text-white/95 drop-shadow-sm leading-tight">
        {/* Bottom Left Metadata */}
        <div>
          <p>MANIKONDA, HYDERABAD /</p>
          <p className="text-white/75">AVAILABLE PAN-INDIA</p>
        </div>

        {/* Bottom Right Metadata */}
        <div className="text-right">
          <p>PHOTOGRAPHY</p>
          <p>FILMS</p>
          <p className="text-white/75">STORIES</p>
        </div>
      </div>
    </section>
  );
}
