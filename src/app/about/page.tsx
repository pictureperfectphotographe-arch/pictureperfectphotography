import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Camera, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About Us | Picture Perfect Photography",
  description:
    "Learn about Picture Perfect Photography, established in 2021 in Manikonda, Hyderabad. Discover our philosophy, capabilities, and pan-India coverage.",
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[#FAF9F6]">
      {/* Editorial Page Header */}
      <section className="py-16 md:py-24 border-b border-[#D8D2CA]">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase mb-4">
            OUR STORY & CAPABILITIES
          </span>
          <h1 className="font-display font-normal not-italic text-[42px] sm:text-[56px] md:text-[72px] leading-[1.06] text-[#171717] tracking-[-0.015em] max-w-4xl">
            Documenting Life with Soul.
          </h1>
          <p className="font-body text-[16px] md:text-[18px] text-[#777777] max-w-2xl mt-6 leading-relaxed">
            Established in 2021 in Manikonda, Hyderabad, Picture Perfect Photography is an editorial photography and cinematic filmmaking studio dedicated to capturing genuine emotions, sacred rituals, and joyful family celebrations across India.
          </p>
        </div>
      </section>

      {/* Philosophy & Team Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full bg-white overflow-hidden shadow-xs">
                <Image
                  src="/images/pssss-1.webp"
                  alt="Founder of Picture Perfect Photography capturing moments behind the lens."
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div className="mt-5">
                <p className="font-display font-normal not-italic text-[24px] md:text-[28px] text-[#171717] leading-[1.2]">
                  Srujan Patha
                </p>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#777777] uppercase font-body mt-1">
                  FOUNDER &amp; LEAD PHOTOGRAPHER
                </p>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#777777] uppercase font-body mt-0.5">
                  PICTURE PERFECT PHOTOGRAPHY
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#777777] uppercase mb-2">
                  ESTABLISHED 2021
                </span>
                <h2 className="font-display font-normal not-italic text-[34px] sm:text-[42px] tracking-[-0.015em] text-[#171717] leading-[1.12]">
                  Artistic Vision, Uncompromising Production
                </h2>
              </div>

              <p className="text-[15px] md:text-[16px] text-[#444444] font-body leading-relaxed">
                We believe that every wedding, ceremony, and milestone possesses its own rhythm. Rather than imposing artificial poses or rigid formulas, our approach is observant, respectful, and deeply empathetic.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#D8D2CA]">
                <div>
                  <span className="font-display font-normal not-italic text-[32px] md:text-[40px] text-[#171717] block leading-[1.1]">
                    2021
                  </span>
                  <span className="text-[12px] uppercase tracking-wider text-[#777777] font-medium font-body">
                    Established Year
                  </span>
                </div>
                <div>
                  <span className="font-display font-normal not-italic text-[32px] md:text-[40px] text-[#171717] block leading-[1.1]">
                    Pan-India
                  </span>
                  <span className="text-[12px] uppercase tracking-wider text-[#777777] font-medium font-body">
                    Destination Travel
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] text-white text-[12px] font-semibold tracking-wider uppercase hover:bg-neutral-800 transition-colors"
                >
                  <span>CONNECT WITH OUR TEAM</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Standards */}
      <section className="py-16 md:py-24 bg-[#FAF9F6] border-t border-[#D8D2CA]">
        <div className="max-w-[1480px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#777777] uppercase block mb-2">
              PRODUCTION CAPABILITIES
            </span>
            <h2 className="font-display font-normal not-italic text-[34px] md:text-[46px] tracking-[-0.015em] text-[#171717] leading-[1.1]">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-[#D8D2CA] space-y-4">
              <Camera className="w-8 h-8 text-[#171717] stroke-1" />
              <h3 className="font-display font-normal not-italic text-[22px] tracking-[-0.01em] text-[#171717] leading-[1.2]">
                Full Production Crew
              </h3>
              <p className="text-[14px] text-[#777777] font-body leading-relaxed">
                Multi-camera cinematic setups, synchronized audio capture, licensed drone cinematography, and dedicated backup equipment for zero-downtime event coverage.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#D8D2CA] space-y-4">
              <Award className="w-8 h-8 text-[#171717] stroke-1" />
              <h3 className="font-display font-normal not-italic text-[22px] tracking-[-0.01em] text-[#171717] leading-[1.2]">
                Editorial Color Grading
              </h3>
              <p className="text-[14px] text-[#777777] font-body leading-relaxed">
                Our in-house post-production artists color grade every deliverable individually, honoring natural skin tones, ceremonial hues, and timeless cinematic color profiles.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#D8D2CA] space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#171717] stroke-1" />
              <h3 className="font-display font-normal not-italic text-[22px] tracking-[-0.01em] text-[#171717] leading-[1.2]">
                Archival Backup &amp; Care
              </h3>
              <p className="text-[14px] text-[#777777] font-body leading-relaxed">
                Dual memory card redundancy during shoots, high-speed mirrored cloud backups, and long-term file preservation so your memories remain safe forever.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
