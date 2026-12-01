"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";
import Lightbox from "@/components/ui/Lightbox";

interface GoodStuffItem extends Project {
  alt: string;
  objectPositionClass: string;
}

const goodStuffItems: Record<string, GoodStuffItem> = {
  "01": {
    id: "good-stuff-01-pastels",
    title: "Joyful Embrace & Flight",
    category: "PRE-WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/01.jpg",
    alt: "Couple embracing and laughing as birds take flight by Picture Perfect Photography",
    description:
      "Unscripted joy and candid laughter framed against open twilight skies.",
    objectPositionClass: "object-[center_25%]",
  },
  "02": {
    id: "good-stuff-02-reception",
    title: "Reception First Dance",
    category: "WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/02.jpg",
    alt: "Bride and groom sharing a joyful reception dance by Picture Perfect Photography",
    description:
      "Evening spotlight elegance as the couple celebrates on the reception stage.",
    objectPositionClass: "object-[center_18%]",
  },
  "03": {
    id: "good-stuff-03-pellikuthuru",
    title: "Haldi Shower Radiance",
    category: "WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/03.jpg",
    alt: "Bride laughing amidst marigold garlands and shower petals by Picture Perfect Photography",
    description:
      "Vibrant marigold garlands, celebratory splashes, and radiant Haldi smiles.",
    objectPositionClass: "object-[55%_45%]",
  },
  "04": {
    id: "good-stuff-04-sunset",
    title: "Rose Petals & Pool Splash",
    category: "PRE-WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/04.jpg",
    alt: "Couple splashing in turquoise pool surrounded by rose petals by Picture Perfect Photography",
    description:
      "Playful celebration floating amidst bright rose petals and turquoise water.",
    objectPositionClass: "object-center",
  },
  "05": {
    id: "good-stuff-05-muhurtham",
    title: "Muhurtham Couple Portrait",
    category: "WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/05.jpg",
    alt: "Bride in orange silk saree and groom in cream sherwani smiling together by Picture Perfect Photography",
    description:
      "Timeless wedding portraiture honoring sacred silks, heirloom jewelry, and quiet affection.",
    objectPositionClass: "object-[center_20%]",
  },
  "06": {
    id: "good-stuff-06-candid",
    title: "Candid Wedding Laughter",
    category: "WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/06.jpg",
    alt: "Bride laughing beside groom in ivory wedding attire by Picture Perfect Photography",
    description:
      "Genuine laughter and effortless chemistry captured in natural daylight.",
    objectPositionClass: "object-[center_30%]",
  },
  "07": {
    id: "good-stuff-07-aisle",
    title: "Floral Aisle Entrance",
    category: "WEDDINGS",
    location: "Hyderabad, Telangana",
    image: "/images/good-stuff/07.jpg",
    alt: "Bride in crimson gown walking down white floral aisle by Picture Perfect Photography",
    description:
      "A poised walk down the floral aisle toward an evening celebration.",
    objectPositionClass: "object-center",
  },
};

interface GalleryTileProps {
  item: GoodStuffItem;
  className: string;
  sizes: string;
  onSelect: (project: Project) => void;
}

function GalleryTile({ item, className, sizes, onSelect }: GalleryTileProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`View ${item.title} in full screen`}
      className={`group relative block w-full overflow-hidden bg-neutral-100 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#171717] ${className}`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        loading="lazy"
        className={`object-cover ${item.objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-103`}
        sizes={sizes}
      />
    </button>
  );
}

export default function FeaturedGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="w-full bg-white py-12 md:py-24 border-t border-[#D8D2CA]">
      <div className="w-full max-w-[1600px] mx-auto px-5 md:px-8 xl:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-10">
          <h2 className="font-display text-[42px] sm:text-[54px] md:text-[68px] leading-[0.92] text-[#171717] uppercase tracking-[-0.015em]">
            THE GOOD{" "}
            <span className="font-editorial text-[44px] sm:text-[56px] md:text-[72px] lowercase font-normal italic tracking-normal text-[#171717]">
              stuff.
            </span>
          </h2>

          <div>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] text-[#171717] uppercase hover:text-[#777777] transition-colors"
            >
              <span>EXPLORE FULL GALLERY</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Composition */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 lg:gap-5 items-start">
          {/* Left Column (Span 5) */}
          <div className="md:col-span-5 flex flex-col gap-3 md:gap-4 lg:gap-5">
            <GalleryTile
              item={goodStuffItems["01"]}
              className="aspect-[4/3]"
              sizes="(max-width: 767px) 100vw, 42vw"
              onSelect={setSelectedProject}
            />

            <div className="grid grid-cols-12 gap-3 md:gap-4 lg:gap-5 items-start">
              <GalleryTile
                item={goodStuffItems["02"]}
                className="col-span-5 aspect-[4/5]"
                sizes="(max-width: 767px) 42vw, 18vw"
                onSelect={setSelectedProject}
              />
              <GalleryTile
                item={goodStuffItems["03"]}
                className="col-span-7 aspect-[4/3]"
                sizes="(max-width: 767px) 58vw, 24vw"
                onSelect={setSelectedProject}
              />
            </div>
          </div>

          {/* Center Column (Span 4) */}
          <div className="md:col-span-4 flex flex-col gap-3 md:gap-4 lg:gap-5">
            <GalleryTile
              item={goodStuffItems["04"]}
              className="aspect-[3/2]"
              sizes="(max-width: 767px) 100vw, 33vw"
              onSelect={setSelectedProject}
            />

            <div className="grid grid-cols-2 gap-3 md:gap-4 lg:gap-5 items-start">
              <GalleryTile
                item={goodStuffItems["05"]}
                className="aspect-[2/3]"
                sizes="(max-width: 767px) 50vw, 16vw"
                onSelect={setSelectedProject}
              />
              <GalleryTile
                item={goodStuffItems["06"]}
                className="aspect-[2/3]"
                sizes="(max-width: 767px) 50vw, 16vw"
                onSelect={setSelectedProject}
              />
            </div>
          </div>

          {/* Right Column (Span 3) */}
          <div className="md:col-span-3 flex flex-col gap-4 md:gap-5 lg:gap-6">
            <GalleryTile
              item={goodStuffItems["07"]}
              className="aspect-[4/5]"
              sizes="(max-width: 767px) 100vw, 25vw"
              onSelect={setSelectedProject}
            />

            {/* Editorial Statement */}
            <div className="pt-5 md:pt-6 pb-1 md:pb-2 border-t border-[#D8D2CA] flex flex-col justify-start">
              <span className="block w-6 h-[1.5px] bg-[#171717] mb-4" />
              <h3 className="font-display text-[22px] md:text-[24px] lg:text-[28px] uppercase tracking-tight text-[#171717] leading-[1.05]">
                A COLLECTION
                <br />
                OF MOMENTS
                <br />
                THAT MATTER.
              </h3>
              <p className="font-body text-[13px] text-[#777777] mt-3 leading-relaxed">
                Every celebration documented with natural light, honest emotions, and intentional editorial composition.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-screen Lightbox */}
      <Lightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
