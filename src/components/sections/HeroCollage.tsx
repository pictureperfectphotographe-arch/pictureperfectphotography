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
    <section className="relative w-full h-[100svh] min-h-[620px] sm:min-h-[680px] md:min-h-[720px] overflow-hidden flex flex-col justify-between md:justify-end select-none">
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

      {/* Subtle Bottom-Only Gradient for Brand Title Readability */}
      <div
        className="absolute inset-x-0 bottom-0 h-[34%] md:h-[30%] bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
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

      {/* Bottom-Centered Editorial Brand Typography (Mobile & Desktop) */}
      <div className="relative z-10 w-full px-5 md:px-10 pb-[calc(env(safe-area-inset-bottom,0px)+46px)] md:pb-[46px] text-center">
        <h1
          className={`${italiana.className} font-normal text-[30px] min-[390px]:text-[33px] min-[414px]:text-[35px] min-[430px]:text-[36px] md:text-[56px] lg:text-[64px] xl:text-[72px] 2xl:text-[78px] tracking-[0.04em] md:tracking-[0.05em] leading-none text-white whitespace-nowrap uppercase`}
        >
          PICTURE PERFECT
        </h1>
        <p
          className={`${montserrat.className} font-light text-[10.5px] min-[390px]:text-[11px] min-[414px]:text-[11.5px] md:text-[15px] lg:text-[16px] xl:text-[18px] 2xl:text-[19px] tracking-[5px] pl-[5px] md:tracking-[6px] md:pl-[6px] xl:tracking-[7px] xl:pl-[7px] 2xl:tracking-[8px] 2xl:pl-[8px] leading-none text-white uppercase mt-[11px] md:mt-[14px] xl:mt-[16px]`}
        >
          PHOTOGRAPHY
        </p>
      </div>
    </section>
  );
}
