import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Aperture, ArrowUpRight, BookImage, Heart } from "lucide-react";

export const metadata = {
  title: "About Us | Picture Perfect Photography",
  description:
    "Founded in 2021, Picture Perfect Photography is a creative photography and filmmaking brand capturing weddings, celebrations, and timeless stories across India.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[#FAF9F6]">
      {/* 1. Introduction Section */}
      <section className="py-14 md:py-24 border-b border-[#D8D2CA]">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase mb-4 font-body">
            OUR STORY
          </span>
          <h1 className="font-display font-normal not-italic text-[38px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.08] text-[#171717] tracking-[-0.015em] max-w-4xl">
            More Than Photographs, Memories for a Lifetime.
          </h1>
          <p className="font-body text-[15px] md:text-[17px] text-[#777777] max-w-2xl mt-6 leading-[1.7]">
            Founded in 2021, Picture Perfect Photography was born from a passion for capturing life as it unfolds. From intimate moments to grand celebrations, we create timeless photographs and cinematic films that reflect the beauty, emotions and individuality of every story.
          </p>
        </div>
      </section>

      {/* 2. Who We Are Section */}
      <section className="py-14 md:py-20 border-b border-[#D8D2CA]">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase mb-3 font-body">
                WHO WE ARE
              </span>
              <h2 className="font-display font-normal not-italic text-[32px] sm:text-[40px] md:text-[48px] leading-[1.1] text-[#171717] tracking-[-0.015em]">
                A Different Way of Seeing.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-6">
              <p className="font-body text-[15px] md:text-[17px] text-[#777777] max-w-2xl leading-[1.75]">
                Picture Perfect Photography is a creative photography and filmmaking brand with an eye for detail, an appreciation for individuality and a love for visual storytelling. Our work blends artistic compositions, signature colour palettes and natural expressions to create imagery that feels personal, elegant and timeless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Founder Section & Repositioned Editorial Composition */}
      <section className="py-14 md:py-24">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:grid-rows-[1fr_auto_auto_1fr] gap-y-7 lg:gap-y-0 lg:gap-x-14 xl:gap-x-20 items-start">
            {/* Block 1: Small Label & Heading (Mobile #1-#2 | Desktop Left Top) */}
            <div className="lg:col-start-1 lg:row-start-2">
              <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase mb-3 font-body">
                THE PERSON BEHIND THE LENS
              </span>
              <h2 className="font-display font-normal not-italic text-[32px] sm:text-[42px] md:text-[48px] tracking-[-0.015em] text-[#171717] leading-[1.1] max-w-xl">
                One Camera. One Dream. A Beautiful Journey.
              </h2>
            </div>

            {/* Block 2: Founder Photograph & Caption (Mobile #3-#4 | Desktop Right Column, camera pointing left toward story) */}
            <div className="lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-center w-full max-w-[540px] lg:max-w-none">
              <div className="w-full bg-white overflow-hidden">
                <Image
                  src="/images/pssss-1.webp"
                  alt="Srujan Patha holding his camera, founder of Picture Perfect Photography"
                  width={819}
                  height={1024}
                  priority
                  className="w-full h-auto block"
                  sizes="(max-width: 1023px) 100vw, 45vw"
                />
              </div>

              <div className="mt-5">
                <p className="font-display font-normal not-italic text-[24px] md:text-[28px] text-[#171717] leading-[1.2]">
                  Srujan Patha
                </p>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#777777] uppercase font-body mt-1.5">
                  FOUNDER &amp; LEAD PHOTOGRAPHER
                </p>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#777777] uppercase font-body mt-0.5">
                  PICTURE PERFECT PHOTOGRAPHY
                </p>
              </div>
            </div>

            {/* Block 3: Founder Story, Statistics & CTA (Mobile #5-#7 | Desktop Left Below Heading) */}
            <div className="lg:col-start-1 lg:row-start-3 lg:mt-7 space-y-7">
              <div className="space-y-4 max-w-xl text-[15px] md:text-[16px] text-[#777777] font-body leading-[1.75]">
                <p className="text-[#171717]">
                  I&apos;m Srujan Patha, the founder and creative mind behind Picture Perfect Photography.
                </p>
                <p>
                  My journey with photography began during my school days. What started with one camera and a dream became Picture Perfect Photography in 2021.
                </p>
                <p>
                  From starting alone to building a passionate creative team, every celebration has shaped our journey. Today, we continue to tell stories through genuine emotions, thoughtful compositions and timeless imagery.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#D8D2CA] max-w-xl">
                <div>
                  <span className="font-display font-normal not-italic text-[32px] md:text-[38px] text-[#171717] block leading-[1.1]">
                    2021
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#777777] font-semibold font-body mt-1.5 block">
                    WHERE IT ALL BEGAN
                  </span>
                </div>
                <div>
                  <span className="font-display font-normal not-italic text-[32px] md:text-[38px] text-[#171717] block leading-[1.1]">
                    Pan-India
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#777777] font-semibold font-body mt-1.5 block">
                    STORIES WITHOUT BOUNDARIES
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] text-white text-[12px] font-semibold tracking-wider uppercase hover:bg-neutral-800 transition-colors"
                >
                  <span>CONNECT WITH US</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What Sets Us Apart */}
      <section className="py-14 md:py-24 bg-[#FAF9F6] border-t border-[#D8D2CA]">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-10 md:mb-14">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase block mb-2 font-body">
              THE PICTURE PERFECT EXPERIENCE
            </span>
            <h2 className="font-display font-normal not-italic text-[34px] md:text-[46px] tracking-[-0.015em] text-[#171717] leading-[1.1]">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            <div className="bg-white p-6 md:p-8 border border-[#D8D2CA] space-y-4">
              <Heart className="w-7 h-7 text-[#171717] stroke-[1.25]" aria-hidden="true" />
              <h3 className="font-display font-normal not-italic text-[22px] tracking-[-0.01em] text-[#171717] leading-[1.2]">
                Authentic Storytelling
              </h3>
              <p className="text-[14px] text-[#777777] font-body leading-[1.7]">
                Real emotions, natural moments and honest connections. We capture your story as it truly feels.
              </p>
            </div>

            <div className="bg-white p-6 md:p-8 border border-[#D8D2CA] space-y-4">
              <Aperture className="w-7 h-7 text-[#171717] stroke-[1.25]" aria-hidden="true" />
              <h3 className="font-display font-normal not-italic text-[22px] tracking-[-0.01em] text-[#171717] leading-[1.2]">
                Signature Aesthetics
              </h3>
              <p className="text-[14px] text-[#777777] font-body leading-[1.7]">
                Distinctive colour palettes, refined edits and thoughtful compositions that create a timeless visual experience.
              </p>
            </div>

            <div className="bg-white p-6 md:p-8 border border-[#D8D2CA] space-y-4">
              <BookImage className="w-7 h-7 text-[#171717] stroke-[1.25]" aria-hidden="true" />
              <h3 className="font-display font-normal not-italic text-[22px] tracking-[-0.01em] text-[#171717] leading-[1.2]">
                Memories Beyond Generations
              </h3>
              <p className="text-[14px] text-[#777777] font-body leading-[1.7]">
                Beautiful photographs, cinematic films and thoughtfully crafted albums to cherish for years to come.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
